# Monkey Bar Köln Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A bilingual (DE/EN) static website for Monkey Bar Köln built around "the ride up" concept, with exact brand fidelity and instant answers to "open? where?".

**Architecture:** Astro static site; React islands only for interactive parts (status badge, view toggle, drinks tabs, gallery lightbox). All content in typed TS data files under `src/data`. Pure logic (opening status, event filtering) in `src/lib`, unit-tested with Vitest; pages smoke-tested with Playwright.

**Tech Stack:** Astro 5, `@astrojs/react`, React 19, TypeScript strict, Vitest, Playwright 1.63, `@astrojs/sitemap`. No CSS framework.

**Spec:** `docs/2026-11-28-monkey-bar-redesign-design.md`

## Global Constraints

- Brand tokens exactly: `#000000` bg, `#FFFFFF` text, `#44E62C` green, `#12950D` button, `#35D22F` link, `#0089F7` blue. Font `Fugue` for all text, fallback `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif`. Radius 3px UI / 5px buttons / 0 inputs.
- Taglines verbatim: "come as you are." (home), "open for monkey business." (bar), "stir it up." (drinks), "almost home." (location), "REAL PLACE, REAL PEOPLE." (team).
- Hours (Europe/Berlin): Sun–Thu 17:00–01:00, Fri–Sat 17:00–02:00. Walk-in only, first come first served. Fri/Sat 21+. Food (NENI) until 22:30.
- Address: Monkey Bar im 25hours Hotel The Circle, Im Klapperhof 22-24 / 8. Stock, 50670 Köln. Phone +49 221 1625330. Email monkeybar.thecircle@25hours-hotels.com. Events email events.thecircle@25hours-hotels.com.
- German at `/`, English at `/en/`. Every user-facing string exists in both.
- No third-party requests on page load other than `monkeybarkoeln.de` and `media-api.flockler.com` images (preview only). No map iframes, no Google Fonts.
- All motion disabled under `prefers-reduced-motion: reduce`. Tap targets ≥ 48px. Primary button labels bold ≥ 19px.
- Nav: max five items — Bar, Drinks, Events, Galerie/Gallery, Location. Team, Voucher, Newsletter, Impressum, Datenschutz in footer.
- Lighthouse mobile: performance ≥ 90, accessibility ≥ 95.

## Review Focus

1. **After midnight:** Saturday 01:30 must read "open until 02:00" (Friday's session), not "opens 17:00". → test in Task 2.
2. **Visitor in another time zone:** a phone set to New York must still see Berlin-based status. → test in Task 2.
3. **DST change nights** (2026-10-25, 2027-03-28): closing time stays correct. → test in Task 2.
4. **JavaScript off or island fails:** hours table, address and route links are still in static HTML. → Playwright test in Task 7.
5. **Remote images fail to load:** sections keep their layout (fixed aspect ratios, dark placeholder, alt text). → Playwright test in Task 7.

---

### Task 1: Scaffold, brand tokens, layout shell

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `playwright.config.ts`
- Create: `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/fonts.css`, `public/fonts/README.md`
- Create: `src/i18n/index.ts`, `src/layouts/Base.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/MobileBar.astro`
- Create: `src/pages/index.astro`, `src/pages/en/index.astro` (placeholder content)
- Test: `tests/unit/i18n.test.ts`

**Interfaces:**
- Produces: `type Locale = 'de' | 'en'`; `t(locale: Locale, key: StringKey): string`; `localePath(locale: Locale, path: string): string` (`localePath('en','/drinks')` → `/en/drinks/`, `localePath('de','/drinks')` → `/drinks/`); `alternatePath(path: string): {de: string, en: string}`; `Base.astro` props `{ locale: Locale; title: string; description: string; path: string }`.

- [ ] Write failing tests: `localePath` cases above; `t('en','nav.gallery') === 'Gallery'`, `t('de','nav.gallery') === 'Galerie'`; every key in `strings.de` exists in `strings.en` and vice versa.
- [ ] Run `npx vitest run` → FAIL.
- [ ] Scaffold Astro with React integration, strict TS, i18n (`defaultLocale: 'de'`, `locales: ['de','en']`, `prefixDefaultLocale: false`), `trailingSlash: 'always'`. Tokens as CSS custom properties; `fonts.css` declares `@font-face { font-family: Fugue; src: url(/fonts/Fugue-Regular.woff2) }` with `font-display: swap`. Header: logo left, five nav items, DE|EN switch right. Footer: Team, Voucher (`https://www.25hours-hotels.com/shop-voucher/gutscheine`, `target=_blank rel=noopener`), Newsletter, Instagram, Facebook, Impressum, Datenschutz. MobileBar: fixed bottom on < 768px with "Route" and "Barkarte".
- [ ] Run `npx vitest run` and `npx astro build` → PASS, build ok.
- [ ] Commit `feat: scaffold astro site with brand tokens and layout shell`.

### Task 2: Opening status logic + badge

**Files:**
- Create: `src/data/hours.ts`, `src/lib/openStatus.ts`, `src/components/StatusBadge.tsx`
- Test: `tests/unit/openStatus.test.ts`

**Interfaces:**
- Produces:
  - `type DaySchedule = { open: string; close: string } | null` (`'17:00'`, `'01:00'`; close < open means next day)
  - `weekly: Record<0|1|2|3|4|5|6, DaySchedule>` (0 = Sunday)
  - `type SpecialDay = { date: string /* YYYY-MM-DD */; schedule: DaySchedule; note: { de: string; en: string } }`; `specialDays: SpecialDay[]`
  - `type OpenStatus = { state: 'open'; closesAt: string; minutesLeft: number } | { state: 'opens-later'; opensAt: string } | { state: 'closed-today'; nextOpenDay: number; opensAt: string }`
  - `getOpenStatus(now: Date, weekly, specialDays): OpenStatus` — computes in `Europe/Berlin` via `Intl.DateTimeFormat`, never the device zone. Checks the previous day's session first (after-midnight spill), then today's.
  - `StatusBadge` props `{ locale: Locale }`, `client:load`; renders server-side text from build time, then updates on mount and every 60s.

- [ ] Write failing tests (all instants given as UTC ISO strings):
  - `2026-11-28T18:00:00Z` (Sat 19:00 Berlin) → `{state:'open', closesAt:'02:00'}`
  - `2026-11-29T00:30:00Z` (Sun 01:30 Berlin, Sat session) → `open`, closesAt `'02:00'`, minutesLeft `30`
  - `2026-11-30T00:30:00Z` (Mon 01:30 Berlin, Sun session closed at 01:00) → `opens-later`, opensAt `'17:00'`
  - `2026-11-30T10:00:00Z` (Mon 11:00) → `opens-later`, `'17:00'`
  - special day `{date:'2026-12-04', schedule:null}` at `2026-12-04T17:00:00Z` → `closed-today`, nextOpenDay `6`, opensAt `'17:00'`
  - DST: `2026-10-24T23:30:00Z` (Sun 01:30 CEST→ still Sat session) → `open`, `'02:00'`; `2027-03-27T23:30:00Z` → `open`
  - result is identical when `process.env.TZ='America/New_York'` (run the suite under that TZ too: `TZ=America/New_York npx vitest run`)
- [ ] Run → FAIL.
- [ ] Implement. Seed `specialDays` with `2026-12-04` closed (note: "per Google listing — confirm with the bar").
- [ ] Run both TZ variants → PASS.
- [ ] Commit `feat: berlin-time open status and badge`.

### Task 3: Content data

**Files:**
- Create: `src/data/drinks.ts`, `src/data/events.ts`, `src/data/gallery.ts`, `src/data/site.ts`, `src/lib/events.ts`
- Modify: `src/i18n/strings.de.ts`, `src/i18n/strings.en.ts`
- Test: `tests/unit/content.test.ts`

**Interfaces:**
- Produces:
  - `type Drink = { name: string; price: number; ingredients: string; tag?: 'low' | 'zero'; origin?: string }`; `type DrinkGroup = { id: 'jungle' | 'urban' | 'epic-nights' | 'monkey-see'; title: string; subtitle: { de: string; en: string }; drinks: Drink[] }`; `cocktails: DrinkGroup[]`; `featured: string[]` (drink names, 3).
  - `type BarBite = { name: string; price: number; description?: string; diet?: 'V' | 'VN' }`; `bites: BarBite[]`; `barkartePdf: string`.
  - `type BarEvent = { slug: string; start: string /* ISO with offset */; end: string; title: {de,en}; tagline: string; body: {de,en}; tickets: { label: {de,en}; price: number; includes: {de,en}; url: string; window: string }[]; contact?: string; image?: string }`; `events: BarEvent[]`.
  - `getUpcomingEvents(now: Date, events: BarEvent[]): BarEvent[]` — keeps events whose `end` is after `now`, sorted by `start`.
  - `site` object with address, phone, email, socials, geo `{lat: 50.942067, lng: 6.9431415}`, maps links (Google `https://www.google.com/maps/search/?api=1&query=Monkey+Bar+Im+Klapperhof+22-24+Köln`, Apple `https://maps.apple.com/?q=Monkey+Bar&address=Im+Klapperhof+22-24,50670+Köln`).
- *Plan call, changing the spec:* the spec's "Highballs / Classics / Signatures" came from the Drinks page text, but the real Barkarte is grouped Jungle / Urban / Epic Nights & Early Mornings / Monkey See, Monkey Do — the site uses the Barkarte's groups. Spirits, beer, wine and soft drinks stay in the PDF.
- Content sources: drinks and bites verbatim from the Barkarte PDF (Jungle 5, Urban 6, Epic Nights 5, Monkey See 3; prices in EUR). Events: Shared Christmas Party (2026-12-10 from 18:00, max 30/company, 150 total, EUR 79 all-inclusive, DJ + photo booth, booking via events email) and Silvester "neon 90's" (Full EUR 254, 31.12 18:30–03:00, rausgegangen link; Light EUR 159, 21:30–03:00). Gallery: the 3 team images + OG image + Flockler Instagram images, each with `alt` in DE and EN.

- [ ] Write failing tests: each `DrinkGroup` has 1–7 drinks (Miller); every `featured` name exists in `cocktails`; `getUpcomingEvents(new Date('2026-12-11T00:00:00Z'), events)` returns only Silvester; `getUpcomingEvents(new Date('2027-01-02T00:00:00Z'), events)` is empty; every gallery item has non-empty `alt.de` and `alt.en`; de/en string keys still match.
- [ ] Run → FAIL. Implement data + `getUpcomingEvents`. Run → PASS.
- [ ] Commit `feat: drinks, events, gallery and site content`.

### Task 4: Home page — "the ride up"

**Files:**
- Create: `src/components/home/Lobby.astro`, `TheBar.astro`, `TheView.astro`, `Skyline.astro` (inline SVG), `ViewToggle.tsx`, `DrinksTeaser.astro`, `WalkIn.astro`, `EventsStrip.astro`, `Arrival.astro`, `FloorIndicator.astro` (+ tiny inline script)
- Create: `src/components/HoursTable.astro`, `src/components/Button.astro`
- Modify: `src/pages/index.astro`, `src/pages/en/index.astro`

**Interfaces:**
- Consumes: `StatusBadge`, `weekly`, `specialDays`, `featured`, `cocktails`, `getUpcomingEvents`, `site`, `t`, `localePath`.
- Produces: `HoursTable` props `{ locale: Locale; highlightToday?: boolean }` (static rows; today highlighted at build and corrected client-side); `Button` props `{ href: string; variant: 'primary' | 'ghost'; external?: boolean }`.
- Section order and `id`s: `lobby`, `bar`, `drinks`, `walk-in`, `events`, `view`, `arrival`. *Plan call, resolving a conflict in the spec:* the spec lists the view third but also says "arriving at 8 is the peak", so the view moves to just before the arrival — the roof is reached at floor 8, then the warm ending. Floor indicator maps scroll progress `p∈[0,1]` to floor `round(8 * p^0.8)` (eases faster near the top).
- Skyline: original SVG of a generic Cologne silhouette — twin Gothic spires (Dom), Hohenzollern bridge arches, Colonius tower with its pod — drawn in flat shapes. Sky via CSS gradient driven by `animation-timeline: view()` from golden hour (`#FFB347→#FF6B6B`) to night (`#000000→#0089F7` at 15% opacity); windows fade in at night as `#44E62C`/white dots. `ViewToggle` (`client:visible`) flips the SVG group between "Dom" and "Colonius" framing with a 300ms transform. Fallback for browsers without scroll timelines: IntersectionObserver sets `--sky` progress.

- [ ] Build sections; copy uses the verbatim taglines and existing site copy, new lines marked with `data-copy="new"` for the bar to review.
- [ ] Run `npx astro build` and `npx astro preview`; check `/` and `/en/` at 390×844 and 1440×900 with a Playwright screenshot script (`scripts/shots.ts`); look at them.
- [ ] Commit `feat: home page ride-up experience`.

### Task 5: Subpages

**Files:**
- Create: `src/pages/{drinks,events,galerie,location,team}/index.astro`, `src/pages/events/[slug].astro`, `src/pages/{impressum,datenschutz}/index.astro`, and the same under `src/pages/en/` (`gallery` instead of `galerie`, `imprint`, `privacy`)
- Create: `src/components/DrinksTabs.tsx`, `src/components/Lightbox.tsx`

**Interfaces:**
- Consumes: Task 3 data, `HoursTable`, `Button`.
- `DrinksTabs` props `{ groups: DrinkGroup[]; locale: Locale }`, `client:visible`, WAI-ARIA tabs (arrow keys, Home/End); all groups render in static HTML, JS only toggles visibility.
- `Lightbox` props `{ items: GalleryItem[]; locale: Locale }`, `client:visible`; Esc closes, arrows navigate, focus returns to the opened thumbnail.
- Impressum/Datenschutz: page shell with a notice "Rechtstexte werden von der bestehenden Seite übernommen" and a link to the current legal pages — legal text is not invented.

- [ ] Build pages. Drinks page also lists Bar Bites with V/VN badges, "bis 22:30", and the Barkarte PDF button.
- [ ] Run build + screenshots; look at them.
- [ ] Commit `feat: drinks, events, gallery, location, team and legal pages`.

### Task 6: SEO and metadata

**Files:**
- Create: `src/components/Seo.astro`, `src/lib/jsonLd.ts`
- Modify: `src/layouts/Base.astro`, `astro.config.mjs` (sitemap, `site: 'https://monkeybarkoeln.de'`)
- Test: `tests/unit/jsonLd.test.ts`

**Interfaces:**
- Produces: `barJsonLd(locale: Locale): object` returning `@type: 'BarOrPub'` with name, address (PostalAddress), geo, telephone, email, `openingHoursSpecification` derived from `weekly` (Sun–Thu `17:00`–`01:00`, Fri–Sat `17:00`–`02:00`), `servesCuisine`, `sameAs` (Instagram, Facebook), `url`.

- [ ] Failing test: `openingHoursSpecification` has 7 entries; Friday `closes === '02:00'`; address `postalCode === '50670'`.
- [ ] Run → FAIL. Implement; `Seo.astro` emits title, description, canonical, `hreflang` de/en/x-default, OG/Twitter tags, JSON-LD. Run → PASS.
- [ ] Commit `feat: seo metadata and bar structured data`.

### Task 7: QA — smoke tests, accessibility, performance

**Files:**
- Create: `tests/e2e/smoke.spec.ts`, `scripts/lighthouse.mjs`

- [ ] Playwright tests against `astro preview`:
  - nav has exactly 5 links; each returns 200 in DE and EN
  - language switch on `/drinks/` goes to `/en/drinks/` and back
  - with `javaScriptEnabled: false`: `/` contains the hours table, the address text and both map links
  - with all `monkeybarkoeln.de` and `flockler` image requests aborted: no section's height changes by more than 4px vs. normal load on `/` (fixed aspect ratios)
  - `reducedMotion: 'reduce'`: no element has a running CSS animation (`document.getAnimations().length === 0` after scroll)
  - at 390×844, MobileBar visible and its links ≥ 48px tall
- [ ] Run → fix until PASS.
- [ ] Run Lighthouse (mobile) on `/` and `/drinks/`; fix until performance ≥ 90, accessibility ≥ 95.
- [ ] Commit `test: smoke, a11y and performance checks`.

### Task 8: Handoff

- [ ] Write `README.md`: run/build commands, where content lives, how to drop in Fugue `.woff2` files and final image assets, list of `data-copy="new"` strings for the bar to review, list of bugs fixed from the old site.
- [ ] Zip `dist/` and the source; send both to Bobby.
- [ ] Vercel preview deploy **only after Bobby says go** (deployment protection on).
- [ ] Commit `docs: handoff readme`.
