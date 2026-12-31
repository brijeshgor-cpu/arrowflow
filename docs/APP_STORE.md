# Getting Pointivo on the App Store without a Mac

The App Store name is **Pointivo: Arrow Puzzle** ("ArrowFlow" was taken on the App Store, "Pointivo" exists on Google Play). The home-screen name is Pointivo. **Risk the owner accepted:** POINTIVO is a US trademark of Pointivo, Inc. (serial 86708509, filed 2015, covering mobile app software); if they complain, Apple can ask for a rename. The web game keeps the name ArrowFlow; `app/build.mjs` swaps the name in the app build. The bundle ID stays `com.bg27studios.arrowflow` (players never see it).

Same route as Bench of Rivals (its `docs/NEW_APP_CHECKLIST.md` has the full lessons: review video, the seven answers, resubmitting). Never send anyone the `.p8` key, the certificate files or the Apple login.

**Already set up for the account:** Apple Developer membership, Paid Apps Agreement, tax and bank details, Small Business Program application, Codemagic with the Apple key (named `Bench of Rivals`, which works for every app on the account), bg27studios.com and its contact email.

## What is free and what is paid
| | |
|---|---|
| Free | Levels 1–20 and the daily puzzle (your own time, best and streak), no adverts |
| Paid, one-off | **Unlock all 500 levels**, levels 21–500, £3.99 |
| Leaderboard | Web version only. The app has none and sends nothing to any server (simpler review, "Data Not Collected"). Possible later: Game Center leaderboards. |
| Web version | Stays fully free for now (`brijeshgor-cpu.github.io/arrowflow`). The lock only exists in the iPhone app (`AF_NATIVE`). |

## 1. App ID and listing (developer.apple.com and appstoreconnect.apple.com)
1. https://developer.apple.com/account/resources/identifiers > **+** > App IDs > App. Description `Pointivo`, explicit bundle ID `com.bg27studios.arrowflow`. In-App Purchase is ticked by default. Permanent once uploaded.
2. App Store Connect > **Apps > + > New App**: iOS, name `Pointivo: Arrow Puzzle`, primary language English (U.K.), that bundle ID, SKU `pointivo`. If Apple says the name is taken, stop and tell Claude (the free alternative checked was `Lineslip: Arrow Puzzle`).
3. In the app, **Monetization > In-App Purchases > +**:

| Field | Value |
|---|---|
| Type | Non-Consumable |
| Reference name | Full game |
| Product ID | `com.bg27studios.arrowflow.full` (must match exactly) |
| Price | £3.99, base country United Kingdom |
| Display name | Unlock all 500 levels |
| Description | Levels 21 to 500, from Challenging to Mythic |
| Family Sharing | On (optional, recommended) |
| Review screenshot | The unlock screen, from TestFlight (after level 20, or Settings > Unlock all 500 levels) |

## 2. Signing (one-off, about 10 minutes)
1. Apple: **Profiles > + > App Store Connect**, choose `com.bg27studios.arrowflow` and the existing Apple Distribution certificate (the one made for Bench of Rivals), name it `Pointivo App Store`, generate.
2. Codemagic: **Team settings > Code signing identities > iOS provisioning profiles > Fetch profiles**, and pick it.

## 3. Build
1. Codemagic > **Add application** > GitHub > `brijeshgor-cpu/arrowflow`. It finds `codemagic.yaml`.
2. Optional first: start the workflow **Pointivo compile check only** (no Apple key needed).
3. Start **Pointivo to TestFlight**. About 10–15 minutes. It uploads to App Store Connect by itself.

## 4. Test on your iPhone (TestFlight)
App Store Connect > **TestFlight > Internal Testing > +**, add yourself, automatic distribution on. Purchases in TestFlight are free.

**Record the review video before buying** (see Bench of Rivals' checklist §3). Then check:
- [ ] Levels 1–20 play; after clearing 20, "Next level" shows the unlock screen with £3.99
- [ ] Daily puzzle plays; finishing shows your time, best and streak (no leaderboard)
- [ ] Buy unlocks level 21 straight away
- [ ] Delete the app, reinstall: the menu offers level 21+ again (or Settings > Restore purchase does)
- [ ] Music, vibration on taps, Line spacing, light and dark
- [ ] Aeroplane mode: levels still play

## 5. Submit
- **Support URL** `https://bg27studios.com/pointivo/` · **Privacy URL** `https://bg27studios.com/pointivo/privacy/` (both in the `rivals-support` repository).
- **Text to paste**: `docs/STORE_LISTING.md`. **Screenshots**: `npm run build` in `app/`, then `node tools/store-shots.cjs` (6.9-inch, 1320 × 2868).
- **App Privacy**: **Data Not Collected** (the app has no leaderboard, analytics or account; Apple handles the purchase).
- **Pricing and Availability**: all countries except **China mainland** (it needs a security assessment and licence).
- **Age rating**: no violence, gambling or mature themes, no user-generated content, no unrestricted web access.
- Version page: attach the in-app purchase, then **Add for Review** on both the version and the purchase.

## Leaderboard: web only
The app hides the daily leaderboard (`body.app` in index.html) and never contacts the Worker, so guideline 1.2 (user content) doesn't apply. The web version keeps it, with the nickname filter (`worker/README.md`). To bring rankings to the app later, use Game Center (Apple moderates names).

## Updating the app later
Change the game as usual, raise `version` in `app/build.mjs` (App Store version, started at 1.0.0; the web game's VERSION is separate), create that version in App Store Connect, then start the Codemagic build again. Test with `node test/app.e2e.cjs` (after `npm ci && npm run build` in `app/`, Node 24 for `cap sync`).

## Submission log
- **31 Dec 2026:** version 1.0 (build 1) and "Full game" submitted for review, release set by the owner. Mac and Vision Pro availability turned off. Apple ID 6854593765.

Lessons from this submission (on top of Bench of Rivals' checklist):
- The 1320 × 2868 screenshots go in **iPhone with Dynamic Island (large display)**. "iPhone with Face ID (large display)" is the older 6.5" slot and rejects them as "File dimensions are invalid".
- The version page hides "In-App Purchases and Subscriptions" in the new layout. Add the purchase from its own page with **Add for Review**; it joins the draft submission. Its status reads "Prepare for Submission" until then, which is normal.
- The App Store version is set in `app/build.mjs` (1.0.0), separate from the web game's VERSION.

## Version 1.1: Beyond Mythic pack (built, not released)

Branch `pack-501`. Owner's decision: paid level packs instead of a free Endless mode, first pack levels 501–700 at £1.99,
released once 1.0 shows a sales signal (a few weeks of sales, or reviews asking for more levels).

**What it does (app only; the web game stays at 500 levels, all free):**
- Levels 501–700 need a second non-consumable purchase, `com.bg27studios.arrowflow.pack1` ("Beyond Mythic"). Tier: Beyond Mythic.
- The board grows from 29×46 at level 500 to 32×51 at 700. Measured (generator, levels 651–700 vs 451–500): about 21% more lines
  and 18% deeper chains. At a fixed 29×46 the depth barely rose (+7%), so the board had to grow. Zoom and pan handle the size.
- Levels 1–500 and every daily puzzle are unchanged (checked: identical boards against `main`).
- The pack is offered only from level 500: clearing 500 shows "All 500 levels cleared" with "See levels 501–700", the menu shows
  "Unlock level 501", and Settings shows "Unlock levels 501–700". Restore and a reinstall bring back both purchases.
- App version 1.1.0 (`app/build.mjs`). Tests: `test/app.e2e.cjs`, 35 checks.

**To release it:**
1. App Store Connect → Pointivo → Monetization → In-App Purchases → **+** → Non-Consumable.
   Reference name `Beyond Mythic`, Product ID `com.bg27studios.arrowflow.pack1` (exactly). Price £1.99 (excluding China mainland,
   as for the full game). Display name "Beyond Mythic", description "200 extra levels, 501 to 700, on bigger boards." Review screenshot:
   the pack sheet (ask Claude to make it). Availability: iPhone only.
2. Merge `pack-501` into `main` (Claude). Check the web game still stops at 500.
3. App Store Connect → **+ Version** 1.1, "What's New": "Beyond Mythic: 200 new levels, 501 to 700, for players who've finished all 500."
4. Codemagic → "Pointivo to TestFlight" on `main`. Test in TestFlight with a Sandbox account: buy the full game, set progress past 500
   (or play there), buy the pack, delete and reinstall, Restore.
5. Add build 1.1 and the Beyond Mythic purchase to the version (In-App Purchases section), review notes: "Version 1.1 adds a second
   non-consumable purchase, Beyond Mythic (levels 501–700). It is offered only after level 500. To test, buy the full game, then
   tap Settings → Unlock levels 501–700 is shown once level 500 is reached; in Sandbox the reviewer can also reach it from the
   menu after clearing level 500." Then submit.
