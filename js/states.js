/* States & Union Territories directory: all 28 states + 8 UTs, search, region filter, per-state destinations. */
(function () {
  'use strict';
  const HE = window.HE; if (!HE) return;
  const { $, $$, esc, DATA } = HE;
  const REGION_KEYS = { north: 'North', south: 'South', west: 'West', east: 'East', central: 'Central', northeast: 'Northeast' };
  const REGION_LABEL = { North: 'Northern India', South: 'Southern India', West: 'Western India', East: 'Eastern India', Central: 'Central India', Northeast: 'North-Eastern India' };
  const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let region = 'all', query = '';

  function statsFor(slug) {
    const ps = HE.places().filter(p => p.state === slug);
    return { ps, unesco: ps.filter(p => p.unesco).length };
  }
  function cardHTML(s, idPrefix) {
    const { ps, unesco } = statsFor(s.slug);
    const img = DATA.stateImages[s.slug];
    const sig = ps.slice().sort((a, b) => (b.unesco - a.unesco) || a.name.localeCompare(b.name)).slice(0, 3);
    return '<article class="he-scard" id="' + (idPrefix || 'state-') + s.slug + '" data-slug="' + s.slug + '">' +
      '<div class="he-scard-media" style="' + (img ? "background-image:url('" + esc(img) + "')" : '') + '"><h3>' + esc(s.name) + '</h3></div>' +
      '<div class="he-scard-body"><div class="he-scard-tags"><span class="he-fact">' + esc(REGION_LABEL[s.region] || s.region) + '</span>' + (s.ut ? '<span class="he-fact">Union Territory</span>' : '') + (unesco ? '<span class="he-fact gold">' + unesco + ' UNESCO</span>' : '') + '</div>' +
      (ps.length
        ? '<div class="he-help" style="font-weight:700;text-transform:uppercase;letter-spacing:.1em">' + ps.length + ' catalogued ' + (ps.length === 1 ? 'place' : 'places') + '</div><ul>' + sig.map(p => '<li><button type="button" class="he-linkbtn" style="font-weight:600;text-decoration:none;padding:0" data-open="' + esc(p.slug) + '">' + esc(p.name) + '</button></li>').join('') + '</ul>'
        : '<p class="he-help" style="margin:0;line-height:1.6">No destinations catalogued for this state or UT yet. You can still look for heritage sites on the map.</p>') +
      '<div class="he-scard-foot">' +
      (ps.length ? '<a class="he-btn he-btn-sm" href="explore.html?state=' + s.slug + '">Explore ' + esc(s.name.length > 16 ? 'State' : s.name) + '</a><a class="he-btn he-btn-light he-btn-sm" style="flex:0 0 auto" href="map.html?state=' + s.slug + '" aria-label="View ' + esc(s.name) + ' on the map" title="View on map"><span class="he-material">public</span></a>'
        : '<a class="he-btn he-btn-light he-btn-sm" href="' + esc(HE.maps.searchAny(s.name + ' heritage sites')) + '" target="_blank" rel="noopener noreferrer"><span class="he-material">map</span>Find on Google Maps</a>') +
      '</div></div></article>';
  }

  function visible() {
    const q = norm(query).trim();
    return DATA.states.filter(s => {
      if (region === 'ut' ? !s.ut : (region !== 'all' && s.region !== REGION_KEYS[region])) return false;
      if (!q) return true;
      const names = HE.places().filter(p => p.state === s.slug).map(p => p.name + ' ' + (p.city || '')).join(' ');
      return norm(s.name + ' ' + s.region + ' ' + (s.ut ? 'union territory ut' : 'state') + ' ' + names).includes(q);
    }).sort((a, b) => a.name.localeCompare(b.name));
  }

  function render() {
    const list = visible();
    const grid = $('#states-card-grid');
    grid.innerHTML = list.map(s => cardHTML(s)).join('');
    $('#states-empty').hidden = !!list.length; grid.hidden = !list.length;
    const nStates = list.filter(s => !s.ut).length, nUT = list.filter(s => s.ut).length;
    $('#states-count').textContent = list.length ? 'Showing ' + list.length + ' of ' + DATA.states.length + ' (' + nStates + ' states, ' + nUT + ' Union Territories)' : 'No matches';
    $$('#regional-filter-group .he-chip').forEach(b => b.classList.toggle('is-active', b.dataset.filter === region));
    $('#state-search-clear').hidden = !query;
    const p = new URLSearchParams(); if (region !== 'all') p.set('region', region); if (query) p.set('q', query);
    try { history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '')); } catch (_) { /* ignore */ }
  }

  function renderTop() {
    const top = DATA.states.map(s => ({ s, n: statsFor(s.slug).ps.length })).sort((a, b) => b.n - a.n || a.s.name.localeCompare(b.s.name)).slice(0, 4).map(x => x.s);
    $('#top-states').innerHTML = top.map(s => cardHTML(s, 'top-')).join('');
  }

  function init() {
    const search = $('#state-search-input');
    const q0 = new URLSearchParams(location.search);
    const r = (q0.get('region') || '').toLowerCase();
    if (r === 'ut' || REGION_KEYS[r]) region = r;
    query = (q0.get('q') || '').slice(0, 80);
    const only = q0.get('state');
    if (only) { const s = DATA.states.find(x => x.slug === only); if (s) { query = s.name; } }
    search.value = query;
    render(); renderTop();
    search.addEventListener('input', () => { query = search.value; render(); });
    $('#state-search-clear').addEventListener('click', () => { query = ''; search.value = ''; render(); search.focus(); });
    $('#regional-filter-group').addEventListener('click', e => { const b = e.target.closest('[data-filter]'); if (!b) return; region = b.dataset.filter; render(); });
    $('#states-reset').addEventListener('click', () => { region = 'all'; query = ''; search.value = ''; render(); });
    if (only) { const el = $('#state-' + only); if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200); }
    HE.loadPlaces().then(res => { if (res.source === 'live') { render(); renderTop(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
