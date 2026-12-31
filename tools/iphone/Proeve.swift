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
        for n in ["Close", "Dismiss", "Not Now", "Continue", "OK", "Got It", "Luk", "Ikke nu", "Fortsæt"] {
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
    func siden(_ hvad: String) {
        let e = app.webViews.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'SPION'")).firstMatch
        sig("\(hvad): " + (e.waitForExistence(timeout: 20) ? e.label : "siden svarer ikke"))
    }
    func startFilm(_ a: XCUIApplication, _ port: Int, _ gange: Int = 3) -> Bool {
        let k = a.webViews.descendants(matching: .any).matching(NSPredicate(format: "label BEGINSWITH 'Se filmen: Nuh' OR label BEGINSWITH 'Se film: Nuh'")).firstMatch
        guard k.waitForExistence(timeout: 60) else { sig("fandt ikke filmen"); billede("0-ingen-film"); trae(a); return false }
        sov(4)
        for forsoeg in 1...gange {
            let n = log(port).count
            sig("trykker på filmen, forsøg \(forsoeg), ramme \(k.frame)"); k.tap()
            if vent(120, "stemmen fortæller", { self.log(port).dropFirst(n).contains { $0.contains("\"h\":\"tid\"") && $0.contains("\"pause\":false") } }) { return true }
            billede("0-forsoeg-\(forsoeg)"); if forsoeg == gange { break }; lukTips(a)
        }
        return false
    }
    // tryk på sideknappen, vent, væk telefonen, og gå tilbage
    func laas(_ a: XCUIApplication, _ port: Int, _ sek: Double, foer: Double = 4) {
        if foer > 0 { sov(foer); billede("1-film") }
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
    // telefonen låses, så snart titlen læses, og nettet er langsomt: går historien i gang alligevel? 8106 = uden det stille spor, 8107 = med
    func straks(_ n: String, _ port: Int) {
        navn = n; safari.terminate(); sov(3)  // en film fra forrige gang må ikke holde Safari vågen
        let foer = log(port).count
        XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/nour/?sprog=da&ny=\(foer)#historier")!)
        guard vent(120, "siden er åben", { self.log(port).dropFirst(foer).contains { $0.contains("rullet frem") } }) else { billede("0-siden-aaben"); return }
        lukTips(safari)
        guard startFilm(safari, port, 2) else { return }
        laas(safari, port, 70, foer: 0)
    }
    func test11StraksFoer() { straks("straks-foer", 8106) }
    func test12StraksNy() { straks("straks-ny", 8107) }
    // den første lydfil kommer aldrig: så skal det samlede spor tage over, uden at man trykker igen
    func test8Haenger() {
        navn = "haenger"; let port = 8105
        XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/nour/?sprog=da#historier")!)
        guard vent(120, "siden er åben", { self.log(port).contains { $0.contains("rullet frem") } }) else { billede("0-siden-aaben"); return }
        lukTips(safari)
        let ja = startFilm(safari, port, 1); sov(5); billede("1")
        sig("STEMME \(ja ? "JA" : "NEJ") | " + String((log(port).first { $0.contains("\"h\":\"tid\"") && !$0.contains("\"k\":-1") } ?? "ingen lyd").prefix(230)))
    }
    func test2RettelsenSafari() { iSafari("rettelsen", 8101) }

    // Læg Mit Nour på hjemmeskærmen, åbn den derfra, og prøv det samme
    func test3Hjemmeskaerm() { paaHjemmeskaermen("hjemmeskaerm", 8102, "app", "Mit Nour") }
    // hvad er årsagen, når stemmen udebliver på hjemmeskærmen? Kun start af filmen
    func test5Start() { paaHjemmeskaermen("start", 8102, "app", "Mit Nour", kunStart: true) }
    func test6UdenSw() { app.terminate(); paaHjemmeskaermen("udensw", 8103, "app", "Nour B", kunStart: true) }
    func test7UdenClaim() { app.terminate(); paaHjemmeskaermen("udenclaim", 8104, "app", "Nour C", kunStart: true) }
    // den udgave, der er live nu, til sammenligning
    func test4LiveHjemmeskaerm() { app.terminate(); paaHjemmeskaermen("livehjem", 8101, "historier", "Nour") }
    func paaHjemmeskaermen(_ n0: String, _ port: Int, _ side: String, _ titel: String, kunStart: Bool = false) {
        navn = n0; let foer = log(port).count
        XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/nour/?sprog=da&ny=1#\(side)")!)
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
        del.tap(); vent(40, "delemenuen er åben") { self.safari.descendants(matching: .any).matching(NSPredicate(format: "label == 'Copy'")).firstMatch.exists }
        sov(3); billede("c-del")
        let til = safari.descendants(matching: .any).matching(NSPredicate(format: "label == 'Add to Home Screen'")).firstMatch
        for i in 0..<10 where !(til.exists && til.isHittable) {
            let mere = safari.descendants(matching: .any).matching(NSPredicate(format: "label == 'View More'")).firstMatch
            if mere.exists && mere.isHittable { mere.tap() } else { safari.swipeUp() }
            sov(i < 2 ? 4 : 2)
        }
        guard til.exists && til.isHittable else { sig("fandt ikke Add to Home Screen"); billede("d-ingen-tilfoej"); trae(safari, 14000); return }
        til.tap(); sov(4); billede("d-tilfoej")
        let ja = safari.buttons["Add"].firstMatch
        guard ja.waitForExistence(timeout: 15) else { sig("fandt ikke Add"); trae(safari, 14000); return }
        vent(90, "Add kan trykkes") { ja.isEnabled }
        sov(1); billede("d2-ark"); ja.tap()
        vent(40, "arket er lukket") { !ja.exists }
        sov(6); billede("d3-efter"); XCUIDevice.shared.press(.home); sov(4)
        let ikon = hjem.icons[titel].firstMatch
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
        if kunStart {
            let en = startFilm(app, port, 1); sov(8); siden("første gang"); billede("i1")
            app.terminate(); sov(4); XCUIDevice.shared.press(.home); sov(3)
            // anden gang er hjælperen med fra begyndelsen
            let m = log(port).count
            guard findIkon(ikon) else { sig("fandt ikke ikonet igen"); return }
            ikon.tap(); vent(60, "åben anden gang") { self.log(port).dropFirst(m).contains { $0.contains("\"h\":\"åben\"") } }
            sov(8); siden("anden gang, før film"); billede("i2-aaben")
            let h3 = app.webViews.links.matching(NSPredicate(format: "label CONTAINS 'Historier'")).firstMatch
            if h3.waitForExistence(timeout: 30) { h3.tap(); sov(4) } else { sig("menuen kom ikke anden gang") }
            navn += "-2"; let to = startFilm(app, port, 1); sov(8); siden("anden gang"); billede("i2")
            print("TRIN \(n0): STEMME første gang \(en ? "JA" : "NEJ"), anden gang \(to ? "JA" : "NEJ")")
            app.terminate(); return
        }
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

    // skift side mange gange: vokser 3D-øen på forsiden, og lukker telefonen siden?
    // et delt link åbner historien, og knappen Del åbner telefonens delemenu
    func test10Del() {
        navn = "del"
        XCUIDevice.shared.system.open(URL(string: "http://localhost:8102/historie/nuh/")!)
        let t = safari.webViews.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "Nuh (AS) og den store båd")).firstMatch
        let b = safari.webViews.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Del historien")).firstMatch
        let aaben = t.waitForExistence(timeout: 90)  // ikke lukTips her: historiens egen knap hedder også Luk
        sig("DEL historien er åben: \(aaben) | knappen er der: \(b.waitForExistence(timeout: 15))"); billede("1-historie")
        guard b.exists else { trae(safari); return }
        b.tap(); sov(5)
        sig("DEL delemenuen: \(safari.otherElements["ActivityListView"].firstMatch.exists || XCUIApplication(bundleIdentifier: "com.apple.springboard").otherElements["ActivityListView"].firstMatch.exists)"); billede("2-delemenu")
    }
    // Safaris tilbage-knap og strøget fra kanten: filmen, historien fra et delt link, og hvor man ender
    func tilstand(_ port: Int) -> String {
        let l = log(port).last { $0.contains("\"h\":\"TILSTAND\"") } ?? ""
        return l.range(of: "\"film\"").map { String(l[$0.lowerBound...]) } ?? "ukendt"
    }
    func iRo(_ port: Int) -> Bool { let t = tilstand(port); return t.contains("\"film\":false,\"vindue\":false") && t.contains("\"tavs\":false") && t.contains("\"lyd\":false") }
    func tilbageKnap() -> Bool {
        for n in ["BackButton", "Back"] { let b = safari.buttons[n].firstMatch; if b.exists && b.isHittable && b.isEnabled { b.tap(); return true } }
        return false
    }
    // iOS 26 mærker ikke altid et meget hurtigt strøg fra simulatoren, så der prøves på flere måder, til siden er lukket
    func stryg(_ port: Int = 8102) {
        for (nr, m) in [(0.0, 0.06, XCUIGestureVelocity.fast), (0.004, 0.1, .default), (0.012, 0.02, XCUIGestureVelocity(500)), (0.0, 0.3, XCUIGestureVelocity(300))].enumerated() {
            let a = safari.coordinate(withNormalizedOffset: CGVector(dx: m.0, dy: 0.6)), b = safari.coordinate(withNormalizedOffset: CGVector(dx: 0.96, dy: 0.6))
            a.press(forDuration: m.1, thenDragTo: b, withVelocity: m.2, thenHoldForDuration: 0)
            if vent(5, "strøg \(nr + 1) mærket", { self.iRo(port) }) { return }
        }
    }
    func test13Tilbage() {
        navn = "tilbage"; let port = 8102
        XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/nour/?sprog=da#historier")!)
        guard vent(120, "siden er åben", { self.log(port).contains { $0.contains("rullet frem") } }) else { billede("0-siden-aaben"); return }
        lukTips(safari)
        for (nr, hvordan) in ["knappen", "strøget"].enumerated() {
            guard startFilm(safari, port, 2) else { sig("TILBAGE film, \(hvordan): FEJL, filmen kom ikke i gang"); continue }
            sov(3); billede("\(nr)a-film")
            if hvordan == "knappen" { if !tilbageKnap() { sig("TILBAGE fandt ikke Safaris tilbage-knap"); trae(safari, 9000); stryg() } } else { stryg() }
            let ok = vent(12, "lukket") { self.iRo(port) }
            sov(3); billede("\(nr)b-efter")
            sig("TILBAGE film, \(hvordan): \(ok && iRo(port) && tilstand(port).contains("#historier") ? "OK" : "FEJL") | \(tilstand(port).prefix(140))")
        }
        // delte links: hud åbnes første gang, og nuh to gange, for anden gang genbruger Safari fanen
        for (nr, x) in [("hud", "strøget"), ("nuh", "knappen"), ("nuh", "strøget"), ("nuh", "strøget igen")].enumerated() {
            let n = log(port).count
            XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/historie/\(x.0)/")!)
            guard vent(90, "det delte link er åbent", { self.log(port).dropFirst(n).contains { $0.contains("\"h\":\"TILSTAND\"") && $0.contains("\"vindue\":true") } }) else { sig("TILBAGE delt link \(x.0): FEJL, historien åbnede ikke"); billede("\(nr)c-intet"); continue }
            sov(3); billede("\(nr)c-delt")
            let b = safari.webViews.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Læs højt")).firstMatch
            if b.waitForExistence(timeout: 15) { b.tap() } else { sig("fandt ikke Læs højt") }
            vent(40, "der læses højt") { self.tilstand(port).contains("\"lyd\":true") }
            sov(4)
            if x.1 == "knappen" { if !tilbageKnap() { sig("TILBAGE fandt ikke Safaris tilbage-knap"); stryg() } } else { stryg() }
            let ok = vent(12, "lukket") { self.iRo(port) }
            sov(3); billede("\(nr)d-efter")
            sig("TILBAGE delt link \(x.0), \(x.1): \(ok && iRo(port) && tilstand(port).contains("#historier") ? "OK" : "FEJL") | \(tilstand(port).prefix(140))")
        }
        // uden at have rørt siden: der er intet trin, så strøget gør ingenting forkert
        let n = log(port).count
        XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/historie/salih/")!)
        if vent(90, "det delte link er åbent", { self.log(port).dropFirst(n).contains { $0.contains("\"h\":\"TILSTAND\"") && $0.contains("\"vindue\":true") } }) {
            sov(3); stryg(); sov(4); billede("9-uroert"); sig("TILBAGE delt link, urørt: \(tilstand(port).prefix(140))")
        }
    }
    // Hvornår mærker Safari strøget fra kanten? Det samme strøg på en almindelig side, filmen og vinduerne, og historiens vindue med én regel ændret ad gangen
    func strygMaal(_ hvad: String, _ faerdig: @escaping () -> Bool) {
        var nr = 0
        for dy in [0.6, 0.35, 0.78] {
            for m in [(0.0, 0.06, XCUIGestureVelocity.fast), (0.004, 0.03, XCUIGestureVelocity(900)), (0.0, 0.2, XCUIGestureVelocity(450))] {
                nr += 1
                let a = safari.coordinate(withNormalizedOffset: CGVector(dx: m.0, dy: dy)), b = safari.coordinate(withNormalizedOffset: CGVector(dx: 0.96, dy: dy))
                a.press(forDuration: m.1, thenDragTo: b, withVelocity: m.2, thenHoldForDuration: 0)
                if vent(4, "\(hvad) \(nr)", faerdig) { sig("STRØG \(hvad): OK i forsøg \(nr) (højde \(dy), start \(m.0), tryk \(m.1))"); return }
            }
        }
        sig("STRØG \(hvad): FEJL efter \(nr) forsøg"); billede("fejl-" + hvad.filter { $0.isLetter || $0.isNumber })
    }
    func aabn(_ port: Int, _ sti: String, _ klar: String) -> Bool {
        safari.terminate(); sov(2); let n = log(port).count
        XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/nour/?sprog=da&\(sti)")!)
        guard vent(90, "siden er åben", { self.log(port).dropFirst(n).contains { $0.contains(klar) } }) else { sig("STRØG \(sti): siden kom ikke"); return false }
        lukTips(safari); sov(3); return true
    }
    func trykPaa(_ regel: String) -> Bool {
        let k = safari.webViews.descendants(matching: .any).matching(NSPredicate(format: regel)).firstMatch
        guard k.waitForExistence(timeout: 20) else { sig("STRØG fandt ikke \(regel)"); return false }
        k.tap(); return true
    }
    func test14Stryg() {
        navn = "stryg"; let port = 8102
        if aabn(port, "a=1#historier", "rullet frem"), trykPaa("label ENDSWITH 'Koran' AND NOT label CONTAINS 'profet'"), vent(15, "Koranen", { self.tilstand(port).contains("#koran") }) {
            sov(2); strygMaal("almindelig side") { self.tilstand(port).contains("#historier") }
        }
        if aabn(port, "a=2#historier", "rullet frem"), startFilm(safari, port, 2) { sov(3); strygMaal("film") { self.iRo(port) } }
        for v in 0...6 {
            if aabn(port, "v=\(v)#historier", "rullet frem"), trykPaa("label CONTAINS 'og den store' AND label CONTAINS 'Læs historien'"), vent(15, "vinduet", { self.tilstand(port).contains("\"vindue\":true") }) {
                sov(2); if v == 0 { billede("vindue") }; strygMaal("historiens vindue, v\(v)") { self.iRo(port) }
            }
        }
        if aabn(port, "a=3#koran", "SIDE\"") || true, trykPaa("label CONTAINS 'Al-Fati'"), vent(15, "suraen", { self.tilstand(port).contains("\"vindue\":true") }) {
            sov(3); strygMaal("suraens vindue") { self.iRo(port) }
        }
    }
    func test9SiderNy() { skiftSider("sider-ny", 8102) }
    func test9SiderLive() { skiftSider("sider-live", 8101) }
    func skiftSider(_ n: String, _ port: Int) {
        navn = n; let foer = log(port).count
        XCUIDevice.shared.system.open(URL(string: "http://localhost:\(port)/?sprog=da&ny=\(port)")!)
        guard vent(120, "forsiden er åben", { self.log(port).dropFirst(foer).contains { $0.contains("\"h\":\"åben\"") } }) else { billede("0"); trae(safari); return }
        lukTips(safari); vent(60, "øen lever") { self.log(port).dropFirst(foer).contains { $0.contains("\"h\":\"ØEN\"") } }
        sov(3); billede("a-forside")
        func tryk(_ s: String) {
            let l = safari.webViews.links.matching(NSPredicate(format: "label CONTAINS %@", s)).allElementsBoundByIndex.last { $0.isHittable }
            if let l = l { l.tap() } else { sig("fandt ikke \(s)") }
            sov(2.5)
        }
        for _ in 0..<2 { for s in ["Historier", "Koran", "Bøn", "Arabisk"] { tryk(s) } }
        billede("b-efter-otte"); tryk("Hjem"); sov(4); billede("c-hjem")
        let L = log(port).dropFirst(foer)
        let maal = L.filter { $0.contains("\"h\":\"SIDE\"") }.compactMap { l -> String? in
            guard let a = l.range(of: "\"laerred\":\"") else { return nil }
            return String(l[a.upperBound...].prefix { $0 != "\"" })
        }
        sig("SIDER \(port): siden er åbnet \(L.filter { $0.contains("\"h\":\"åben\"") }.count) gang(e) | lærred " + maal.joined(separator: " → "))
    }

    // Hvad står der på en telefon, der er sat til dansk? Så passer ordene i vejledningen
    func ord(_ t: String) {
        print("ORD \(t)")
        for l in safari.debugDescription.split(separator: "\n") where l.contains("label: '") && (l.contains("Button") || l.contains("Cell") || l.contains("MenuItem") || l.contains("StaticText") || l.contains("Switch")) {
            let x = l.trimmingCharacters(in: .whitespaces); let d = x.components(separatedBy: ", ")
            print("  ORD \(t) | \(d[0]) | " + d.dropFirst().filter { $0.hasPrefix("identifier") || $0.hasPrefix("label") || $0.hasPrefix("value") }.joined(separator: ", ").prefix(150))
        }
    }
    func foerste(_ navne: [String]) -> XCUIElement? {
        for n in navne {
            let e = safari.descendants(matching: .any).matching(NSPredicate(format: "identifier == %@ OR label == %@", n, n)).allElementsBoundByIndex.first { $0.isHittable }
            if let e = e { sig("fandt \(n) (\(e.identifier) / \(e.label))"); return e }
        }
        return nil
    }
    func testSprog() {
        let l = ProcessInfo.processInfo.environment["SPROG"] ?? "?"
        navn = "sprog-\(l)"
        XCUIDevice.shared.system.open(URL(string: "http://localhost:8102/nour/?sprog=\(l)&ny=3#app")!)
        sov(25); for n in ["Continue", "Close"] { let b = safari.buttons[n].firstMatch; if b.exists && b.isHittable { b.tap(); sov(2) } }
        billede("a")
        func navnPaa(_ id: String) -> XCUIElement? { let e = safari.buttons[id].firstMatch; return e.waitForExistence(timeout: 6) ? e : nil }
        var del = navnPaa("ShareButton")
        if del == nil || !del!.isHittable {
            if let m = navnPaa("MoreMenuButton") { print("SPROG \(l) | menu: \(m.label)"); m.tap(); sov(4); billede("b"); del = navnPaa("ShareButton") }
            else { print("SPROG \(l) | knapper: " + safari.buttons.allElementsBoundByIndex.suffix(12).map { "\($0.identifier)=\($0.label)" }.joined(separator: " ; ")) }
        }
        guard let d = del else { sig("fandt ikke Del"); return }
        print("SPROG \(l) | del: \(d.label)"); d.tap(); sov(9); billede("c")
        let c = safari.cells.matching(identifier: "actionGroupCell")
        print("SPROG \(l) | række: " + c.allElementsBoundByIndex.map { $0.label }.joined(separator: " ; "))
        if c.count == 4 { c.element(boundBy: 3).tap(); sov(5) }
        billede("d"); let alle = c.allElementsBoundByIndex.map { $0.label }
        print("SPROG \(l) | alle: " + alle.joined(separator: " ; "))
        let nr = alle.count > 7 ? 7 : alle.count - 1
        if nr >= 0 { c.element(boundBy: nr).tap(); sov(10); billede("e"); let j = safari.buttons["AddToHomeScreenAddButton"].firstMatch; print("SPROG \(l) | valgte: \(alle[nr]) | knap: " + (j.exists ? j.label : "findes ikke")) }
    }
    func testDansk() {
        navn = "dansk"
        XCUIDevice.shared.system.open(URL(string: "http://localhost:8102/nour/?sprog=da&ny=2#app")!)
        vent(120, "siden er åben") { self.safari.webViews.staticTexts["Mit Nour på hjemmeskærmen"].exists }
        sov(8); lukTips(safari); billede("a"); ord("a")
        let delnavne = ["ShareButton", "Share", "Del", "Del…", "Del …"]
        var del = foerste(delnavne)
        if del == nil, let m = foerste(["MoreMenuButton", "More", "Mere", "Page Menu", "Sidemenu", "PageFormatMenuButton"]) { m.tap(); sov(4); billede("b"); ord("b"); del = foerste(delnavne) }
        guard let d = del else { sig("fandt ikke Del"); trae(safari, 14000); return }
        d.tap(); sov(9); billede("c"); ord("c")
        let maal = ["Føj til hjemmeskærm", "Add to Home Screen"]
        var til = foerste(maal)
        if til == nil, let v = foerste(["View More", "Vis mere", "Vis flere", "Se mere", "Se flere", "Mere", "More"]) { v.tap(); sov(5); billede("d"); ord("d"); til = foerste(maal) }
        for i in 0..<5 where til == nil { safari.swipeUp(); sov(3); if i == 0 { billede("d2"); ord("d2") }; til = foerste(maal) }
        guard let t = til else { sig("fandt ikke Føj til hjemmeskærm"); ord("slut"); return }
        t.tap(); sov(12); billede("e"); ord("e")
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
