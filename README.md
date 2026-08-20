# Мерей Көлік Мектебі — landing page

Mobile-first, bilingual (RU / ҚАЗ) landing page for the Aktau driving school.
Built from `CONTENT-NOTES.md`. No build step — plain HTML/CSS/JS, deploy the folder as-is.

```
index.html            the page
assets/styles.css     all styling
assets/app.js         intake data, language switch, map loader
assets/fonts.css      @font-face for the self-hosted display font
assets/fonts/*.woff2  Oswald 700 (latin + cyrillic + cyrillic-ext)
images/               logo, favicons, OG image, poster WebPs
logo.png              original transparent source logo (untouched)
```

Run locally: `python -m http.server 8000` → http://127.0.0.1:8000

## What's implemented

- **Logo on a white background**, as requested — `images/logo-white.png` is the transparent
  `logo.png` composited onto white with padding, and it also sits in a white rounded chip in
  the header/footer so it stays legible on the dark hero.
- **Sticky bottom action bar** — WhatsApp (primary) + Позвонить, both ≥ 44 px tap targets.
  Becomes a floating pill on desktop.
- **RU / ҚАЗ switcher** — persists in `localStorage`, respects `?lang=kz`, falls back to
  `navigator.language`. Both languages ship in the HTML and are toggled with CSS, so the page
  is fully readable without JS and both languages are indexable.
- **WhatsApp prefill** follows the active language, and the per-group buttons name the group
  ("…жазылғым келеді (дс · ср · жм, 16:00 / 18:00)").
- **Schedule is data, not markup** — edit the `INTAKES` array at the top of `assets/app.js`.
  The hero's "Ближайший набор" badge picks the earliest future `startDate` automatically and
  degrades to "Идёт набор в новые группы" when no date is announced.
- **Map is off the critical path** — click-to-load facade, plus always-visible 2ГИС and Google
  Maps links.
- Posters converted to WebP and lazy-loaded; `DrivingSchool` JSON-LD; `hreflang`; OG tags.

Critical payload (first paint, RU): **97.5 KB** uncompressed — target was < 200 KB.
The three poster WebPs (249 KB) are lazy-loaded below the fold.

## Updating an intake

```js
// assets/app.js
{
  id: 'sep-15',
  status: 'open',              // 'open' | 'ongoing'
  startDate: '2026-09-15',     // or null when not announced
  days: [1, 3, 5],             // 1 = Mon … 7 = Sun
  times: ['16:00', '18:00'],
  languages: ['kz', 'ru'],
  evening: false
}
```

Day and month names for both languages are already in the `T` table — no markup changes needed.

## Before publishing — needs the owner

Placeholders and unverified facts I could not resolve from the notes:

1. **Domain.** `index.html` uses `https://merey-aktau.kz/` in `canonical`, `hreflang`, and the
   OG tags. Replace with the real domain, and make `og:image` an **absolute** URL — most social
   scrapers ignore relative ones.
2. **Which intake is current.** The notes flag two conflicting formats, and the evening group's
   times differ between the caption (11:00 / 18:30) and the poster (16:00 / 18:30). I used the
   poster's **16:00 / 18:30** and left its start date as "уточняется". Please confirm both.
3. **Course duration.** The FAQ says "около 2,5 месяцев" — sourced from an Instagram highlight
   cover and marked in the notes as unverified. Confirm or correct.
4. **Pricing.** The ПРАЙС highlight is login-gated, so there is no price section — the FAQ and
   the benefits card route price questions to WhatsApp instead. Send me a price list and I'll
   add a real pricing block.
5. **The 6 branches.** Only 17 мкр 48 is on the page. The other five addresses aren't published
   anywhere I could reach.
6. **Categories A–E** are taken from the Instagram bio; the page says to confirm availability
   per branch. If Aktau only teaches some of them, tell me which.
7. **Office hours** — not published anywhere, so there is no `openingHours` in the JSON-LD.
8. **Geo coordinates** are deliberately omitted from the JSON-LD rather than guessed. Send the
   exact 2GIS point and I'll add `geo` plus a real 2GIS branch embed (the current map is a
   Google Maps address search, since 2GIS's iframe widget needs a firm ID).
9. **Legal entity / licence number** for the footer.
10. **Real photos** (classroom, instructors, training cars) and student reviews — the gallery
    currently reuses the three Instagram posters, which have text baked in and therefore don't
    translate with the language switch.
