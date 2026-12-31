// Rigtige fingertræk i Safari på en iPhone og en iPad i Apples simulator: de fem nye spil på mitnour.com
import XCTest
import UIKit

final class Proeve: XCTestCase {
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    override func setUp() { continueAfterFailure = true }
    func sov(_ s: Double) { Thread.sleep(forTimeInterval: s) }
    func billede(_ n: String) {
        let d = XCUIScreen.main.screenshot().image.jpegData(compressionQuality: 0.6)
        try? d?.write(to: URL(fileURLWithPath: "/tmp/skud/\(n).jpg"))
    }
    func P(_ ok: Bool, _ s: String) { print("\(ok ? "PRØVE OK  " : "PRØVE FEJL") \(s)") }
    func lukTips() {
        for n in (UIDevice.current.userInterfaceIdiom == .pad ? ["Not Now", "Got It"] : ["Close", "Dismiss", "Not Now", "Continue", "OK", "Got It"]) {
            let b = safari.buttons[n].firstMatch
            if b.exists && b.identifier != "StopButton" && b.isHittable { b.tap(); sov(1.5) }
        }
    }
    func med(_ t: String) -> XCUIElement { safari.webViews.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", t)).firstMatch }
    func knapper(_ t: String) -> [XCUIElement] { safari.webViews.buttons.matching(NSPredicate(format: "label == %@", t)).allElementsBoundByIndex }
    func pkt(_ x: CGFloat, _ y: CGFloat) -> XCUICoordinate { safari.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: x - safari.frame.minX, dy: y - safari.frame.minY)) }
    func midt(_ e: XCUIElement) -> XCUICoordinate { pkt(e.frame.midX, e.frame.midY) }
    func traek(_ a: XCUICoordinate, _ b: XCUICoordinate) { a.press(forDuration: 0.05, thenDragTo: b, withVelocity: 500, thenHoldForDuration: 0.1); sov(0.8) }
    func aabn(_ id: String, _ navn: String) -> Bool {
        if UIDevice.current.userInterfaceIdiom == .pad { safari.activate(); sov(3); for n in ["Luk"] { let b = safari.webViews.buttons[n].firstMatch; if b.exists && b.isHittable { b.tap(); sov(2) } }; for _ in 0..<4 { safari.swipeDown(velocity: 1500) } }
        else { XCUIDevice.shared.system.open(URL(string: "https://mitnour.com/?sprog=da&t=\(id)\(Int(Date().timeIntervalSince1970))#leg")!) }
        let k = safari.webViews.buttons.matching(NSPredicate(format: "label CONTAINS %@", navn)).firstMatch
        guard k.waitForExistence(timeout: 90) else { P(false, "\(navn): kortet kom ikke"); billede("\(id)-0"); return false }
        sov(4); if UIDevice.current.userInterfaceIdiom != .pad { lukTips() }
        for _ in 0..<12 { if k.isHittable && k.frame.midY < safari.frame.height * 0.8 { break }; safari.swipeUp(velocity: 700); sov(1) }
        for i in 0..<4 { if k.waitForExistence(timeout: 25) { break }; billede("\(id)-vaek\(i)"); print("PRØVE NOTE \(navn): kortet forsvandt, \(i)"); if i == 3 { print(String(safari.debugDescription.prefix(3500))); return false }; safari.swipeDown(); sov(2) }
        k.tap(); sov(3)
        for n in ["Start"] { let b = safari.webViews.buttons.matching(NSPredicate(format: "label ENDSWITH %@", n)).firstMatch; if id != "dhikr" && b.exists && b.isHittable { b.tap(); sov(3) } }
        return true
    }
    func test1Lygte() {
        guard aabn("hoer", "Hør og find") else { return }
        let t = med("Flyt lygten"); guard t.waitForExistence(timeout: 15) else { P(false, "lygten åbnede ikke"); billede("hoer-0"); return }
        let W = safari.frame.width, top = med("Hør igen").frame.maxY + 14
        let hoej = min(max(safari.frame.height * 0.42, 230), 600)
        billede("hoer-1")
        traek(pkt(W * 0.3, top + hoej * 0.25), pkt(W * 0.7, top + hoej * 0.7)); billede("hoer-2")
        var ok = false
        for r in 0..<5 where !ok { for (x, y) in [(0.3, 0.25), (0.7, 0.25), (0.3, 0.72), (0.7, 0.72)] {
            for _ in 0..<2 { pkt(W * x, top + hoej * y).tap(); sov(0.4) }
            if !med("⭐ 0").exists { ok = true; billede("hoer-3"); break } }
            if r == 4 { billede("hoer-3") }; sov(2.5) }
        P(ok, "Hør og find: lygten og et rigtigt svar")
    }
    func test2Puslespil() {
        guard aabn("hvilken", "Hvilken historie") else { return }
        guard med("Læg brikkerne").waitForExistence(timeout: 20) else { P(false, "puslespillet åbnede ikke"); billede("hvilken-0"); return }
        billede("hvilken-1"); var n = 0
        let c = knapper("Brik").map { midt($0) }
        ude: for _ in 0..<5 { for a in 0..<c.count { for b in (a + 1)..<c.count {
            if med("Hvilken historie er det").exists { break ude }
            traek(c[a], c[b]); n += 1; if n == 1 { billede("hvilken-2") } } } }
        sov(1.5); billede("hvilken-3"); P(med("Hvilken historie er det").exists, "Hvilken historie: puslespillet samlet med fingeren (\(n) træk, \(c.count) brikker)")
    }
    func test3Streg() {
        guard aabn("duaer", "Find duaen") else { return }
        guard med("Træk en streg").waitForExistence(timeout: 20) else { P(false, "Find duaen åbnede ikke"); billede("duaer-0"); return }
        let alle = ["Før man spiser", "Efter man har spist", "Før man sover", "Når man vågner", "Når man går hjemmefra", "For at lære mere", "Når man nyser", "Når man hilser", "Før toilettet", "For mor og far", "Det gode i begge liv", "Når man er bange", "Når noget er svært"]
        billede("duaer-1")
        let sit = safari.webViews.buttons.allElementsBoundByIndex.filter { e in e.frame.midX < safari.frame.width * 0.4 && e.frame.width > 60 && e.frame.height > 60 && e.frame.minY > 0 }
        print("SITUATIONER", sit.map { $0.label }, alle.count)
        let hoer = knapper("Hør"); print("DUAER", hoer.count)
        ude: for runde in 0..<1 { for s in sit { for (i, d) in hoer.enumerated() {
            if med("Næste").exists { break ude }
            if max(d.frame.maxY, s.frame.maxY) > safari.frame.height * 0.9 { pkt(safari.frame.width * 0.75, safari.frame.height * 0.7).press(forDuration: 0.05, thenDragTo: pkt(safari.frame.width * 0.75, safari.frame.height * 0.45)); sov(1) }
            if min(d.frame.minY - 60, s.frame.minY) < 60 { pkt(safari.frame.width * 0.75, safari.frame.height * 0.45).press(forDuration: 0.05, thenDragTo: pkt(safari.frame.width * 0.75, safari.frame.height * 0.7)); sov(1) }
            let fra = s.frame, til = d.frame
            traek(midt(s), pkt(til.midX, til.minY - 24)); print("DUAER runde \(runde) \(s.label) -> \(i) fra \(fra) til \(til) kan trykkes: \(s.isEnabled)")
            if runde == 0 && i == 0 { billede("duaer-1\(s.label.prefix(12).replacingOccurrences(of: " ", with: ""))") } } } }
        sov(1); billede("duaer-2"); P(med("Næste").exists, "Find duaen: tre streger trukket med fingeren")
    }
    func test4Familie() {
        guard aabn("familie", "Familiequiz") else { return }
        for n in ["Begynd", "Start"] { let b = safari.webViews.buttons.matching(NSPredicate(format: "label CONTAINS %@", n)).firstMatch; if b.exists { b.tap(); sov(2) } }
        guard med("Træk svaret").waitForExistence(timeout: 20) else { P(false, "Familiequiz åbnede ikke"); billede("familie-0"); print(String(safari.debugDescription.prefix(5000))); return }
        billede("familie-1"); let m = med("Din tur"); var ok = false
        for l in knapper("Læs højt") where l.frame.minY > med("Træk svaret").frame.maxY + 60 {
            traek(pkt(l.frame.minX - 120, l.frame.midY), pkt(safari.frame.width * 0.7, m.frame.midY)); if med("Næste").exists { ok = true; break } }
        sov(1); billede("familie-2"); P(ok, "Familiequiz: svaret trukket til lanternen")
    }
    func test5Vend() {
        guard aabn("vend", "Vendespil") else { return }
        for n in ["Begynd", "Start"] { let b = safari.webViews.buttons.matching(NSPredicate(format: "label CONTAINS %@", n)).firstMatch; if b.exists { b.tap(); sov(2) } }
        guard med("Læg et kort").waitForExistence(timeout: 20) else { P(false, "Vendespil åbnede ikke"); billede("vend-0"); return }
        let k = knapper("Vend kortet"), c = k.map { midt($0) }; let n0 = c.count; var par = false, t = 0
        ude: for b in 1..<n0 { traek(c[0], c[b]); t += 1; sov(0.6); if t == 1 { billede("vend-1") }; sov(1.9); if knapper("Vend kortet").count < n0 { par = true; break ude } }
        sov(1); billede("vend-2"); P(par, "Vendespil: et par fundet med kort på kort (\(t) træk, \(n0) kort)")
    }
    func test6Dhikr() {
        guard aabn("dhikr", "Fra is til forår") else { return }
        sov(6); billede("dhikr-1")
        let g = safari.webViews.buttons.matching(NSPredicate(format: "label CONTAINS 'Begynd' OR label CONTAINS 'Start'")).firstMatch
        P(g.waitForExistence(timeout: 30), "Dhikr: spillet åbner"); if g.exists { g.tap(); sov(3) }
        for _ in 0..<3 { pkt(safari.frame.midX, safari.frame.height * 0.6).tap(); sov(2.5) }
        billede("dhikr-2")
    }
}
