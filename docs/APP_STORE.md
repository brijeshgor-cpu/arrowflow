# Getting ArrowFlow on the App Store without a Mac

Same route as Bench of Rivals (its `docs/NEW_APP_CHECKLIST.md` has the full lessons: review video, the seven answers, resubmitting). Never send anyone the `.p8` key, the certificate files or the Apple login.

**Already set up for the account:** Apple Developer membership, Paid Apps Agreement, tax and bank details, Small Business Program application, Codemagic with the Apple key (named `Bench of Rivals`, which works for every app on the account), bg27studios.com and its contact email.

## What is free and what is paid
| | |
|---|---|
| Free | Levels 1–20 and the daily puzzle (with leaderboard), no adverts |
| Paid, one-off | **Unlock all 500 levels**, levels 21–500, £3.99 |
| Web version | Stays fully free for now (`brijeshgor-cpu.github.io/arrowflow`). The lock only exists in the iPhone app (`AF_NATIVE`). |

## 1. App ID and listing (developer.apple.com and appstoreconnect.apple.com)
1. https://developer.apple.com/account/resources/identifiers > **+** > App IDs > App. Description `ArrowFlow`, explicit bundle ID `com.bg27studios.arrowflow`. In-App Purchase is ticked by default. Permanent once uploaded.
2. App Store Connect > **Apps > + > New App**: iOS, name `ArrowFlow` (if taken, `ArrowFlow: Calm Puzzle`), primary language English (U.K.), that bundle ID, SKU `arrowflow`.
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
1. Apple: **Profiles > + > App Store Connect**, choose `com.bg27studios.arrowflow` and the existing Apple Distribution certificate (the one made for Bench of Rivals), name it `ArrowFlow App Store`, generate.
2. Codemagic: **Team settings > Code signing identities > iOS provisioning profiles > Fetch profiles**, and pick it.

## 3. Build
1. Codemagic > **Add application** > GitHub > `brijeshgor-cpu/arrowflow`. It finds `codemagic.yaml`.
2. Optional first: start the workflow **ArrowFlow compile check only** (no Apple key needed).
3. Start **ArrowFlow to TestFlight**. About 10–15 minutes. It uploads to App Store Connect by itself.

## 4. Test on your iPhone (TestFlight)
App Store Connect > **TestFlight > Internal Testing > +**, add yourself, automatic distribution on. Purchases in TestFlight are free.

**Record the review video before buying** (see Bench of Rivals' checklist §3). Then check:
- [ ] Levels 1–20 play; after clearing 20, "Next level" shows the unlock screen with £3.99
- [ ] Daily puzzle plays, and posting a time works
- [ ] Buy unlocks level 21 straight away
- [ ] Delete the app, reinstall: the menu offers level 21+ again (or Settings > Restore purchase does)
- [ ] Music, vibration on taps, Line spacing, light and dark
- [ ] Aeroplane mode: levels still play

## 5. Submit
- **Support URL** `https://bg27studios.com/arrowflow/` · **Privacy URL** `https://bg27studios.com/arrowflow/privacy/` (both in the `rivals-support` repository).
- **Text to paste**: `docs/STORE_LISTING.md`. **Screenshots**: `npm run build` in `app/`, then `node tools/store-shots.cjs` (6.9-inch, 1320 × 2868).
- **App Privacy** (not "Data Not Collected", because of the leaderboard): Gameplay Content, and Other User Content (nickname). Both: not linked to the user, not used for tracking, purpose App Functionality.
- **Age rating**: no violence, gambling or mature themes. User-generated content: yes, public leaderboard nicknames (see the uncertainty below).
- Version page: attach the in-app purchase, then **Add for Review** on both the version and the purchase.

## Leaderboard nicknames (Apple guideline 1.2)
Apple asks apps with public user content for a filter, a way to report it and a contact. The Worker filters nicknames (swear words, slurs, sexual terms, disguised spellings; see `worker/README.md`), offensive names can be reported to bg27studios@proton.me, and a reported name is removed by adding it to `cfg:banned` (no deploy). The review notes say so.

## Updating the app later
Change the game as usual, bump `VERSION` (the App Store version follows it), then start the Codemagic build again. Test with `node test/app.e2e.cjs` (after `npm ci && npm run build` in `app/`, Node 24 for `cap sync`).
