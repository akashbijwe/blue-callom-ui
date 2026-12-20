# Navax AI pitch deck

- `index.html`: internal pitch deck (arrow keys, F for fullscreen). Unchanged by the client version below.
- `website-proposal/index.html`: client-facing template. Starts full screen on the first click or key press, has Next/Previous buttons with a "Click here for the next slide" tip, and omits pricing, scope, email pricing, the email count and the 90-day support promise.
- `scripts/stamp-proposals.mjs`: stamps the client template into every demo app as the `/website-proposal` route (adds the client's logo on the first slide). Run `node pitch-deck/scripts/stamp-proposals.mjs [folder ...]` from the repo root after editing the template.

Each app serves the deck from `app/website-proposal/route.ts` (HTML in `deck.ts`) with assets in `public/website-proposal/assets/`. The pages are marked `noindex`.
