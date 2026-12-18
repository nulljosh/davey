import SwiftUI

extension ProPlan {
    static let app = ProPlan(
        name: "Davey Pro", base: "com.nulljosh.wiretext.pro", firstVersion: "55.7.0", firstBuild: "202612181900",
        symbol: "chevron.left.forwardslash.chevron.right",
        points: [("React and SwiftUI code for any screen", "chevron.left.forwardslash.chevron.right"),
                 ("A build brief for Claude Code", "doc.text"),
                 ("Present a deck and share it as PowerPoint", "play.rectangle")],
        alwaysFree: "The whole editor, your files, text, HTML and images stay free.",
        privacy: URL(string: "https://davey.jaybulb.com/privacy")!)
}

extension ContentView {
    /// Runs a Pro export, or opens the plans.
    func withPro(_ action: () -> Void) {
        if pro.isPro { action() } else { pro.showingPlans = true }
    }
}
