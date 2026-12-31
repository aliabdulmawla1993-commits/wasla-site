// Et vindue som det, Instagram og Facebook åbner links i: samme motor som Safari, men i en app og med mindre plads
import UIKit
import WebKit

@main
final class Start: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    func application(_ a: UIApplication, didFinishLaunchingWithOptions o: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        let w = UIWindow(frame: UIScreen.main.bounds)
        w.rootViewController = Vindue()
        w.makeKeyAndVisible()
        window = w
        return true
    }
}

final class Vindue: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(white: 0.96, alpha: 1)
        let c = WKWebViewConfiguration()
        c.allowsInlineMediaPlayback = true
        let web = WKWebView(frame: .zero, configuration: c)
        let v = UIDevice.current.systemVersion.replacingOccurrences(of: ".", with: "_")
        web.customUserAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS \(v) like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 361.0.0.35.82 (iPhone17,3; iOS \(v); da_DK; da; scale=3.00; 1179x2556; 674117118)"
        let top = UILabel(), bund = UILabel()
        top.text = "✕      localhost      ⋯"; bund.text = "‹        ›        ⤴"
        for l in [top, bund] { l.textAlignment = .center; l.font = .systemFont(ofSize: 16, weight: .semibold) }
        for x in [top, web, bund] as [UIView] { x.translatesAutoresizingMaskIntoConstraints = false; view.addSubview(x) }
        let s = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            top.topAnchor.constraint(equalTo: s.topAnchor), top.leadingAnchor.constraint(equalTo: s.leadingAnchor), top.trailingAnchor.constraint(equalTo: s.trailingAnchor), top.heightAnchor.constraint(equalToConstant: 48),
            web.topAnchor.constraint(equalTo: top.bottomAnchor), web.leadingAnchor.constraint(equalTo: view.leadingAnchor), web.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            bund.topAnchor.constraint(equalTo: web.bottomAnchor), bund.bottomAnchor.constraint(equalTo: s.bottomAnchor), bund.leadingAnchor.constraint(equalTo: s.leadingAnchor), bund.trailingAnchor.constraint(equalTo: s.trailingAnchor), bund.heightAnchor.constraint(equalToConstant: 44)
        ])
        let adr = ProcessInfo.processInfo.arguments.dropFirst().first { $0.hasPrefix("http") } ?? "http://localhost:8102/navne/"
        web.load(URLRequest(url: URL(string: adr)!))
    }
}
