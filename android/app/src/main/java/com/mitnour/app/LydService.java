package com.mitnour.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.drawable.Icon;
import android.media.AudioManager;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import androidx.core.app.ServiceCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.function.Consumer;

/**
 * Holder fortællingen i gang, når skærmen er slukket, og viser titel, billede og knapper på låseskærmen.
 * Selve lyden afspilles af siden. Tjenesten kører kun, mens der bliver fortalt, og højst 10 minutter efter en pause.
 */
public class LydService extends Service {

    private static final String KANAL = "fortaelling";
    private static final int NR = 71;
    private static final long PAUSE_MS = 10 * 60_000L;

    /** Modtager tryk på låseskærmen: play, pause, nexttrack, previoustrack. */
    static Consumer<String> knap = (k) -> {};

    private static String titel = "", under = "", billede = "", hentet = "";
    private static List<String> knapper = new ArrayList<>();
    private static boolean spiller, starter;
    private static long tid, laengde;
    private static float fart = 1;
    private static LydService nu;

    private final Handler ur = new Handler(Looper.getMainLooper());
    private final Runnable luk = this::stopHelt;
    private MediaSession session;
    private PowerManager.WakeLock vaagen;
    private Bitmap foto;

    /** Bliver hovedtelefonerne taget fra, holder fortællingen pause. Ellers ville den fortsætte højt i rummet. */
    private final BroadcastReceiver hovedtelefoner = new BroadcastReceiver() {
        @Override
        public void onReceive(Context c, Intent i) {
            if (spiller) knap.accept("pause");
        }
    };

    static void opdater(Context c, JSObject d) {
        new Handler(Looper.getMainLooper()).post(() -> {
            titel = d.getString("titel", "");
            under = d.getString("under", "");
            billede = d.getString("billede", "");
            knapper = Arrays.asList(d.getString("knapper", "").split(","));
            spiller = Boolean.TRUE.equals(d.getBool("spiller"));
            tid = (long) (d.optDouble("tid", 0) * 1000);
            laengde = (long) (d.optDouble("laengde", 0) * 1000);
            fart = (float) d.optDouble("fart", 1);
            if (nu != null) nu.vis();
            else if (spiller && !starter) {
                try {
                    starter = true;
                    c.startForegroundService(new Intent(c, LydService.class));
                } catch (Exception e) {
                    starter = false; // appen ligger i baggrunden: så fortsætter fortællingen uden låseskærm
                }
            }
        });
    }

    static void slut() {
        new Handler(Looper.getMainLooper()).post(() -> {
            spiller = false;
            titel = "";
            if (nu != null) nu.stopHelt(); // er tjenesten ved at starte, lukker den selv i onStartCommand
        });
    }

    @Override
    public void onCreate() {
        super.onCreate();
        nu = this;
        starter = false;
        NotificationChannel k = new NotificationChannel(KANAL, "Mit Nour", NotificationManager.IMPORTANCE_LOW);
        k.setShowBadge(false);
        getSystemService(NotificationManager.class).createNotificationChannel(k);
        vaagen = getSystemService(PowerManager.class).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "mitnour:fortaelling");
        vaagen.setReferenceCounted(false);
        ContextCompat.registerReceiver(this, hovedtelefoner, new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY), ContextCompat.RECEIVER_NOT_EXPORTED);
        session = new MediaSession(this, "Mit Nour");
        session.setCallback(new MediaSession.Callback() {
            @Override
            public void onPlay() {
                knap.accept("play");
            }

            @Override
            public void onPause() {
                knap.accept("pause");
            }

            @Override
            public void onStop() {
                knap.accept("pause");
            }

            @Override
            public void onSkipToNext() {
                knap.accept("nexttrack");
            }

            @Override
            public void onSkipToPrevious() {
                knap.accept("previoustrack");
            }
        });
    }

    @Override
    public int onStartCommand(Intent i, int flags, int id) {
        vis();
        if (titel.isEmpty()) stopHelt();
        else if (i != null && i.getAction() != null) knap.accept(i.getAction());
        return START_NOT_STICKY;
    }

    private void vis() {
        if (!billede.equals(hentet)) {
            hentet = billede;
            foto = null;
            if (billede.startsWith("/nour/") && !billede.contains("..")) try (InputStream in = getAssets().open("public" + billede)) {
                BitmapFactory.Options o = new BitmapFactory.Options();
                o.inSampleSize = 2;
                foto = BitmapFactory.decodeStream(in, null, o);
            } catch (Exception e) {
                // så vises kun titlen
            }
        }
        MediaMetadata.Builder m = new MediaMetadata.Builder().putString(MediaMetadata.METADATA_KEY_TITLE, titel).putString(MediaMetadata.METADATA_KEY_ARTIST, under);
        if (laengde > 0) m.putLong(MediaMetadata.METADATA_KEY_DURATION, laengde);
        if (foto != null) m.putBitmap(MediaMetadata.METADATA_KEY_ART, foto);
        session.setMetadata(m.build());
        boolean frem = knapper.contains("nexttrack"), tilbage = knapper.contains("previoustrack");
        // begge dele er altid med: ellers bliver et tryk fra et headset kastet væk, hvis telefonen et øjeblik tror noget andet om lyden end siden
        long kan = PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_STOP | (frem ? PlaybackState.ACTION_SKIP_TO_NEXT : 0) | (tilbage ? PlaybackState.ACTION_SKIP_TO_PREVIOUS : 0);
        session.setPlaybackState(new PlaybackState.Builder().setActions(kan).setState(spiller ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, tid, spiller ? fart : 0).build());
        session.setActive(true);

        Notification.Builder n = new Notification.Builder(this, KANAL)
            .setSmallIcon(R.drawable.ic_maane)
            .setContentTitle(titel)
            .setContentText(under)
            .setLargeIcon(foto)
            .setColor(0xFF0D1433)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setCategory(Notification.CATEGORY_TRANSPORT)
            .setOngoing(spiller)
            .setShowWhen(false)
            .setContentIntent(PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_IMMUTABLE));
        List<Integer> vis = new ArrayList<>();
        if (tilbage) {
            vis.add(vis.size());
            n.addAction(handling("previoustrack", android.R.drawable.ic_media_previous, "Tilbage"));
        }
        vis.add(vis.size());
        n.addAction(spiller ? handling("pause", android.R.drawable.ic_media_pause, "Pause") : handling("play", android.R.drawable.ic_media_play, "Afspil"));
        if (frem) {
            vis.add(vis.size());
            n.addAction(handling("nexttrack", android.R.drawable.ic_media_next, "Næste"));
        }
        n.setStyle(new Notification.MediaStyle().setMediaSession(session.getSessionToken()).setShowActionsInCompactView(vis.stream().mapToInt(Integer::intValue).toArray()));
        ServiceCompat.startForeground(this, NR, n.build(), ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);

        ur.removeCallbacks(luk);
        if (spiller) vaagen.acquire(3 * 60 * 60_000L);
        else {
            if (vaagen.isHeld()) vaagen.release();
            ur.postDelayed(luk, PAUSE_MS);
        }
    }

    private Notification.Action handling(String k, int ikon, String navn) {
        PendingIntent p = PendingIntent.getService(this, k.hashCode(), new Intent(this, LydService.class).setAction(k), PendingIntent.FLAG_IMMUTABLE);
        return new Notification.Action.Builder(Icon.createWithResource(this, ikon), navn, p).build();
    }

    private void stopHelt() {
        ur.removeCallbacks(luk);
        ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE);
        stopSelf();
    }

    @Override
    public void onTaskRemoved(Intent i) {
        stopHelt(); // appen er swipet væk
    }

    @Override
    public void onDestroy() {
        ur.removeCallbacks(luk);
        unregisterReceiver(hovedtelefoner);
        if (vaagen.isHeld()) vaagen.release();
        session.release();
        hentet = "";
        nu = null;
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent i) {
        return null;
    }
}
