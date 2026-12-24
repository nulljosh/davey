# Davey loop handoff (2026-12-01, early afternoon)

## What the loop is

A /loop that works `roadmap.md` one item per tick: build the smallest version that works, web first and then the Swift port, test both sides, commit, push, deploy the web, tick the item. Each finished version gets a bump, a tag and new App Store text. The icon is the box of glyphs and stays. Joshua's bar is A+ on every screen, checked in the simulator and in a headless browser. The tick rules, the launch queue and the watch items live in `~/.claude/loops/davey.md`. Versions follow one major per era (56 to 60) with one minor per line.

## Where things stand

- The repo is at 55.6.0, tagged `v55.6.0`, released on GitHub, deployed, and CI is green.
- Icelus is now Davey everywhere. The repo is `nulljosh/davey`, the folder is `~/Documents/Code/davey`, and the web is live at davey.jaybulb.com. icelus.jaybulb.com still serves shipped builds.
- 55.6.0 brings a new landing page in the same layout as Plank and Keyrate, with real pictures of the app. Describe now draws only what you name, with no padding. Modal, Tabs and Browser parts were fixed on web, Apple and Kotlin. Weak test checks became exact ones, which is how those bugs were caught. A real /privacy page is up, and the price copy says free, since the store has been free since 2026-11-25.
- The repo is tidied: docs live in `docs/`, launch drafts in `launch/`.
- Native: the App Store name still says Icelus, and the privacy URL still points at the lapsed heyitsmejosh.com domain. Both change on the next store submission. Apple locks those fields while two versions are live.
- The plan for 56 to 60 is in the vault page `wiki/pages/davey.md`.

## Next, in order

1. Next store submission: the Davey name and the privacy URL, `https://davey.jaybulb.com/privacy`, on the app info.
2. The /mobbin gap rows, one minor each from 55.7, before 56.0.

## Restart prompt

```
/loop Read ~/.claude/loops/davey.md and run one tick.
```

- When 55.7.0 is live in the App Store, put this back at the end of the first answers in the FAQ on the landing page (taken out 2026-12-23, it was not true yet): "In the Apple apps, Davey Pro adds React and SwiftUI code, a build brief and PowerPoint for $1.99 a month or $14.99 a year, after 3 free days."
