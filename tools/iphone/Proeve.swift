// Rigtige fingertryk i Safari på en iPhone i Apples simulator: går historien videre, når telefonen låses?
import XCTest
import UIKit

final class Proeve: XCTestCase {
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    let hjem = XCUIApplication(bundleIdentifier: "com.apple.springboard")
    let app = XCUIApplication(bundleIdentifier: "com.apple.webapp")
    var navn = ""

    override func setUp() { continueAfterFailure = true }
    func sig(_ s: String) { print("TRIN \(navn): \(s)") }
    func sov(_ s: Double) { Thread.sleep(forTimeInterval: s) }
    func billede(_ n: String) {
        let d = XCUIScreen.main.screenshot().image.jpegData(compressionQuality: 0.6)
        try? d?.write(to: URL(fileURLWithPath: "/tmp/skud/\(navn)-\(n).jpg"))
    }
    func log(_ port: Int) -> [String] {
        let t = (try? String(contentsOfFile: "/tmp/skud/log-\(port).txt", encoding: .utf8)) ?? ""
        return t.split(separator: "\n").map(String.init)
    }
    func maerke(_ port: Int, _ t: String) {
        if let f = FileHandle(forWritingAtPath: "/tmp/skud/log-\(port).txt") {
            f.seekToEndOfFile(); f.write("{\"ur\":\(Int(Date().timeIntervalSince1970 * 1000)),\"h\":\"### \(t)\"}\n".data(using: .utf8)!); f.closeFile()
        }
    }
    @discardableResult func vent(_ sek: Double, _ hvad: String, _ f: () -> Bool) -> Bool {
        let t = Date()
        while Date().timeIntervalSince(t) < sek {
            if f() { sig("\(hvad) – efter \(Int(Date().timeIntervalSince(t))) s"); return true }
            sov(1)
        }
        sig("\(hvad) – KOM IKKE på \(Int(sek)) s"); return false
    }
    func trae(_ a: XCUIApplication, _ n: Int = 6000) { print("TRÆ \(navn)\n" + String(a.debugDescription.prefix(n)) + "\nTRÆ SLUT") }
    // Safaris egne tips lægger sig over siden første gang
    func lukTips(_ a: XCUIApplication) {
        for n in ["Close", "Dismiss", "Not Now", "Continue", "OK", "Got It"] {
            let b = a.buttons[n].firstMatch
            if b.exists && b.identifier != "StopButton" && b.isHittable { b.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap(); sig("lukkede et tip: \(n)"); sov(1.5) }
        }
    }
    // langsomme maskiner: giv hver side på hjemmeskærmen god tid, først mod højre og så tilbage
    func findIkon(_ i: XCUIElement) -> Bool {
        for runde in 0..<9 {
            let t = Date()
            while Date().timeIntervalSince(t) < 8 { if i.exists && i.isHittable { return true }; sov(1) }
            sig("ikke på side \(runde): " + hjem.icons.allElementsBoundByIndex.prefix(45).map { $0.label }.joined(separator: ", "))
            if runde < 3 { hjem.swipeLeft() } else { hjem.swipeRight() }
        }
        return false
    }
    func startFilm(_ a: XCUIApplication, _ port: Int) -> Bool {
        let k = a.webViews.descendants(matching: .any).matching(NSPredicate(format: "label BEGINSWITH 'Se filmen: Nuh'")).firstMatch
        guard k.waitForExistence(timeout: 60) else { sig("fandt ikke filmen"); billede("0-ingen-film"); trae(a); return false }
        sov(4)
        for forsoeg in 1...3 {
            let n = log(port).count
            sig("trykker på filmen, forsøg \(forsoeg), ramme \(k.frame)"); k.tap()
            if vent(120, "stemmen fortæller", { self.log(port).dropFirst(n).contains { $0.contains("\"h\":\"tid\"") && $0.contains("\"pause\":false") } }) { return true }
            billede("0-forsoeg-\(forsoeg)"); lukTips(a)
        }
        return false
    }
    // tryk på sideknappen, vent, væk telefonen, og gå tilbage
    func laas(_ a: XCUIApplication, _ port: Int, _ sek: Double) {
        sov(4); billede("1-film")
        maerke(port, "LÅST"); sig("låser"); XCUIDevice.shared.perform(NSSelectorFromString("pressLockButton"))
        sov(sek)
        maerke(port, "VÆKKES"); XCUIDevice.shared.press(.home); sov(2.5); billede("2-laaseskaerm"); sov(6); billede("2b-laaseskaerm")
        XCUIDevice.shared.press(.home); sov(2)
        a.activate(); maerke(port, "TILBAGE"); sov(6); billede("3-tilbage")
    }
    func iSafari(_ n: String, _ port: Int) {
        navn = n
        XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/nour/?sprog=da#historier")!)
        guard vent(120, "siden er åben", { self.log(port).contains { $0.contains("rullet frem") } }) else { billede("0-siden-aaben"); trae(safari); return }
        lukTips(safari)
        guard startFilm(safari, port) else { return }
        laas(safari, port, 50)
    }
    func test1NySafari() { iSafari("ny", 8102) }
    func test2RettelsenSafari() { iSafari("rettelsen", 8101) }

    // Læg Mit Nour på hjemmeskærmen, åbn den derfra, og prøv det samme
    func test3Hjemmeskaerm() {
        navn = "hjemmeskaerm"; let port = 8102; let foer = log(port).count
        XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/nour/?sprog=da&ny=1#app")!)
        vent(120, "siden er åben") { self.log(port).dropFirst(foer).contains { $0.contains("\"h\":\"åben\"") } || self.safari.webViews.staticTexts["Mit Nour på hjemmeskærmen"].exists }
        sov(5); lukTips(safari); billede("a-app-siden")
        var del = safari.buttons["Share"].firstMatch
        if !(del.exists && del.isHittable) {
            for n in ["More", "MoreMenuButton", "Page Menu", "PageFormatMenuButton", "More options"] {
                let b = safari.buttons[n].firstMatch
                if b.exists && b.isHittable { sig("åbner menuen \(n)"); b.tap(); sov(2.5); billede("b-menu"); break }
            }
            del = safari.buttons["Share"].firstMatch
            if !del.waitForExistence(timeout: 8) { sig("fandt ikke Del"); trae(safari, 14000); return }
        }
        del.tap(); sov(4); billede("c-del")
        let til = safari.descendants(matching: .any).matching(NSPredicate(format: "label == 'Add to Home Screen'")).firstMatch
        for i in 0..<6 where !(til.exists && til.isHittable) {
            let mere = safari.descendants(matching: .any).matching(NSPredicate(format: "label == 'View More'")).firstMatch
            if i == 1 && mere.exists && mere.isHittable { mere.tap() } else { safari.swipeUp() }
            sov(1.5)
        }
        guard til.exists && til.isHittable else { sig("fandt ikke Add to Home Screen"); billede("d-ingen-tilfoej"); trae(safari, 14000); return }
        til.tap(); sov(4); billede("d-tilfoej")
        let ja = safari.buttons["Add"].firstMatch
        guard ja.waitForExistence(timeout: 15) else { sig("fandt ikke Add"); trae(safari, 14000); return }
        vent(90, "Add kan trykkes") { ja.isEnabled }
        sov(1); billede("d2-ark"); ja.tap()
        vent(40, "arket er lukket") { !ja.exists }
        sov(6); billede("d3-efter"); XCUIDevice.shared.press(.home); sov(4)
        let ikon = hjem.icons["Mit Nour"].firstMatch
        let fundet = findIkon(ikon)
        billede("e-hjemmeskaerm")
        guard fundet else { sig("fandt ikke ikonet"); trae(hjem, 9000); return }
        let n = log(port).count
        ikon.tap()
        guard vent(120, "åben fra hjemmeskærmen", { self.log(port).dropFirst(n).contains { $0.contains("\"app\":true") } }) else { billede("f-aabnet"); trae(app); return }
        sov(5); billede("f-aabnet")
        // bundmenuen
        let h = app.webViews.links.matching(NSPredicate(format: "label CONTAINS 'Historier'")).firstMatch
        if h.waitForExistence(timeout: 20) { h.tap() } else { sig("fandt ikke menuen"); trae(app); return }
        vent(30, "historierne er fremme") { self.log(port).dropFirst(n).contains { $0.contains("rullet frem") } }
        guard startFilm(app, port) else { return }
        laas(app, port, 50)
        // luk helt, og åbn igen: er der stadig lyd? (Apples fejl i 26.0 og 26.1)
        let m = log(port).count
        app.terminate(); sov(2); XCUIDevice.shared.press(.home); sov(3)
        guard findIkon(ikon) else { sig("fandt ikke ikonet igen"); billede("g-hjem"); return }
        ikon.tap()
        vent(60, "åben igen") { self.log(port).dropFirst(m).contains { $0.contains("\"h\":\"åben\"") } }
        sov(5); billede("g-aaben-igen")
        let h2 = app.webViews.links.matching(NSPredicate(format: "label CONTAINS 'Historier'")).firstMatch
        if h2.waitForExistence(timeout: 20) { h2.tap() }
        if startFilm(app, port) { sov(8); billede("h-film-igen"); sig("lyd også efter genåbning") }
    }
}

// Hvilke billedformater viser låseskærmen?
final class Billeder: XCTestCase {
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    override func setUp() { continueAfterFailure = true }
    func billede(_ n: String) {
        let d = XCUIScreen.main.screenshot().image.jpegData(compressionQuality: 0.6)
        try? d?.write(to: URL(fileURLWithPath: "/tmp/skud/\(n).jpg"))
    }
    func testBilleder() {
        for b in ["png", "webp1", "jpeg", "jpegdata", "webp"] {
            XCUIDevice.shared.system.open(URL(string: "http://localhost:8102/tools/billede/art.html?b=\(b)")!)
            let k = safari.webViews.buttons["Start prøven"].firstMatch
            guard k.waitForExistence(timeout: 60) else { print("TRIN \(b): ingen knap"); billede("\(b)-0"); continue }
            Thread.sleep(forTimeInterval: 5)
            k.tap(); Thread.sleep(forTimeInterval: 8); billede("\(b)-1")
            XCUIDevice.shared.perform(NSSelectorFromString("pressLockButton")); Thread.sleep(forTimeInterval: 8)
            XCUIDevice.shared.press(.home); Thread.sleep(forTimeInterval: 7); billede("\(b)-2")
            XCUIDevice.shared.press(.home); Thread.sleep(forTimeInterval: 2); safari.activate(); Thread.sleep(forTimeInterval: 2)
            print("TRIN \(b): færdig")
        }
    }
}
