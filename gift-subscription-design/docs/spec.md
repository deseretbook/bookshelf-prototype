# Gift Subscriptions · Spec

> The single source of truth between phases. Every subagent reads this file first.
> Keep it to decisions and facts, not discussion. Update it at the end of each phase.

**Status (Dec 4, 2026):** Phase 2 (hi-fi web) done for Home, Offers, Redeem and Emails, desktop + mobile · Prototype matches Figma for Home, Offers, Redeem happy path and Emails · Next: decide next steps (see Open items): Figma TODOs, Cart, pending business decisions, Linear handoff.

## Context
- **What it is:** Bookshelf+ gift subscriptions on deseretbook.com. A buyer gives 3, 6 or 12 months of Bookshelf+; the recipient redeems a code and reads in the Bookshelf+ app.
- **Who it's for:** Buyers (gift givers, often parents/grandparents) and recipients (new, returning or current Bookshelf+ members, including Platinum Rewards members). Readers skew older.
- **Version scope:** V1 = website purchase (Offers → Cart), redemption page, emails (E1–E6) and printed gift. In-app redemption is not in V1 ("Can I redeem in the app? Not yet").
- **Related features and shared rules:** Bookshelf+ subscription (ChargeBee), Platinum Rewards pricing, Deseret Book account sign-in / create-account modals (existing site modals), physical gift cards sold in store (QR + scratch-off code).
- **Figma file:** https://www.figma.com/design/1jSbKyZIOKcSDcQlpGv25r/Gift-subscription
- **Linear:** project "Gift Subscription" P-DBA-344 https://linear.app/dbc/project/gift-subscription-16188730ded3 (was issue DBA-468; holds the end-to-end UX story). Business project: "Gifting Subscriptions" P-PRO-232 (lead Blake Hilst).
- **Prototype:** https://claude.ai/artifact/9qTz1kWZvwmEdWkopTPnXp (source in `prototype/gift-subscription-prototype.html`)

## Research summary
- Research done in DBA-456 (Done) and in the Figma "01 · Research" page.
- **Usability test** (UserTesting, unmoderated think-aloud, 3 desktop + 3 mobile): plan in Claude Doc `17dc16e7-d239-48fb-bd1f-0a7acfdb41bd`; results in Claude Doc `b75360d1-17b3-4369-b896-472747c69a7f` ("Gift Subscriptions · Usability Test Results (Desktop + Mobile)").
- **Key findings:** the UI works; friction is the business model (sales tax at redemption, card on file, auto-renew). Hypotheses H1–H12: 6 confirmed, 4 partly, 1 not confirmed (H9 paying to redeem), 1 new (H12 share by text).
- **Design decisions from the test (applied):** D1 renewal wording · D2 "Number of gifts" · D3 mobile banner · D4 giver message on redeem page · D5 no price in E1 (it gets forwarded) · D6 keep Print · D7 footer link to redeem · D8 share by text ("Copy the gift link").

## Information architecture
1 · Entry points (Home + nav + footer) → 2 · Offers (buy) → 3 · Cart → 4 · Redeem (code → account → confirm → success) → 5 · Emails (E1–E6) → 6 · Printed gift

## Journeys
- **Buyer:** Home hero "Gift a subscription" / nav "Gift Subscription" / footer "Purchase a Gift Subscription" → Offers: choose length, number of gifts, optional recipient(s) + message → Add to cart → Cart → checkout → E2 order confirmation + one E1 per gift → print / forward / text the gift.
- **Recipient (link):** E3 or forwarded E1 / printed QR → Redeem with code prefilled + gift banner → Sign in or Create account (modals) → Confirm (by account type) → Success → E4 → (7 days before the gift ends) E5.
- **Recipient (manual):** footer "Redeem a Gift Subscription" or Offers "Redeem it" → type code ("Where's my code?") → same as above.
- **Reminder:** E3 sent but not redeemed → E6 at 7 and 30 days (only if the buyer added the recipient's email, B2). Reminders go only to the recipient; **the buyer is never told a gift wasn't redeemed.**

## Sections

### 1 · Entry points
- **What it is:** Ways to reach gifting from the site.
- **Screens:** Home (desktop 111:81 · mobile 99:11) on page 06 · Hi-fi · Home (97:11).
- **Behavior:** Home hero slide 1 "Give a Bookshelf+ Subscription" → GIFT A SUBSCRIPTION → Offers. Nav "Gift Subscription" → Offers. Footer › Account: "Purchase a Gift Subscription" → Offers; "Redeem a Gift Subscription" → Redeem (manual). Mobile hides the three promo cards.
- **Copy:** "Give a Bookshelf+ Subscription" / "**Gift 3, 6, or 12 months** of unlimited ebooks and audiobooks in the Bookshelf+ app."

### 2 · Offers
- **What it is:** Buy one or more gift subscriptions.
- **Screens (page 07 · Hi-fi · Offers, 115:11):** Offers page (desktop 118:129 · mobile 115:12) · 1 Gift (199:4797 · 199:2521) · 1 Gift Added (199:5075 · 199:2746) · 1+ Gifts (199:5387 · 199:1865) · 1+ Gifts Added (199:5690 · 199:2962) · Error State (199:5985 · 199:3264).
- **Behavior:** Desktop: title, intro, phone + black "Inspiration wherever you go · 12 months" card image and How It Works on the left; "Your Gifts" card (520) on the right; Questions full width below with answers open. Card: (1) Choose a Length (radio cards, selected = Bookshelf orange), (2) Number of gifts (– / + stepper, max 10), (3) Who it's for (OPTIONAL) → Recipient row expands to name, email, message, your name. 2+ gifts → Recipient 2, 3… + "Use the same message for every gift". "+ ADD ANOTHER GIFT" saves the current gift as a summary row (Gift 1 · 1 Year · For: Sam · Edit / Remove · price) and resets the form. "ADD TO CART — $X" totals all gifts. Invalid email blocks add and shows inline error. Mobile: sticky Add to cart.
- **Copy:** lengths 3 Months $38.97 · 6 Months $77.94 · 1 Year $155.88. "Not added — we'll email the code to you". "Requires a Bookshelf+ subscription with a card on file to redeem." "Never expires. No fees. By purchasing, you agree to the Gift Subscription Terms." "We'll email a separate code for each gift after checkout. Forward it, print it, or give it in person." "Have a gift subscription? Redeem it". Error: "Enter a full email address, like name@example.com."
- **How It Works steps (Dec 7):** numbered circles are Bookshelf orange #EF6F2E with white numbers (was #FF6502 on desktop default, outline elsewhere; no DB Web variable for it yet), all Offers screens desktop + mobile, per review comment "update color to fit Bookshelf theme". Same for the card step numbers (1 Choose a Length · 2 Number of gifts · 3 Who it's for): component "Step header" (114:158) Number circle softened (Dec 8) to `color/bookshelfTint` #FDF1EA with charcoal digit, so only the selected card is strong orange.
- **Outline buttons (Dec 7):** "+ ADD ANOTHER GIFT" and every other Secondary button (incl. Redeem "Create an account") are fully round with a 1 px `color/charcoal` border, white fill, charcoal uppercase text, per Blake's sample on Desktop · 1 Gift. Prototype `.btn.outline` matches.
- **Recipient avatar (Dec 8):** collapsed Recipient row shows Material `person` (Outlined), not `person_add` in an outline-only circle (1 px `color/charcoal`, no fill) (component "Recipient row" 114:170), per Blake's "remove the plus".
- **Selected states (Dec 8):** all selected states use Bookshelf orange instead of teal: length card + Redeem plan card (border + radio `color/bookshelf` #EF6F2E, length card bg `color/bookshelfTint` #FDF1EA, label stays charcoal), checkboxes, OPTIONAL tag (tint bg, stone text), saved-gift icon. New DB Web variables `color/bookshelf` and `color/bookshelfTint`; step circles now bound to `color/bookshelf`. Teal stays for the primary CTA, links (Edit/Remove), success alerts, Best value badge, savings text and gift timeline.
- **FAQ:** Is this a gift card? · What does the person need to redeem it? · What if they already subscribe? · Does it expire? · Can I buy more than one? · Will they be charged anything? · Can I get a refund? (copy = Figma "FAQ row" answers). Shown in a bordered card (8 px corners), + on closed rows and − on the open one, first question open by default (Dec 8, prototype matches Figma).

### 3 · Cart
- **What it is:** One line per gift (length, "For: name"), sales tax $0.00 with note "Sales tax applies to the Bookshelf+ subscription, not the gift.", total, checkout.
- **Screens:** **Not designed in Figma.** Exists only in the prototype.

### 4 · Redeem
- **What it is:** Recipient enters/receives a code, signs in or creates an account, confirms, and the gift is applied.
- **Screens (page 08 · Hi-fi · Redeem, 129:11; sections Mobile 200:10617 · Desktop 203:2517 · Proposal 310:3359):**
  - Code: Already signed in (mobile 200:9120 · desktop 203:2518) · Manual (200:8337 · 203:2707) · With link (129:12 · 203:2889)
  - Sign In modal (413:4755 · 413:4844) · Create Account modal (411:4524 · 411:4657) — replaced the old full-page screens (now on 🗑️ Draft).
  - Confirm: Active (200:7283 · 203:3280) · Not active, card on file (200:10234 · 203:3727) · No card on file (200:10409 · 203:3939) · New member "Confirm" (200:9897 · 203:4667) · Gift shorter than plan (254:5513) · Platinum (254:5588 · 253:3223)
  - Success (200:8095 · 203:4900)
  - Errors: Can't find (200:8500 · 203:5093) · Already redeemed (200:8646 · 203:5278) · Not activated (200:8807 · 203:5463) · Too many attempts (200:8956 · 203:5648)
- **Behavior:** Left column: "Redeem a Gift Subscription", gift banner (only when the code came from a link: "Your gift is waiting", "1 year of Bookshelf+ from Mom", buyer message), How It Works. Right: card. Questions full width below (prototype; Figma TODO). From link: "Code added from your link." → SIGN IN TO REDEEM / CREATE AN ACCOUNT open modals (code shown as saved). Confirm: "Signed in as … Not you?", "Confirm Your Gift" (never "Welcome Back"), Gift subscription row, "Bookshelf+ required for redemption - Please select a plan" (Monthly / Yearly · BEST VALUE · strikethrough + SAVE), Charged to Visa •• 4242 · Change, renewal alert, consent checkbox (required), REDEEM GIFT, legal line. No progress bar, no "Due today" rows. Gift shorter than plan (current model): gift covers its months, then the full chosen plan starts. Success: centered — check, "Your gift has been applied.", "Start Enjoying Bookshelf+" card with app badges, "From Mom" card, "YOUR GIFT SUBSCRIPTION" rows, email note; no How It Works / Questions; desktop single centered column (600).
- **No promo code on Redeem (Dec 8, 2026):** the "Promo code (optional)" field + divider is removed from every Redeem screen in Figma (Code, Confirm, Proposal, Platinum, Stacked discounts). Automatic sale lines ("Applied automatically") still appear in some breakdowns. The prototype never had the field.
- **Platinum:** $9.99/month or $99.00/year (strikethrough $119.88, SAVE $20.88); renewal alert at $9.99 per month. Platinum gets more months for the same gift (e.g. 13 months; ChargeBee calculates). Never say "discount" or "credit".
- **Errors (copy):** Invalid "We can't find that code. Check for typos and try again, or contact Customer Service." · Used "This gift has already been redeemed. If that wasn't you, contact Customer Service." · Not active "This gift wasn't activated when it was bought. Bring your receipt to any Deseret Book store, or contact Customer Service." · Locked "Too many attempts. Please wait 15 minutes and try again, or contact Customer Service." + disabled Continue + "You can try again at 2:45 PM."
- **Modals:** follow the live site modals (DB logo, title, Sign in ↔ Create account links), with gold button, eye icon on passwords, gift code line. Their error states are not designed (they exist on the live site).
- **FAQ:** Already subscribe? · Will I be charged? · Do I need a Bookshelf+ subscription? · Can I redeem in the app? · What if I cancel? ("You keep Bookshelf+ until your gift subscription ends. Canceling only stops your subscription from renewing after that.")
- **Proposal (not current model):** "Prorated first year" for 3/6-month gift + Yearly: "What your gift covers" card with 12-month timeline (gift months teal, paid months sand, trial gold for new members), breakdown (Yearly plan $129.00 · Your gift −$32.25 / −$64.50 · Remaining 9/6 months $96.75 / $64.50 plus tax), "Charged to" inside the card, no exact dates ("when your gift ends"). Screens for Returning and New member, Confirm + Success, desktop + mobile in section 310:3359. Designer prefers the current model (gift months, then the full year).

### 5 · Emails
- **Screens (page 09 · Hi-fi · Emails, 151:11; sections Mobile 205:11549 · Desktop 209:43):** E1 Ready to give (151:76 · 209:46) · E2 Order confirmation (151:197 · 209:112) · E3 Gift received (151:304 · 209:171) · E4a New member (151:406 · 209:223) · E4b Existing/returning (151:507 · 209:272) · E4c Platinum (151:612 · 209:318) · E5a Gift ending (151:698 · 209:368) · E5b Gift ending Platinum (151:758 · 209:400) · E6 Gift reminder (286:91 · 286:205).
- **Behavior:** Buyer gets E2 + one E1 per gift (from orders@). Recipient gets E3 (if B2), E4 after redeeming, E5 7 days before the gift ends, E6 at 7 and 30 days if not redeemed (from bookshelf@). E6 step 2 is dynamic: no account / has account / already Bookshelf+. E7 (finish redeeming) was removed on purpose. A buyer "not redeemed" email (E8) was rejected.
- **Copy rules:** "1 year" lowercase; "-From Mom" signature; fine print "renews at your plan's price, plus tax, unless you cancel"; E2 has Total row; E4 rows Gift + Renews after.
- **Prototype:** emails open in a generic mail-app simulation (Buyer and Recipient inboxes).

### 6 · Printed gift
- **Screens:** Printed gift · Letter (274:4259) on page 09. Fold-over card with QR, code, From line and message.

## Adaptive rules
- Desktop 1440: two columns (left 600, card 520), Questions full width below.
- Mobile 390: one column; card right after the banner; How It Works, then Questions; header with menu + separate Search row; Home promo cards hidden.
- Modals: desktop centered (Create Account 1000, Sign In 560); mobile full width minus 16 px, fields stacked.
- Emails: 600 desktop / 375 mobile, same content.

## Build checks
| Screen | Matches Figma | Changed after the check |
| -- | -- | -- |
| Home (1440 / 390) | Yes | Slide 2 invented (Nativity) — Figma has slide 1 only |
| Offers happy path | Yes | Unnamed-recipient summary wording (Figma TODO) |
| Redeem happy path | Yes | Questions moved full width; no progress bar; no Due today (Figma TODOs) |
| Emails E1–E6 | Yes | Internal notes removed; mail-app simulation |

## Engineering notes
- Months covered, billing dates and Platinum extra months come from ChargeBee; designs show examples.
- Gift codes never expire; code entry ignores capitals and dashes.
- Lockout after too many attempts: 15 minutes.

## Platform differences
|  | Desktop | Mobile | Decision |
| -- | -- | -- | -- |
| Add to cart | In card | Sticky at bottom | Done |
| Home promos | 3 cards | Hidden | Done |

### Blake review · Dec 4, 2026 (post-launch cosmetic pass)
- **Goal:** this is the final cosmetic pass. Mocks must show only scenarios that are live. Anything not live (promo code, prorated-first-year proposal, unconfirmed pricing) goes to 📦 Archive or a "Future" area so devs aren't confused.
- **Style guide:** check every Offers + Redeem screen against the current DB style guide (fonts, colors). The live modal uses old style guide fonts.
- **Offers:** "Your gifts" 1-2-3 steps use a light Bookshelf orange instead of yellow. ADD ANOTHER GIFT becomes a pill (round) button. The recipient icon is a person with no plus.
- **Redeem · promo code:** not live; removed from all mocks (done Dec 8). Possible early 2027.
- **Redeem · Order breakdown (always shown on Confirm):** Blake's frames are in the Desktop section (Monthly no Platinum 820:30798 · Monthly + Platinum 817:30745 · 3-month on Yearly 817:30685 · 6-month on Yearly, gift covers it 817:30655 · 6-month on Yearly, gift doesn't cover it 820:30768 · 12-month on Yearly 817:30715). Rows: plan price → automatic discounts (BLACKFRIDAY coupon, Platinum member price, "Applied automatically") → Your price (only when there is a discount) → "Your gift · N months — Covers N months" (no dollar value for the gift) → "Due today" or "Due on {date}" → "Then renews on {date} at {price}". Merge these into the existing Confirm cards ("meld it with the other one").
- **Order breakdown in Confirm cards (done Dec 8):** placed right after the plan options. Monthly, no Platinum → Confirm New member (200:9897 · 203:4667), Not active (200:10234 · 203:3727), No card (200:10409 · 203:3939). Monthly + Platinum → Platinum (254:5588 · 253:3223), replacing the old "Price breakdown". 3-month on Yearly → Gift shorter than plan (254:5513), without the Platinum row: $129 − $39 = $90, due $51.03 plus tax (derived from Blake's formula, not in his frames). Removed the "Due today" summary row (mobile New member). Monthly cards' renewal alert now says $12.99 per month (it said $129.00 per year). Blake's source frames stay in the Desktop section for reference.
- **Done Dec 8:** "Plan option" component (128:206) has a new "Platinum tag" boolean; on in mobile Platinum. Consent checkbox added to both Platinum cards. Billing address now sits above "Your payment card" on the Confirm cards that collect a card (New member 200:9897 · 203:4667, No card on file 200:10409 · 203:3939). Proposal and Stacked-discounts screens weren't touched (to be archived).
- **Gift timeline removed (Dec 8):** the 12-segment month bar and its labels/legend are gone from every "What your gift covers" card on 08 · Redeem (18 cards: Proposal, "Redeem card · N month gift", Stacked discounts). Pages 08.5 (Blake) and 08 · Redeem 2 still have them.
- **All breakdowns match (Dec 8):** every remaining "What your gift covers" card on 08 · Redeem (Proposal ×8, "Redeem card · N month gift" ×6, Stacked discounts ×4) is now an "Order breakdown" built from Blake's frames: no dollar value for the gift, no free-trial row, no estimated tax, one due row, then "Then renews on …". "Charged to" sits below the breakdown, outside it. Yearly + Black Friday: 3 months $90 → $51.03 due · 6 months $12.06 · 12 months $0.00. Platinum only (no coupon): $102 → $63.03. Monthly: Due today $0.00, renews when the gift ends (3/2/2027, 6/2/2027, 12/2/2027). Proposal screens' alert + consent now use the standard copy, so they no longer show the prorated model — their names still say "Proposal (prorated first year)".
- **Legal renewal text (Dec 8):** every Confirm card uses exactly "After your gift ends Bookshelf+ renews automatically at {price} per {month|year}, plus sales tax, until you cancel. No minimum commitment. Cancel anytime online in your Deseret Book account." The price matches the selected plan: $12.99/month · $129.00/year · Platinum $9.99/month · Platinum $99.00/year. Consent: "I agree that Bookshelf+ renews automatically as described above until I cancel." Platinum renews at the Platinum price, so the Platinum breakdowns' "Then renews" lines say $9.99/month or $99.00/year. Stacked Platinum screens now use −$30.00 (→ $99.00/year, matching the plan option), not Blake's −$27.00: Platinum only $99 → $60.03 due; Platinum + Black Friday $60 → $21.03 due. Removed duplicate "Due today" summary rows. Blake's reference frames 817:30745 / 817:30685 / 817:30655 / 820:30768 / 817:30715 still show −$27 and renew at full price — confirm with Blake.
- **Gift model:** gifts are a term length, not a dollar value. On Monthly, the gift always covers its months and nothing is due today. On Yearly, a 3- or 6-month gift is subtracted from the year's price. If it covers the price, $0 is due. Blake still has to confirm with Tim what happens to the extra value.
- **Platinum:** say "Platinum" on the Monthly/Yearly plan options; the breakdown also shows the Platinum line.
- **Free trial:** stated above the breakdown, so no breakdown line is needed (optional "Free trial" line if eligible).
- **Remove "estimated tax".** Keep the legal text and the "I agree…" consent checkbox; Blake may update the legal copy.
- **Chargebee checkout constraint:** billing address goes **above** the card; the card field loads only after the address is filled. The layout can't change much (fonts maybe).

## Open items
**Figma TODOs (notes are on the canvas):**
- [ ] Offers: summary for a saved gift with unnamed recipients ("For: Sam · 2 codes emailed to you"), desktop + mobile.
- [ ] Redeem: add a visual for manual code entry (no gift banner today).
- [ ] Redeem: move Questions to a full-width section below (like Offers), all screens.
- [ ] Redeem: remove the Account → Redeem progress bar and the "Due today" rows (removed in prototype only).
- [ ] Redeem: desktop Confirm frame preview still shows "Welcome Back" + teal button — check it.
- [ ] Redeem: Yearly option strikethrough shows "$129.00/year SAVE $26.88" (strikethrough equals the price) on regular Confirm cards — fix the reference price.
- [ ] Emails: the orange gift card image is only 56 px; place a larger image for sharper output.
- [ ] Cart page: design desktop + mobile.

**Business decisions (Blake / Finance):**
- [ ] Order breakdown math: "6-month on Yearly, no coupon" shows $129 − $27 = $103.00 → $25.06 due; should be $102.00 → $24.06. Yearly frames say "Due on 12/4/2027" (after the 12/2/2027 renewal) — likely meant today. Confirm with Blake.
- [ ] Tim/Chargebee: what happens when a gift is worth more than the yearly price (extra value).
- [ ] B1 — revisit the redeem payment model (sales tax + card on file + auto-renew were the main friction).
- [ ] B2 — send E3 at launch, or only when the buyer adds the recipient's email (E6 depends on it).
- [ ] Prorated first year: keep the current model or adopt the proposal? If proposal: prorate by months ($32.25) or by gift value ($38.97 → $90.03)? Charge when the gift ends?
- [ ] Platinum: confirm months, dates and yearly price come from ChargeBee (PRO-200, DEV-2813).
- [ ] Sales tax vs. gifted term coverage (PRO-203).
- [ ] Confirm canceling never shortens or refunds the gift (FAQ "What if I cancel?").

**Handoff:**
- [ ] Update the Linear project description (P-DBA-344) with the latest decisions, then write "Gift Subscriptions · Design spec by section" with `handoff-writer`.

## Usability test
- Plan: Claude Doc `17dc16e7-d239-48fb-bd1f-0a7acfdb41bd` · Results: Claude Doc `b75360d1-17b3-4369-b896-472747c69a7f`
- Prototype link: https://claude.ai/artifact/9qTz1kWZvwmEdWkopTPnXp (Prototype panel: Jump to any screen; Redeem entry; Account type; Signed in; Platinum; Buyer message; Code error; Gift length + "Prorated first year"; Device)
- Related Linear: DEV-2815 Offers · DEV-2812 Redemption states · DEV-2816 Emails · DEV-2828 Several gifts · PRO-200 Platinum · DEV-2813 ChargeBee · DEV-2829 Physical card QR/codes
