![Davey: describe a screen, it takes shape](brand/kit/1-cover.png)

![version](https://img.shields.io/badge/version-v55.7.0-blue)
![license](https://img.shields.io/badge/license-Apache%202.0-green)
[![tests](https://github.com/nulljosh/davey/actions/workflows/test.yml/badge.svg)](https://github.com/nulljosh/davey/actions/workflows/test.yml)

[Use it on the web](https://davey.jaybulb.com) · [App Store](https://apps.apple.com/app/id6794988951)

Describe a screen and it draws. Edit it like Figma, with real buttons, fields and switches. Underneath, every screen is text on a character grid, so it pastes into a README or a chat and stays editable.

![Typing a sentence draws a sign up screen, the Log in button is dragged into place, then Play makes the form work](docs/demo.gif)

Free on the web, iPhone, iPad and Mac, with an optional Davey Pro in the Apple apps. Formerly Icelus.

## Features

Say what a screen is for and it lands on the canvas as parts you can grab. Edit it with 39 parts, auto layout, symbols, grids, brushes and masks. Link buttons to screens and press Play to click through it. Review flags overlaps, unlabeled fields, small taps and low contrast, and fixes what it can. Hand it off as React or SwiftUI code, a build brief for Claude Code, a PDF or plain text. Agents get an API, an MCP server and a GitHub Action that keeps README wireframes whole ([docs/API.md](docs/API.md)).

## Run

```bash
npm install && npm run dev
npm test
```

The demo above is recorded from the live app by `tools/readme-gif.mjs`.

[Whitepaper](docs/WHITEPAPER.md) · [Architecture](docs/ARCHITECTURE.md) · [Brand](brand/BRAND.md) · [Roadmap](roadmap.md) · [Privacy](docs/PRIVACY.md)

## License

Apache License 2.0, 2026 Joshua Trommel.
