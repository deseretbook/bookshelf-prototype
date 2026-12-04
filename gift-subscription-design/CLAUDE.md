# Gift Subscriptions · Working rules

Kept short on purpose: this file loads into every session.
Feature details live in `docs/spec.md`. Read it at the start of every phase; never rely on chat history.

This is the website version of the design kit (deseretbook.com), not iOS/Android.

## How we work (one phase per session)
1. Research → IA → journeys → wireframes (`ux-researcher`) — **done**
2. Hi-fi web: desktop 1440 → mobile 390, then emails 600 / 375 (`adaptive-layout`) — **done, open items in spec**
3. Check the prototype in a browser at both widths (`layout-verifier`)
4. Cart page (not designed yet)
5. Linear handoff doc (`handoff-writer`)
Any UI copy → `ux-copywriter`.

At the end of each phase: update `docs/spec.md` (decisions, open items, status line), then tell me to run `/clear`.

## Token rules
- One phase per session. Hand off through `docs/spec.md`, not chat history.
- Figma: always target one node (`node-id`), never a whole page or file. Use metadata for structure and a screenshot to see a design. Only pull full design context when you need it.
- Images (Mobbin, Figma, browser screenshots) are expensive. Look once, write down what matters in text, and don't re-attach.
- Browser checks: measure values in code first (sizes, gaps, overflow). Take one screenshot per screen at the end to confirm.
- Run noisy work (builds, logs, checks) in a subagent and return only the summary.

## Devices
- Desktop: 1440 px frame, 1176 px content (132 px side margins)
- Mobile: 390 px frame, 16 px gutter
- Email: 600 px desktop, 375 px mobile
- Printed gift: US Letter 8.5 × 11 in

## Design rules that always apply
- Design system only: Deseret Book web styles in the Figma file (local variables "DB Web", text styles, local components) + Material 3 Design Kit (Desereted Book) icons. No custom components unless the spec says so.
- Buttons: gold (`color/goldButton` #966D2F), fully round. Inputs: 8 px corners. Icons: Material only (brand logos excepted).
- Readers skew older: visible text labels, large targets, no hidden gestures, no surprise layout changes.
- Text case: page and card titles in Title Case ("Redeem Your Gift"); buttons in uppercase; body and helper text in sentence case.
- Screens keep the same name on desktop and mobile. Each screen has a label saying which state it is.
- Prices: Bookshelf+ $12.99/month or $129/year. Platinum Rewards $9.99/month or $99/year. Gifts: 3 months $38.97, 6 months $77.94, 1 year $155.88.

## Figma
- File: https://www.figma.com/design/1jSbKyZIOKcSDcQlpGv25r/Gift-subscription (fileKey `1jSbKyZIOKcSDcQlpGv25r`)
- Hi-fi pages: 06 Home · 07 Offers · 08 Redeem · 09 Emails. Old or replaced screens go to the "🗑️ Draft" page.
- Plugin API: call `appendChild(child)` before setting `layoutSizingHorizontal = "FILL"`.
- To work on another page, call `getNodeByIdAsync(pageId)`, then `setCurrentPageAsync(page)`.
- Text inside instances: node IDs look like `I{instance};{component};{leaf}`. Read `getStyledTextSegments(["fontName"])` before changing `.characters`.
- Load every font a text node uses before editing it (DM Sans Black is easy to miss).
- `resize()` resets auto-layout sizing; set HUG/FILL again after it.
- Use a screenshot to check content accuracy; metadata misses text bugs.

## Prototype
- Source: `prototype/gift-subscription-prototype.html` (single file, images inlined).
- Published: https://claude.ai/artifact/9qTz1kWZvwmEdWkopTPnXp — republish to this URL with the Artifact tool (`url` + this file), never as a new artifact.
