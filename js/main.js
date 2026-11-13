const IMG = 'https://images.unsplash.com/photo-';

const BOUQUETS = [
  { id: 'poranek', img: '1523693916903-027d144a2b7d', latin: 'Rosa × hybrida', price: 189, tags: ['love', 'birthday'] },
  { id: 'ogrod', img: '1572454591674-2739f30d8c40', latin: 'Rosa et Dianthus', price: 219, tags: ['birthday', 'thanks'] },
  { id: 'piwonie', img: '1579664872746-55e2a805d705', latin: 'Paeonia lactiflora', price: 239, tags: ['love'] },
  { id: 'jaskry', img: '1774207276961-04f1c3718c69', latin: 'Ranunculus asiaticus', price: 159, tags: ['birthday', 'none'] },
  { id: 'pudrowy', img: '1622658641558-235f26dd270b', latin: 'Limonium sinuatum', price: 129, tags: ['none', 'thanks'] },
  { id: 'biel', img: '1523694576729-dc99e9c0f9b4', latin: 'Rosa alba', price: 199, tags: ['love', 'thanks'] },
  { id: 'tulipany', img: '1586968295564-92fd7572718b', latin: 'Tulipa gesneriana', price: 99, tags: ['none', 'love'] },
  { id: 'niebo', img: '1755448765689-e9546e20fa4d', latin: 'Delphinium elatum', price: 169, tags: ['thanks'] },
  { id: 'lato', img: '1615362280680-a5fe619d0481', latin: 'Rosa ‘Free Spirit’', price: 179, tags: ['birthday'] },
  { id: 'bez', img: '1589296986498-28cd9406425d', latin: 'Syringa vulgaris', price: 149, tags: ['none'], season: true },
  { id: 'biale', img: '1476293889456-abfb7492a29f', latin: 'Tulipa ‘White Prince’', price: 109, tags: ['thanks', 'none'] },
  { id: 'fiesta', img: '1610599929507-fac366fb4252', latin: 'Rosa et Craspedia', price: 209, tags: ['birthday'] }
];

const SIZES = { s: 0.75, m: 1, l: 1.4 };
const FILTERS = ['all', 'love', 'birthday', 'thanks', 'none'];

const STEMS = [
  { id: 'rose', price: 12, color: '#e4879f', deep: '#b9506c', size: 1 },
  { id: 'peony', price: 22, color: '#f5c3cf', deep: '#de8ca2', size: 1.3 },
  { id: 'tulip', price: 7, color: '#dc4a6e', deep: '#a52a4c', size: 0.85 },
  { id: 'ranunculus', price: 9, color: '#f4a878', deep: '#d9774a', size: 0.9 },
  { id: 'lilac', price: 15, color: '#b79fdc', deep: '#8a6bbd', size: 1.1 },
  { id: 'gypsophila', price: 6, color: '#fffdfd', deep: '#e9e1ee', size: 0.6 },
  { id: 'eucalyptus', price: 5, color: '#8fae94', deep: '#5f8467', size: 0.9, leaf: true }
];

const WRAPS = [
  { id: 'kraft', price: 0, color: '#d2b48c', edge: '#b8946a' },
  { id: 'lilac', price: 10, color: '#d7c8ec', edge: '#b9a3d9' },
  { id: 'box', price: 35, color: '#5e3a68', edge: '#8a6596' }
];

const PLANS = [
  { id: 'weekly', price: 119 },
  { id: 'biweekly', price: 129 },
  { id: 'monthly', price: 139 }
];

const MAX_STEMS = 45;
const MIN_STEMS = 5;
const CUTOFF = 14;
const WINDOWS = [[9, 12], [12, 15], [15, 18], [18, 21]];
const FREE_FROM = 200;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PETAL_COLORS = ['#b8a1d9', '#ddd0ee', '#f5c3cf', '#e4879f', '#e9d56e'];

const state = {
  lang: 'pl',
  filter: 'all',
  sort: 'featured',
  sizes: {},
  stems: { rose: 5, peony: 2, eucalyptus: 4, gypsophila: 3 },
  wrap: 'kraft',
  plan: 'biweekly',
  planDay: 2,
  cart: [],
  orders: [],
  view: 'cart',
  draft: { mode: 'delivery', date: '', slot: '', name: '', phone: '', street: '', zip: '', card: '', anon: false },
  errors: {},
  lastOrder: null,
  drawnStems: 0
};

const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

function t(path, vars) {
  const pick = dict => path.split('.').reduce((o, k) => (o == null ? o : o[k]), dict);
  let str = pick(I18N[state.lang]);
  if (str == null) str = pick(I18N.pl);
  if (typeof str === 'string' && vars) {
    str = str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  }
  return str;
}

function money(n) {
  return `${Math.round(n)} zł`;
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function photo(id, w) {
  return `${IMG}${id}?w=${w}&q=80&auto=format&fit=crop`;
}

function plural(n, forms) {
  if (state.lang === 'en') return n === 1 ? forms[0] : forms[1];
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (n === 1) return forms[0];
  if (state.lang === 'ru') {
    if (mod10 === 1 && mod100 !== 11) return forms[0];
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
    return forms[2];
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}

function warsawNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Warsaw',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(new Date());
  const get = type => Number(parts.find(p => p.type === type).value);
  const day = new Date(Date.UTC(get('year'), get('month') - 1, get('day')));
  return { day, hour: get('hour') % 24, minute: get('minute') };
}

function addDays(date, n) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + n);
  return d;
}

function isoDay(date) {
  return date.toISOString().slice(0, 10);
}

function dayLabel(iso, opts) {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString(t('locale'), { timeZone: 'UTC', ...opts });
}

function sizedPrice(base, size) {
  return Math.round((base * SIZES[size]) / 10) * 10 - 1;
}

function zoneFor(zip) {
  const clean = String(zip).replace(/\s/g, '');
  if (!/^\d{2}-?\d{3}$/.test(clean)) return null;
  const prefix = Number(clean.slice(0, 2));
  if (prefix <= 4) return 'city';
  if (prefix === 5) return 'suburbs';
  return 'out';
}

function cartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function deliveryFee() {
  if (state.draft.mode === 'pickup') return 0;
  const zone = zoneFor(state.draft.zip);
  if (zone === 'suburbs') return 29;
  if (zone === 'city') return cartSubtotal() >= FREE_FROM ? 0 : 19;
  return null;
}

function saveCart() {
  write('bez.cart', state.cart);
}

function renderStatic() {
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach(el => {
    const value = t(el.dataset.i18n);
    if (typeof value === 'string') el.textContent = value;
  });
  $$('[data-i18n-html]').forEach(el => {
    const value = t(el.dataset.i18nHtml);
    if (typeof value === 'string') el.innerHTML = value;
  });
  splitWords($('.hero__title'));
  $$('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang)));
  document.title = t('meta.title');
}

function renderSameDay() {
  const now = warsawNow();
  const dow = now.day.getUTCDay();
  const minutes = now.hour * 60 + now.minute;
  let text;
  let live = false;
  if (dow === 0) {
    text = t('sameDay.sunday');
  } else if (minutes < CUTOFF * 60 && now.hour >= 6) {
    const left = CUTOFF * 60 - minutes;
    text = t('sameDay.open', { h: Math.floor(left / 60), m: left % 60 });
    live = true;
  } else if (now.hour < 6) {
    text = t('sameDay.early');
    live = true;
  } else if (dow === 6) {
    text = t('sameDay.monday');
  } else {
    text = t('sameDay.tomorrow');
  }
  const pill = $('#sameDay');
  pill.innerHTML = `<span class="pill__dot${live ? ' is-live' : ''}"></span>${esc(text)}`;
}

function renderFilters() {
  $('#filters').innerHTML = FILTERS.map(f => `
    <button type="button" class="chip" data-filter="${f}" aria-pressed="${f === state.filter}">${esc(t(`shop.filters.${f}`))}</button>
  `).join('');
}

function visibleBouquets() {
  const list = BOUQUETS.filter(b => state.filter === 'all' || b.tags.includes(state.filter));
  if (state.sort === 'asc') return [...list].sort((a, b) => a.price - b.price);
  if (state.sort === 'desc') return [...list].sort((a, b) => b.price - a.price);
  return list;
}

function renderCatalog() {
  const list = visibleBouquets();
  if (!list.length) {
    $('#catalog').innerHTML = `<li class="empty">${esc(t('shop.empty'))}</li>`;
    return;
  }
  $('#catalog').innerHTML = list.map((b, i) => {
    const index = BOUQUETS.indexOf(b) + 1;
    const size = state.sizes[b.id] || 'm';
    const item = t(`shop.items.${b.id}`);
    return `
      <li class="card card--enter" data-id="${b.id}" style="--d:${i * 60}ms">
        <figure class="card__photo">
          <img src="${photo(b.img, 640)}" srcset="${photo(b.img, 420)} 420w, ${photo(b.img, 640)} 640w, ${photo(b.img, 900)} 900w" sizes="(max-width: 560px) 92vw, (max-width: 1000px) 46vw, 30vw" alt="${esc(item.alt)}" loading="lazy">
          <figcaption class="tag">
            <span class="tag__latin">${esc(b.latin)}</span>
            <span class="tag__no">No. ${String(index).padStart(2, '0')}</span>
          </figcaption>
          ${b.season ? `<span class="card__badge">${esc(t('shop.season'))}</span>` : ''}
        </figure>
        <div class="card__body">
          <div class="card__row">
            <h3>${esc(item.name)}</h3>
            <span class="card__price" data-price data-v="${sizedPrice(b.price, size)}">${money(sizedPrice(b.price, size))}</span>
          </div>
          <p class="card__desc">${esc(item.desc)}</p>
          <div class="sizes" role="radiogroup" aria-label="${esc(t('shop.size'))}" style="--i:${Object.keys(SIZES).indexOf(size)}">
            ${Object.keys(SIZES).map(s => `
              <button type="button" role="radio" class="size" data-size="${s}" aria-checked="${s === size}">
                <b>${s.toUpperCase()}</b><span>${esc(t(`shop.sizes.${s}`))}</span>
              </button>
            `).join('')}
          </div>
          <button type="button" class="btn btn--plum btn--block" data-add>${esc(t('shop.add'))}</button>
        </div>
      </li>
    `;
  }).join('');
}

function totalStems() {
  return Object.values(state.stems).reduce((a, b) => a + b, 0);
}

function builderPrice() {
  const flowers = STEMS.reduce((sum, s) => sum + (state.stems[s.id] || 0) * s.price, 0);
  const wrap = WRAPS.find(w => w.id === state.wrap);
  return flowers + (flowers ? wrap.price : 0);
}

function renderStems() {
  const total = totalStems();
  $('#stems').innerHTML = STEMS.map(s => {
    const count = state.stems[s.id] || 0;
    return `
      <li class="stem" data-stem="${s.id}">
        <span class="stem__swatch" style="--c:${s.color};--d:${s.deep}"></span>
        <span class="stem__name">
          <b>${esc(t(`builder.stems.${s.id}.name`))}</b>
          <small>${esc(t(`builder.stems.${s.id}.latin`))} · ${money(s.price)} ${esc(t('builder.perStem'))}</small>
        </span>
        <span class="stepper">
          <button type="button" data-step="-1" aria-label="${esc(t('builder.less'))}" ${count === 0 ? 'disabled' : ''}>−</button>
          <output aria-live="polite" class="${state.bumpStem === s.id ? `bump-${state.bumpDir}` : ''}">${count}</output>
          <button type="button" data-step="1" aria-label="${esc(t('builder.more'))}" ${total >= MAX_STEMS ? 'disabled' : ''}>+</button>
        </span>
      </li>
    `;
  }).join('');

  $('#wraps').innerHTML = WRAPS.map(w => `
    <label class="wrap-opt">
      <input type="radio" name="wrap" value="${w.id}" ${w.id === state.wrap ? 'checked' : ''}>
      <span class="wrap-opt__swatch" style="--c:${w.color};--e:${w.edge}"></span>
      <span class="wrap-opt__text">
        <b>${esc(t(`builder.wraps.${w.id}`))}</b>
        <small>${w.price ? `+${money(w.price)}` : esc(t('builder.free'))}</small>
      </span>
    </label>
  `).join('');

  tweenMoney($('#builderTotal'), builderPrice());
  const hint = total < MIN_STEMS
    ? t('builder.min', { n: MIN_STEMS })
    : total >= MAX_STEMS
      ? t('builder.max', { n: MAX_STEMS })
      : t('builder.count', { n: total, word: plural(total, t('builder.stemWords')) });
  $('#builderHint').textContent = hint;
  $('#builderAdd').disabled = total < MIN_STEMS;
  state.bumpStem = null;
}

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function flowerShape(type, x, y, r, cls, rot) {
  const s = STEMS.find(item => item.id === type);
  const g = `<g class="bloom ${cls}" style="--x:${x.toFixed(1)}px;--y:${y.toFixed(1)}px" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})">`;
  let body = '';
  if (type === 'rose') {
    body = `<circle r="${r}" fill="${s.color}"/><circle r="${r * 0.72}" fill="none" stroke="${s.deep}" stroke-width="${r * 0.12}" opacity=".55"/><circle r="${r * 0.42}" fill="none" stroke="${s.deep}" stroke-width="${r * 0.12}" opacity=".7"/><circle r="${r * 0.16}" fill="${s.deep}"/>`;
  } else if (type === 'peony') {
    const petals = Array.from({ length: 7 }, (_, i) => {
      const a = (i / 7) * Math.PI * 2;
      return `<circle cx="${(Math.cos(a) * r * 0.5).toFixed(1)}" cy="${(Math.sin(a) * r * 0.5).toFixed(1)}" r="${r * 0.55}" fill="${s.color}" stroke="${s.deep}" stroke-width=".6" stroke-opacity=".5"/>`;
    }).join('');
    body = `${petals}<circle r="${r * 0.45}" fill="${s.deep}" opacity=".55"/><circle r="${r * 0.22}" fill="#f9dfe5"/>`;
  } else if (type === 'tulip') {
    body = `<ellipse rx="${r * 0.62}" ry="${r}" fill="${s.color}" transform="rotate(-25)"/><ellipse rx="${r * 0.62}" ry="${r}" fill="${s.deep}" opacity=".55" transform="rotate(35)"/><circle r="${r * 0.28}" fill="#3b2412" opacity=".6"/>`;
  } else if (type === 'ranunculus') {
    body = [1, 0.78, 0.56, 0.34].map((k, i) => `<circle r="${r * k}" fill="${i % 2 ? s.deep : s.color}" opacity="${i % 2 ? 0.45 : 1}"/>`).join('') + `<circle r="${r * 0.14}" fill="#5c7a35"/>`;
  } else if (type === 'lilac') {
    body = Array.from({ length: 9 }, (_, i) => {
      const a = i * 2.4;
      const d = r * 0.55 * Math.sqrt((i + 0.5) / 9);
      return `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${r * 0.36}" fill="${i % 3 ? s.color : s.deep}"/>`;
    }).join('');
  } else if (type === 'gypsophila') {
    body = Array.from({ length: 6 }, (_, i) => {
      const a = i * 1.9;
      const d = i ? r * 0.75 : 0;
      return `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${r * 0.38}" fill="${s.color}" stroke="${s.deep}" stroke-width=".5"/>`;
    }).join('');
  }
  return `${g}${body}</g>`;
}

function renderPosy() {
  const flowers = [];
  const leaves = state.stems.eucalyptus || 0;
  STEMS.filter(s => !s.leaf).forEach(s => {
    for (let i = 0; i < (state.stems[s.id] || 0); i++) flowers.push({ type: s.id, key: `${s.id}${i}` });
  });
  flowers.sort((a, b) => hash(a.key) - hash(b.key));

  const total = flowers.length;
  const outer = total ? Math.min(80, 30 + Math.sqrt(total) * 9) : 0;
  const c = total ? outer / Math.sqrt(total) : 0;
  const wrap = WRAPS.find(w => w.id === state.wrap);
  const prev = state.drawnStems;

  const leafSvg = Array.from({ length: leaves }, (_, i) => {
    const a = (i / Math.max(leaves, 1)) * Math.PI * 2 + 0.4;
    const d = Math.max(outer, 30) + 4;
    const x = Math.cos(a) * d;
    const y = Math.sin(a) * d;
    const deg = (a * 180) / Math.PI;
    return `<g class="bloom${i >= (state.drawnLeaves || 0) ? ' is-new' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(0)})"><ellipse rx="20" ry="7.5" fill="#8fae94"/><ellipse rx="17" ry="1.1" fill="#5f8467" opacity=".7"/></g>`;
  }).join('');

  const flowerSvg = flowers.map((f, i) => {
    const angle = i * 2.39996;
    const radius = c * Math.sqrt(i + 0.5);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const s = STEMS.find(item => item.id === f.type);
    const r = Math.max(6, c * 1.02 * s.size);
    return flowerShape(f.type, x, y, r, i >= prev ? 'is-new' : '', hash(f.key) % 360);
  }).reverse().join('');

  const paperR = Math.max(outer, 30) + 14;
  const paper = state.wrap === 'box'
    ? `<rect x="${-paperR}" y="${-paperR}" width="${paperR * 2}" height="${paperR * 2}" rx="14" fill="${wrap.color}"/><rect x="${-paperR + 6}" y="${-paperR + 6}" width="${paperR * 2 - 12}" height="${paperR * 2 - 12}" rx="10" fill="none" stroke="${wrap.edge}" stroke-width="1.5"/>`
    : `<path d="${scallop(paperR, 18)}" fill="${wrap.color}"/><path d="${scallop(paperR - 7, 18)}" fill="none" stroke="${wrap.edge}" stroke-width="1.2" opacity=".6"/>`;

  $('#posy').innerHTML = total || leaves
    ? `<svg viewBox="-110 -110 220 220" role="img"><defs><filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter></defs><circle cy="8" r="${paperR}" fill="#000" opacity=".45" filter="url(#soft)"/>${paper}${leafSvg}${flowerSvg}</svg>`
    : `<div class="posy__empty">${esc(t('builder.emptyPosy'))}</div>`;

  state.drawnStems = total;
  state.drawnLeaves = leaves;

  const parts = STEMS.filter(s => state.stems[s.id]).map(s => `${t(`builder.stems.${s.id}.short`)} ×${state.stems[s.id]}`);
  $('#posyCaption').textContent = parts.length ? `${parts.join(' · ')} · ${t(`builder.wraps.${state.wrap}`)}` : '';
}

function scallop(r, n) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) {
      d += `M${x.toFixed(1)} ${y.toFixed(1)}`;
    } else {
      const mid = ((i - 0.5) / n) * Math.PI * 2;
      const cx = Math.cos(mid) * (r + 7);
      const cy = Math.sin(mid) * (r + 7);
      d += ` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  return `${d}Z`;
}

function renderPlans() {
  $('#plans').innerHTML = PLANS.map(p => `
    <button type="button" class="plan" role="radio" data-plan="${p.id}" aria-checked="${p.id === state.plan}">
      <span class="plan__name">${esc(t(`plans.items.${p.id}.name`))}</span>
      <span class="plan__price">${money(p.price)} <small>${esc(t('plans.perDelivery'))}</small></span>
      <span class="plan__note">${esc(t(`plans.items.${p.id}.note`))}</span>
    </button>
  `).join('');
  const days = t('plans.days');
  $('#planDay').innerHTML = [1, 2, 3, 4, 5, 6].map(d => `<option value="${d}" ${d === state.planDay ? 'selected' : ''}>${esc(days[d - 1])}</option>`).join('');
}

function renderZones() {
  $('#zones').innerHTML = `
    <thead><tr><th>${esc(t('delivery.th.zone'))}</th><th>${esc(t('delivery.th.price'))}</th><th>${esc(t('delivery.th.time'))}</th></tr></thead>
    <tbody>
      <tr><td><b>${esc(t('delivery.zones.city'))}</b><small>00-… – 04-…</small></td><td>19 zł<small>${esc(t('delivery.freeFrom', { n: FREE_FROM }))}</small></td><td>${esc(t('delivery.time.city'))}</td></tr>
      <tr><td><b>${esc(t('delivery.zones.suburbs'))}</b><small>05-…</small></td><td>29 zł</td><td>${esc(t('delivery.time.suburbs'))}</td></tr>
      <tr><td><b>${esc(t('delivery.zones.pickup'))}</b><small>${esc(t('studio.address'))}</small></td><td>${esc(t('builder.free'))}</td><td>${esc(t('delivery.time.pickup'))}</td></tr>
    </tbody>
  `;
}

function renderCare() {
  $('#care').innerHTML = t('care.items').map(item => `
    <li>
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.text)}</p>
    </li>
  `).join('');
}

function renderFaq() {
  $('#faqList').innerHTML = t('faq.items').map(item => `
    <details>
      <summary>${esc(item.q)}</summary>
      <p>${esc(item.a)}</p>
    </details>
  `).join('');
}

function itemTitle(item) {
  if (item.kind === 'bouquet') return t(`shop.items.${item.id}.name`);
  if (item.kind === 'custom') return t('cart.custom');
  return t('cart.plan', { name: t(`plans.items.${item.id}.name`) });
}

function itemDetails(item) {
  if (item.kind === 'bouquet') return `${t('shop.size')} ${item.size.toUpperCase()} · ${t(`shop.sizes.${item.size}`)}`;
  if (item.kind === 'custom') {
    const parts = STEMS.filter(s => item.stems[s.id]).map(s => `${t(`builder.stems.${s.id}.short`)} ×${item.stems[s.id]}`);
    return `${parts.join(', ')} · ${t(`builder.wraps.${item.wrap}`)}`;
  }
  return t('cart.planDetails', { day: t('plans.days')[item.day - 1] });
}

function itemThumb(item) {
  if (item.kind === 'bouquet') {
    const b = BOUQUETS.find(x => x.id === item.id);
    return `<img src="${photo(b.img, 160)}" alt="">`;
  }
  if (item.kind === 'plan') return `<img src="${photo('1561181286-d3fee7d55364', 160)}" alt="">`;
  const dots = STEMS.filter(s => item.stems[s.id] && !s.leaf).slice(0, 4).map(s => `<i style="--c:${s.color}"></i>`).join('');
  return `<span class="thumb-posy">${dots}</span>`;
}

function deliveryDates() {
  const now = warsawNow();
  const minutes = now.hour * 60 + now.minute;
  const list = [];
  for (let i = 0; list.length < 8 && i < 14; i++) {
    const day = addDays(now.day, i);
    if (day.getUTCDay() === 0) continue;
    if (i === 0 && minutes >= CUTOFF * 60) continue;
    list.push(isoDay(day));
  }
  return list;
}

function slotsFor(iso) {
  const now = warsawNow();
  const today = isoDay(now.day) === iso;
  const minutes = now.hour * 60 + now.minute;
  const saturday = new Date(`${iso}T00:00:00Z`).getUTCDay() === 6;
  return WINDOWS.filter(([from]) => !(saturday && from >= 15)).map(([from, to]) => ({
    id: `${from}-${to}`,
    label: `${from}:00–${to}:00`,
    disabled: today && from * 60 < minutes + 120
  }));
}

function ensureDraftDate() {
  const dates = deliveryDates();
  if (!dates.includes(state.draft.date)) state.draft.date = dates[0];
  const slots = slotsFor(state.draft.date);
  const current = slots.find(s => s.id === state.draft.slot && !s.disabled);
  if (!current) {
    const first = slots.find(s => !s.disabled);
    if (first) {
      state.draft.slot = first.id;
    } else {
      const next = dates.find(d => d !== state.draft.date);
      state.draft.date = next;
      state.draft.slot = slotsFor(next).find(s => !s.disabled).id;
    }
  }
}

function renderCartView() {
  $('#drawerTitle').textContent = t('cart.title');
  if (!state.cart.length) {
    $('#drawerBody').innerHTML = `
      <div class="drawer__empty">
        <p>${esc(t('cart.empty'))}</p>
        <a class="btn btn--plum" href="#bukiety" data-close>${esc(t('hero.shop'))}</a>
      </div>
    `;
    $('#drawerFoot').innerHTML = '';
    return;
  }
  $('#drawerBody').innerHTML = `
    <ul class="lines">
      ${state.cart.map((item, i) => `
        <li class="line" data-key="${item.key}" style="--i:${i}">
          <div class="line__thumb">${itemThumb(item)}</div>
          <div class="line__info">
            <b>${esc(itemTitle(item))}</b>
            <small>${esc(itemDetails(item))}</small>
            <div class="line__actions">
              ${item.kind === 'plan' ? '' : `
                <span class="stepper stepper--small">
                  <button type="button" data-qty="-1" aria-label="${esc(t('builder.less'))}">−</button>
                  <output>${item.qty}</output>
                  <button type="button" data-qty="1" aria-label="${esc(t('builder.more'))}">+</button>
                </span>
              `}
              <button type="button" class="link" data-remove>${esc(t('cart.remove'))}</button>
            </div>
          </div>
          <span class="line__price">${money(item.price * item.qty)}</span>
        </li>
      `).join('')}
    </ul>
    ${cartSubtotal() < FREE_FROM ? `<p class="drawer__nudge">${esc(t('cart.nudge', { n: money(FREE_FROM - cartSubtotal()) }))}</p>` : `<p class="drawer__nudge is-done">${esc(t('cart.freeDone'))}</p>`}
  `;
  $('#drawerFoot').innerHTML = `
    <div class="sum"><span>${esc(t('cart.subtotal'))}</span><b data-total>${money(cartSubtotal())}</b></div>
    <button type="button" class="btn btn--plum btn--block" data-go="checkout">${esc(t('cart.next'))}</button>
  `;
}

function fieldError(name) {
  return state.errors[name] ? `<span class="field__error">${esc(state.errors[name])}</span>` : '';
}

function renderCheckoutView() {
  ensureDraftDate();
  const d = state.draft;
  const fee = deliveryFee();
  const zone = zoneFor(d.zip);
  $('#drawerTitle').textContent = t('checkout.title');
  $('#drawerBody').innerHTML = `
    <form class="checkout" id="checkout" novalidate>
      <div class="segmented" role="radiogroup">
        <button type="button" role="radio" data-mode="delivery" aria-checked="${d.mode === 'delivery'}">${esc(t('checkout.delivery'))}</button>
        <button type="button" role="radio" data-mode="pickup" aria-checked="${d.mode === 'pickup'}">${esc(t('checkout.pickup'))}</button>
      </div>

      <div class="row">
        <label class="field">
          <span>${esc(t('checkout.date'))}</span>
          <select name="date">
            ${deliveryDates().map(iso => `<option value="${iso}" ${iso === d.date ? 'selected' : ''}>${esc(dayLabel(iso, { weekday: 'short', day: 'numeric', month: 'long' }))}${iso === isoDay(warsawNow().day) ? ` · ${esc(t('checkout.today'))}` : ''}</option>`).join('')}
          </select>
        </label>
        <label class="field">
          <span>${esc(t('checkout.slot'))}</span>
          <select name="slot">
            ${slotsFor(d.date).map(s => `<option value="${s.id}" ${s.id === d.slot ? 'selected' : ''} ${s.disabled ? 'disabled' : ''}>${s.label}</option>`).join('')}
          </select>
        </label>
      </div>

      <label class="field">
        <span>${esc(t(d.mode === 'pickup' ? 'checkout.yourName' : 'checkout.name'))}</span>
        <input name="name" autocomplete="name" value="${esc(d.name)}">
        ${fieldError('name')}
      </label>
      <label class="field">
        <span>${esc(t(d.mode === 'pickup' ? 'checkout.yourPhone' : 'checkout.phone'))}</span>
        <input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+48 600 000 000" value="${esc(d.phone)}">
        ${fieldError('phone')}
      </label>

      ${d.mode === 'delivery' ? `
        <div class="row row--address">
          <label class="field">
            <span>${esc(t('checkout.street'))}</span>
            <input name="street" autocomplete="street-address" value="${esc(d.street)}">
            ${fieldError('street')}
          </label>
          <label class="field">
            <span>${esc(t('checkout.zip'))}</span>
            <input name="zip" inputmode="numeric" autocomplete="postal-code" placeholder="02-500" maxlength="6" value="${esc(d.zip)}">
            ${fieldError('zip')}
          </label>
        </div>
        ${zone === 'out' ? `<p class="field__note is-bad">${esc(t('delivery.result.out'))}</p>` : ''}
      ` : `<p class="field__note">${esc(t('checkout.pickupNote'))}</p>`}

      <label class="field">
        <span>${esc(t('checkout.card'))} <small class="counter" id="cardCounter">${d.card.length}/200</small></span>
        <textarea name="card" rows="3" maxlength="200" placeholder="${esc(t('checkout.cardPlaceholder'))}">${esc(d.card)}</textarea>
      </label>
      <label class="check">
        <input type="checkbox" name="anon" ${d.anon ? 'checked' : ''}>
        <span>${esc(t('checkout.anon'))}</span>
      </label>
    </form>
  `;
  $('#drawerFoot').innerHTML = `
    <div class="sum sum--small"><span>${esc(t('cart.subtotal'))}</span><span>${money(cartSubtotal())}</span></div>
    <div class="sum sum--small"><span>${esc(t('checkout.fee'))}</span><span>${fee == null ? '—' : fee === 0 ? esc(t('builder.free')) : money(fee)}</span></div>
    <div class="sum"><span>${esc(t('checkout.total'))}</span><b data-total>${money(cartSubtotal() + (fee || 0))}</b></div>
    <div class="drawer__buttons">
      <button type="button" class="btn btn--line" data-go="cart">${esc(t('checkout.back'))}</button>
      <button type="button" class="btn btn--plum" data-submit>${esc(t('checkout.submit'))}</button>
    </div>
    <p class="drawer__pay">${esc(t('checkout.pay'))}</p>
  `;
}

function renderDoneView() {
  const o = state.lastOrder;
  $('#drawerTitle').textContent = t('done.title');
  $('#drawerBody').innerHTML = `
    <div class="done">
      <div class="done__seal" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="64" height="64"><path d="M20 33l8 8 16-18"/></svg>
      </div>
      <p class="done__lead">${esc(t('done.lead', { no: o.no }))}</p>
      <dl class="done__facts">
        <div><dt>${esc(t(o.mode === 'pickup' ? 'done.pickup' : 'done.when'))}</dt><dd>${esc(dayLabel(o.date, { weekday: 'long', day: 'numeric', month: 'long' }))}, ${o.slot.replace('-', ':00–')}:00</dd></div>
        ${o.mode === 'delivery' ? `<div><dt>${esc(t('done.where'))}</dt><dd>${esc(o.street)}, ${esc(o.zip)}</dd></div>` : ''}
        <div><dt>${esc(t('done.total'))}</dt><dd>${money(o.total)}</dd></div>
        ${o.card ? `<div><dt>${esc(t('done.card'))}</dt><dd class="done__card">“${esc(o.card)}”</dd></div>` : ''}
      </dl>
    </div>
  `;
  $('#drawerFoot').innerHTML = `<button type="button" class="btn btn--plum btn--block" data-close>${esc(t('done.close'))}</button>`;
  setTimeout(() => petals($('.done__seal'), 30), 200);
}

function renderDrawer() {
  if (state.view === 'checkout' && !state.cart.length) state.view = 'cart';
  if (state.view === 'cart') renderCartView();
  if (state.view === 'checkout') renderCheckoutView();
  if (state.view === 'done') renderDoneView();
  const total = $('#drawerFoot [data-total]');
  if (total) {
    const value = Number(total.textContent.replace(/\D/g, ''));
    const shown = state.shownTotal ?? value;
    total.dataset.v = shown;
    total.textContent = money(shown);
    tweenMoney(total, value);
    state.shownTotal = value;
  }
}

function renderCount() {
  const n = cartCount();
  const el = $('#cartCount');
  el.textContent = n;
  el.hidden = n === 0;
}

function renderAll() {
  renderStatic();
  renderSameDay();
  renderFilters();
  renderCatalog();
  renderStems();
  renderPosy();
  renderPlans();
  renderZones();
  renderCare();
  renderFaq();
  renderCount();
  if (!$('#drawer').hidden) renderDrawer();
}

let toastTimer;
function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
}

function bump() {
  const btn = $('#cartBtn');
  btn.classList.remove('is-bump');
  void btn.offsetWidth;
  btn.classList.add('is-bump');
}

function addToCart(entry, fromEl, img) {
  const existing = state.cart.find(item => item.key === entry.key);
  if (existing && entry.kind !== 'plan') {
    existing.qty += 1;
  } else if (!existing) {
    state.cart.push({ ...entry, qty: 1 });
  }
  saveCart();
  renderCount();
  if (fromEl && !REDUCE) fly(fromEl, img);
  else bump();
  toast(t('cart.added', { name: itemTitle(entry) }));
}

let lastFocus = null;
function openDrawer(view) {
  state.view = view || 'cart';
  lastFocus = document.activeElement;
  const drawer = $('#drawer');
  drawer.hidden = false;
  document.body.classList.add('is-locked');
  state.shownTotal = undefined;
  renderDrawer();
  $('#drawerBody').classList.add('is-entering');
  setTimeout(() => $('#drawerBody').classList.remove('is-entering'), 900);
  requestAnimationFrame(() => {
    drawer.classList.add('is-open');
    $('.drawer__close').focus();
  });
}

function closeDrawer() {
  const drawer = $('#drawer');
  drawer.classList.remove('is-open');
  document.body.classList.remove('is-locked');
  setTimeout(() => {
    drawer.hidden = true;
    if (state.view === 'done') state.view = 'cart';
  }, 280);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

function validate() {
  const d = state.draft;
  const errors = {};
  if (d.name.trim().length < 2) errors.name = t('errors.name');
  if (d.phone.replace(/\D/g, '').length < 9) errors.phone = t('errors.phone');
  if (d.mode === 'delivery') {
    if (d.street.trim().length < 4) errors.street = t('errors.street');
    const zone = zoneFor(d.zip);
    if (!zone) errors.zip = t('errors.zip');
    else if (zone === 'out') errors.zip = t('errors.zone');
  }
  state.errors = errors;
  return !Object.keys(errors).length;
}

function submitOrder() {
  if (!validate()) {
    renderDrawer();
    const first = $('#checkout .field__error');
    if (first) first.closest('.field').querySelector('input, select, textarea').focus();
    return;
  }
  const d = state.draft;
  const fee = deliveryFee() || 0;
  const order = {
    no: `BZ-${String(Math.floor(1000 + Math.random() * 9000))}`,
    created: new Date().toISOString(),
    mode: d.mode,
    date: d.date,
    slot: d.slot,
    street: d.street.trim(),
    zip: d.zip.trim(),
    card: d.card.trim(),
    anon: d.anon,
    items: state.cart,
    total: cartSubtotal() + fee
  };
  state.orders.push(order);
  write('bez.orders', state.orders);
  state.lastOrder = order;
  state.cart = [];
  saveCart();
  state.draft = { ...state.draft, card: '', anon: false };
  state.errors = {};
  state.view = 'done';
  renderCount();
  renderDrawer();
}

function zipMessage(zip) {
  const zone = zoneFor(zip);
  if (!zone) return { text: t('delivery.result.invalid'), cls: 'is-bad' };
  if (zone === 'out') return { text: t('delivery.result.out'), cls: 'is-bad' };
  return { text: t(`delivery.result.${zone}`), cls: 'is-good' };
}

function formatZip(value) {
  const digits = value.replace(/\D/g, '').slice(0, 5);
  return digits.length > 2 ? `${digits.slice(0, 2)}-${digits.slice(2)}` : digits;
}

function shuffleStems() {
  const next = {};
  const flowers = STEMS.filter(s => !s.leaf);
  const picks = [...flowers].sort(() => Math.random() - 0.5).slice(0, 2 + Math.floor(Math.random() * 2));
  picks.forEach(s => {
    next[s.id] = 2 + Math.floor(Math.random() * 6);
  });
  next.eucalyptus = 3 + Math.floor(Math.random() * 4);
  if (Math.random() > 0.5) next.gypsophila = (next.gypsophila || 0) + 3;
  state.stems = next;
  state.drawnStems = 0;
  state.drawnLeaves = 0;
  state.wrap = WRAPS[Math.floor(Math.random() * WRAPS.length)].id;
}

function tweenMoney(el, to) {
  if (!el) return;
  const from = el.dataset.v === undefined ? to : Number(el.dataset.v);
  el.dataset.v = to;
  cancelAnimationFrame(el._raf);
  if (REDUCE || from === to) {
    el.textContent = money(to);
    return;
  }
  el.classList.remove('is-ticking');
  void el.offsetWidth;
  el.classList.add('is-ticking');

  const diff = Math.round(to - from);
  const r = el.getBoundingClientRect();
  if (r.width) {
    const tag = document.createElement('span');
    tag.className = `delta ${diff > 0 ? 'is-up' : 'is-down'}`;
    tag.textContent = `${diff > 0 ? '+' : '−'}${Math.abs(diff)} zł`;
    tag.style.left = `${r.right}px`;
    tag.style.top = `${r.top}px`;
    document.body.appendChild(tag);
    setTimeout(() => tag.remove(), 1200);
  }

  const start = performance.now();
  const step = now => {
    const p = Math.min(1, (now - start) / 600);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = money(from + (to - from) * eased);
    if (p < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

function petals(el, n) {
  if (!el || REDUCE) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const p = document.createElement('span');
    const a = Math.random() * Math.PI * 2;
    const d = 40 + Math.random() * 80;
    p.className = 'petal-burst';
    p.style.left = `${r.left + r.width / 2}px`;
    p.style.top = `${r.top + r.height / 2}px`;
    p.style.setProperty('--x', `${(Math.cos(a) * d).toFixed(0)}px`);
    p.style.setProperty('--y', `${(Math.sin(a) * d - 30).toFixed(0)}px`);
    p.style.setProperty('--r', `${Math.floor(Math.random() * 540)}deg`);
    p.style.background = PETAL_COLORS[i % PETAL_COLORS.length];
    p.style.animationDelay = `${Math.floor(Math.random() * 90)}ms`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1400);
  }
}

function fly(fromEl, img) {
  const cart = $('#cartBtn').getBoundingClientRect();
  const r = fromEl.getBoundingClientRect();
  const size = 78;
  const node = document.createElement('div');
  node.className = 'flyer';
  if (img) node.style.backgroundImage = `url("${img}")`;
  else node.appendChild(fromEl.cloneNode(true));
  const x = Math.max(16, Math.min(innerWidth - size - 16, r.left + r.width / 2 - size / 2));
  const y = Math.max(16, Math.min(innerHeight - size - 16, r.top + r.height / 2 - size / 2));
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  document.body.appendChild(node);
  const dx = cart.left + cart.width / 2 - (x + size / 2);
  const dy = cart.top + cart.height / 2 - (y + size / 2);
  node.animate([
    { transform: 'translate(0, 0) scale(.5) rotate(0deg)', opacity: 0 },
    { transform: 'translate(0, -28px) scale(1) rotate(-6deg)', opacity: 1, offset: 0.2 },
    { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 90}px) scale(.75) rotate(-16deg)`, opacity: 1, offset: 0.62 },
    { transform: `translate(${dx}px, ${dy}px) scale(.16) rotate(14deg)`, opacity: 0.5 }
  ], { duration: 1000, easing: 'cubic-bezier(.45, 0, .25, 1)' }).onfinish = () => {
    node.remove();
    bump();
    petals($('#cartBtn'), 9);
  };
}

function splitWords(el) {
  if (!el || REDUCE) return;
  let i = 0;
  [...el.childNodes].forEach(node => {
    if (node.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(' '));
        return;
      }
      const word = document.createElement('span');
      word.className = 'w';
      word.innerHTML = `<span style="--d:${i++ * 110}ms">${esc(part)}</span>`;
      frag.appendChild(word);
    });
    node.replaceWith(frag);
  });
}

function initFx() {
  document.addEventListener('pointerdown', e => {
    const host = e.target.closest('.btn, .chip, .size, .cart-btn, .stepper button, .segmented button, .langs button');
    if (!host || host.disabled || REDUCE) return;
    const r = host.getBoundingClientRect();
    const s = Math.max(r.width, r.height) * 2.2;
    const dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.width = `${s}px`;
    dot.style.height = `${s}px`;
    dot.style.left = `${e.clientX - r.left - s / 2}px`;
    dot.style.top = `${e.clientY - r.top - s / 2}px`;
    host.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  });

  $$('.logo').forEach(logo => logo.addEventListener('click', () => petals(logo.querySelector('span'), 14)));

  if (REDUCE) return;

  const layer = document.createElement('div');
  layer.className = 'petal-rain';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = Array.from({ length: 16 }, (_, i) => {
    const x = ((i * 6.4 + Math.random() * 5) % 100).toFixed(1);
    const s = (0.6 + Math.random() * 0.9).toFixed(2);
    const dur = (10 + Math.random() * 9).toFixed(1);
    const delay = (-Math.random() * 18).toFixed(1);
    return `<i style="--x:${x}%;--s:${s};--t:${dur}s;--d:${delay}s;--c:${PETAL_COLORS[i % 4]}"></i>`;
  }).join('');
  $('.hero').prepend(layer);

  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.section__head, .builder__head, .builder__panel, .plans__photo, .plans__list, .delivery__check, .delivery__zones, .studio__photos, .studio__text, .care, .faq').forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
  });
}

function bindEvents() {
  $$('[data-lang]').forEach(btn => btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    write('bez.lang', state.lang);
    renderAll();
  }));

  $('#burger').addEventListener('click', () => {
    const open = $('#burger').getAttribute('aria-expanded') !== 'true';
    $('#burger').setAttribute('aria-expanded', String(open));
    $('#topbar').classList.toggle('is-open', open);
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => {
    $('#burger').setAttribute('aria-expanded', 'false');
    $('#topbar').classList.remove('is-open');
  }));

  $('#filters').addEventListener('click', e => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    renderFilters();
    renderCatalog();
  });

  $('#sort').addEventListener('change', e => {
    state.sort = e.target.value;
    renderCatalog();
  });

  $('#catalog').addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card) return;
    const b = BOUQUETS.find(x => x.id === card.dataset.id);
    const sizeBtn = e.target.closest('[data-size]');
    if (sizeBtn) {
      state.sizes[b.id] = sizeBtn.dataset.size;
      card.querySelectorAll('[data-size]').forEach(x => x.setAttribute('aria-checked', String(x === sizeBtn)));
      card.querySelector('.sizes').style.setProperty('--i', Object.keys(SIZES).indexOf(sizeBtn.dataset.size));
      tweenMoney(card.querySelector('[data-price]'), sizedPrice(b.price, sizeBtn.dataset.size));
      return;
    }
    if (e.target.closest('[data-add]')) {
      const size = state.sizes[b.id] || 'm';
      addToCart({ key: `${b.id}-${size}`, kind: 'bouquet', id: b.id, size, price: sizedPrice(b.price, size) }, card.querySelector('.card__photo'), photo(b.img, 200));
    }
  });

  $('#stems').addEventListener('click', e => {
    const btn = e.target.closest('[data-step]');
    if (!btn) return;
    const id = btn.closest('[data-stem]').dataset.stem;
    const step = Number(btn.dataset.step);
    const current = state.stems[id] || 0;
    if (step > 0 && totalStems() >= MAX_STEMS) return;
    state.stems[id] = Math.max(0, current + step);
    state.bumpStem = id;
    state.bumpDir = step > 0 ? 'up' : 'down';
    if (step < 0) {
      state.drawnStems = 999;
      state.drawnLeaves = 999;
    }
    renderStems();
    renderPosy();
    const again = $(`[data-stem="${id}"] [data-step="${step}"]`);
    if (again && !again.disabled) again.focus();
  });

  $('#wraps').addEventListener('change', e => {
    state.wrap = e.target.value;
    state.drawnStems = 999;
    state.drawnLeaves = 999;
    renderStems();
    renderPosy();
  });

  $('#shuffle').addEventListener('click', () => {
    shuffleStems();
    renderStems();
    renderPosy();
    const svg = $('#posy svg');
    if (svg && !REDUCE) svg.classList.add('is-spin');
  });

  $('#builderAdd').addEventListener('click', () => {
    if (totalStems() < MIN_STEMS) return;
    const stems = Object.fromEntries(Object.entries(state.stems).filter(([, n]) => n > 0));
    const key = `custom-${state.wrap}-${Object.entries(stems).map(([k, v]) => `${k}${v}`).join('')}`;
    addToCart({ key, kind: 'custom', stems, wrap: state.wrap, price: builderPrice() }, $('#posy svg'));
    petals($('#builderAdd'), 16);
  });

  $('#plans').addEventListener('click', e => {
    const btn = e.target.closest('[data-plan]');
    if (!btn) return;
    state.plan = btn.dataset.plan;
    renderPlans();
  });

  $('#planDay').addEventListener('change', e => {
    state.planDay = Number(e.target.value);
  });

  $('#planAdd').addEventListener('click', () => {
    state.cart = state.cart.filter(item => item.kind !== 'plan');
    const plan = PLANS.find(p => p.id === state.plan);
    addToCart({ key: `plan-${plan.id}-${state.planDay}`, kind: 'plan', id: plan.id, day: state.planDay, price: plan.price }, $('.plans__photo'), photo('1561181286-d3fee7d55364', 200));
  });

  $('#zipInput').addEventListener('input', e => {
    e.target.value = formatZip(e.target.value);
  });

  $('#zipForm').addEventListener('submit', e => {
    e.preventDefault();
    const value = $('#zipInput').value;
    const res = zipMessage(value);
    const out = $('#zipResult');
    out.textContent = res.text;
    out.className = `zip__result ${res.cls}`;
    if (res.cls === 'is-good') state.draft.zip = formatZip(value);
  });

  $('#cartBtn').addEventListener('click', () => openDrawer('cart'));

  $('#drawer').addEventListener('click', e => {
    if (e.target.closest('[data-close]')) {
      closeDrawer();
      return;
    }
    const go = e.target.closest('[data-go]');
    if (go) {
      state.view = go.dataset.go;
      state.errors = {};
      renderDrawer();
      $('#drawerBody').scrollTop = 0;
      return;
    }
    const line = e.target.closest('[data-key]');
    if (line) {
      const item = state.cart.find(x => x.key === line.dataset.key);
      const qty = e.target.closest('[data-qty]');
      if (qty) {
        item.qty = Math.max(0, item.qty + Number(qty.dataset.qty));
        if (!item.qty) state.cart = state.cart.filter(x => x !== item);
      }
      if (e.target.closest('[data-remove]')) state.cart = state.cart.filter(x => x !== item);
      if (qty || e.target.closest('[data-remove]')) {
        saveCart();
        renderCount();
        renderDrawer();
      }
      return;
    }
    const mode = e.target.closest('[data-mode]');
    if (mode) {
      state.draft.mode = mode.dataset.mode;
      state.errors = {};
      renderDrawer();
      return;
    }
    if (e.target.closest('[data-submit]')) submitOrder();
  });

  $('#drawer').addEventListener('input', e => {
    const el = e.target;
    if (!el.name || !(el.name in state.draft)) return;
    if (el.name === 'zip') el.value = formatZip(el.value);
    state.draft[el.name] = el.type === 'checkbox' ? el.checked : el.value;
    if (el.name === 'card') $('#cardCounter').textContent = `${el.value.length}/200`;
    if (state.errors[el.name]) {
      delete state.errors[el.name];
      const err = el.closest('.field').querySelector('.field__error');
      if (err) err.remove();
    }
  });

  $('#drawer').addEventListener('change', e => {
    const el = e.target;
    if (el.name === 'date' || el.name === 'slot' || el.name === 'zip') {
      state.draft[el.name] = el.value;
      if (el.name === 'date') state.draft.slot = '';
      renderDrawer();
    }
    if (el.name === 'anon') state.draft.anon = el.checked;
  });

  document.addEventListener('keydown', e => {
    const drawer = $('#drawer');
    if (drawer.hidden) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key === 'Tab') {
      const focusable = [...drawer.querySelectorAll('a[href], button:not([disabled]), input, select, textarea')].filter(el => el.offsetParent);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        last.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  });

  const onScroll = () => $('#topbar').classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function detectLang() {
  const saved = read('bez.lang', null);
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || 'pl').slice(0, 2);
  return I18N[nav] ? nav : 'pl';
}

function init() {
  state.lang = detectLang();
  state.cart = read('bez.cart', []);
  state.orders = read('bez.orders', []);
  bindEvents();
  renderAll();
  initFx();
  setInterval(renderSameDay, 30000);
}

init();
