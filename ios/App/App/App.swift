import SwiftUI
import Capacitor

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            // Siden begynder under uret, så hak og ur aldrig dækker noget. I bunden går den helt ned og holder selv afstand til stregen
            ZStack {
                Color(red: 13 / 255, green: 20 / 255, blue: 51 / 255).ignoresSafeArea()
                CapacitorView().ignoresSafeArea(.container, edges: .bottom)
            }
                .ignoresSafeArea(.keyboard)
                .preferredColorScheme(.dark) // hvid skrift øverst
                .onOpenURL { url in
                    SceneDelegateProxy.shared.handle(openURL: url)
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}
