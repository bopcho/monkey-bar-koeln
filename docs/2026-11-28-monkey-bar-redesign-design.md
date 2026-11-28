# Monkey Bar Köln — Website Redesign: Design

Date: 2026-11-28 · Owner: Bobby · Builder: Claude

## 1. Intent

Replace the current monkeybarkoeln.de (WordPress, 25hours multisite, last real update mid-2025) with a site that *feels* like the place: an urban-jungle lounge eight floors above Cologne, with the Dom on one side and the Colonius on the other. It is for the Monkey Bar itself.

The site's job, in one line: **get someone from "where should we go tonight?" to "we're going up there" — fast, and make them want it.**

Because the bar is **walk-in only** (first come, first served; Fri/Sat 21+), the site must answer *are you open, can I get in, where exactly is it* within seconds — and then sell the experience.

## 2. Goals, non-goals, anti-goals

**Goals**
- Instant answers: live open/closed status, today's hours, entry policy, address and route — reachable from any screen in one tap.
- An experience worth remembering: the "ride up to the rooftop" concept (below), view moments at sunset and night.
- Exact brand fidelity: their colors, Fugue typeface, logo, tone ("come as you are.", "stir it up.").
- Bilingual: German default (`/`), English (`/en/`).
- Fast on a phone on mobile data: Lighthouse mobile ≥ 90 performance, ≥ 95 accessibility.
- Fix today's bugs: privacy link pointing to Impressum, duplicated logo, broken `?_blank` voucher link, stale season pages.

**Non-goals (v1)**
- Reservations, booking, payments, logins — the bar doesn't take reservations.
- A CMS. Content lives in typed files; a CMS (e.g. Sanity) can be wired in later without redesign.
- Replacing the 25hours newsletter or voucher backends — we link/embed them.

**Anti-goals (failure even if it "works")**
- The experience gets in the way of the basics (hours/location buried under animation).
- Heavy JavaScript that makes the phone experience sluggish.
- Motion without a `prefers-reduced-motion` fallback.
- Any drift from their brand (new colors, new fonts, a different voice).
- GDPR problems: no Google Fonts CDN, no Google Maps iframe or tracking without consent.

## 3. Brand (taken from the live site)

| Token | Value | Use |
|---|---|---|
| `--mb-black` | `#000000` | Background |
| `--mb-white` | `#FFFFFF` | Text |
| `--mb-green` | `#44E62C` | Primary accent, highlights, live-status dot |
| `--mb-green-deep` | `#12950D` | Primary buttons |
| `--mb-green-link` | `#35D22F` | Links |
| `--mb-blue` | `#0089F7` | Secondary accent (sparingly: night-sky moments, focus rings) |
| Font | **Fugue** (all text) | Fallback stack as on their site |
| Radius | 3px (UI), 5px (buttons), 0 (inputs) | |
| Logo | `Monkey_Bar-Logo.png` | |

Notes:
- **Fugue is a licensed commercial font.** The build references `Fugue` first with a self-hosted `@font-face` slot; their licensed `.woff2` files drop into `/public/fonts/`. Until then, the fallback stack renders.
- Contrast: white on `#12950D` is ~4.0:1, which passes WCAG AA only for large text. *My call:* primary buttons use bold ≥ 19px labels so the exact brand color stays and still passes.
- Photos and logo load from their live URLs during preview; final assets are copied in at handoff.

## 4. The concept: "the ride up"

The home page is the elevator ride from the street to the 8th floor. A slim floor indicator (0 → 8) tracks scroll progress and speeds up near the top (goal-gradient). Each "floor" is a section. Arriving at 8 is the peak: the terrace view.

```
 ┌───────────────────────────────────────────┐
 │ [logo]   Bar Drinks Events Galerie  DE|EN │  ← familiar nav (Jakob)
 │                                        08 │
 │        come as you are.                ·  │  ← floor indicator
 │   ● Geöffnet · bis 02:00 · Fr/Sa 21+   ·  │
 │                                        00 │
 └───────────────────────────────────────────┘
   mobile: sticky bottom bar  [ Route ]  [ Barkarte ]   ← thumb zone (Fitts)
```

## 5. Pages and sections

**Home (`/`, `/en/`)**
1. **Lobby (hero):** logo, "come as you are.", live status badge (computed in Europe/Berlin from opening hours; shows "Geöffnet · noch 2 Std" / "Öffnet heute 17:00" / "Heute geschlossen" with special days), entry note.
2. **The bar:** short intro in their voice; 2–3 photos of the urban-jungle lounge.
3. **The view (peak):** an original illustrated Cologne skyline (SVG, not a copy of any artwork). Scroll moves the sky from golden hour → sunset → night, windows light up, and the Dom/Colonius toggle swaps which side you're "facing". Real terrace photo underneath.
4. **Drinks teaser:** three chunks — Highballs, Classics, Signatures — 3 featured drinks each, link to Drinks page and Barkarte PDF.
5. **Walk-in info:** "Keine Reservierung — first come, first served." Weekly hours with today highlighted; Fri/Sat 21+; tip to come early for terrace seats.
6. **Events / season:** cards for current seasonal items (Weihnachtsfeier, Silvester, 11.11 Karneval), auto-hidden after their date.
7. **Arrival (end):** address, "25hours Hotel The Circle → Aufzug → 8. Etage", buttons for Google/Apple Maps (links, no embed), phone. Closing line: "Wir sehen uns oben." — a warm end (peak-end).
8. **Footer:** newsletter (25hours form), voucher shop, Instagram, Facebook, Impressum, Datenschutz (correct link), DE/EN.

**Drinks (`/drinks`)** — tabbed Highballs / Classics / Signatures (≤ 7 visible per group, Miller), NENI food served until 22:30, Barkarte PDF. Content extracted from their current PDF.

**Events (`/events`, plus detail pages)** — Weihnachtsfeier, Silvester, Karneval; each with date, what's included, price, how to book (their existing channel).

**Galerie (`/galerie`)** — masonry grid, lightbox, keyboard-navigable.

**Location (`/location`)** — directions, public transport (Friesenplatz), accessibility of the elevator, contact.

**Team, Impressum, Datenschutz** — content carried over.

## 6. UX laws, applied

| Law | Where it shows up |
|---|---|
| Aesthetic-usability | Cinematic but restrained: black canvas, green light, real photography. |
| Jakob's law | Standard nav pattern, logo top-left, language toggle top-right. |
| Hick's law | Five nav items max (Bar, Drinks, Events, Galerie, Location); Team & Voucher move to footer. One primary action per section. |
| Fitts's law | Mobile sticky bottom bar (Route / Barkarte) in the thumb zone; all targets ≥ 48px. |
| Miller's law | Drinks chunked in three groups, ≤ 7 visible items each; hours as a 7-row table, not prose. |
| Doherty threshold | Static Astro pages, optimized images, feedback < 100ms on every interaction, view transitions < 400ms. |
| Proximity / common region | Hours + entry policy + walk-in note sit in one card; address + route + phone in one card. |
| Similarity | All drinks share one card style; all CTAs one button style. |
| Visual hierarchy | Headline → live status → content, in size and brightness. |
| Serial position | First nav item "Bar" and last "Location" are the two things visitors need most; the page opens with status and ends with directions. |
| Peak-end | Peak = the sunset-to-night view; end = arrival card + "Wir sehen uns oben." |
| Goal-gradient | The 0→8 floor indicator, accelerating near the rooftop. |
| Tesler's law (added) | Complexity absorbed by the site: it does the time-zone and special-day math so the visitor just sees "open until 02:00". |
| Von Restorff (added) | Monkey green is reserved for the one thing that matters on each screen. |

## 7. Approaches considered

1. **Astro + TypeScript with React islands (picked).** Fast static pages, React only for interactive parts (status badge, view toggle, drinks tabs, gallery). Content in typed files. Easy to wire to a CMS later.
2. **Next.js + Sanity.** Staff could edit content themselves, but about twice the work up front, more JS shipped.
3. **New WordPress theme.** Fits their current 25hours multisite, but PHP templates make the motion-heavy experience the hardest to build.

Bobby picked option 1.

## 8. Technical design

- Astro 5, TypeScript strict, React 19 islands, CSS with custom properties (no UI framework; brand tokens in `tokens.css`). Motion via CSS scroll-driven animations where supported, with a small JS fallback; all motion off under `prefers-reduced-motion`.
- i18n: Astro's built-in routing, `de` default, `en` under `/en/`. Strings in `src/content/{de,en}.ts`.
- Content: typed data files for hours (+ special days), drinks, events, gallery.
- SEO: `BarOrPub` JSON-LD (address, geo, openingHoursSpecification, sameAs), hreflang, OG images, sitemap.
- Privacy: no third-party requests on load except their image host during preview; map links instead of embeds.
- Testing: unit tests for the open/closed logic (time zones, after-midnight closing, special days); Playwright smoke test for nav, language switch and reduced motion; Lighthouse check.
- Deploy: private Vercel preview for review; static `dist/` can be hosted anywhere, including their own server.

## 9. Left to the builder (my calls)

- Exact copy for new sections, written in their existing voice, DE + EN — marked for their review.
- The skyline illustration, drawn original.
- The "come early for terrace seats" tip comes from guest reviews; marked for the bar to confirm.
- Featured drinks on the home page picked from the Barkarte.
- Font fallback choice until Fugue files arrive.
