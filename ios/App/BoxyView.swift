import SwiftUI

/// Boxy, drawn from brand/mascot.svg on its 240 grid: a Main Street photographer in a flat cap, a camera round
/// his neck and text cursors for eyes. The eyes blink unless motion is reduced.
struct BoxyView: View {
    var size: CGFloat = 120
    @Environment(\.accessibilityReduceMotion) private var still

    var body: some View {
        TimelineView(.periodic(from: .now, by: 0.1)) { time in
            let blink = !still && time.date.timeIntervalSinceReferenceDate.truncatingRemainder(dividingBy: 5) > 4.85
            Canvas { context, box in draw(context, k: box.width / 240, blink: blink) }
        }
        .frame(width: size, height: size)
        .accessibilityLabel("Boxy, the Davey mascot")
    }

    private func draw(_ context: GraphicsContext, k: CGFloat, blink: Bool) {
        func p(_ x: CGFloat, _ y: CGFloat) -> CGPoint { CGPoint(x: x * k, y: y * k) }
        func box(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat, _ radius: CGFloat) -> Path {
            Path(roundedRect: CGRect(x: x * k, y: y * k, width: w * k, height: h * k), cornerRadius: radius * k)
        }
        let face = Color(red: 0.11, green: 0.11, blue: 0.12), light = Color(red: 0.36, green: 0.61, blue: 1)

        var jacket = Path()
        jacket.move(to: p(36, 228))
        jacket.addLine(to: p(36, 214))
        jacket.addArc(tangent1End: p(36, 162), tangent2End: p(88, 162), radius: 52 * k)
        jacket.addLine(to: p(152, 162))
        jacket.addArc(tangent1End: p(204, 162), tangent2End: p(204, 214), radius: 52 * k)
        jacket.addLine(to: p(204, 228))
        jacket.closeSubpath()
        context.fill(jacket, with: .color(Theme.accent))

        var strap = Path()
        strap.move(to: p(74, 168)); strap.addLine(to: p(90, 190))
        strap.move(to: p(166, 168)); strap.addLine(to: p(150, 190))
        context.stroke(strap, with: .color(.white), style: StrokeStyle(lineWidth: 5 * k, lineCap: .round))

        let head = box(75, 62, 90, 98, 36)
        context.fill(head, with: .color(Color(red: 0.86, green: 0.91, blue: 1)))
        context.stroke(head, with: .color(Theme.accent), lineWidth: 8 * k)

        var cap = Path()
        cap.move(to: p(68, 86))
        cap.addCurve(to: p(122, 34), control1: p(68, 50), control2: p(92, 34))
        cap.addCurve(to: p(172, 86), control1: p(152, 34), control2: p(172, 54))
        cap.closeSubpath()
        context.fill(cap, with: .color(Theme.accent))
        context.fill(box(50, 80, 98, 14, 7), with: .color(light))

        for x: CGFloat in [99, 131] {
            context.fill(blink ? box(x, 114, 10, 4, 2) : box(x, 104, 10, 24, 5), with: .color(face))
        }
        var smile = Path()
        smile.move(to: p(106, 138)); smile.addQuadCurve(to: p(134, 138), control: p(120, 149))
        context.stroke(smile, with: .color(face), style: StrokeStyle(lineWidth: 6 * k, lineCap: .round))

        context.fill(box(103, 176, 34, 16, 5), with: .color(.white))
        context.fill(box(80, 184, 80, 44, 10), with: .color(.white))
        let lens = box(106, 192, 28, 28, 14)
        context.fill(lens, with: .color(light))
        context.stroke(lens, with: .color(face), lineWidth: 5 * k)
        context.fill(box(143, 191, 9, 9, 3), with: .color(light))
    }
}
