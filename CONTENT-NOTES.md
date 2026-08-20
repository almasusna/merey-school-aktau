# Мерей Көлік Мектебі (Merey Auto School), Aktau — Content Research

Source: Instagram [@avtoshkola.merei_aktau](https://www.instagram.com/avtoshkola.merei_aktau/)
(profile, post captions, post artwork) + promo images in `images/`.
Collected: 2026-08-20.

---

## 1. Identity / Branding

| Field | Value |
|---|---|
| Name (KZ) | **МЕРЕЙ КӨЛІК МЕКТЕБІ** |
| Name (RU) | Автошкола «Мерей» |
| Sub-brand line | `BY ABDIKADYROVA` (appears under the logo, uppercase, small tracking) |
| Suggested EN | Merey Driving School, Aktau |
| Logo | Black + red "wings" mark with a front-view car silhouette; wordmark МЕРЕЙ (black, heavy condensed) over КӨЛІК МЕКТЕБІ (red) |
| Brand colors | Red ≈ `#E11B22`, black `#000`, white; dark charcoal for dark sections |
| Typography vibe | Heavy condensed/extended Cyrillic sans, all-caps, slanted accents (Druk / Bebas / Oswald-like). One script accent font ("Вечерние группы!") |
| Visual motifs | Diagonal red/black slashes, checkered racing flag, red check-mark bullets, circular red icon badges, car photography (dark sedan / white BMW) |

**Tagline (KZ):** `САПАЛЫ БІЛІМ — СЕНІМДІ БОЛАШАҚ!`
→ RU: «Качественное образование — уверенное будущее!»
→ EN: "Quality education — a confident future!"

**Secondary CTA lines from their creatives:**
- `НАЧНИ СВОЙ ПУТЬ УЖЕ СЕГОДНЯ!` — Start your journey today
- `УЧИСЬ УДОБНО, ВЫБИРАЙ СВОЕ ВРЕМЯ!` — Study comfortably, choose your time
- `Жүргізуші куәлігін алуға дайынсыз ба?` — Ready to get your driver's licence?

---

## 2. Contact & Location

- **WhatsApp / Phone:** `+7 777 637 33 57` (styled as +7 (777) 637-33-57)
  - Link used in their IG bio: `https://wa.me/77776373357`
- **Instagram:** `@avtoshkola.merei_aktau`
- **Threads:** same handle `avtoshkola.merei_aktau`
- **Address:** г. Актау, 17 мкр, дом 48, Бизнес-центр «Ажар» (AJAR), 2 этаж, кабинет 202
  - KZ: Ақтау қаласы, 17 ықшамаудан, 48, «Ажар» БО
  - EN: Aktau, 17th microdistrict, 48, "Ajar" Business Center, 2nd floor, office 202
  - BC Ajar is a blue-glass mid-rise with `БИЗНЕС ОРТАЛЫҒЫ AJAR` roof signage — photo in `images/…23.07.27 (1).jpeg`.
- **Website:** none yet (this project).

---

## 3. Social proof / credentials (from IG bio)

```
🚗 Ақтаудағы №1 автомектеп
🏆 16 жылдық тәжірибе | 60 000+ түлек
👩‍🏫 Ерлер және әйелдерге арналған жеке оқу топтары
📍 6 филиал | A • B • C • D • E
```

Translated stat blocks — the strongest hero numbers for the site:

| Stat | KZ | RU | EN |
|---|---|---|---|
| #1 in Aktau | Ақтаудағы №1 автомектеп | Автошкола №1 в Актау | #1 driving school in Aktau |
| 16 years | 16 жылдық тәжірибе | 16 лет опыта | 16 years of experience |
| 60 000+ | 60 000+ түлек | 60 000+ выпускников | 60,000+ graduates |
| 6 branches | 6 филиал | 6 филиалов | 6 branches |
| Categories | A • B • C • D • E | A • B • C • D • E | Licence categories A–E |
| Separate groups | Ерлер және әйелдерге арналған жеке оқу топтары | Отдельные группы для мужчин и женщин | Separate groups for men and women |

IG followers ≈ 966, 28 posts (Aug 2026). *Don't put the follower count on the site.*

---

## 4. Selling points (verbatim, both languages)

From the business-card creative (RU):
- ОПЫТНЫЕ ИНСТРУКТОРЫ
- ИНДИВИДУАЛЬНЫЙ ПОДХОД
- ТЕОРИЯ И ПРАКТИКА — ЛЕГКО И ПОНЯТНО
- ПОДГОТОВКА К СДАЧЕ НА ПРАВА 100%
- СОВРЕМЕННЫЕ АВТОМОБИЛИ
- УДОБНЫЙ ГРАФИК ЗАНЯТИЙ
- ДОСТУПНЫЕ ЦЕНЫ
- ПОДДЕРЖКА НА КАЖДОМ ЭТАПЕ
- ОБУЧЕНИЕ НА ДВУХ ЯЗЫКАХ: РУССКИЙ ЯЗЫК • ҚАЗАҚ ТІЛІ

From the KZ caption:
- ✓ тәжірибелі нұсқаушылар — experienced instructors
- ✓ әр оқушыға жеке көңіл бөлу — individual attention for every student
- ✓ түсінікті әрі жеңіл оқыту — clear and easy teaching
- ✓ теориялық білімді практикамен ұштастыру — theory combined with practice

Urgency lines they actually use:
- `Топтағы орын саны шектеулі!` / `Орын саны шектеулі` — limited seats
- `ОТКРЫТ НАБОР В НОВУЮ ГРУППУ!` / `ВЕДЕТСЯ НАБОР НА НОВУЮ ГРУППУ!` / `ЖАҢА ТОПҚА ҚАБЫЛДАУ БАСТАЛДЫ!`
- `Комментарийге «ТОП» деп жазыңыз` — comment "ТОП" and we'll send full info

---

## 5. Schedule / intake (⚠️ two different formats — confirm which are current)

**Group A — "Открыт набор", starts 25 August 2026** (latest post, 20 Aug 2026):
- Days: **понедельник • среда • пятница** (дүйсенбі • сәрсенбі • жұма)
- Times: **16:00 and 18:00**
- Languages: Kazakh + Russian

**Group B — "Ведется набор", evening groups** (post of 23 July 2026):
- Days: **вторник, четверг, суббота** (сейсенбі • бейсенбі • сенбі)
- Times: **11:00 and 18:30** in the caption; the poster in `images/` shows **16:00 and 18:30**
- Labelled `Вечерние группы!` / `Кешкі топтар да бар!`
- Russian and Kazakh groups

→ Build the schedule as **data, not hardcoded markup** — an array of `{days, times, language, startDate}` so intakes can be updated without touching layout. Show a "Ближайший набор / Жақын топ" block with the next start date.

Course duration hint: an IG highlight cover reads **«срок обучения 2,5 мес»** (~2.5 months) — verify before publishing.

---

## 6. Instagram Highlights → site navigation

`ОБУЧЕНИЕ` (Training) · `ПРАЙС` (Pricing) · `ВОПРОСЫ` (FAQ) · `АДРЕС` (Address) · `АКТАУ` (Aktau)

That is effectively the nav they've already validated: **Обучение → Цены → Вопросы → Адрес/Контакты**.

Note: the ПРАЙС highlight is behind an Instagram login, so no public pricing was obtainable.

---

## 7. Content themes from posts (for a "Полезное" / blog section)

Their feed is mostly short educational reels about ПДД РК (Kazakhstan road rules) — a real SEO and engagement asset:

- Road-sign explainers (the two commonly-confused give-way signs — round red-bordered vs blue square: *«Чья стрелка красная — тот и уступает»*)
- Traffic-controller signals (raised hand = everyone stops, with the exception for a manoeuvre already in progress)
- Autodrom / practical-exam tips — avoiding 5- and 25-point penalties, most common mistakes, exam nerves
- ПДД quizzes ("Тест тексеру!", answer in the comments)
- Uphill/downhill (подъём/спуск) and turn-around (разворот) rules

Hashtags in use: `#автошколаАқтау #көлікмектебіАқтау #МерейАвтомектеп #АвтоМектепАқтау #Ақтау #ЖолЕрежесі #ЖҚЕ #ЖолҚауіпсіздігі #пддрк #жолбелгілері #автошколаказахстан #пддтест #автошколаактау #праваалу #автодром`

---

## 8. Available assets in `images/`

1. `WhatsApp Image 2026-08-20 at 23.07.26.jpeg` — wide **business-card / banner** creative (~1280×760). Logo, tagline, 4 icon benefits, 4 check benefits, full contacts, dark sedan with a МЕРЕЙ plate. Good reference for a desktop hero, but too wide and text-heavy for mobile — extract the logo and rebuild the content as HTML.
2. `WhatsApp Image 2026-08-20 at 23.07.27 (1).jpeg` — **portrait 9:16 story poster**: "ОТКРЫТ НАБОР… 25 АВГУСТА 2026", Mon/Wed/Fri, 16:00 & 18:00, photo of BC Ajar. Use for the intake card and as a proof-of-address photo.
3. `WhatsApp Image 2026-08-20 at 23.07.27.jpeg` — **portrait poster**: "ВЕДЕТСЯ НАБОР… ВТ/ЧТ/СБ, 16:00 & 18:30, вечерние группы", white BMW, KZ + RU flags.

**Still needed from the owner:** transparent PNG/SVG logo, real photos of the classroom/office/instructors/training cars, price list, list of the 6 branches, licence number, student reviews.

---

## 9. Mobile-first build notes

The audience arrives from an Instagram bio link on a phone — design for a one-thumb, single-column experience.

- **Sticky bottom action bar**, two large targets: **WhatsApp** (`https://wa.me/77776373357?text=…`) and **Позвонить** (`tel:+77776373357`). WhatsApp is how they actually take signups, so it is the primary conversion.
- Prefill the WhatsApp message: «Здравствуйте! Хочу записаться в новую группу» / `Сәлеметсіз бе! Жаңа топқа жазылғым келеді`.
- **RU / ҚАЗ language switcher** in the header — non-negotiable, bilingual training is advertised everywhere. Persist the choice in `localStorage`.
- Hero: logo, `САПАЛЫ БІЛІМ — СЕНІМДІ БОЛАШАҚ!`, next-intake date badge, one WhatsApp CTA above the fold.
- Stats strip (16 / 60 000+ / 6 / A–E) as a 2×2 grid on mobile, one row on desktop.
- Then: intake/schedule cards → benefits icon list → FAQ accordion → map + address.
- Map: embed **2GIS** (dominant in Kazakhstan) rather than Google Maps; lazy-load it and provide plain "Открыть в 2ГИС / Google Maps" links as a fallback.
- Keep the poster JPEGs off the critical path — heavy, and text baked into images neither scales nor translates. Convert to WebP, lazy-load, use only in a gallery/intake card.
- Performance: target < 200 KB critical payload; self-host fonts with Cyrillic **and Kazakh** subsets (`ә ғ қ ң ө ұ ү һ і`), `font-display: swap`.
- Tap targets ≥ 44 px. Check contrast: use black text with red accents rather than red small text on white.
- Add `lang`/`hreflang` attributes, an Open Graph image, and `LocalBusiness` / `DrivingSchool` JSON-LD with address, phone, geo, and openingHours.

---

## 10. Open questions for the owner

1. Price list (ПРАЙС highlight is login-gated) — per category, instalments available?
2. Course duration — is 2.5 months correct for category B?
3. Which of the two group formats is running now, and the next start dates?
4. Addresses of the other 5 branches — or is 17 мкр 48 the only Aktau location?
5. Which categories are actually taught in Aktau (bio claims A–E)?
6. Office working hours — not published anywhere.
7. Legal entity name / licence number for the footer.
8. Online enrollment form, or WhatsApp only?
