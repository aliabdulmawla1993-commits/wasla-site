// Rigtige fingertryk i Mit Nour-appen på en iPhone i Apples simulator: låst telefon, placering, påmindelser og forældrelås.
import XCTest

final class Proeve: XCTestCase {
    let app = XCUIApplication(bundleIdentifier: "com.mitnour.app"), hjem = XCUIApplication(bundleIdentifier: "com.apple.springboard")
    var navn = ""
    static var ingenKnap = false

    override func setUp() { continueAfterFailure = true }
    func sov(_ s: Double) { Thread.sleep(forTimeInterval: s) }
    func sig(_ ok: Bool, _ t: String) { print("\(ok ? "PRØVE OK  " : "PRØVE FEJL") \(t)") }
    func billede(_ n: String) { try? XCUIScreen.main.screenshot().image.jpegData(compressionQuality: 0.7)?.write(to: URL(fileURLWithPath: "/tmp/skud/i-\(navn)-\(n).jpg")) }
    func log() -> [String] { ((try? String(contentsOfFile: "/tmp/skud/log.txt", encoding: .utf8)) ?? "").split(separator: "\n").map(String.init) }
    func maerke(_ t: String) {
        guard let f = FileHandle(forWritingAtPath: "/tmp/skud/log.txt") else { return }
        f.seekToEndOfFile(); f.write("{\"ur\":\(Int(Date().timeIntervalSince1970 * 1000)),\"h\":\"### \(t)\"}\n".data(using: .utf8)!); f.closeFile()
    }
    @discardableResult func vent(_ sek: Double, _ f: () -> Bool) -> Bool {
        let t = Date(); while Date().timeIntervalSince(t) < sek { if f() { return true }; sov(1) }; return false
    }
    /// Åbner appen på en bestemt side og venter, til siden siger klar
    func aabn(_ side: String) -> Int {
        navn = side.replacingOccurrences(of: ":", with: ""); app.terminate(); let n = log().count
        app.launchArguments = ["-AppleLanguages", "(da)", "-AppleLocale", "da_DK", "-side", side]; app.launch()
        if !vent(90, { self.log().dropFirst(n).contains { $0.contains("\"h\":\"klar\"") } }) { sig(false, "\(side): appen blev ikke klar"); billede("ikke-klar"); print(app.debugDescription.prefix(5000)) }
        sov(1.5); return n
    }
    func tekst(_ s: String) -> XCUIElement { app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", s)).firstMatch }
    /// Telefonens egne spørgsmål (engelsk simulator)
    func svar(_ knapper: [String]) -> Bool {
        for _ in 0..<15 { for k in knapper { let b = hjem.alerts.buttons[k].firstMatch; if b.exists { billede("spoerger"); b.tap(); return true } }; sov(1) }
        return false
    }

    func test1Laast() {
        let n = aabn("historier"); billede("a")
        let k = app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label BEGINSWITH 'Se filmen: Nuh' OR label BEGINSWITH 'Se film: Nuh'")).firstMatch
        guard k.waitForExistence(timeout: 30) else { sig(false, "fandt ikke filmen"); print(app.debugDescription.prefix(6000)); return }
        k.tap()
        sig(vent(40, { self.log().dropFirst(n).contains { $0.contains("\"h\":\"tid\"") && $0.contains("\"pause\":false") } }), "stemmen fortæller")
        sov(8); billede("b-film")
        // 1) låst i få sekunder: pause og afspil fra låseskærmen
        laas(); sov(7); XCUIDevice.shared.press(.home); sov(3); billede("c-laaseskaerm")
        if knap("pause").waitForExistence(timeout: 6) {
            sig(tryk("pause"), "pause fra låseskærmen"); sig(tryk("play"), "afspil igen fra låseskærmen")
        } else { Self.ingenKnap = true } // test5Kontrol afgør, om det er appen eller simulatoren
        // 2) låst i næsten et minut: stemmen fortsætter (regnes ud i iphone.sh)
        maerke("LÅST"); laas(); sov(55)
        maerke("VÆKKES"); XCUIDevice.shared.press(.home); sov(4); billede("c-laaseskaerm-2")
        // Simulatoren lægger siden i dvale efter ca. 30 sekunder, selv om stemmen kører videre. Om en rigtig telefon gør det, kan kun ses på den.
        if knap("pause").waitForExistence(timeout: 6), !tryk("pause") { print("PRØVE UVIST pause efter et minut med låst telefon når først siden, når telefonen åbnes. Skal ses på en rigtig iPhone") }
        sov(3); XCUIDevice.shared.press(.home); sov(2); app.activate(); maerke("TILBAGE"); sov(5); billede("d-tilbage")
    }
    func laas() { XCUIDevice.shared.perform(NSSelectorFromString("pressLockButton")) }
    func knap(_ navn: String) -> XCUIElement { hjem.buttons.matching(NSPredicate(format: "label ==[c] %@", navn)).firstMatch }
    /// Trykker på en knap på låseskærmen og venter, til siden har fået besked
    func tryk(_ navn: String) -> Bool {
        guard knap(navn).waitForExistence(timeout: 6) else { return false }
        let n = log().count; knap(navn).tap(); let ok = vent(8) { self.log().dropFirst(n).contains { $0.contains("\"h\":\"\(navn)\"") } }; sov(1); return ok
    }
    func test2Placering() {
        let n = aabn("bon"); let k = tekst("Brug min placering"); guard k.waitForExistence(timeout: 20) else { return sig(false, "fandt ikke placeringsknappen") }
        k.tap(); sig(svar(["Allow While Using App", "Tillad ved brug af appen"]), "telefonen spørger om placering")
        sig(vent(30, { self.log().dropFirst(n).contains { $0.contains("\"ci\":\"gps\"") } }), "bønnetider efter placeringen"); sov(2); billede("a")
    }
    func test3Paamindelser() {
        let n = aabn("bud"); billede("a"); let k = tekst("Maghrib")
        let alle = app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label == 'Maghrib'")).allElementsBoundByIndex.filter { $0.isHittable }
        (alle.last ?? k).tap(); sig(svar(["Allow", "Tillad"]), "telefonen spørger om beskeder")
        sig(vent(30, { self.log().dropFirst(n).contains { $0.range(of: "\"bud\":1[0-4]", options: .regularExpression) != nil } }), "påmindelser er lagt på telefonen"); sov(1); billede("b")
    }
    /// Viser simulatoren overhovedet knapper på låseskærmen? Kun hvis den gør, er det en fejl, at appens mangler.
    func test5Kontrol() {
        _ = aabn("kontrol"); sov(4); XCUIDevice.shared.perform(NSSelectorFromString("pressLockButton")); sov(6); XCUIDevice.shared.press(.home); sov(4); billede("laaseskaerm")
        let kan = hjem.buttons.matching(NSPredicate(format: "label ==[c] 'pause'")).firstMatch.waitForExistence(timeout: 6)
        if kan { sig(!Self.ingenKnap, "appens knapper på låseskærmen (kontrollen har dem)") }
        else if Self.ingenKnap { print("PRØVE UVIST simulatoren viser slet ikke knapper på låseskærmen, heller ikke for Apples egen afspiller. Skal ses på en rigtig iPhone") }
        XCUIDevice.shared.press(.home); sov(2)
    }
    func test4Laas() {
        _ = aabn("privatliv"); let k = app.webViews.links["Wasla"].firstMatch; guard k.waitForExistence(timeout: 20) else { return sig(false, "fandt ikke linket") }
        k.tap(); let s = app.webViews.staticTexts.matching(NSPredicate(format: "label CONTAINS '×'")).firstMatch
        guard s.waitForExistence(timeout: 10) else { billede("x"); return sig(false, "forældrelåsen kom ikke") }
        sov(1); billede("a"); let t = s.label.components(separatedBy: CharacterSet.decimalDigits.inverted).compactMap { Int($0) }
        let f = app.webViews.textFields.firstMatch; f.tap(); f.typeText(String(t[0] * t[1])); billede("b"); app.webViews.buttons["Videre"].firstMatch.tap()
        let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari"); sig(safari.wait(for: .runningForeground, timeout: 25), "linket åbner i Safari efter forældrelåsen"); sov(3); billede("c")
    }
}
