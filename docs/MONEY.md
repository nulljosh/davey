# Davey Money

How Davey makes money. The company plan is `REVENUE.md` in the Code root; the ledger is `GTM.md`.

## Price and rail

Free to download (ASC 6794988951), iPhone, iPad and Mac. From 55.7.0, Davey Pro is $1.99 a month or $14.99 a year after 3 free days, sold through the App Store. Apple keeps 15%. Free on the web at davey.jaybulb.com, where there is no Pro.

## What is actually sold

Handing a screen to a developer or a room: React and SwiftUI code, the build brief for Claude Code, presenting a deck and sharing it as PowerPoint. The whole editor, files, play mode, review, and text, Markdown, ASCII, HTML and image export stay free.

Anyone who had Davey before 55.7.0 keeps everything (`ProPlan.hadItBefore`).

## What an account gets

An account (email, password and display name, through jaybulb-api) gets no feature today. Every feature works signed out, and Davey Pro is bought with the Apple ID, so it needs no account either. Your work is not uploaded, so signing in on a second device brings nothing with it.

- **Free, signed out:** the whole editor, files, play mode, review, text, Markdown, ASCII, HTML and image export, Describe it (web), Capture a page, share links.
- **Davey Pro, no account:** React and SwiftUI code, the build brief for Claude Code, Present and share as PowerPoint.
- **Account only:** your name on Profile, sign in, sign out, delete the account.

Ways to make an account pay-gated, for Joshua to pick:

1. **Keep it as it is (recommended for now).** Nothing to lose, and nobody is asked to sign up before they can draw.
2. **Gate what an account adds, not the account.** When cloud projects ship (roadmap, v62, an owner-only table on jaybulb-api), sync them as Pro. The check goes on the server, so Pro must be known there too.
3. **Gate sign-in.** Not recommended: it locks out everyone who uses Davey signed out, and `src/lib/account.js` promises signed out is first class.

The web has no Pro. Charging on the web would need a payment provider such as Stripe, which is not built.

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
