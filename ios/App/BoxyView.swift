import SwiftUI

/// Boxy, drawn from brand/mascot.svg on its 240 grid: a Main Street photographer in a hat, with a camera on a
/// strap. The eyes blink unless motion is reduced.
struct BoxyView: View {
    var size: CGFloat = 120
    @Environment(\.accessibilityReduceMotion) private var still

    var body: some View {
        TimelineView(.periodic(from: .now, by: 0.1)) { time in
            let blink = !still && time.date.timeIntervalSinceReferenceDate.truncatingRemainder(dividingBy: 5) > 4.85
            Canvas { context, box in
                let k = box.width / 240
                let pale = Color(red: 0.86, green: 0.91, blue: 1), face = Color(red: 0.11, green: 0.11, blue: 0.12)
                func p(_ x: CGFloat, _ y: CGFloat) -> CGPoint { CGPoint(x: x * k, y: y * k) }
                func block(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat, _ radius: CGFloat, _ color: Color) {
                    context.fill(Path(roundedRect: CGRect(x: x * k, y: y * k, width: w * k, height: h * k), cornerRadius: radius * k), with: .color(color))
                }
                // A flat bottom and two round top corners: the shirt and the crown of the hat.
                func dome(_ left: CGFloat, _ top: CGFloat, _ right: CGFloat, _ bottom: CGFloat, _ radius: CGFloat) {
                    var path = Path()
                    path.move(to: p(left, bottom))
                    path.addArc(tangent1End: p(left, top), tangent2End: p(right, top), radius: radius * k)
                    path.addArc(tangent1End: p(right, top), tangent2End: p(right, bottom), radius: radius * k)
                    path.addLine(to: p(right, bottom))
                    path.closeSubpath()
                    context.fill(path, with: .color(Theme.accent))
                }
                dome(44, 146, 196, 216, 42)
                for x: CGFloat in [92, 148] { block(x - 2.5, 149, 5, 25, 0, .white) }
                block(82, 62, 76, 90, 36, pale)
                dome(86, 32, 154, 72, 20)
                block(86, 58, 68, 10, 0, pale)
                block(66, 70, 108, 12, 6, Theme.accent)
                for x: CGFloat in [103, 128] {
                    if blink { block(x, 102, 9, 4, 2, face) } else { block(x, 94, 9, 20, 4.5, face) }
                }
                var smile = Path()
                smile.move(to: p(108, 126)); smile.addQuadCurve(to: p(132, 126), control: p(120, 136))
                context.stroke(smile, with: .color(face), style: StrokeStyle(lineWidth: 6 * k, lineCap: .round))
                block(104, 164, 32, 14, 5, .white)
                block(84, 172, 72, 36, 9, .white)
                block(107, 177, 26, 26, 13, Theme.accent)
                block(114, 184, 12, 12, 6, pale)
                block(139, 178, 10, 7, 2, Color(red: 0.36, green: 0.61, blue: 1))
            }
        }
        .frame(width: size, height: size)
        .accessibilityLabel("Boxy, the Davey mascot")
    }
}
