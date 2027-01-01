package com.mitnour.app;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

/** Viser Mit Nour. Alt indhold ligger i appen. */
public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(NourPlugin.class);
        super.onCreate(savedInstanceState);
        // Er telefonens indbyggede browser ældre end minWebViewVersion i capacitor.config.json, kan filmene ikke vises. Så siger appen, hvordan den bliver opdateret
        if (getBridge() != null && !getBridge().isMinimumWebViewInstalled()) getBridge().getWebView().loadUrl(getBridge().getLocalUrl() + "/app/gammel.html");
        // Tilbage lukker en åben film eller går én side tilbage. På den første side lægges appen væk uden at lukke, så en fortælling fortsætter.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView web = getBridge() == null ? null : getBridge().getWebView();
                if (web != null && web.canGoBack()) web.goBack();
                else moveTaskToBack(true);
            }
        });
        // Siden ligger mellem telefonens bjælker, så ur og hak aldrig dækker knapperne
        View all = findViewById(android.R.id.content);
        all.setBackgroundColor(0xFF0D1433);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        // På Android 14 og ældre er telefonens egne bjælker ellers grå og sorte. Nyere telefoner gør dem selv gennemsigtige
        if (Build.VERSION.SDK_INT < 35) gennemsigtigeBjaelker(getWindow());
        ViewCompat.setOnApplyWindowInsetsListener(all, (v, w) -> {
            Insets i = w.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), all);
        bars.setAppearanceLightStatusBars(false); // hvid skrift på mørk bund
        bars.setAppearanceLightNavigationBars(false);
    }

    @SuppressWarnings("deprecation")
    private static void gennemsigtigeBjaelker(Window w) {
        w.setStatusBarColor(Color.TRANSPARENT);
        w.setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 29) w.setNavigationBarContrastEnforced(false);
    }
}
