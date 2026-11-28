# Monkey Bar Köln: website

A new monkeybarkoeln.de: a static, bilingual (DE/EN) site built in Astro, with React used only for a few interactive parts. The home page is "the ride up". A floor counter runs from 0 to 8 as you scroll and reaches the roof at the view section, where the Cologne skyline goes from blue hour to night.

## Run it

```bash
git clone https://github.com/bopcho/monkey-bar-koeln.git
cd monkey-bar-koeln
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/
npm test           # unit tests (opening hours, content, SEO)
npm run test:e2e   # browser tests (first time: npx playwright install chromium)
```

`dist/` is plain HTML, CSS and JS and can be hosted anywhere: Vercel, Netlify, or the 25hours server.

**GitHub Pages preview:** every push to `main` deploys to https://bopcho.github.io/monkey-bar-koeln/ (`.github/workflows/pages.yml`). That build sets a `/monkey-bar-koeln` base path and adds `noindex`, so search engines don't list the preview next to the bar's real site. Internal links go through `localePath()`, which adds the base automatically.

## Where things live

| What | File |
|---|---|
| Opening hours and special days (closures, events) | `src/data/hours.ts` |
| Cocktails, bar bites, longdrinks | `src/data/drinks.ts` |
| Events (Christmas party, Silvester) | `src/data/events.ts` |
| Photos and alt text | `src/data/gallery.ts` |
| Address, phone, links, PDF | `src/data/site.ts` |
| Brand colours, type scale | `src/styles/tokens.css` |
| Nav and footer labels (DE/EN) | `src/i18n/strings.*.ts` |
| Page sections | `src/components/home/*`, `src/components/pages/*` |

Past events hide themselves automatically, both at build time and in the browser.

## Before launch: what the bar needs to provide or confirm

1. **Fugue font files.** Put the licensed `Fugue-Regular.woff2` and `Fugue-Bold.woff2` into `public/fonts/`. Until then the site uses the same system-font fallback as the current site.
2. **Final photos and logo.** The site currently loads them from monkeybarkoeln.de and the Instagram feed (Flockler). Copy them into `public/` and update `src/data/gallery.ts` and `src/data/site.ts`.
3. **Prices.** The drinks come from the Barkarte PDF dated October 2022.
4. **Special days** (`specialDays` in `hours.ts`):
   - Friday 4 December 2026: Google lists the bar as closed that day, so the site shows "closed".
   - New Year's Eve: the site shows 18:30–03:00 with "Silvester: nur mit Ticket". Confirm whether walk-ins are allowed and whether the bar opens on 24–26 December and 1 January.
5. **Legal texts.** Impressum and Datenschutz pages are shells that link to the current texts; the legal texts themselves must come from 25hours.
6. **Newsletter link.** It points to 25hours-hotels.com. Replace it with the real signup URL or form.
7. **Instagram alt text.** The Instagram images have generic alt text; write a short description for each one.
8. **New copy for review.** Each spot with new copy is marked `data-copy="new"` in the source:
   - Home intro ("Rooftop Bar im 8. Stock … einfach hochkommen.")
   - View section headline and text ("acht etagen über köln.")
   - Terrace tip ("Für einen Platz auf der Terrasse lieber früh kommen.")
   - Arrival directions and "Ein paar Gehminuten vom Friesenplatz."
   - Location page directions
   - The German Weihnachtsfeier text (translated from the English page, because the German page returns 404)

## Bugs fixed from the old site

- The "Datenschutzrichtlinien" link pointed to the Impressum.
- The logo was in the header markup four times.
- The voucher link ended in `?_blank`.
- The German "Galerie" and "Gemeinsame Weihnachtsfeier" nav links returned 404.
- The last real update was in mid-2025, and the footer year didn't match it.

## Quality checks (as built)

- Lighthouse (mobile), home page: Performance 100, Accessibility 100, SEO 100.
- Browser tests check that:
  - all 19 pages load
  - the nav has five items
  - the language switch keeps you on the same page
  - the site works without JavaScript
  - the layout holds when images fail
  - nothing moves when reduced motion is on
  - mobile tap targets are at least 48px
  - the drinks tabs work with the keyboard
  - the gallery lightbox opens and returns focus
- The opening-hours logic always uses Berlin time. It handles after-midnight closing, the nights the clocks change and special days, and is tested with the device set to another time zone.
