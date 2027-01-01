// Waslas 3D-demoer i Safari på en iPhone i Apples simulator: rigtige tryk og træk
import XCTest
import UIKit

final class Proeve: XCTestCase {
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    let hjem = XCUIApplication(bundleIdentifier: "com.apple.springboard")
    let vindue = XCUIApplication(bundleIdentifier: "dk.wasla.vindue") // som når et link åbnes inde i Instagram eller Facebook
    var iApp = false
    var vaert = "http://localhost:8102/" // 8103 er udgaven fra før
    var app: XCUIApplication { iApp ? vindue : safari }
    static var nr = Int(Date().timeIntervalSince1970)
    var navn = "", sti = "", nrB = 0
    var dx: CGFloat = 0, dy: CGFloat = 0

    override func setUp() { continueAfterFailure = true }
    func sig(_ s: String) { print("TRIN \(navn): \(s)") }
    func sov(_ s: Double) { Thread.sleep(forTimeInterval: s) }
    func billede(_ n: String) {
        nrB += 1
        let d = XCUIScreen.main.screenshot().image.jpegData(compressionQuality: 0.7)
        try? d?.write(to: URL(fileURLWithPath: "/tmp/skud/\(navn)-\(nrB)-\(n).jpg"))
    }
    func citat(_ s: String) -> String {
        guard let d = try? JSONSerialization.data(withJSONObject: [s]), let t = String(data: d, encoding: .utf8) else { return "\"\"" }
        return String(t.dropFirst().dropLast())
    }
    // kør en linje kode på siden, og få svaret som tekst
    @discardableResult func js(_ kode: String, _ sek: Double = 60) -> String {
        Proeve.nr += 1
        let nr = Proeve.nr
        guard let d = try? JSONSerialization.data(withJSONObject: ["nr": nr, "js": kode, "side": sti] as [String: Any]) else { return "KAN IKKE" }
        try? d.write(to: URL(fileURLWithPath: "/tmp/skud/opg.json"), options: .atomic)
        let t = Date()
        while Date().timeIntervalSince(t) < sek {
            if let s = try? Data(contentsOf: URL(fileURLWithPath: "/tmp/skud/svar.json")), !s.isEmpty,
               let o = (try? JSONSerialization.jsonObject(with: s)) as? [String: Any], let n = o["nr"] as? Int, n == nr {
                return (o["v"] as? String) ?? "null"
            }
            sov(0.25)
        }
        return "INTET SVAR"
    }
    func tal(_ s: String) -> [Double] {
        guard let d = s.data(using: .utf8), let a = (try? JSONSerialization.jsonObject(with: d)) as? [Any] else { return [] }
        return a.compactMap { ($0 as? NSNumber)?.doubleValue }
    }
    @discardableResult func ventJs(_ hvad: String, _ kode: String, _ sek: Double = 120) -> Bool {
        let t = Date()
        while Date().timeIntervalSince(t) < sek {
            let s = js("return !!(\(kode))", 20)
            if s == "true" { sig("\(hvad): ja, efter \(Int(Date().timeIntervalSince(t))) s"); return true }
            sov(1)
        }
        sig("\(hvad): NEJ på \(Int(sek)) s"); return false
    }
    func punkt(_ x: CGFloat, _ y: CGFloat) -> XCUICoordinate {
        app.coordinate(withNormalizedOffset: CGVector(dx: 0, dy: 0)).withOffset(CGVector(dx: x, dy: y))
    }
    static var tips = 0
    func lukTips() {
        if iApp { return }
        Proeve.tips += 1; if Proeve.tips > 3 { return } // Safaris egne tip kommer kun de første gange
        for n in ["Close", "Dismiss", "Not Now", "Continue", "OK", "Got It"] {
            let b = safari.buttons[n].firstMatch
            if b.exists && b.identifier != "StopButton" && b.isHittable { b.tap(); sig("lukkede et tip: \(n)"); sov(1.5) }
        }
    }
    // hvor på skærmen ligger siden? Et tryk på et usynligt lag fortæller det
    func maal() {
        js("window.__k=null;document.getElementById('__kal')?.remove();const d=document.createElement('div');d.id='__kal';d.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.004);touch-action:none';for(const n of ['touchstart','pointerdown'])d.addEventListener(n,e=>{const p=e.touches?e.touches[0]:e;if(e.cancelable)e.preventDefault();e.stopPropagation();window.__k=window.__k||[p.clientX,p.clientY];},{passive:false});document.documentElement.append(d);return 1")
        let f = app.windows.firstMatch.frame, x = f.width * 0.5, y = f.height * 0.42
        punkt(x, y).tap(); sov(1)
        let s = js("const k=window.__k;document.getElementById('__kal')?.remove();return k"), a = tal(s)
        if a.count == 2 { dx = x - CGFloat(a[0]); dy = y - CGFloat(a[1]); sig("siden begynder \(Int(dx)), \(Int(dy)) inde på skærmen \(Int(f.width))x\(Int(f.height))") } else { sig("KUNNE IKKE MÅLE: \(s)") }
    }
    @discardableResult func tryk(_ sel: String, _ efter: Double = 3) -> Bool {
        let s = js("const e=[...document.querySelectorAll(\(citat(sel)))].find(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'});if(!e)return null;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,o=document.elementFromPoint(x,y);return[x,y,r.width,r.height,o&&(o===e||e.contains(o)||o.contains(e))?1:0]")
        let a = tal(s)
        guard a.count == 5 else { sig("FANDT IKKE \(sel): \(s)"); return false }
        if a[4] == 0 { sig("DÆKKET: \(sel)") }
        punkt(CGFloat(a[0]) + dx, CGFloat(a[1]) + dy).tap(); sov(efter); return true
    }
    func traek(_ x0: CGFloat, _ y0: CGFloat, _ x1: CGFloat, _ y1: CGFloat) {
        let f = app.windows.firstMatch.frame
        punkt(f.width * x0, f.height * y0).press(forDuration: 0.05, thenDragTo: punkt(f.width * x1, f.height * y1)); sov(1)
    }
    func fart(_ hvor: String) { sov(4.5); sig("BILLEDER I SEKUNDET, \(hvor): \(js("return window.__fps+' · bredde '+document.documentElement.scrollWidth+' af '+innerWidth")))"); sig("STOP over 0,18 s, \(hvor): " + js("const h=window.__hak.splice(0);return h.length+' i alt: '+h.sort((a,b)=>b[1]-a[1]).slice(0,7).map(x=>x[1]+' ms ved '+x[0]+' s').join(', ')")) }
    func aabn(_ side: String, _ klar: String, _ sek: Double = 200) -> Bool {
        sti = side.components(separatedBy: "?")[0].components(separatedBy: "#")[0]
        if iApp { vindue.terminate(); vindue.launchArguments = ["\(vaert)\(side)"]; vindue.launch() } else { XCUIDevice.shared.system.open(URL(string: "\(vaert)\(side)")!) }
        sov(5); lukTips()
        guard ventJs("åbner", klar, sek) else { billede("aabner-ikke"); return false }
        sov(2); lukTips(); maal(); return true
    }
    func delemenu(_ hvad: String) {
        var ja = false
        for _ in 0..<14 {
            if app.otherElements["ActivityListView"].firstMatch.exists || hjem.otherElements["ActivityListView"].firstMatch.exists { ja = true; break }
            sov(1)
        }
        sig("DELEMENU, \(hvad): \(ja ? "JA" : "NEJ")"); billede("del-\(hvad)")
        for n in ["Close", "header.closeButton"] { let b = app.buttons[n].firstMatch; if b.exists && b.isHittable { b.tap(); break } }
        sov(2.5)
        // nogle menuer lukker kun, når man trykker ved siden af dem
        for _ in 0..<4 {
            if !app.otherElements["ActivityListView"].firstMatch.exists && !hjem.otherElements["ActivityListView"].firstMatch.exists { return }
            let f = app.windows.firstMatch.frame; punkt(f.width * 0.5, 70).tap(); sov(2)
        }
        sig("DELEMENUEN, \(hvad): blev ikke lukket")
    }
    // kunden svarer på en besked og kommer tilbage: tegner siden stadig?
    func vaekOgTilbage(_ hvad: String, _ klar: String) {
        XCUIDevice.shared.press(.home); sov(14); app.activate(); sov(6)
        sig("VÆK OG TILBAGE, \(hvad): klar=\(js("return !!(\(klar))"))"); fart("\(hvad) efter hjemmeskærmen"); billede("tilbage-\(hvad)")
    }
    // telefonen smider billedet væk for altid: hentes siden igen?
    func mistet(_ hvad: String, _ klar: String) {
        js("for(const c of document.querySelectorAll('canvas')){if(c.width<200)continue;const g=c.getContext('webgl2');const x=g&&g.getExtension('WEBGL_lose_context');x&&x.loseContext()};return 1"); sov(9)
        ventJs("mistet billede, \(hvad): er tilbage", klar + "&&[...document.querySelectorAll('canvas')].filter(c=>c.width>200).every(c=>{const g=c.getContext('webgl2');return !g||!g.isContextLost()})", 90); sov(3); billede("mistet-\(hvad)")
    }
    func paaTvaers(_ hvad: String) {
        XCUIDevice.shared.orientation = .landscapeLeft; sov(5); billede("paa-tvaers-\(hvad)")
        XCUIDevice.shared.orientation = .portrait; sov(4)
    }

    func testVilla() {
        navn = "villa"
        guard aabn("cases/ferie-3d.html", "window.SOLVIG_OK") else { return }
        billede("start"); fart("øen"); ventJs("strand, hav og gang er hentet", "SOLVIG.gang()&&SOLVIG.strand()&&SOLVIG.hav()", 150)
        traek(0.75, 0.4, 0.3, 0.4); billede("traek")
        js("SOLVIG.jump(5,5,0);return 1"); sov(6); billede("terrassen"); fart("terrassen")
        js("SOLVIG.jump(-1,5,2);return 1"); sov(5); billede("oeen-aften")
        js("SOLVIG.jump(5,5,1);return 1"); sov(4)
        if tryk("#pkb", 5) { billede("postkort"); if tryk("#pkd", 2) { delemenu("postkort") } }
        paaTvaers("villa")
    }
    func testButik() {
        navn = "butik"
        guard aabn("cases/butik-3d.html", "window.BUTIK_OK") else { return }
        billede("start"); ventJs("alle varer er hentet", "window.BUTIK_ALL", 200); fart("butikken")
        js("BUTIK.skip();return 1"); traek(0.75, 0.4, 0.35, 0.4); billede("traek")
        js("BUTIK.openLook();return 1"); sov(14); billede("look"); fart("prøverummet")
        let r0 = js("return BUTIK.TG.proeve.rotation.y.toFixed(2)"); traek(0.3, 0.3, 0.75, 0.3); sov(1.5); sig("dukken drejer: \(r0) -> \(js("return BUTIK.TG.proeve.rotation.y.toFixed(2)"))"); billede("dukken-drejet")
        tryk("#lookr .lr:first-child button:last-child", 3); billede("naeste-jakke")
        if tryk("#lookd", 5) { billede("maerkeseddel"); if tryk("#ldd", 2) { delemenu("look") }; tryk("#ldx", 2) }
        tryk("#looka", 3)
        js("BUTIK.openKasse();return 1"); sov(7); billede("kassen"); tryk("#kb", 9); billede("bon")
        sig("kassen siger: " + js("return document.getElementById('kh').textContent+' / '+document.getElementById('kt').textContent"))
        tryk("#kasx", 2); paaTvaers("butik"); vaekOgTilbage("butik", "window.BUTIK_OK"); mistet("butik", "window.BUTIK_OK")
    }
    func testKlodsen() {
        navn = "klodsen"
        guard aabn("cases/legetoej-3d.html", "window.TOY_OK") else { return }
        billede("start"); fart("butikken"); js("TOY.skip();return 1"); traek(0.75, 0.4, 0.35, 0.4)
        js("TOY.aabnByg();return 1"); sov(7); billede("byggebord"); tryk("#bhus", 12); billede("hus"); fart("byggebordet")
        if tryk("#bsend", 2) { delemenu("model") }
        let kode = js("return TOY.kodB()"); sig("modellen fylder \(kode.count) tegn")
        tryk("#bkob", 4); billede("i-kurven")
        js("TOY.stLuk();return 1"); sov(2)
        js("const q=TOY.items.find(o=>o.userData.p&&o.userData.p.model);TOY.openCard(q);return q.userData.p.n"); sov(4); billede("vare"); tryk("#c3d", 6); billede("vare-i-3d"); traek(0.7, 0.45, 0.35, 0.45)
        js("TOY.stLuk();return 1"); sov(2); tryk("#bagbtn", 3); billede("kurv"); tryk("#close", 2); paaTvaers("klodsen")
        if kode.count > 8, aabn("cases/legetoej-3d.html#byg=\(kode)&navn=Sofie", "window.TOY_OK&&TOY.BY.l.length>70", 220) { sig("vennen ser: " + js("return document.getElementById('stt').textContent+', '+TOY.BY.l.length+' klodser'")); billede("vens-model") }
        vaekOgTilbage("klodsen", "window.TOY_OK"); mistet("klodsen", "window.TOY_OK")
    }
    func testBiograf() {
        navn = "biograf"
        guard aabn("cases/bio.html", "window.BIO_OK") else { return }
        let film = "const o=[...BIO.VID.values()][0],v=o&&o.v;return v?'film: står stille='+v.paused+' tid='+v.currentTime.toFixed(1)+' klar='+v.readyState+' | lærred='+(BIO.paa&&BIO.paa.tagName)+' lys='+BIO.SAL.N2.filmM+' forhæng='+BIO.SAL.N2.aabM:'ingen film'"
        billede("start"); sig(js(film)); fart("salen"); sig(js(film)); billede("salen"); sov(4); sig(js(film)); billede("salen2")
        if tryk("#best", 6) { sig(js(film)); billede("plads"); sov(4); sig(js(film)); billede("plads2") }
        fart("pladsen"); tryk("#laen", 4); sig(js(film)); tryk("#pop", 3); billede("popcorn"); traek(0.7, 0.35, 0.25, 0.35); sig(js(film)); billede("kig-til-siden")
        tryk("#lyd", 3); sig("lyden: " + js("const v=[...BIO.VID.values()][0].v;return 'salen='+(BIO.SL?BIO.SL.A.state:'ingen')+' filmen er slået '+(v.muted?'fra':'til')+', kører='+!v.paused"))
        if tryk("#del", 2) { delemenu("udsigt") }
        tryk("#pay", 4); billede("koeb"); paaTvaers("biograf"); vaekOgTilbage("biograf", "window.BIO_OK"); sig(js(film)); mistet("biograf", "window.BIO_OK")
    }
    func testStadion() {
        navn = "stadion"
        guard aabn("cases/stadion.html", "window.STADION_OK") else { return }
        sov(5); billede("start"); fart("ovenfra"); tryk("#aB", 3); if tryk("#best", 6) { billede("plads") }
        fart("pladsen")
        sig("PLADSEN I 3D: " + js("const i=ST.grp[Math.floor((ST.grp.length-1)/2)],s=ST.seats[i],e=ST.st.eye;return 'afstand '+Math.hypot(s.x-e.x,s.z-e.z).toFixed(2)+' m, øjet '+(e.y-(s.yb??s.y)).toFixed(2)+' m over sædet, sektion '+s.sec+' række '+s.row+' plads '+s.num"))
        sig("OPTAGER: " + js("return typeof MediaRecorder+' '+['video/mp4','video/webm'].map(t=>t+'='+(window.MediaRecorder?MediaRecorder.isTypeSupported(t):'-')).join(' ')"))
        tryk("#fMaal", 6); billede("angreb")
        if ventJs("knappen til filmen kommer", "!document.getElementById('delM').hidden", 90) {
            billede("maal"); tryk("#delM", 6); billede("optager"); ventJs("filmen er færdig", "ST.kFil", 120); sov(2); billede("film")
            sig("filmen: " + js("return ST.kFil?ST.kFil.type+' '+ST.kFil.size+' byte':'ingen'")); if tryk("#fDel", 2) { delemenu("film") }; tryk("#fX", 2)
        }
        paaTvaers("stadion")
        if aabn("cases/stadion.html#sektion=115&raekke=8&saede=7&antal=2&ven=1", "window.STADION_OK&&ST.sel>=0&&ST.kam==='plads'", 220) { sov(4.5); billede("ven-til-siden"); sig("vennen: " + js("const n=i=>ST.seats[i].num;return 'sidder på '+ST.ven.map(n)+', jeg på '+ST.grp.map(n)")); sov(4); billede("ven-banen") }
        vaekOgTilbage("stadion", "window.STADION_OK"); mistet("stadion", "window.STADION_OK")
    }
    func testTaarn() {
        navn = "taarn"
        guard aabn("cases/bolig-3d.html", "window.BOLIG_OK") else { return }
        sov(3); billede("start"); fart("tårnet"); traek(0.75, 0.4, 0.35, 0.4); js("BOLIG.tilRum(9,'tv','stue');return 1"); sov(9); billede("stuen"); fart("stuen"); paaTvaers("taarn"); vaekOgTilbage("taarn", "window.BOLIG_OK"); mistet("taarn", "window.BOLIG_OK")
    }
    // de samme sider inde i en app: her lander folk, når de trykker på linket i et opslag
    func testInstagram() {
        iApp = true; navn = "insta"
        let film = "const o=[...BIO.VID.values()][0],v=o&&o.v;return v?'film: står stille='+v.paused+' tid='+v.currentTime.toFixed(1)+' lærred='+(BIO.paa&&BIO.paa.tagName):'ingen film'"
        if aabn("cases/bolig-3d.html", "window.BOLIG_OK") {
            sov(3); billede("taarn"); fart("tårnet"); sig("KAN: " + js("return 'del='+typeof navigator.share+' kopiér='+typeof (navigator.clipboard&&navigator.clipboard.writeText)+' optag='+typeof window.MediaRecorder+' '+navigator.userAgent.slice(-60)"))
            js("BOLIG.tilRum(9,'tv','stue');return 1"); sov(9); billede("taarn-stue"); fart("stuen"); vaekOgTilbage("taarn", "window.BOLIG_OK")
        }
        if aabn("cases/bio.html", "window.BIO_OK") {
            sov(4); sig(js(film)); billede("biograf"); fart("salen")
            if tryk("#best", 6) { sig(js(film)); billede("biograf-plads"); sov(3); sig(js(film)) }
            if tryk("#del", 2) { delemenu("udsigt") }
        }
        if aabn("cases/ferie-3d.html", "window.SOLVIG_OK") { sov(5); billede("villa"); fart("villaen"); js("SOLVIG.jump(5,5,0);return 1"); sov(6); billede("villa-terrasse"); fart("terrassen") }
        if aabn("cases/stadion.html", "window.STADION_OK") {
            sov(5); billede("stadion"); fart("stadion"); tryk("#aB", 3); if tryk("#best", 6) { billede("stadion-plads") }
            tryk("#fMaal", 6); if ventJs("knappen til filmen", "!document.getElementById('delM').hidden", 90) { tryk("#delM", 6); if ventJs("filmen er færdig", "ST.kFil", 120) { sov(2); billede("stadion-film"); if tryk("#fDel", 2) { delemenu("film") } } }
        }
        if aabn("cases/butik-3d.html", "window.BUTIK_OK") { ventJs("alle varer", "window.BUTIK_ALL", 200); sov(2); billede("butik"); fart("butikken"); js("BUTIK.openLook();return 1"); sov(14); billede("proeverum") }
        if aabn("cases/legetoej-3d.html", "window.TOY_OK") { sov(3); billede("klodsen"); fart("legetøjet"); js("TOY.aabnByg();return 1"); sov(7); tryk("#bhus", 12); billede("byggebord"); if tryk("#bsend", 2) { delemenu("model") } }
    }
    // første gang nogensinde på denne telefon: hvor længe står siden stille, og hvad sker der, når man trykker?
    func kold() {
        func se(_ hvor: String, _ kode: String, _ sek: Double) { js(kode + ";return 1"); sov(sek); fart(hvor) }
        if aabn("cases/bolig-3d.html", "window.BOLIG_OK") { sov(4); fart("tårnet"); billede("taarn"); se("ind i stuen", "BOLIG.tilRum(9,'tv','stue')", 9); billede("stuen"); se("soveværelset", "BOLIG.tilRum(9,'tv','sove')", 4); se("aften", "BOLIG.saetTid(2)", 3) }
        if aabn("cases/ferie-3d.html", "window.SOLVIG_OK") { sov(14); fart("øen"); se("ind i villaen", "SOLVIG.jump(5,2,0)", 8); billede("villa"); se("terrassen", "SOLVIG.jump(5,5,0)", 4); se("øen om aftenen", "SOLVIG.jump(-1,5,2)", 5) }
        if aabn("cases/butik-3d.html", "window.BUTIK_ALL", 260) { sov(8); fart("butikken"); billede("butik"); se("varekort", "BUTIK.skip();BUTIK.openCard(BUTIK.items.find(w=>w.userData.p.farver))", 4); se("ny farve", "document.querySelectorAll('#csw button')[1].click()", 3); se("se i 3D", "document.getElementById('cview').click()", 3); billede("se-i-3d"); se("prøverummet", "BUTIK.closeView();BUTIK.openLook()", 7); billede("look") }
        if aabn("cases/legetoej-3d.html", "window.TOY_OK") { sov(8); fart("legetøjet"); billede("klodsen"); se("byggebordet", "TOY.skip();TOY.aabnByg()", 6); se("vare i 3D", "TOY.stLuk();TOY.aabnVis(TOY.items.find(o=>o.userData.p&&o.userData.p.model).userData.p)", 5); se("aften i butikken", "TOY.stLuk();document.getElementById('aften').click()", 4) }
        if aabn("cases/stadion.html", "window.STADION_OK") { sov(6); fart("stadion"); billede("stadion"); se("pladsen", "document.getElementById('aB').click();setTimeout(()=>document.getElementById('best').click(),700)", 5); se("mål", "document.getElementById('fMaal').click()", 9) }
        if aabn("cases/bio.html", "window.BIO_OK") { sov(5); fart("biografen"); billede("biograf"); se("sædet", "document.getElementById('best').click()", 5) }
    }
    // kigger man den vej, man trækker? Kameraets retning læses før og efter et rigtigt træk med fingeren
    let KAM = "const c=window.__K;if(!c)return null;c.updateMatrixWorld();const e=c.matrixWorld.elements;return[Math.atan2(-e[8],e[10])*57.3,Math.asin(-e[9])*57.3,c.fov,e[12],e[14],-e[8],-e[10]]"
    func retning(_ hvor: String, _ knib: String) {
        func maalTraek(_ x0: CGFloat, _ y0: CGFloat, _ x1: CGFloat, _ y1: CGFloat) -> [Double] {
            let a = tal(js(KAM)); traek(x0, y0, x1, y1); sov(1.5); let b = tal(js(KAM))
            guard a.count == 7, b.count == 7 else { return [0, 0] }
            var d = b[0] - a[0]; while d > 180 { d -= 360 }; while d < -180 { d += 360 }
            return [d, b[1] - a[1]]
        }
        let h = maalTraek(0.35, 0.42, 0.65, 0.42), v = maalTraek(0.65, 0.42, 0.35, 0.42), o = maalTraek(0.5, 0.5, 0.5, 0.38), n = maalTraek(0.5, 0.38, 0.5, 0.5)
        sig("RETNING \(hvor): højre \(h[0] > 1 ? "OK" : "FEJL") \(Int(h[0])) · venstre \(v[0] < -1 ? "OK" : "FEJL") \(Int(v[0])) · op \(o[1] > 0.5 ? "OK" : "FEJL") \(Int(o[1])) · ned \(n[1] < -0.5 ? "OK" : "FEJL") \(Int(n[1]))")
        if knib != "" {
            js("if(!document.getElementById('kf')){var d=document.createElement('div');d.id='kf';d.setAttribute('role','img');d.setAttribute('aria-label','knibefelt');d.style.cssText='position:fixed;left:15%;top:25%;width:70%;height:35%;z-index:99999;pointer-events:none';document.body.appendChild(d);window.__T=[];['touchstart','touchend','touchcancel'].forEach(function(n){addEventListener(n,function(e){__T.push(n.slice(5)+e.touches.length+(e.target.tagName||''))},{passive:true,capture:true})})}return 1"); sov(1)
            let felt = app.images["knibefelt"].firstMatch
            sig("FELT \(hvor): \(felt.exists ? "\(felt.frame)" : "findes ikke")")
            func nip(_ skala: CGFloat) -> Double {
                let a = tal(js(KAM)); if felt.exists { felt.pinch(withScale: skala, velocity: skala > 1 ? 1.5 : -1.5) }; sov(2); let b = tal(js(KAM))
                guard a.count == 7, b.count == 7 else { return 0 }
                return knib == "zoom" ? a[2] - b[2] : (b[3] - a[3]) * a[5] + (b[4] - a[4]) * a[6]
            }
            let ind = nip(1.8); let ud = nip(0.55)
            sig("FINGRE \(hvor): \(js("return __T.join(' ')") ?? "-")")
            sig("KNIB \(hvor): spred \(ind > 0.03 ? "OK" : "FEJL") \(String(format: "%.2f", ind)) · saml \(ud < -0.03 ? "OK" : "FEJL") \(String(format: "%.2f", ud))")
        }
        billede("retning-\(hvor)")
    }
    func testRetning() {
        navn = "retning"
        if aabn("cases/butik-3d.html", "window.BUTIK_ALL", 260) { js("BUTIK.skip();return 1"); sov(2); retning("tøjbutik", "gå") }
        if aabn("cases/legetoej-3d.html", "window.TOY_OK") { js("TOY.skip();return 1"); sov(2); retning("klodsen", "gå") }
        if aabn("cases/bio.html", "window.BIO_OK") { sov(3); tryk("#best", 7); retning("biograf", "zoom") }
        if aabn("cases/stadion.html", "window.STADION_OK") { sov(4); tryk("#aB", 3); tryk("#best", 7); retning("stadion", "zoom") }
        if aabn("cases/bolig-3d.html#e=5&b=5-tv&r=stue", "window.BOLIG_OK") { sov(9); retning("tårn", "zoom") }
        if aabn("cases/ferie-3d.html", "window.SOLVIG_OK") { sov(8); js("SOLVIG.jump(5,5,0);return 1"); sov(7); retning("villa", "") }
        if aabn("boliger/boegevej/#3d=stue", "window.A3&&window.__K", 120) { sov(9); maal(); retning("bolig", "") }
    }
    func testKnibFoer() {
        navn = "knibfoer"; vaert = "http://localhost:8103/"
        if aabn("cases/legetoej-3d.html", "window.TOY_OK") { js("TOY.skip();return 1"); sov(2); retning("klodsen", "gå") }
        if aabn("cases/bio.html", "window.BIO_OK") { sov(3); tryk("#best", 7); retning("biograf", "zoom") }
    }
    func testKoldFoer() { navn = "foer"; vaert = "http://localhost:8103/"; kold() }
    func testKoldNy() { navn = "ny"; kold() }
    func testNavne() { navn = "navne"; if aabn("navne/", "document.querySelectorAll('.nv a').length>20", 60) { billede("navne") } }
}
