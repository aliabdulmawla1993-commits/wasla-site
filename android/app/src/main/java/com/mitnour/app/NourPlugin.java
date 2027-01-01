package com.mitnour.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.location.Location;
import android.location.LocationManager;
import android.net.Uri;
import android.os.CancellationSignal;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.WindowManager;
import androidx.core.content.ContextCompat;
import androidx.core.util.Consumer;
import androidx.core.location.LocationManagerCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.ArrayList;
import java.util.List;

/** Broen mellem siden og telefonen. Kaldes kun fra app/nour-app.js. */
@CapacitorPlugin(name = "Nour", permissions = { @Permission(alias = "sted", strings = { Manifest.permission.ACCESS_COARSE_LOCATION }) })
public class NourPlugin extends Plugin {

    @Override
    public void load() {
        LydService.knap = (k) -> tilSiden("knap", new JSObject().put("knap", k));
    }

    /**
     * Fortæller siden, at der er sket noget på telefonen. Går med vilje ikke gennem Capacitors liste over lyttere (notifyListeners):
     * den bliver tømt, når telefonen melder, at siden er begyndt, og på en langsom telefon kan det ske, efter at siden har meldt sig.
     * Så ville knapperne på låseskærmen være døde, til appen blev startet igen.
     */
    private void tilSiden(String hvad, JSObject d) {
        getBridge().triggerWindowJSEvent("nour-" + hvad, d.toString());
    }

    /** Skærmen holdes tændt, mens der bliver fortalt. */
    @PluginMethod
    public void skaerm(PluginCall call) {
        boolean on = Boolean.TRUE.equals(call.getBoolean("taendt", false));
        getActivity().runOnUiThread(() -> {
            if (on) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            call.resolve();
        });
    }

    // ── Fortælling med slukket skærm ──
    @PluginMethod
    public void lyd(PluginCall call) {
        LydService.opdater(getContext(), call.getData());
        call.resolve();
    }

    @PluginMethod
    public void lydSlut(PluginCall call) {
        LydService.slut();
        call.resolve();
    }

    // ── Omtrentlig placering til bønnetider og Qibla. Bliver på telefonen ──
    @PluginMethod
    public void stedLov(PluginCall call) {
        PermissionState s = getPermissionState("sted");
        call.resolve(new JSObject().put("lov", s == PermissionState.GRANTED ? "granted" : s == PermissionState.DENIED ? "denied" : "prompt"));
    }

    @PluginMethod
    public void sted(PluginCall call) {
        if (getPermissionState("sted") == PermissionState.GRANTED) find(call);
        else requestPermissionForAlias("sted", call, "stedSvar");
    }

    @PermissionCallback
    private void stedSvar(PluginCall call) {
        if (getPermissionState("sted") == PermissionState.GRANTED) find(call);
        else call.reject("Ingen adgang til placeringen", "NEJ");
    }

    /**
     * Spørger alle de måder, telefonen kan finde sig selv på, og tager det første svar. Ikke alle telefoner har netværksplacering.
     * Appen har kun lov til omtrentlig placering, så Android gør altid svaret groft, også når det kommer fra GPS.
     */
    @SuppressLint("MissingPermission")
    private void find(PluginCall call) {
        LocationManager m = (LocationManager) getContext().getSystemService(Context.LOCATION_SERVICE);
        List<String> veje = new ArrayList<>();
        for (String p : new String[] { "fused", LocationManager.NETWORK_PROVIDER, LocationManager.GPS_PROVIDER })
            if (m.getAllProviders().contains(p) && m.isProviderEnabled(p)) veje.add(p);
        if (veje.isEmpty()) {
            call.reject("Placeringen er slået fra på telefonen", "FRA");
            return;
        }
        CancellationSignal stop = new CancellationSignal();
        Handler ur = new Handler(Looper.getMainLooper());
        // Alt herunder kører på hovedtråden, så de to felter kan ikke komme i vejen for hinanden
        boolean[] svaret = { false };
        int[] venter = { veje.size() };
        Runnable giv = () -> {
            if (svaret[0]) return;
            svaret[0] = true;
            stop.cancel();
            Location l = sidste(m);
            if (l == null) call.reject("Placeringen blev ikke fundet", "TID");
            else svar(call, l);
        };
        Consumer<Location> kom = (l) -> {
            venter[0]--;
            if (svaret[0]) return;
            if (l != null) {
                svaret[0] = true;
                stop.cancel();
                svar(call, l);
            } else if (venter[0] == 0) giv.run();
        };
        ur.post(() -> {
            for (String p : veje)
                try {
                    LocationManagerCompat.getCurrentLocation(m, p, stop, ContextCompat.getMainExecutor(getContext()), kom);
                } catch (Exception e) {
                    kom.accept(null); // ældre Android giver ikke GPS til apps med omtrentlig placering
                }
        });
        ur.postDelayed(giv, 12_000);
    }

    /** Den nyeste placering, telefonen allerede kender. Til bønnetider er den god nok. */
    @SuppressLint("MissingPermission")
    private static Location sidste(LocationManager m) {
        Location bedst = null;
        for (String p : m.getAllProviders())
            try {
                Location l = m.getLastKnownLocation(p);
                if (l != null && (bedst == null || l.getTime() > bedst.getTime())) bedst = l;
            } catch (Exception e) {
                // ingen adgang til netop den
            }
        return bedst;
    }

    private static void svar(PluginCall call, Location l) {
        call.resolve(new JSObject().put("la", l.getLatitude()).put("lo", l.getLongitude()).put("n", l.getAccuracy()));
    }

    // ── Telefonens egen stemme til arabiske bogstaver, ord og tal. Kun stemmer, der ligger på telefonen ──
    private TextToSpeech tale;
    private boolean taleKlar;
    private int forsoeg;
    private List<String> motorer; // de stemmeprogrammer på telefonen, der ikke er spurgt endnu
    private final List<PluginCall> taleVenter = new ArrayList<>();

    /** Finder de arabiske stemmer. Mange telefoner har både Googles og fabrikantens stemmeprogram, så begge bliver spurgt. */
    @PluginMethod
    public void stemmer(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            taleVenter.add(call);
            if (taleVenter.size() > 1) return; // der bliver allerede ledt
            if (!arabiske().isEmpty()) {
                taleFaerdig();
                return;
            }
            if (tale != null) tale.shutdown();
            motorer = null;
            spoerg(null);
        });
    }

    private void spoerg(String motor) {
        int nr = ++forsoeg;
        taleKlar = false;
        Handler ur = new Handler(Looper.getMainLooper());
        TextToSpeech.OnInitListener svar = (status) -> ur.post(() -> {
            if (nr == forsoeg) taleSvar(status == TextToSpeech.SUCCESS);
        });
        tale = motor == null ? new TextToSpeech(getContext(), svar) : new TextToSpeech(getContext(), svar, motor);
        ur.postDelayed(() -> {
            if (nr == forsoeg && !taleKlar && !taleVenter.isEmpty()) taleSvar(false); // et program, der aldrig svarer
        }, 8_000);
    }

    private void taleSvar(boolean ok) {
        if (tale == null) return; // appen er lukket imens
        taleKlar = ok;
        if (motorer == null) {
            motorer = new ArrayList<>();
            for (TextToSpeech.EngineInfo m : tale.getEngines()) if (!m.name.equals(tale.getDefaultEngine())) motorer.add(m.name);
        }
        if (arabiske().isEmpty() && !motorer.isEmpty()) {
            tale.shutdown();
            spoerg(motorer.remove(0));
            return;
        }
        if (ok) tale.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override
            public void onStart(String nr) {
                sagt(nr, "start");
            }

            @Override
            public void onDone(String nr) {
                sagt(nr, "end");
            }

            @Override
            @SuppressWarnings("deprecation")
            public void onError(String nr) {
                sagt(nr, "error");
            }
        });
        else {
            tale.shutdown();
            tale = null;
        }
        taleFaerdig();
    }

    private void sagt(String nr, String hvad) {
        tilSiden("sagt", new JSObject().put("nr", Integer.parseInt(nr)).put("hvad", hvad));
    }

    /** De arabiske stemmer, den bedste først. Stemmer, der skal bruge nettet eller ikke er hentet, er ikke med. */
    private List<Voice> arabiske() {
        List<Voice> gode = new ArrayList<>();
        try {
            if (taleKlar)
                for (Voice v : tale.getVoices())
                    if (v.getLocale().getLanguage().matches("ar|ara") && !v.isNetworkConnectionRequired() && !v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) gode.add(v);
        } catch (RuntimeException e) {
            // nogle stemmeprogrammer kan ikke fortælle, hvad de har
        }
        gode.sort((a, b) -> b.getQuality() - a.getQuality());
        return gode;
    }

    private void taleFaerdig() {
        JSArray svar = new JSArray();
        for (Voice v : arabiske()) svar.put(new JSObject().put("navn", v.getName()).put("sprog", v.getLocale().toLanguageTag()));
        for (PluginCall c : taleVenter) c.resolve(new JSObject().put("stemmer", svar).put("program", tale == null ? "" : tale.getDefaultEngine()));
        taleVenter.clear();
    }

    /** Åbner det sted, hvor man kan hente en arabisk stemme: Googles liste over stemmer eller telefonens indstillinger. */
    @PluginMethod
    public void hentStemme(PluginCall call) {
        String hent = TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA;
        for (Intent i : new Intent[] { new Intent(hent).setPackage("com.google.android.tts"), new Intent("com.android.settings.TTS_SETTINGS"), new Intent(hent), new Intent(Settings.ACTION_SETTINGS) })
            try {
                getActivity().startActivity(i);
                call.resolve();
                return;
            } catch (ActivityNotFoundException | SecurityException e) {
                // den næste
            }
        call.reject("Telefonen har intet sted at hente stemmer");
    }

    @PluginMethod
    public void sig(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (!taleKlar) {
                call.reject("Telefonen har ingen stemme");
                return;
            }
            try {
                String navn = call.getString("stemme", "");
                for (Voice v : tale.getVoices()) if (v.getName().equals(navn)) tale.setVoice(v);
                tale.setSpeechRate(call.getFloat("fart", 1f));
                if (tale.speak(call.getString("tekst", ""), TextToSpeech.QUEUE_FLUSH, null, String.valueOf(call.getInt("nr", 0))) == TextToSpeech.SUCCESS) call.resolve();
                else call.reject("Stemmen begyndte ikke");
            } catch (RuntimeException e) {
                call.reject("Stemmen begyndte ikke");
            }
        });
    }

    @PluginMethod
    public void sigStop(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (taleKlar) tale.stop();
            call.resolve();
        });
    }

    @Override
    protected void handleOnDestroy() {
        if (tale != null) tale.shutdown();
        tale = null;
        taleKlar = false;
        super.handleOnDestroy();
    }

    // ── Ud af appen: kun efter forældrelåsen ──
    @PluginMethod
    public void aabn(PluginCall call) {
        Uri u = Uri.parse(call.getString("url", ""));
        if (u.getScheme() == null || !u.getScheme().matches("https|tel|mailto")) {
            call.reject("Adressen er ikke gyldig");
            return;
        }
        start(call, new Intent("tel".equals(u.getScheme()) ? Intent.ACTION_DIAL : "mailto".equals(u.getScheme()) ? Intent.ACTION_SENDTO : Intent.ACTION_VIEW, u));
    }

    @PluginMethod
    public void del(PluginCall call) {
        Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_SUBJECT, call.getString("titel", "")).putExtra(Intent.EXTRA_TEXT, call.getString("url", ""));
        start(call, Intent.createChooser(i, null));
    }

    @PluginMethod
    public void indstillinger(PluginCall call) {
        start(call, new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getContext().getPackageName()));
    }

    private void start(PluginCall call, Intent i) {
        try {
            getActivity().startActivity(i);
            call.resolve();
        } catch (ActivityNotFoundException e) {
            call.reject("Telefonen har ingen app til det");
        }
    }
}
