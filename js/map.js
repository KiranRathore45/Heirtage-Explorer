/* Map page: place list + OpenStreetMap embed (no API key) + Google Maps links for directions. */
(function () {
  'use strict';
  const HE = window.HE; if (!HE) return;
  const { $, $$, esc, DATA } = HE;
  const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let current = null, q = '', state = '';

  function list() {
    const t = norm(q).split(/\s+/).filter(Boolean);
    return HE.places().filter(p => (!state || p.state === state) && (!t.length || t.every(w => norm([p.name, p.city, HE.stateName(p), HE.catName(p)].join(' ')).includes(w)))).sort((a, b) => a.name.localeCompare(b.name));
  }
  function renderList() {
    const items = list();
    $('#map-count').textContent = items.length + (items.length === 1 ? ' place' : ' places');
    $('#map-list').innerHTML = items.length ? items.map(p => '<button type="button" class="he-map-item' + (current && current.slug === p.slug ? ' active' : '') + '" data-pick="' + esc(p.slug) + '"><span class="he-material" style="color:var(--he-gold-dark)">' + HE.catIcon(p) + '</span><span><b>' + esc(p.name) + '</b><small>' + esc([p.city, HE.stateName(p)].filter(Boolean).join(', ')) + (HE.maps.hasCoords(p) ? '' : ' · no verified coordinates') + '</small></span></button>').join('')
      : '<div class="he-empty" style="margin:8px"><span class="he-material">travel_explore</span><h3>No places found</h3><p>Try another name, or search Google Maps directly.</p>' + (q ? '<a class="he-btn he-btn-gold he-btn-sm" target="_blank" rel="noopener noreferrer" href="' + esc(HE.maps.searchAny(q)) + '">Search “' + esc(q) + '” on Google Maps</a>' : '') + '</div>';
  }
  function select(slug, push) {
    const p = HE.placeBySlug(slug); if (!p) return;
    current = p;
    const coords = HE.maps.hasCoords(p);
    $('#map-frame').src = HE.maps.osmEmbed(p);
    $('#map-title').textContent = p.name;
    $('#map-sub').textContent = [p.city, HE.stateName(p)].filter(Boolean).join(', ') + (coords ? ' · ' + p.lat.toFixed(4) + ', ' + p.lng.toFixed(4) : ' · coordinates not recorded – map links search by name');
    $('#map-gmaps').href = HE.maps.search(p); $('#map-dir').href = HE.maps.directions(p); $('#map-osm').href = HE.maps.osmLink(p);
    $('#map-details').dataset.open = p.slug;
    $('#map-note').hidden = coords;
    $$('.he-map-item').forEach(b => b.classList.toggle('active', b.dataset.pick === slug));
    if (push) { try { history.replaceState(null, '', 'map.html?place=' + encodeURIComponent(slug)); } catch (_) { /* ignore */ } }
  }
  function init() {
    const stSel = $('#map-state');
    stSel.innerHTML = '<option value="">All states &amp; UTs</option>' + DATA.states.slice().sort((a, b) => a.name.localeCompare(b.name)).map(s => '<option value="' + s.slug + '">' + esc(s.name) + '</option>').join('');
    const params = new URLSearchParams(location.search);
    const st = params.get('state'); if (st && DATA.states.some(s => s.slug === st)) { state = st; stSel.value = st; }
    renderList();
    const first = HE.placeBySlug(params.get('place') || '') || list()[0];
    if (first) select(first.slug, false);
    $('#map-list').addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b) select(b.dataset.pick, true); });
    $('#map-search').addEventListener('input', e => { q = e.target.value.trim(); renderList(); });
    $('#map-search-form').addEventListener('submit', e => { e.preventDefault(); const l = list(); if (l.length) select(l[0].slug, true); else if (q) window.open(HE.maps.searchAny(q), '_blank', 'noopener'); });
    stSel.addEventListener('change', () => { state = stSel.value; renderList(); const l = list(); if (l.length) select(l[0].slug, true); });
    HE.loadPlaces().then(res => { if (res.source === 'live') { renderList(); if (current) select(current.slug, false); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
