# Davey Money

How Davey makes money. The company plan is `REVENUE.md` in the Code root; the ledger is `GTM.md`.

## Price and rail

Free to download (ASC 6794988951), iPhone, iPad and Mac. From 55.7.0, Davey Pro is $1.99 a month or $14.99 a year after 3 free days, sold through the App Store. Apple keeps 15%. Free on the web at davey.jaybulb.com, where there is no Pro.

## What is actually sold

Handing a screen to a developer or a room: React and SwiftUI code, the build brief for Claude Code, presenting a deck and sharing it as PowerPoint. The whole editor, files, play mode, review, and text, Markdown, ASCII, HTML and image export stay free.

Anyone who had Davey before 55.7.0 keeps everything (`ProPlan.hadItBefore`).

## What an account gets

An account is optional and unlocks nothing paid. It is an email, a password and a display name on jaybulb-api. Signed in you can set your name, sign out, or delete the account from Profile. Everything works signed out (`src/lib/account.js`, `ios/App/AccountSheet.swift`, `src/components/AccountPanel.jsx`).

Pro does not use an account. `ProStore` asks the App Store on the device (`ios/App/AppPro.swift`), and it is not live until 55.7.0 ships.

Ways to gate something on an account (none built; Joshua's call):

1. Keep Pro on the App Store, as now. No server, and the last answer is kept for offline use. Recommended until cloud projects exist.
2. Gate a free feature behind sign-in alone. Nothing is paid, and it breaks "works without an account" in `docs/PRIVACY.md` and the whitepaper.
3. Gate a server feature by account entitlement, such as cloud projects (roadmap v62). This needs jaybulb-api to store plan status, a second billing source.

## Who pays and why

A product person or developer who draws a screen and wants the code for it, or has to show it to people.

## Cost to serve

Describe it and Translate call Workers AI (Llama 3.3 70B) through the `[ai]` binding, from the app origin only. The code's own note says the daily quota is the ceiling on what it costs. Translate takes at most 200 strings of 200 characters, 8,000 in all, per call. ElevenLabs narrated the launch ad only. It is not in the app. The code sets no dollar cap.

## Where we are

- 2026-09-20: price set to $0.99.
- 2026-10-18: iOS 2.0.0 went to review.
- 2026-10-19: renamed to Davey. The old names are listed in `CLAUDE.md`.
- Last read in the old file (date not recorded): 27 downloads, 706 store impressions and 102 page views. Every download came while the app was free.
- Revenue: no verified number (the App Store Connect key cannot read sales yet).

## Next

Once 55.7.0 is live, read the first month of trials against downloads.

## Change it

Plan prices live in App Store Connect and in `ios/UITests/Davey.storekit`. Only with Joshua's yes in chat.

*ASC 6794988951. Verified 2026-11-02.*
