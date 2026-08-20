/* Мерей Көлік Мектебі — landing page behaviour
   -------------------------------------------------------------
   Everything volatile (intake groups, phone) lives in the DATA
   block below. Update it there; markup and layout stay untouched. */

/* ============================================================
   DATA — edit this block when intakes change
   ============================================================ */

const PHONE = '77776373357';                 // digits only, for wa.me / tel:
const PHONE_PRETTY = '+7 (777) 637-33-57';

/* days: 1 = Monday … 7 = Sunday
   status: 'open'   — набор открыт (highlighted)
           'ongoing'— ведётся набор, точная дата старта уточняется
   startDate: 'YYYY-MM-DD' or null when not announced */
const INTAKES = [
  {
    id: 'aug-25',
    status: 'open',
    startDate: '2026-08-25',
    days: [1, 3, 5],
    times: ['16:00', '18:00'],
    languages: ['kz', 'ru'],
    label: { ru: 'Дневная и вечерняя группа', kz: 'Күндізгі және кешкі топ' }
  },
  {
    id: 'evening',
    status: 'ongoing',
    startDate: null,
    days: [2, 4, 6],
    times: ['16:00', '18:30'],
    languages: ['kz', 'ru'],
    evening: true,
    label: { ru: 'Вечерние группы', kz: 'Кешкі топтар' }
  }
];

/* ============================================================
   i18n helpers (only for JS-generated text)
   ============================================================ */

const T = {
  ru: {
    dayShort: ['', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'],
    months: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
             'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    open: 'Набор открыт',
    ongoing: 'Ведётся набор',
    evening: 'Вечерние группы',
    kDays: 'Дни занятий',
    kTimes: 'Время',
    kLang: 'Языки',
    kStart: 'Старт группы',
    langs: 'Казахский · Русский',
    startTba: 'Уточняется — напишите нам',
    seats: 'Количество мест ограничено',
    next: 'Ближайший набор — ',
    nextTba: 'Идёт набор в новые группы',
    signup: 'Записаться в эту группу',
    waDefault: 'Здравствуйте! Хочу записаться в новую группу.',
    waGroup: (d) => `Здравствуйте! Хочу записаться в группу (${d}).`,
    mapTitle: 'Карта: Актау, 17 мкр, дом 48, БЦ «Ажар»',
    title: 'Автошкола «Мерей» в Актау — обучение на категории A, B, C, D, E'
  },
  kz: {
    dayShort: ['', 'дс', 'сс', 'ср', 'бс', 'жм', 'сн', 'жс'],
    months: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым',
             'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
    open: 'Қабылдау ашық',
    ongoing: 'Қабылдау жүріп жатыр',
    evening: 'Кешкі топтар',
    kDays: 'Сабақ күндері',
    kTimes: 'Уақыты',
    kLang: 'Тілдері',
    kStart: 'Топтың басталуы',
    langs: 'Қазақша · Орысша',
    startTba: 'Нақтыланады — бізге жазыңыз',
    seats: 'Орын саны шектеулі',
    next: 'Жақын қабылдау — ',
    nextTba: 'Жаңа топтарға қабылдау жүріп жатыр',
    signup: 'Осы топқа жазылу',
    waDefault: 'Сәлеметсіз бе! Жаңа топқа жазылғым келеді.',
    waGroup: (d) => `Сәлеметсіз бе! Топқа жазылғым келеді (${d}).`,
    mapTitle: 'Карта: Ақтау, 17 ықшамаудан, 48-үй, «Ажар» БО',
    title: 'Мерей Көлік Мектебі, Ақтау — A, B, C, D, E санаттары'
  }
};

const fmtDate = (iso, lang) => {
  const d = new Date(iso + 'T00:00:00');
  return `${d.getDate()} ${T[lang].months[d.getMonth()]} ${d.getFullYear()}`;
};

const fmtDays = (days, lang) => days.map((n) => T[lang].dayShort[n]).join(' · ');

const waLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

/* ============================================================
   Intake cards
   ============================================================ */

const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};

/* one <span data-lang> per language, so the CSS language switch works */
const bi = (fn) => `<span data-lang="ru">${fn('ru')}</span><span data-lang="kz">${fn('kz')}</span>`;

function renderIntakes() {
  const host = document.getElementById('intake-cards');
  if (!host) return;
  host.textContent = '';

  INTAKES.forEach((g) => {
    const card = el('article', 'card');

    const top = el('div', 'card-top');
    top.innerHTML =
      `<span class="tag ${g.status === 'open' ? 'open' : ''}">` +
        bi((l) => T[l][g.status]) +
      `</span>` +
      (g.evening ? `<span class="tag soft">${bi((l) => T[l].evening)}</span>` : '');
    card.append(top);

    const body = el('div', 'card-body');
    const rows = el('ul', 'rows');

    rows.append(el('li', null,
      `<span class="k">${bi((l) => T[l].kStart)}</span>` +
      `<span class="v">${bi((l) => (g.startDate ? fmtDate(g.startDate, l) : T[l].startTba))}</span>`));

    rows.append(el('li', null,
      `<span class="k">${bi((l) => T[l].kDays)}</span>` +
      `<span class="v">${bi((l) => fmtDays(g.days, l))}</span>`));

    rows.append(el('li', null,
      `<span class="k">${bi((l) => T[l].kTimes)}</span>` +
      `<span class="times">${g.times.map((t) => `<span class="time">${t}</span>`).join('')}</span>`));

    rows.append(el('li', null,
      `<span class="k">${bi((l) => T[l].kLang)}</span>` +
      `<span class="v">${bi((l) => T[l].langs)}</span>`));

    body.append(rows);
    card.append(body);

    const foot = el('div', 'card-foot');
    const a = el('a', 'btn btn-red');
    a.rel = 'noopener';
    a.dataset.waGroup = g.id;
    a.innerHTML = bi((l) => T[l].signup);
    foot.append(a);
    card.append(foot);

    host.append(card);
  });
}

/* nearest announced start date, today or later */
function nextIntake() {
  const today = new Date().toISOString().slice(0, 10);
  return INTAKES
    .filter((g) => g.startDate && g.startDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0] || null;
}

function renderNextBadge() {
  const badge = document.getElementById('next-intake');
  if (!badge) return;
  const g = nextIntake();
  badge.hidden = false;
  badge.innerHTML =
    '<span class="dot"></span>' +
    bi((l) => (g ? T[l].next + fmtDate(g.startDate, l) : T[l].nextTba));
}

/* ============================================================
   WhatsApp links (message follows the active language)
   ============================================================ */

function refreshWaLinks(lang) {
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waLink(T[lang].waDefault);
  });
  document.querySelectorAll('[data-wa-group]').forEach((a) => {
    const g = INTAKES.find((x) => x.id === a.dataset.waGroup);
    if (!g) return;
    const when = `${fmtDays(g.days, lang)}, ${g.times.join(' / ')}`;
    a.href = waLink(T[lang].waGroup(when));
  });
}

/* ============================================================
   Language switch
   ============================================================ */

const LANGS = ['ru', 'kz'];
const HTML_LANG = { ru: 'ru', kz: 'kk' };

function setLang(lang, persist = true) {
  if (!LANGS.includes(lang)) lang = 'ru';
  const root = document.documentElement;
  root.dataset.lang = lang;
  root.lang = HTML_LANG[lang];
  document.title = T[lang].title;

  document.querySelectorAll('[data-set-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.setLang === lang));
  });

  refreshWaLinks(lang);

  const frame = document.querySelector('#map iframe');
  if (frame) frame.title = T[lang].mapTitle;

  if (persist) {
    try { localStorage.setItem('merey-lang', lang); } catch (e) { /* private mode */ }
  }
}

function initialLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && LANGS.includes(q)) return q;
  try {
    const saved = localStorage.getItem('merey-lang');
    if (saved && LANGS.includes(saved)) return saved;
  } catch (e) { /* ignore */ }
  return (navigator.language || '').toLowerCase().startsWith('kk') ? 'kz' : 'ru';
}

/* ============================================================
   Map — loaded only on request, keeps it off the critical path
   ============================================================ */

function initMap() {
  const btn = document.getElementById('map-load');
  const box = document.getElementById('map');
  if (!btn || !box) return;

  btn.addEventListener('click', () => {
    const q = encodeURIComponent('Актау, 17 мкр 48, БЦ Ажар');
    const frame = document.createElement('iframe');
    frame.src = `https://www.google.com/maps?q=${q}&hl=ru&z=16&output=embed`;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.title = T[document.documentElement.dataset.lang || 'ru'].mapTitle;
    frame.allowFullscreen = true;
    box.textContent = '';
    box.append(frame);
  });
}

/* ============================================================
   Boot
   ============================================================ */

renderIntakes();
renderNextBadge();
setLang(initialLang(), false);
initMap();

document.querySelectorAll('[data-set-lang]').forEach((b) => {
  b.addEventListener('click', () => setLang(b.dataset.setLang));
});
