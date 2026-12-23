# Davey roadmap

Goal: **v10.0.0, the plain-text design tool for people and agents.** You sketch a screen, an agent
sketches a screen, and the result is text that pastes anywhere. Research behind the order is in
[docs/RESEARCH.md](docs/RESEARCH.md).

How a version ships: every item checked, tests green, deployed, and the native apps carry it. Then the
version number bumps and the next list opens. One item at a time, commit and push after each. Every major
gets a new icon and new App Store text. Checkpoints where Joshua gets a report: v3, v5, v10, v20, v50, v100.

**Now:** v56 Transitions (Joshua 2026-10-19: Photoshop and Figma with real elements, toward Claude Design, with a chat to describe a design). v55.0.0 shipped 2026-10-19 (live parts), v54.0.0 shipped 2026-10-19 (play mode), v53.0.0 shipped 2026-10-19 (hotspots), v52.0.0 shipped 2026-10-19 (copy deck), v51.0.0 shipped 2026-10-19 (access check), v50.0.0 shipped 2026-10-19 (inspect; Era 5 Figma done), v49.0.0 shipped 2026-10-19 (grids), v48.0.0 shipped 2026-10-19 (libraries), v47.0.0 shipped 2026-10-19 (variables and modes), v46.0.0 shipped 2026-10-19 (properties), v45.0.0 shipped 2026-10-19 (sizes), v44.0.0 shipped 2026-10-19 (constraints), v43.0.0 shipped 2026-10-19 (auto layout), v42.0.0 shipped 2026-10-19 (heal and expand; Era 4 Photoshop done), v41.0.0 shipped 2026-10-19 (actions: record a few edits, play them on any part), v40.0.0 shipped 2026-10-19 (History panel: named steps, jump to any step, named snapshots), v39.0.0 shipped 2026-10-19 (blend modes, plus UI pass 1: Settings and Profile in the nav bar, grouped Export menu), v38.0.0 shipped 2026-10-19 (masks: crop and clip, web + native), v37.0.1 shipped 2026-10-19 (QA pass), v37.0.0 shipped 2026-10-19 (Describe it chat, web), v36.0.0 shipped 2026-10-19 (real canvas), v35.1.0 shipped 2026-10-19 (design pass), v35.0.0 shipped 2026-10-19 (adjustment layers), v34.0.0 shipped 2026-10-19 (color), v33.0.0 shipped 2026-10-19 (gradients), v32.0.0 shipped 2026-10-19 (selections), v31.0.0 shipped 2026-10-19 (brush and eraser), v30.0.0 shipped 2026-10-19 (agent kit: MCP resources, prompts, worked examples; Era 3 done), v29.0.0 shipped 2026-10-19 (decks: present, PDF, HTML deck), v28.0.0 shipped 2026-10-19 (code export, React and SwiftUI), v27.0.0 shipped 2026-10-19 (handoff brief), v26.0.0 shipped 2026-10-19 (variations), v25.1.0 shipped 2026-10-19 (accounts, Profile and Settings), v25.0.0 shipped 2026-10-19 (capture a page), v24.1.0 shipped 2026-10-19 (beginner pass: basics up front, More for the rest, five-step tutorial on web and native), v24 (design system from code), v23 (critique), v22 (notes), v21 (tweaks), v20.0.0 shipped 2026-10-19 (shading), v19 (variants), v18 (symbols), v17 (layers), v16 (groups), v15 (trees), v14 (sequence diagrams), v13 (flowcharts), v12 (charts), v11 (tables); iOS 12.0.0 is live (ready for sale); launch posts run from the dated queue below.

## v5 Agents
- [ ] Publish to npm as `npx davey`. 2026-10-27: NOT done. npm is not logged in (E401, run `npm login`), `package.json` is `private: true`, and the name `davey` is NOT free (npm holds a 0.0.1-security placeholder). Pick a scoped name (e.g. `@jaybulb/davey`, needs the org) or ask npm to release the name, then drop `private`, set `files`, `npm publish --dry-run`, publish. npm sign-in has no GitHub option (username and password only); ~/.npmrc token returns 401 (dead); Joshua runs `npm login` himself, then publish as @jaybulb/davey (davey is taken).
- [ ] Submit `server.json` to the MCP registry. 2026-10-27: server.json fixed (description 81 chars, version 55.4.0) and validates; HTTP auth file is live at https://jaybulb.com/.well-known/mcp-registry-auth (key in the session scratchpad only). Publish was blocked by the permission classifier (public surface). To finish: `mcp-publisher login http --domain jaybulb.com --private-key <hex of the matching ed25519 key>` then `mcp-publisher publish` in `davey/`. If the key is gone, generate a new ed25519 key and replace the `.well-known` file in nulljosh.github.io.

## v5.x Hardening (Joshua 2026-10-19: speed, efficiency, stability, security)

## Road ahead

The long plan lives in the wiki page davey.md under Someday: one major per era (56 Prototype, 57 Together, 58 Open everything, 59 Everywhere, 60 The hundred), one minor per line, and the /mobbin gap rows as 55.x minors first. Pull the next line back here when it starts.

- [ ] **55.7.0 Davey Pro:** built and tested; submit iPhone and Mac in its turn (one submission a week). App Store Connect, 2026-12-22: 55.7.0 is not sent yet on iPhone or Mac; 55.6.0 is live on both. Before it goes: the App Privacy label needs email for accounts, and deploy the site the day it goes live (the FAQ and privacy page already name Pro)

## Launch queue (dated, kit in launch/)
- [ ] Reddit r/webdev on 2026-10-26 (post refreshed for v10)
- [ ] Directories: AlternativeTo, Uneed, SaaSHub, Indie Hackers, MCP lists (one per tick, Joshua's yes per form)
- [ ] Product Hunt relaunch, not before 2027-03-21 (Blockframe launched 2026-09-21)
- [ ] Show HN once the account is allowed again

## Waiting on Joshua
- [ ] App Store privacy answers for accounts: email address, linked to the user, for app functionality (the next store submission needs it; it is a dashboard form, Joshua's yes)
- [ ] App Review note: sign-in is optional. Apple may ask for a demo account, which must not be made on the production service without Joshua
- [ ] Cloud projects (v62): a new owner-only table on the shared jaybulb-api, its own release behind jaybulb-api's checks
- [ ] Describe it: type a sentence, get a screen, and Make (a sentence becomes a whole flow), through a model (blocked: needs Joshua's pay decision; ships as a point release the day he picks)
- [ ] Screenshot or sketch to wireframe through a vision model (blocked: needs Joshua's pay decision, Workers AI free tier or a paid key)
- [ ] iCloud sync for projects on Apple devices (blocked: needs the iCloud capability turned on for the App ID, Joshua's yes)
- [ ] Share extension (blocked: a new extension bundle ID to register with Apple, Joshua's yes)

## Open questions for Joshua
- Public repo: say the word and it flips.
- Price, settled 2026-12-18: free to download, Davey Pro $1.99 a month or $14.99 a year on the Apple apps, free on the web.

## Ingested 2026-10-30

## Ingested 2026-10-31

## Ingested 2026-11-08
- [ ] Can we find a better name Probed on Apple 2026-11-08: Sketch, Draft, Wireframe, Blueprint, Mockup and about 95 more are taken. Free: Gouache, Rabbet, Pasteup. Waiting on Joshua to pick or send more ideas.

## Ingested 2026-11-13
- [ ] Needs a stupid simple name. Free picks probed 2026-11-08: Gouache, Rabbet, Pasteup. Joshua wants simpler than those.
- [ ] Better onboarding process. Refresh the onboarding again after the rename.

## Ingested 2026-11-16
- [ ] (Note "Davey") Needs a super stupid simple name, like Dave. Make the mascot a Main Street guy, like a photographer. Dumb down the onboarding process/tutorial too.
  - 2026-12-22: the mascot is a photographer and the tutorial is five steps, on web and native. Left: the name, which is Joshua's pick.
- [ ] (Davey) Anything else it is missing, marketing-wise, distribution and user introductions? The main idea: you upload photos, ideas, words through the chat and it builds it out as UI, like a graphing/blueprinting app similar to Figma.
  - Answered 2026-12-22. Missing, in order: (1) the chat takes text only. A photo goes on the canvas with the Photo tool and the model never sees it (`ChatPanel.jsx`). Photos, sketches and words in the chat that build a screen is a new feature, its own minor. (2) Distribution: `npx davey` is not on npm and the MCP registry entry is not published, both blocked on Joshua's npm login and registry key (v5 above). (3) Launch posts (Product Hunt, Reddit, X, directories, Show HN) wait on Joshua by hand (`launch/checklist.md`). (4) The App Store name and privacy URL still say Icelus and the old domain; the name is Joshua's call and changes on the next submission.
- [x] (Davey) What does making an account get a user? List features and see how we can make this subscription or pay gated. Answered 2026-12-22 in `docs/MONEY.md` ("What an account gets"): an account gets no feature today, and Davey Pro needs no account. Gating an account behind pay waits on Joshua's pick.

## Ingested 2026-11-18
- [x] (Note "Davey") Reference app, link only: Mockup UI/UX Design https://apps.apple.com/ca/app/mockup-ui-ux-design/id1527554407. Q: competitor to study, or features to copy? Decided 2026-12-22: competitor to study, added to the rivals table in docs/STRATEGY.md. Features to copy not picked yet.

## Ingested 2026-12-13

## Ingested 2026-12-17
- [ ] (Note "Davey") Still showing up as Icelus on our Mac. Refresh it, see the latest version and make sure it is shipped.
- [ ] (Note "Davey") Some sort of Stripe payment integration, and a free-for-life unlock for one friend (name is in the vault).
