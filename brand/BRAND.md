# Davey brand kit and design system

**v55.7.0.** The icon is the brand: one screen split by a slanted seam, blueprint on one side, the finished thing on the
other, a pointer on top. The site, the footer, the typeface and these pages are all drawn from it.

`kit/` holds the six brand pages and `kit/davey-brand-kit.pdf`; the same pages are on davey.jaybulb.com/brand. Rebuild
all of it, plus the share picture, after any brand change: `python3 tools/brand-kit.py` (source: `kit.html`, `og.html`).

![Davey](kit/1-cover.png)

## The mark
A rounded tile. Left of the seam, blueprint: a navy grid with wireframe boxes and crosses. Right of it, the sky: a
white screen holding four tiles, red wide on top, yellow tall, green and blue stacked. A white seam leaning 15 degrees,
and a black pointer with a white edge.

- `../Davey.icon` is the source of truth (Icon Composer). `icon-1024.png` is the App Store icon, `icon-tile.svg` and
  `../icon.svg` are the flat copies.
- Every surface is cut from `icon-1024.png`: iOS, Mac and Watch `AppIcon`, web `icon-192`/`512`, favicons, the share
  picture. Change them all together (`tools/icon-surfaces.sh`), never one alone.
- Keep an eighth of the tile clear on every side. Smallest size 16 px. Check it at 29 px before shipping.
- Never recolour a tile, straighten or move the seam, stretch it, turn it, or put it in another shape.
- The name beside it is set in Boxy Heavy, its capitals half the height of the tile.

## Colour
`tokens.css` is the one token file; the app imports it, `ios/App/Theme.swift` mirrors the app's colors and the site
copies what it needs into `landing/landing.css`.

| Name | Hex | Use |
|---|---|---|
| Action | `#1D4ED8` (`#5B9BFF` in the app at night) | actions, links, selection. The one color that means "press me" |
| Blueprint | `#123A8C` to `#0A1F55` | the text side, grid grounds |
| Wire | `#8FD0FF` | lines and words on blueprint; links on the site at night |
| Sky | `#D8EEFF` to `#8CC4FF` | the finished side |
| Red, Yellow, Green | `#FF4F45`, `#FFC928`, `#2FC85A` | tiles: surfaces and pictures, with Ink words |
| Blue | `#1C7BFF` | the fourth tile in pictures. A tile that carries words uses Action instead |
| Ink | `#15161C` | words on light grounds and on the tiles, the pointer |

Small words need 4.5 to 1. White words never sit on red, yellow, green or the tile blue. Nothing is told by colour
alone. One palette means one file: no remote token import. Never brown, beige or purple.

The app keeps its quiet ground (`#F5F5F7`, `#000000` at night) so a person's own design stays the loudest thing on the
canvas. The tiles and grounds are for the site, the kit, the share picture and drawings of the product.

## Type
- **Boxy**, Davey's own display face, drawn in code from the icon (`../type/build_font.py`, proof with
  `../type/proof.py`). Rounds are rounded boxes like the tiles, outside corners are soft like the pointer, dots are
  little tiles. Named for the mascot. Regular 400, Semibold 600, Bold 700, Heavy 800. Headlines, the name, big numbers
  and short labels on the site and in print. Never for body text and never under 13 px.
- **The system font** (SF Pro on Apple devices) for body text and for the whole app: `-apple-system,
  BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif`. App scale 34/40 bold, 22/28
  semibold, 17/24, 15/20, 13/16.
- **Monospace** (`ui-monospace`, SF Mono, Menlo) only inside the character grid and its previews, because the grid is
  the product.

## Space and shape
- 8 point grid: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Radii: cards 28 to 32, tiles 24, grouped lists 20, the canvas 10, controls fully round, icon 22 percent.
- Controls are 48 point capsules, one height in a row. Focus is a 4 point ring.
- The seam leans 15.08 degrees. The blueprint grid is 48 px.
- Motion is 0.2 s ease. The one bigger move is the seam wiping blueprint to colour. All of it honours reduced motion.

## Buttons
Normal is filled Action. Chosen adds a ring and a tick. Pressed is deeper and a little smaller. Locked is grey with a
padlock. A second choice is white with a hairline. A chip carries a small tile and, when chosen, an Ink border.

## Mascot
Boxy is a Main Street guy, the photographer with the shop on the corner: a blueprint-blue hat and shirt, two text
cursors for eyes, a small smile, and a white camera on a strap. The eyes blink every few seconds, and on the web the
camera's flash light blinks too; both stop for reduced motion.

- `mascot.svg` is the source (240 grid). Hat, shirt and lens the Action blue, the face and hat band `#DCE8FF`, the
  flash light `#5B9BFF`, eyes and smile `#1D1D1F`. Never a skin tone: Boxy is drawn in the palette.
- On a dark ground the hat, shirt and lens turn `#5B9BFF`.
- Boxy in text is a stamp in the palette, so the mascot pastes wherever the wireframes do:

```
 ▄███▄
 │▌ ▌│
 │ ◡ │
╭─[○]─╮
```

Boxy appears on the welcome card, the empty canvas and the ad's end card. Never inside the app icon, never with a
frame around it, never with props beyond the camera.

## The real look
Since v36 the canvas shows parts as real controls on artboards, the way a design tool does. They follow the app's
rules: the system font, capsule buttons, hairline borders, the one Action color. Ink and paper colors on a part
override the tokens. Lines, paint, charts, photos and flowcharts stay as characters in both looks. The text look, every
part as characters, is a switch in Settings, and a pasted or exported sketch is always text. A new part ships with
both: its characters and its real twin in `src/lib/real.js` and `ios/App/Real.swift`.

## The parts
The 39 parts are drawn with single-line box characters (`┌─┐│└┘`) so they paste cleanly into any monospace font. Plain
ASCII export maps them to `+ - |`. A new part keeps that look: one line weight, square corners, text padded by one
space inside its frame.

## Voice
Short sentences, plain words, one person at a time. Say what it does, then stop. No em dashes, no emojis, no
"seamlessly". The line: Describe a screen. It takes shape. Underneath it is text, so it pastes anywhere. The footer's
line: Text underneath. Real on top. The older line, "Sketch a screen in plain text", is retired as the pitch.

## The landing
The hero is the icon at work: one screen twice, as text on the blueprint and as the real thing on the sky, split by a
seam you drag with the pointer (`landing/hero.js`, scenes from the engine via `tools/hero-demo.mjs`). Ticking a box or
typing a name rewrites the text side. The real app runs under it (`/app/?demo`). The features sit as the icon's four
tiles on a white screen, each wiping from blueprint to colour. The footer keeps the family order (mark and line, link
columns, fine line, band) and its band is the icon the width of the page: Davey's parts engraved on blueprint left of
the seam and finished right of it (`landing/footer-band.js`). Screenshots are the app itself (`landing/shots/`, from
`tools/landing-shots.sh`). Never a stock photo or a drawn phone.
