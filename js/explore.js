/* Explore page: search, filters (state, category, UNESCO, historical period, region), sorting, paging, details. */
(function () {
  'use strict';
  const HE = window.HE; if (!HE) return;
  const { $, $$, esc, DATA } = HE;
  const PER_PAGE = 12;
  const REGIONS = [['north', 'North', 'Northern Marches', 'north', 'Delhi, Rajasthan, Uttar Pradesh, Punjab…'], ['south', 'South', 'Southern Dynasties', 'south', 'Tamil Nadu, Karnataka, Kerala…'],
    ['west', 'West', 'Western Realms', 'west', 'Maharashtra, Gujarat, Goa'], ['east', 'East', 'Eastern Corridors', 'east', 'Odisha, Bihar, West Bengal…'],
    ['central', 'Central', 'Central Plateaus', 'landscape', 'Madhya Pradesh, Chhattisgarh'], ['northeast', 'Northeast', 'North-East Frontiers', 'north_east', 'Assam, Meghalaya, Tripura…']];
  const DEFAULTS = { q: '', state: '', category: '', era: '', unesco: false, sort: 'featured', region: '', page: 1 };
  const f = Object.assign({}, DEFAULTS);
  const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const hayCache = new WeakMap();
  function hay(p) {
    let h = hayCache.get(p);
    if (!h) {
      h = norm([p.name, p.city, HE.stateName(p), HE.catName(p), p.type, p.description, p.history, p.architecture, p.unesco ? 'unesco world heritage' : '', HE.eraLabel(p)].join(' | '));
      hayCache.set(p, h);
    }
    return h;
  }
  function resolveState(v) {
    if (!v) return '';
    const n = norm(v).replace(/[+_]/g, ' ').trim();
    const hit = DATA.states.find(s => s.slug === n || norm(s.name) === n || norm(s.name).replace(/ and /g, ' & ') === n);
    return hit ? hit.slug : '';
  }
  const eraRank = p => (p.eras && p.eras.length) ? Math.min.apply(null, p.eras.map(e => DATA.eras.findIndex(x => x.slug === e))) : 99;

  function filtered() {
    const tokens = norm(f.q).split(/\s+/).filter(Boolean);
    const regionName = (REGIONS.find(r => r[0] === f.region) || [])[1];
    let list = HE.places().filter(p => {
      if (f.state && p.state !== f.state) return false;
      if (f.category && p.category !== f.category) return false;
      if (f.unesco && !p.unesco) return false;
      if (f.era && !(p.eras || []).includes(f.era)) return false;
      if (regionName) { const s = HE.stateBySlug(p.state); if (!s || s.region !== regionName) return false; }
      if (tokens.length) { const h = hay(p); if (!tokens.every(t => h.includes(t))) return false; }
      return true;
    });
    const byName = (a, b) => a.name.localeCompare(b.name);
    const sorts = {
      featured: (a, b) => (b.featured - a.featured) || (b.unesco - a.unesco) || byName(a, b),
      'name-asc': byName, 'name-desc': (a, b) => byName(b, a),
      oldest: (a, b) => (eraRank(a) - eraRank(b)) || byName(a, b),
      newest: (a, b) => ((eraRank(b) === 99 ? -1 : eraRank(b)) - (eraRank(a) === 99 ? -1 : eraRank(a))) || byName(a, b),
      state: (a, b) => HE.stateName(a).localeCompare(HE.stateName(b)) || byName(a, b)
    };
    return list.sort(sorts[f.sort] || sorts.featured);
  }

  function chipsHTML() {
    const out = [];
    const add = (label, key) => out.push('<span class="he-fchip">' + esc(label) + '<button type="button" data-clear="' + key + '" aria-label="Remove filter ' + esc(label) + '"><span class="he-material">close</span></button></span>');
    if (f.q) add('“' + f.q + '”', 'q');
    if (f.state) add((HE.stateBySlug(f.state) || {}).name || f.state, 'state');
    if (f.category) add((HE.catBySlug(f.category) || {}).name || f.category, 'category');
    if (f.era) add((HE.eraBySlug(f.era) || {}).name || f.era, 'era');
    if (f.unesco) add('UNESCO only', 'unesco');
    if (f.region) add(((REGIONS.find(r => r[0] === f.region) || [])[2]) || f.region, 'region');
    return out;
  }

  function syncUrl() {
    const p = new URLSearchParams();
    ['q', 'state', 'category', 'era', 'region'].forEach(k => { if (f[k]) p.set(k, f[k]); });
    if (f.unesco) p.set('unesco', '1');
    if (f.sort !== 'featured') p.set('sort', f.sort);
    if (f.page > 1) p.set('page', f.page);
    const qs = p.toString();
    try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '')); } catch (_) { /* file:// */ }
  }

  function render(scroll) {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    f.page = Math.min(Math.max(1, f.page), pages);
    const slice = list.slice((f.page - 1) * PER_PAGE, f.page * PER_PAGE);
    const grid = $('#results-grid'), empty = $('#results-empty'), pager = $('#results-pager');
    grid.innerHTML = slice.map(p => HE.cardHTML(p)).join('');
    grid.hidden = !slice.length; empty.hidden = !!slice.length; pager.hidden = !slice.length;
    $('#results-count').innerHTML = list.length ? 'Showing <b>' + (list.length) + '</b> of ' + HE.places().length + ' heritage places' : 'No matching heritage places';
    const chips = chipsHTML();
    $('#active-filters').innerHTML = chips.length ? '<span class="he-help" style="text-transform:uppercase;letter-spacing:.12em;font-weight:800">Active filters</span>' + chips.join('') : '<span class="he-help">No filters applied</span>';
    $('#clear-filters').hidden = !chips.length && f.sort === 'featured';
    // controls reflect state
    $('#monument-search-input').value = f.q; $('#f-state').value = f.state; $('#f-category').value = f.category; $('#f-era').value = f.era; $('#f-sort').value = f.sort; $('#f-unesco').checked = f.unesco;
    $$('#cat-pills .he-chip').forEach(b => { const c = b.dataset.cat || ''; b.classList.toggle('is-active', c === 'unesco' ? f.unesco : c === f.category); });
    $$('#realms .he-realm').forEach(b => b.classList.toggle('is-active', b.dataset.region === f.region));
    // pager
    $('#pager-info').textContent = list.length ? 'Page ' + f.page + ' of ' + pages + ' · ' + ((f.page - 1) * PER_PAGE + 1) + '–' + Math.min(f.page * PER_PAGE, list.length) + ' of ' + list.length : '';
    let btns = '<button type="button" data-page="' + (f.page - 1) + '" ' + (f.page <= 1 ? 'disabled' : '') + ' aria-label="Previous page"><span class="he-material" style="font-size:18px">chevron_left</span></button>';
    for (let i = 1; i <= pages; i++) btns += '<button type="button" data-page="' + i + '"' + (i === f.page ? ' aria-current="page"' : '') + '>' + i + '</button>';
    btns += '<button type="button" data-page="' + (f.page + 1) + '" ' + (f.page >= pages ? 'disabled' : '') + ' aria-label="Next page"><span class="he-material" style="font-size:18px">chevron_right</span></button>';
    $('#pager-btns').innerHTML = pages > 1 ? btns : '';
    syncUrl();
    if (scroll) $('#results-top').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function fillStatic() {
    $('#f-state').innerHTML = '<option value="">All States &amp; UTs (' + DATA.states.length + ')</option>' + DATA.states.slice().sort((a, b) => a.name.localeCompare(b.name)).map(s => '<option value="' + s.slug + '">' + esc(s.name) + (s.ut ? ' (UT)' : '') + '</option>').join('');
    $('#f-category').innerHTML = '<option value="">All categories</option>' + DATA.categories.map(c => '<option value="' + c.slug + '">' + esc(c.name) + '</option>').join('');
    $('#f-era').innerHTML = '<option value="">All periods</option>' + DATA.eras.map(e => '<option value="' + e.slug + '">' + esc(e.name) + ' (' + esc(e.range) + ')</option>').join('');
  }
  function fillCounts() {
    const ps = HE.places();
    $('#cat-pills').innerHTML = '<button type="button" class="he-chip" data-cat=""><span class="he-material">apps</span>All <small>' + ps.length + '</small></button>' +
      DATA.categories.map(c => '<button type="button" class="he-chip" data-cat="' + c.slug + '"><span class="he-material">' + HE.catIcon({ category: c.slug }) + '</span>' + esc(c.name) + ' <small>' + ps.filter(p => p.category === c.slug).length + '</small></button>').join('') +
      '<button type="button" class="he-chip" data-cat="unesco"><span class="he-material">verified</span>UNESCO <small>' + ps.filter(p => p.unesco).length + '</small></button>';
    $('#realms').innerHTML = REGIONS.map(r => '<button type="button" class="he-realm" data-region="' + r[0] + '"><span><span class="he-material" style="vertical-align:middle;margin-right:8px;color:var(--he-gold-dark)">' + r[3] + '</span><b>' + r[2] + '</b><br><small style="font-weight:500;opacity:.7;margin-left:30px">' + r[4] + '</small></span><small>' +
      ps.filter(p => { const s = HE.stateBySlug(p.state); return s && s.region === r[1]; }).length + '</small></button>').join('');
  }

  function readUrl() {
    const q = new URLSearchParams(location.search);
    f.q = (q.get('q') || '').trim().slice(0, 100);
    f.state = resolveState(q.get('state'));
    f.category = DATA.categories.some(c => c.slug === q.get('category')) ? q.get('category') : '';
    f.era = DATA.eras.some(e => e.slug === q.get('era')) ? q.get('era') : '';
    f.unesco = q.get('unesco') === '1' || q.get('category') === 'unesco';
    f.region = REGIONS.some(r => r[0] === q.get('region')) ? q.get('region') : '';
    f.sort = ['featured', 'name-asc', 'name-desc', 'oldest', 'newest', 'state'].includes(q.get('sort')) ? q.get('sort') : 'featured';
    f.page = parseInt(q.get('page'), 10) || 1;
  }

  function seasonalGuide() {
    const lines = ['HERITAGE EXPLORER – SEASONAL GUIDE', 'Best time to visit, as recorded in the Heritage Explorer catalogue.', 'Always confirm opening hours and conditions locally before you travel.', ''];
    HE.places().filter(p => p.bestTime).sort((a, b) => HE.stateName(a).localeCompare(HE.stateName(b)) || a.name.localeCompare(b.name)).forEach(p => {
      lines.push(p.name + ' – ' + [p.city, HE.stateName(p)].filter(Boolean).join(', '), '  ' + p.bestTime, '');
    });
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'heritage-explorer-seasonal-guide.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    HE.toast('Seasonal guide downloaded.');
  }

  function setSource(res) {
    const el = $('#data-source'); if (!el) return;
    if (res.source === 'live') { el.className = 'he-source live'; el.innerHTML = '<i></i>Live data from Supabase'; el.title = 'heritage_places loaded from your Supabase project'; }
    else {
      el.className = 'he-source'; el.innerHTML = '<i></i>Built-in catalogue';
      el.title = res.error ? 'Supabase data not used: ' + HE.explain(res.error) : 'Supabase returned no rows – run supabase/setup.sql to seed the table.';
    }
  }

  function init() {
    const params = new URLSearchParams(location.search); // read before render() rewrites the URL
    fillStatic(); readUrl(); fillCounts(); render(false);
    const q = $('#monument-search-input');
    let t; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { f.q = q.value.trim(); f.page = 1; render(false); }, 180); });
    $('#search-form').addEventListener('submit', e => { e.preventDefault(); clearTimeout(t); f.q = q.value.trim(); f.page = 1; render(true); });
    [['f-state', 'state'], ['f-category', 'category'], ['f-era', 'era'], ['f-sort', 'sort']].forEach(([id, key]) => $('#' + id).addEventListener('change', e => { f[key] = e.target.value; f.page = 1; render(false); }));
    $('#f-unesco').addEventListener('change', e => { f.unesco = e.target.checked; f.page = 1; render(false); });
    $('#cat-pills').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; const c = b.dataset.cat; if (c === 'unesco') { f.unesco = !f.unesco; } else { f.category = c; } f.page = 1; render(false); });
    $('#realms').addEventListener('click', e => { const b = e.target.closest('[data-region]'); if (!b) return; f.region = f.region === b.dataset.region ? '' : b.dataset.region; f.page = 1; render(false); });
    $('#active-filters').addEventListener('click', e => { const b = e.target.closest('[data-clear]'); if (!b) return; const k = b.dataset.clear; f[k] = DEFAULTS[k]; f.page = 1; render(false); });
    const clear = () => { Object.assign(f, DEFAULTS); render(false); HE.toast('Filters cleared.'); };
    $('#clear-filters').addEventListener('click', clear); $('#empty-clear').addEventListener('click', clear);
    $('#pager-btns').addEventListener('click', e => { const b = e.target.closest('[data-page]'); if (!b || b.disabled) return; f.page = parseInt(b.dataset.page, 10); render(true); });
    $('#download-guide').addEventListener('click', seasonalGuide);
    document.addEventListener('he:favs', () => HE.refreshFavButtons());

    if (params.get('focus') === 'search') q.focus();
    const open = params.get('place'); if (open) HE.openPlace(open);

    HE.loadPlaces().then(res => { setSource(res); if (res.source === 'live') { fillCounts(); render(false); } });
    HE.ready().then(() => { if (HE.user()) HE.favs.load().then(() => HE.refreshFavButtons()).catch(() => null); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
