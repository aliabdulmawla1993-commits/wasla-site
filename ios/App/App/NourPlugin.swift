import AVFoundation
import Capacitor
import CoreLocation
#if DEBUG
import MediaPlayer
#endif
import UIKit
import WebKit

/// Viser Mit Nour. Alt indhold ligger i appen.
final class NourController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(NourPlugin())
        // Fortællingen skal kunne høres med låst skærm, og også når telefonen er sat på lydløs
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default)
        // Et strejf fra kanten må ikke lukke et spil, hvor man trækker med fingeren
        webView?.allowsBackForwardNavigationGestures = false
        webView?.allowsLinkPreview = false
        webView?.scrollView.bounces = false
        #if DEBUG
        // Prøverne på simulatoren (proev/iphone) åbner en bestemt side: -side film:2
        if let side = UserDefaults.standard.string(forKey: "side"), side.range(of: "^[a-z]+(:[0-9]+)?$", options: .regularExpression) != nil {
            let js = "window.NOUR_SIDE='\(side)';document.addEventListener('DOMContentLoaded',function(){var s=document.createElement('script');s.src='/app/spion.js';document.body.append(s)})"
            webView?.configuration.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true))
            if side == "kontrol" { Self.kontrol() }
        }
        #endif
    }

    #if DEBUG
    /// Kontrol til prøven: lyd og låseskærm på Apples egen måde, uden om siden. Ses den heller ikke, viser simulatoren slet ikke knapperne.
    private static var spiller: AVAudioPlayer?
    private static func kontrol() {
        guard let fil = Bundle.main.url(forResource: "historie-nuh-0", withExtension: "mp3", subdirectory: "public/cases/nour-lyd") else { return }
        try? AVAudioSession.sharedInstance().setActive(true)
        spiller = try? AVAudioPlayer(contentsOf: fil)
        spiller?.numberOfLoops = -1
        spiller?.play()
        let knapper = MPRemoteCommandCenter.shared()
        knapper.playCommand.addTarget { _ in Self.spiller?.play(); return .success }
        knapper.pauseCommand.addTarget { _ in Self.spiller?.pause(); return .success }
        MPNowPlayingInfoCenter.default().nowPlayingInfo = [MPMediaItemPropertyTitle: "Kontrol", MPMediaItemPropertyPlaybackDuration: 600, MPNowPlayingInfoPropertyPlaybackRate: 1]
    }
    #endif
}

/// Broen mellem siden og telefonen. Kaldes kun fra app/nour-app.js.
@objc(NourPlugin)
final class NourPlugin: CAPPlugin, CAPBridgedPlugin, CLLocationManagerDelegate {
    let identifier = "NourPlugin"
    let jsName = "Nour"
    let pluginMethods: [CAPPluginMethod] = ["skaerm", "stedLov", "sted", "aabn", "del", "indstillinger", "log"].map {
        CAPPluginMethod(name: $0, returnType: CAPPluginReturnPromise)
    }
    private var places: CLLocationManager?
    private var waiting: [CAPPluginCall] = []

    override func load() {
        DispatchQueue.main.async {
            let m = CLLocationManager()
            m.delegate = self
            m.desiredAccuracy = kCLLocationAccuracyReduced // kun omtrentligt
            self.places = m
        }
    }

    /// Skærmen holdes tændt, mens der bliver fortalt.
    @objc func skaerm(_ call: CAPPluginCall) {
        let on = call.getBool("taendt", false)
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = on
            call.resolve()
        }
    }

    // MARK: - Omtrentlig placering til bønnetider og Qibla. Bliver på telefonen

    @objc func stedLov(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            switch self.places?.authorizationStatus {
            case .authorizedAlways, .authorizedWhenInUse: call.resolve(["lov": "granted"])
            case .denied, .restricted: call.resolve(["lov": "denied"])
            default: call.resolve(["lov": "prompt"])
            }
        }
    }

    @objc func sted(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let places = self.places else { return call.reject("Placeringen blev ikke fundet", "TID") }
            self.waiting.append(call)
            if self.waiting.count > 1 { return } // telefonen er allerede i gang
            switch places.authorizationStatus {
            case .notDetermined: places.requestWhenInUseAuthorization()
            case .denied, .restricted: self.answer(nil, code: "NEJ")
            default: places.requestLocation()
            }
        }
    }

    private func answer(_ place: CLLocation?, code: String = "TID") {
        let calls = waiting
        waiting = []
        for call in calls {
            if let c = place?.coordinate { call.resolve(["la": c.latitude, "lo": c.longitude, "n": place?.horizontalAccuracy ?? 3000]) }
            else { call.reject("Placeringen blev ikke fundet", code) }
        }
    }

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        guard !waiting.isEmpty else { return }
        switch manager.authorizationStatus {
        case .notDetermined: break
        case .denied, .restricted: answer(nil, code: "NEJ")
        default: manager.requestLocation()
        }
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) { answer(locations.last) }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) { answer(manager.location) }

    // MARK: - Ud af appen: kun efter forældrelåsen

    @objc func aabn(_ call: CAPPluginCall) {
        guard let url = URL(string: call.getString("url") ?? ""), ["https", "tel", "mailto"].contains(url.scheme ?? "") else { return call.reject("Adressen er ikke gyldig") }
        DispatchQueue.main.async { UIApplication.shared.open(url) { $0 ? call.resolve() : call.reject("Telefonen har ingen app til det") } }
    }

    @objc func del(_ call: CAPPluginCall) {
        guard let url = URL(string: call.getString("url") ?? "") else { return call.reject("Adressen er ikke gyldig") }
        DispatchQueue.main.async {
            guard let vc = self.bridge?.viewController else { return call.reject("Kan ikke dele lige nu") }
            let sheet = UIActivityViewController(activityItems: [url], applicationActivities: nil)
            sheet.popoverPresentationController?.sourceView = vc.view // iPad
            sheet.popoverPresentationController?.sourceRect = CGRect(x: vc.view.bounds.midX, y: vc.view.bounds.midY, width: 1, height: 1)
            vc.present(sheet, animated: true) { call.resolve() }
        }
    }

    @objc func indstillinger(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let url = URL(string: UIApplication.openNotificationSettingsURLString) else { return call.reject("Kan ikke åbnes") }
            UIApplication.shared.open(url) { _ in call.resolve() }
        }
    }

    /// Kun til prøverne på simulatoren (proev/iphone). Gør ingenting i den app, der udgives.
    @objc func log(_ call: CAPPluginCall) {
        #if DEBUG
        let line = (call.getString("t") ?? "") + "\n", file = URL(fileURLWithPath: "/tmp/skud/log.txt")
        if let h = try? FileHandle(forWritingTo: file) {
            _ = try? h.seekToEnd()
            try? h.write(contentsOf: Data(line.utf8))
            try? h.close()
        }
        #endif
        call.resolve()
    }
}
