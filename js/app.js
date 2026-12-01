/* =========================================================================
   Heritage Explorer – shared core (loaded on every page after
   supabase-config.js and places-data.js).

   Provides window.HE:
     HE.db / HE.configured / HE.ready() / HE.user() / HE.onAuth()
     HE.withTimeout() / HE.explain() / HE.classify()
     HE.favs  (saved_destinations)   HE.trip (trip_items wishlist)
     HE.recent (recently viewed, this device)
     HE.maps (Google Maps / OpenStreetMap links)
     HE.cardHTML() / HE.openPlace() / HE.modal() / HE.toast()
   and renders the shared header + footer, mobile menu, scroll-to-top,
   reveal animations and the newsletter form.

   Design rules that fix the old "endless loading" problem:
     * every network await is wrapped in withTimeout()
     * the session is read once (getSession, local) and shared – no repeated
       getUser() calls, no duplicate requests
     * nothing here ever redirects automatically in a loop
   ========================================================================= */
(function () {
  'use strict';

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DATA = window.HE_DATA || { states: [], categories: [], eras: [], places: [], legacySlugs: {}, stateImages: {} };
  const PAGE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function toast(msg, isError) {
    let el = $('#he-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'he-toast'; el.className = 'he-toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.toggle('error', !!isError);
    requestAnimationFrame(() => el.classList.add('show'));
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), isError ? 6500 : 3800);
  }

  function withTimeout(promise, ms, label) {
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => {
        const e = new Error((label || 'Request') + ' timed out after ' + Math.round(ms / 1000) + 's');
        e.name = 'HETimeout'; e.code = 'TIMEOUT';
        reject(e);
      }, ms);
    });
    return Promise.race([Promise.resolve(promise), timeout]).finally(() => clearTimeout(timer));
  }

  function classify(e) {
    const msg = (e && (e.message || String(e))) || '';
    const code = (e && e.code) || '';
    if (code === 'TIMEOUT') return 'timeout';
    if (/Failed to fetch|NetworkError|Load failed|network request failed/i.test(msg)) return 'network';
    if (code === 'PGRST205' || code === '42P01' || /schema cache|relation .* does not exist|Could not find the table/i.test(msg)) return 'setup';
    if (code === '42501' || /permission denied|row-level security|violates row-level/i.test(msg)) return 'permission';
    if (code === 'NOCONFIG') return 'config';
    return 'other';
  }
  function explain(e) {
    const kind = classify(e);
    const msg = (e && (e.message || String(e))) || 'Unknown error';
    switch (kind) {
      case 'timeout': return 'Supabase did not respond in time. Check your connection (or whether the Supabase project is paused) and try again.';
      case 'network': return 'Cannot reach Supabase – network error. Check your internet connection and try again.';
      case 'setup': return 'A required database table is missing. Run supabase/setup.sql in the Supabase SQL Editor (see README), then retry.';
      case 'permission': return 'The database refused access (Row Level Security / grants). Re-run supabase/setup.sql so the policies and grants are applied.';
      case 'config': return 'Supabase is not configured. Check js/supabase-config.js and that the Supabase script loaded.';
      default: return msg;
    }
  }

  /* ---------- Supabase client ---------- */
  const cfg = window.HERITAGE_SUPABASE_CONFIG || {};
  let db = null, initError = null;
  const configured = !!(cfg.url && cfg.publishableKey && !/YOUR_|your-project/i.test(cfg.url + cfg.publishableKey));
  if (!configured) {
    initError = Object.assign(new Error('Supabase URL / publishable key missing in js/supabase-config.js'), { code: 'NOCONFIG' });
  } else if (!(window.supabase && window.supabase.createClient)) {
    initError = Object.assign(new Error('The Supabase library did not load (blocked or offline).'), { code: 'NOSDK' });
  } else {
    try {
      db = window.supabase.createClient(cfg.url, cfg.publishableKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    } catch (e) { initError = e; }
  }

  /* ---------- Session (read once, shared) ---------- */
  let session = null, sessionPromise = null, authSubscribed = false;
  const authListeners = [];
  function ready() {
    if (sessionPromise) return sessionPromise;
    sessionPromise = (async () => {
      if (!db) return null;
      try {
        const { data, error } = await withTimeout(db.auth.getSession(), 7000, 'Session check');
        if (error) throw error;
        session = data.session || null;
      } catch (e) {
        console.warn('[HE] session check failed:', e);
        session = null;
        HE.authError = e;
      }
      if (!authSubscribed) {
        authSubscribed = true;
        // NOTE: never call supabase APIs synchronously inside this callback (deadlock risk) – defer.
        db.auth.onAuthStateChange((event, s) => {
          session = s || null;
          if (event === 'SIGNED_OUT') { favs.reset(); trip.reset(); }
          setTimeout(() => authListeners.slice().forEach(fn => { try { fn(event, session); } catch (err) { console.error(err); } }), 0);
        });
      }
      return session;
    })();
    return sessionPromise;
  }
  const getUser = () => (session && session.user) || null;
  function onAuth(fn) { authListeners.push(fn); }
  async function signOut() {
    if (!db) return;
    try { await withTimeout(db.auth.signOut(), 7000, 'Sign out'); }
    catch (e) { console.warn('[HE] signOut', e); try { await db.auth.signOut({ scope: 'local' }); } catch (_) { /* ignore */ } }
    session = null; favs.reset(); trip.reset();
  }
  function safeNext(raw) {
    return /^[a-z0-9-]+\.html([?#][\w\-=&%.#]*)?$/i.test(raw || '') ? raw : 'user.html';
  }
  const loginUrl = () => 'login.html?next=' + encodeURIComponent(PAGE + location.search + location.hash);
  function displayName(u) {
    if (!u) return '';
    const m = u.user_metadata || {};
    return (m.full_name || '').trim() || (u.email ? u.email.split('@')[0] : 'Explorer');
  }
  function initials(u) { const n = displayName(u); return (n.trim()[0] || 'E').toUpperCase(); }
  function avatarUrl(u) {
    const a = u && u.user_metadata && u.user_metadata.avatar_url;
    return typeof a === 'string' && /^https:\/\//i.test(a) ? a : '';
  }
  function avatarHTML(u, cls) {
    const url = avatarUrl(u);
    return '<span class="he-avatar ' + (cls || '') + '" aria-hidden="true">' + esc(initials(u)) + (url ? '<img src="' + esc(url) + '" alt="" referrerpolicy="no-referrer" data-fallback>' : '') + '</span>';
  }

  /* ---------- Catalogue helpers ---------- */
  let places = DATA.places.slice();
  let placesSource = 'builtin', placesPromise = null;
  const stateBySlug = s => DATA.states.find(x => x.slug === s) || null;
  const catBySlug = s => DATA.categories.find(x => x.slug === s) || null;
  const eraBySlug = s => DATA.eras.find(x => x.slug === s) || null;
  const canon = slug => DATA.legacySlugs[slug] || slug;
  const placeBySlug = slug => { const c = canon(slug); return places.find(p => p.slug === c) || null; };
  const stateName = p => (stateBySlug(p.state) || {}).name || '';
  const catName = p => (catBySlug(p.category) || {}).name || '';
  const CAT_ICON = { monuments: 'account_balance', temples: 'temple_hindu', 'forts-palaces': 'castle', 'caves-rock-art': 'landscape', 'archaeological-sites': 'museum', 'colonial-christian': 'church', 'natural-heritage': 'forest' };
  const catIcon = p => CAT_ICON[p.category] || 'account_balance';
  const eraLabel = p => (p.eras && p.eras.length) ? p.eras.map(e => (eraBySlug(e) || {}).name).filter(Boolean).join(' · ') : '';

  // Merge live rows from Supabase over the built-in catalogue (once; failure keeps the built-in data).
  function loadPlaces() {
    if (placesPromise) return placesPromise;
    placesPromise = (async () => {
      if (!db) return { places, source: 'builtin', error: initError };
      try {
        const { data, error } = await withTimeout(
          db.from('heritage_places')
            .select('id,slug,name,city,latitude,longitude,is_unesco,unesco_year,description,history,significance,architecture,cultural_importance,best_time_to_visit,is_featured,place_type,states(slug,name),categories(slug,name)')
            .eq('is_published', true).order('name'), 8000, 'Loading heritage places');
        if (error) throw error;
        if (!data || !data.length) return { places, source: 'builtin', error: null };
        const bySlug = new Map(places.map(p => [p.slug, p]));
        data.forEach(r => {
          const base = bySlug.get(r.slug) || { slug: r.slug, eras: [], image: null, id: r.id };
          Object.assign(base, {
            id: r.id, name: r.name, city: r.city, type: r.place_type,
            lat: r.latitude == null ? null : Number(r.latitude), lng: r.longitude == null ? null : Number(r.longitude),
            unesco: !!r.is_unesco, unescoYear: r.unesco_year, description: r.description, history: r.history,
            significance: r.significance, architecture: r.architecture, cultural: r.cultural_importance,
            bestTime: r.best_time_to_visit, featured: !!r.is_featured,
            state: (r.states && r.states.slug) || base.state, category: (r.categories && r.categories.slug) || base.category
          });
          bySlug.set(r.slug, base);
        });
        places = Array.from(bySlug.values());
        placesSource = 'live';
        return { places, source: 'live', error: null };
      } catch (e) {
        console.warn('[HE] using built-in catalogue:', e);
        return { places, source: 'builtin', error: e };
      }
    })();
    return placesPromise;
  }

  /* ---------- Maps (no API key needed) ---------- */
  const hasCoords = p => p && p.lat != null && p.lng != null && isFinite(p.lat) && isFinite(p.lng);
  const placeQuery = p => hasCoords(p) ? p.lat + ',' + p.lng : [p.name, p.city, stateName(p), 'India'].filter(Boolean).join(', ');
  const maps = {
    hasCoords,
    search: p => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(placeQuery(p)),
    directions: p => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(placeQuery(p)) + '&travelmode=driving',
    osmLink: p => hasCoords(p) ? 'https://www.openstreetmap.org/?mlat=' + p.lat + '&mlon=' + p.lng + '#map=15/' + p.lat + '/' + p.lng : 'https://www.openstreetmap.org/search?query=' + encodeURIComponent(placeQuery(p)),
    osmEmbed: p => {
      if (!hasCoords(p)) return 'https://www.openstreetmap.org/export/embed.html?bbox=67.5%2C6.0%2C98.5%2C37.5&layer=mapnik';
      const dx = 0.03, dy = 0.018;
      return 'https://www.openstreetmap.org/export/embed.html?bbox=' + [p.lng - dx, p.lat - dy, p.lng + dx, p.lat + dy].join('%2C') + '&layer=mapnik&marker=' + p.lat + '%2C' + p.lng;
    },
    searchAny: q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q + ' India')
  };

  /* ---------- Recently viewed (this browser) ---------- */
  const recent = {
    get() { try { return JSON.parse(localStorage.getItem('he.recent') || '[]').filter(x => typeof x === 'string'); } catch (_) { return []; } },
    add(slug) { try { const l = [canon(slug)].concat(recent.get().filter(s => s !== canon(slug))).slice(0, 12); localStorage.setItem('he.recent', JSON.stringify(l)); } catch (_) { /* storage may be blocked */ } },
    clear() { try { localStorage.removeItem('he.recent'); } catch (_) { /* ignore */ } }
  };

  /* ---------- Favourites (public.saved_destinations) ---------- */
  const favs = {
    set: null, rows: [], _p: null,
    reset() { favs.set = null; favs.rows = []; favs._p = null; document.dispatchEvent(new CustomEvent('he:favs')); },
    load(force) {
      if (!force && favs.set) return Promise.resolve(favs.set);
      if (favs._p) return favs._p;
      favs._p = (async () => {
        await ready();
        const u = getUser();
        if (!u || !db) { favs.set = new Set(); favs.rows = []; return favs.set; }
        const { data, error } = await withTimeout(db.from('saved_destinations').select('place_slug,place_title,created_at').eq('user_id', u.id).order('created_at', { ascending: false }), 8000, 'Loading favourites');
        if (error) throw error;
        favs.rows = data || [];
        favs.set = new Set(favs.rows.map(r => canon(r.place_slug)));
        document.dispatchEvent(new CustomEvent('he:favs'));
        return favs.set;
      })().finally(() => { favs._p = null; });
      return favs._p;
    },
    has: slug => !!(favs.set && favs.set.has(canon(slug))),
    async toggle(slug) {
      await ready();
      const u = getUser();
      if (!db) { toast(explain(initError), true); return null; }
      if (!u) { toast('Please log in to save places.'); setTimeout(() => { location.href = loginUrl(); }, 900); return null; }
      const p = placeBySlug(slug); const c = canon(slug);
      try {
        await favs.load();
        if (favs.set.has(c)) {
          const legacy = Object.keys(DATA.legacySlugs).filter(k => DATA.legacySlugs[k] === c);
          const { error } = await withTimeout(db.from('saved_destinations').delete().eq('user_id', u.id).in('place_slug', [c].concat(legacy)), 8000, 'Removing favourite');
          if (error) throw error;
          favs.set.delete(c); favs.rows = favs.rows.filter(r => canon(r.place_slug) !== c);
          toast('Removed from your favourites.');
        } else {
          const { error } = await withTimeout(db.from('saved_destinations').insert({ user_id: u.id, place_slug: c, place_title: p ? p.name : c }), 8000, 'Saving favourite');
          if (error && error.code !== '23505') throw error;
          favs.set.add(c); favs.rows.unshift({ place_slug: c, place_title: p ? p.name : c, created_at: new Date().toISOString() });
          toast('Saved to your favourites.');
        }
        document.dispatchEvent(new CustomEvent('he:favs'));
        return favs.set.has(c);
      } catch (e) { console.error(e); toast(explain(e), true); return null; }
    }
  };

  /* ---------- Travel wishlist (public.trip_items) ---------- */
  const trip = {
    rows: null, _p: null,
    reset() { trip.rows = null; trip._p = null; },
    load(force) {
      if (!force && trip.rows) return Promise.resolve(trip.rows);
      if (trip._p) return trip._p;
      trip._p = (async () => {
        await ready();
        const u = getUser();
        if (!u || !db) { trip.rows = []; return trip.rows; }
        const { data, error } = await withTimeout(db.from('trip_items').select('place_id,visit_date,notes,created_at').eq('user_id', u.id).order('created_at', { ascending: false }), 8000, 'Loading wishlist');
        if (error) throw error;
        trip.rows = data || [];
        return trip.rows;
      })().finally(() => { trip._p = null; });
      return trip._p;
    },
    has: p => !!(trip.rows && p && p.id != null && trip.rows.some(r => r.place_id === p.id)),
    async save(p, fields) {
      await ready(); const u = getUser();
      if (!u) { toast('Please log in to plan a visit.'); setTimeout(() => { location.href = loginUrl(); }, 900); return false; }
      if (p.id == null) { toast('This place is not in the database yet, so it cannot be added to the wishlist.', true); return false; }
      try {
        await trip.load();
        const row = { user_id: u.id, place_id: p.id, visit_date: fields.visit_date || null, notes: (fields.notes || '').slice(0, 500) || null };
        const { error } = await withTimeout(db.from('trip_items').upsert(row, { onConflict: 'user_id,place_id' }), 8000, 'Saving wishlist');
        if (error) throw error;
        trip.rows = trip.rows.filter(r => r.place_id !== p.id); trip.rows.unshift({ place_id: p.id, visit_date: row.visit_date, notes: row.notes, created_at: new Date().toISOString() });
        toast('Added to your travel wishlist.'); return true;
      } catch (e) { console.error(e); toast(explain(e), true); return false; }
    },
    async remove(p) {
      await ready(); const u = getUser(); if (!u || p.id == null) return false;
      try {
        const { error } = await withTimeout(db.from('trip_items').delete().eq('user_id', u.id).eq('place_id', p.id), 8000, 'Removing wishlist item');
        if (error) throw error;
        if (trip.rows) trip.rows = trip.rows.filter(r => r.place_id !== p.id);
        toast('Removed from your wishlist.'); return true;
      } catch (e) { console.error(e); toast(explain(e), true); return false; }
    }
  };

  /* ---------- Modal ---------- */
  let lastFocus = null;
  function modal(html, opts) {
    closeModal();
    lastFocus = document.activeElement;
    const wrap = document.createElement('div');
    wrap.className = 'he-modal-wrap'; wrap.id = 'he-modal';
    wrap.innerHTML = '<div class="he-modal" role="dialog" aria-modal="true" aria-label="' + esc((opts && opts.label) || 'Details') + '" style="' + esc((opts && opts.style) || '') + '"><button class="he-modal-close" type="button" data-modal-close aria-label="Close"><span class="he-material">close</span></button>' + html + '</div>';
    document.body.appendChild(wrap);
    document.body.style.overflow = 'hidden';
    const first = $('[data-modal-close]', wrap); if (first) first.focus();
    return wrap;
  }
  function closeModal() {
    const m = $('#he-modal');
    if (m) { m.remove(); document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (_) { /* ignore */ } } lastFocus = null; }
  }

  /* ---------- Place card + details ---------- */
  function cardHTML(p, opts) {
    opts = opts || {};
    const saved = favs.has(p.slug);
    const loc = [p.city, stateName(p)].filter(Boolean).join(', ');
    const meta = [p.unesco ? 'UNESCO World Heritage' + (p.unescoYear ? ' · ' + p.unescoYear : '') : '', eraLabel(p)].filter(Boolean).join('  |  ');
    return '<article class="he-card tilt" data-slug="' + esc(p.slug) + '">' +
      '<div class="he-card-media"><span class="he-material he-ph" aria-hidden="true">' + catIcon(p) + '</span>' +
      (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name + (loc ? ', ' + loc : '')) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fallback>' : '') +
      '<span class="he-tag"><span class="he-material">' + (p.unesco ? 'verified' : catIcon(p)) + '</span>' + esc(p.unesco ? 'UNESCO' : catName(p)) + '</span>' +
      '<button class="he-fav' + (saved ? ' is-saved' : '') + '" type="button" data-fav="' + esc(p.slug) + '" aria-pressed="' + saved + '" aria-label="' + (saved ? 'Remove ' : 'Save ') + esc(p.name) + (saved ? ' from favourites' : ' to favourites') + '" title="Add to favourites"><span class="he-material">favorite</span></button>' +
      '<span class="he-card-loc"><span class="he-material">location_on</span>' + esc(loc) + '</span></div>' +
      '<div class="he-card-body"><h3>' + esc(p.name) + '</h3>' + (meta ? '<div class="he-card-meta">' + esc(meta) + '</div>' : '') +
      '<p>' + esc(p.description || '') + '</p>' +
      '<div class="he-card-foot"><button class="he-btn he-btn-sm" type="button" data-open="' + esc(p.slug) + '">View Details</button>' +
      '<a class="he-btn he-btn-light he-btn-sm" style="flex:0 0 auto" href="' + esc(maps.search(p)) + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + esc(p.name) + ' in Google Maps" title="Google Maps"><span class="he-material">map</span></a>' +
      '<a class="he-btn he-btn-light he-btn-sm" style="flex:0 0 auto" href="' + esc(maps.directions(p)) + '" target="_blank" rel="noopener noreferrer" aria-label="Get directions to ' + esc(p.name) + '" title="Get directions"><span class="he-material">directions</span></a>' +
      '</div></div></article>';
  }

  function section(title, text) { return text ? '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' : ''; }
  function openPlace(slug) {
    const p = placeBySlug(slug);
    if (!p) { toast('Details for this place are not available yet.', true); return; }
    recent.add(p.slug);
    const loc = [p.city, stateName(p)].filter(Boolean).join(', ');
    const saved = favs.has(p.slug);
    const html = '<div class="he-modal-hero">' + (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" referrerpolicy="no-referrer" data-fallback>' : '') + '<h2>' + esc(p.name) + '</h2></div>' +
      '<div class="he-modal-body"><div class="he-facts">' +
      (loc ? '<span class="he-fact">' + esc(loc) + '</span>' : '') +
      (catName(p) ? '<span class="he-fact">' + esc(catName(p)) + '</span>' : '') +
      (p.unesco ? '<span class="he-fact gold">UNESCO World Heritage' + (p.unescoYear ? ' · ' + p.unescoYear : '') + '</span>' : '') +
      (eraLabel(p) ? '<span class="he-fact">' + esc(eraLabel(p)) + '</span>' : '') + '</div>' +
      '<p style="margin-top:12px">' + esc(p.description || '') + '</p>' +
      section('History', p.history) + section('Significance', p.significance) + section('Architecture', p.architecture) +
      section('Cultural importance', p.cultural) + section('Best time to visit', p.bestTime) +
      (hasCoords(p) ? '' : '<h3>Location</h3><p>Verified coordinates are not stored for this place yet, so map links search by name.</p>') +
      '<div class="he-modal-actions">' +
      '<button class="he-btn" type="button" data-fav="' + esc(p.slug) + '" data-label aria-pressed="' + saved + '"><span class="he-material">favorite</span><span data-fav-text>' + (saved ? 'Saved – remove' : 'Add to favourites') + '</span></button>' +
      '<button class="he-btn he-btn-gold" type="button" data-plan="' + esc(p.slug) + '"' + (p.id == null ? ' disabled title="Not in the database yet"' : '') + '><span class="he-material">luggage</span>Plan a visit</button>' +
      '<a class="he-btn he-btn-light" href="' + esc(maps.search(p)) + '" target="_blank" rel="noopener noreferrer"><span class="he-material">map</span>Google Maps</a>' +
      '<a class="he-btn he-btn-light" href="' + esc(maps.directions(p)) + '" target="_blank" rel="noopener noreferrer"><span class="he-material">directions</span>Get Directions</a>' +
      '<a class="he-btn he-btn-ghost" href="map.html?place=' + encodeURIComponent(p.slug) + '"><span class="he-material">public</span>View on map</a>' +
      '</div></div>';
    modal(html, { label: p.name });
    document.dispatchEvent(new CustomEvent('he:viewed', { detail: p.slug }));
  }

  function planVisit(slug) {
    const p = placeBySlug(slug); if (!p) return;
    ready().then(() => {
      if (!getUser()) { toast('Please log in to plan a visit.'); setTimeout(() => { location.href = loginUrl(); }, 900); return; }
      trip.load().catch(() => null).then(() => {
        const cur = (trip.rows || []).find(r => r.place_id === p.id) || {};
        modal('<div class="he-modal-body" style="padding-top:34px"><h2 class="he-serif" style="margin:0 0 4px;font-size:26px;color:var(--he-navy)">Plan a visit to ' + esc(p.name) + '</h2><p class="he-help">Saved privately to your travel wishlist.</p>' +
          '<form id="he-plan-form" novalidate><div class="he-field"><label for="plan-date">Planned visit date (optional)</label><input class="he-input" id="plan-date" type="date" value="' + esc(cur.visit_date || '') + '"></div>' +
          '<div class="he-field"><label for="plan-notes">Notes (optional, max 500)</label><textarea class="he-textarea" id="plan-notes" maxlength="500" placeholder="Best season, who is travelling, things to book…">' + esc(cur.notes || '') + '</textarea></div>' +
          '<div class="he-modal-actions"><button class="he-btn he-btn-gold" type="submit">Save to wishlist</button>' +
          (trip.has(p) ? '<button class="he-btn he-btn-danger" type="button" id="plan-remove">Remove from wishlist</button>' : '') +
          '<button class="he-btn he-btn-light" type="button" data-modal-close>Cancel</button></div></form></div>', { label: 'Plan a visit', style: 'max-width:520px' });
        $('#he-plan-form').addEventListener('submit', async e => {
          e.preventDefault();
          const btn = e.submitter || $('button[type=submit]', e.target); btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
          const ok = await trip.save(p, { visit_date: $('#plan-date').value, notes: $('#plan-notes').value.trim() });
          btn.removeAttribute('aria-busy'); btn.disabled = false;
          if (ok) { closeModal(); document.dispatchEvent(new CustomEvent('he:trip')); }
        });
        const rm = $('#plan-remove'); if (rm) rm.addEventListener('click', async () => { if (await trip.remove(p)) { closeModal(); document.dispatchEvent(new CustomEvent('he:trip')); } });
      });
    });
  }

  function refreshFavButtons() {
    $$('[data-fav]').forEach(b => {
      const on = favs.has(b.dataset.fav);
      b.classList.toggle('is-saved', on); b.setAttribute('aria-pressed', String(on));
      const t = $('[data-fav-text]', b); if (t) t.textContent = on ? 'Saved – remove' : 'Add to favourites';
      if (!t) b.setAttribute('aria-label', (on ? 'Remove ' : 'Save ') + ((placeBySlug(b.dataset.fav) || {}).name || 'place') + (on ? ' from favourites' : ' to favourites'));
    });
    const badge = $('#he-fav-badge');
    if (badge) { const n = favs.set ? favs.set.size : 0; badge.textContent = n; badge.hidden = !n; }
  }

  /* ---------- Header / footer ---------- */
  const NAV = [
    ['Home', 'index.html', 'home', ['index.html', 'home-alternate.html', '']],
    ['About', 'about.html', 'info', ['about.html']],
    ['Explore', 'explore.html', 'travel_explore', ['explore.html']],
    ['States', 'states.html', 'map', ['states.html']],
    ['Map', 'map.html', 'public', ['map.html']]
  ];
  function renderHeader() {
    const host = $('#he-header'); if (!host) return;
    const links = NAV.map(n => '<a class="he-link" href="' + n[1] + '"' + (n[3].includes(PAGE) ? ' aria-current="page"' : '') + '>' + n[0] + '</a>').join('');
    const drawer = NAV.map(n => '<a href="' + n[1] + '"' + (n[3].includes(PAGE) ? ' aria-current="page"' : '') + '><span class="he-material">' + n[2] + '</span>' + n[0] + '</a>').join('');
    host.className = 'he-header';
    host.innerHTML = '<div class="he-header-in"><a class="he-logo" href="index.html" aria-label="Heritage Explorer – home">' + (DATA.logo ? '<img src="' + esc(DATA.logo) + '" alt="" referrerpolicy="no-referrer" data-fallback>' : '') + '<span class="he-logo-text"><b>Heritage Explorer</b><small>Stories of India</small></span></a>' +
      '<nav class="he-nav" aria-label="Primary">' + links + '</nav>' +
      '<div class="he-actions-r"><a class="he-icon-btn" href="explore.html?focus=search" aria-label="Search heritage places" title="Search"><span class="he-material">search</span></a>' +
      '<a class="he-icon-btn" href="user.html#favourites" aria-label="My favourites" title="My favourites"><span class="he-material">bookmark</span><span class="he-badge" id="he-fav-badge" hidden>0</span></a>' +
      '<div class="he-auth" id="he-auth"></div>' +
      '<button class="he-icon-btn he-burger" id="he-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="he-drawer"><span class="he-material">menu</span></button></div></div>' +
      '<div class="he-drawer" id="he-drawer" aria-label="Mobile menu">' + drawer + '<div id="he-drawer-auth"></div></div>';
    renderAuth();
    const burger = $('#he-burger'), dr = $('#he-drawer');
    const setOpen = open => { dr.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); $('.he-material', burger).textContent = open ? 'close' : 'menu'; document.body.style.overflow = open ? 'hidden' : ''; };
    burger.addEventListener('click', () => setOpen(!dr.classList.contains('open')));
    dr.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1080) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { setOpen(false); closeAuthMenu(); } });
    const onScroll = () => host.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }
  function closeAuthMenu() { const m = $('#he-auth-menu'); if (m) { m.hidden = true; const b = $('#he-auth-btn'); if (b) b.setAttribute('aria-expanded', 'false'); } }
  function renderAuth() {
    const box = $('#he-auth'), dbox = $('#he-drawer-auth'); if (!box) return;
    const u = getUser();
    const onAuthPage = PAGE === 'login.html';
    if (!u) {
      box.innerHTML = '<a class="he-auth-btn" href="login.html"' + (onAuthPage ? ' aria-current="page"' : '') + '><span class="he-auth-label">Login</span><span class="he-avatar"><span class="he-material" style="font-size:19px">person</span></span></a>';
      dbox.innerHTML = '<a href="login.html"' + (onAuthPage ? ' aria-current="page"' : '') + '><span class="he-material">login</span>Login / Sign up</a>';
    } else {
      box.innerHTML = '<button class="he-auth-btn" id="he-auth-btn" type="button" aria-haspopup="menu" aria-expanded="false"><span class="he-auth-label">Profile</span>' + avatarHTML(u) + '</button>' +
        '<div class="he-menu" id="he-auth-menu" role="menu" hidden><div class="he-who"><b style="color:var(--he-navy);font-size:14px;display:block">' + esc(displayName(u)) + '</b>' + esc(u.email || '') + '</div><hr>' +
        '<a role="menuitem" href="user.html"><span class="he-material">dashboard</span>Dashboard</a>' +
        '<a role="menuitem" href="user.html#favourites"><span class="he-material">favorite</span>My favourites</a>' +
        '<a role="menuitem" href="user.html#profile"><span class="he-material">edit</span>Edit profile</a><hr>' +
        '<button role="menuitem" type="button" data-logout><span class="he-material">logout</span>Logout</button></div>';
      dbox.innerHTML = '<a href="user.html"' + (PAGE === 'user.html' ? ' aria-current="page"' : '') + '><span class="he-material">dashboard</span>My Dashboard</a><a href="user.html#favourites"><span class="he-material">favorite</span>My Favourites</a><a href="#" data-logout><span class="he-material">logout</span>Logout</a>';
      const btn = $('#he-auth-btn'), menu = $('#he-auth-menu');
      btn.addEventListener('click', e => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', String(!menu.hidden)); });
    }
    refreshFavButtons();
  }
  document.addEventListener('click', e => { if (!e.target.closest('#he-auth')) closeAuthMenu(); });

  function renderFooter() {
    const host = $('#he-footer'); if (!host) return;
    host.className = 'he-footer';
    host.innerHTML = '<div class="he-footer-in"><div class="he-footer-grid">' +
      '<div><div class="he-serif" style="font-size:24px;color:var(--he-ivory);font-weight:700">Heritage Explorer</div><p>Discover the stories of India – its forts, temples, caves, stepwells and UNESCO World Heritage Sites, state by state.</p></div>' +
      '<div><h4>Navigate</h4><ul><li><a href="index.html">Home</a></li><li><a href="about.html">About</a></li><li><a href="explore.html">Explore</a></li><li><a href="states.html">States &amp; UTs</a></li><li><a href="map.html">Map</a></li></ul></div>' +
      '<div><h4>Explore by type</h4><ul><li><a href="explore.html?category=forts-palaces">Forts &amp; Palaces</a></li><li><a href="explore.html?category=temples">Temples</a></li><li><a href="explore.html?category=caves-rock-art">Caves &amp; Rock Art</a></li><li><a href="explore.html?unesco=1">UNESCO Sites</a></li></ul></div>' +
      '<div><h4>Your account</h4><ul><li><a href="login.html">Login / Sign up</a></li><li><a href="user.html">Dashboard</a></li><li><a href="user.html#favourites">My favourites</a></li><li><a href="index.html#fellowship-signup">Newsletter</a></li></ul></div>' +
      '</div><div class="he-footer-bottom"><span>© ' + new Date().getFullYear() + ' Heritage Explorer. Visitor information changes – confirm opening hours and tickets with the site or the Archaeological Survey of India before you travel.</span><a href="#top" data-totop>Back to top ↑</a></div></div>';
  }

  function setupGlobal() {
    // scroll-to-top
    const top = document.createElement('button');
    top.className = 'he-totop'; top.type = 'button'; top.setAttribute('aria-label', 'Scroll to top'); top.innerHTML = '<span class="he-material">keyboard_arrow_up</span>';
    document.body.appendChild(top);
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 600), { passive: true });

    document.addEventListener('click', e => {
      const t = e.target;
      const logout = t.closest('[data-logout]');
      if (logout) { e.preventDefault(); signOut().then(() => { toast('You have been logged out.'); setTimeout(() => { location.href = 'index.html'; }, 500); }); return; }
      const tt = t.closest('[data-totop]'); if (tt) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      const fav = t.closest('[data-fav]'); if (fav) { e.preventDefault(); e.stopPropagation(); favs.toggle(fav.dataset.fav).then(refreshFavButtons); return; }
      const open = t.closest('[data-open]'); if (open) { e.preventDefault(); openPlace(open.dataset.open); return; }
      const plan = t.closest('[data-plan]'); if (plan) { e.preventDefault(); const s = plan.dataset.plan; closeModal(); planVisit(s); return; }
      if (t.closest('[data-modal-close]') || t.classList.contains('he-modal-wrap')) { closeModal(); }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab') { // simple focus trap inside the modal
        const m = $('#he-modal .he-modal'); if (!m) return;
        const f = $$('a[href],button:not([disabled]),input,textarea,select', m).filter(x => x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // missing / blocked photos fall back to the themed placeholder instead of a broken-image icon
    document.addEventListener('error', e => { const el = e.target; if (el && el.tagName === 'IMG' && el.hasAttribute('data-fallback')) el.remove(); }, true);
    // subtle 3-D tilt on cards (desktop pointers only)
    if (window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
      let raf = 0;
      document.addEventListener('pointermove', e => {
        const c = e.target.closest && e.target.closest('.he-card.tilt'); if (!c) return;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          c.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg'); c.style.setProperty('--ty', '-3px');
        });
      });
      document.addEventListener('pointerout', e => { const c = e.target.closest && e.target.closest('.he-card.tilt'); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); c.style.setProperty('--ty', '0'); } });
    }
    document.addEventListener('he:favs', refreshFavButtons);
    // scroll reveal (class added by JS so nothing is ever hidden without JS)
    const targets = $$('[data-reveal], main > div > section:not(:first-child), main > section:not(:first-child)');
    if ('IntersectionObserver' in window && targets.length) {
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      targets.forEach(t => { t.classList.add('he-reveal'); io.observe(t); });
      setTimeout(() => targets.forEach(t => t.classList.add('in')), 2500); // safety net
    }
  }

  /* ---------- Newsletter (public.newsletter_subscribers) ---------- */
  function setupNewsletter() {
    $$('form[data-newsletter-form]').forEach(form => {
      let busy = false;
      form.addEventListener('submit', async e => {
        e.preventDefault(); if (busy) return;
        const name = ($('[name="full_name"]', form) || {}).value || '', email = (($('[name="email"]', form) || {}).value || '').trim().toLowerCase();
        if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast('Please enter your name and a valid email address.', true);
        if (!db) return toast(explain(initError), true);
        busy = true; const btn = $('button[type=submit]', form); if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
        try {
          const { error } = await withTimeout(db.from('newsletter_subscribers').insert({ full_name: name.trim().slice(0, 100), email }), 8000, 'Subscribing');
          if (error && error.code !== '23505') throw error;
          form.reset(); toast(error ? 'You are already subscribed – thank you!' : 'Thank you! You are subscribed.');
        } catch (err) { console.error(err); toast(explain(err), true); }
        finally { busy = false; if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); } }
      });
    });
  }

  /* ---------- Home-page search ---------- */
  function setupHomeSearch() {
    const input = $('#home-search-input'), cat = $('#home-category');
    $$('[data-action="home-search"]').forEach(btn => btn.addEventListener('click', () => go()));
    if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    function go() {
      const p = new URLSearchParams();
      if (input && input.value.trim()) p.set('q', input.value.trim());
      if (cat && cat.value === 'unesco') p.set('unesco', '1'); else if (cat && cat.value) p.set('category', cat.value);
      location.href = 'explore.html' + (p.toString() ? '?' + p : '');
    }
    $$('[data-region-navigation]').forEach(b => b.addEventListener('click', () => { location.href = 'states.html?region=' + encodeURIComponent(b.dataset.regionNavigation); }));
  }

  /* ---------- boot ---------- */
  const HE = window.HE = { $, $$, esc, DATA, PAGE, db, configured, initError, authError: null, toast, withTimeout, explain, classify, ready, user: getUser, onAuth, signOut,
    safeNext, loginUrl, displayName, initials, avatarHTML, avatarUrl,
    places: () => places, placesSource: () => placesSource, loadPlaces, placeBySlug, stateBySlug, catBySlug, eraBySlug, stateName, catName, catIcon, eraLabel, canon,
    maps, recent, favs, trip, modal, closeModal, cardHTML, openPlace, planVisit, refreshFavButtons, renderAuth };

  function boot() {
    renderHeader(); renderFooter(); setupGlobal(); setupNewsletter(); setupHomeSearch();
    ready().then(() => {
      renderAuth();
      if (getUser()) favs.load().then(refreshFavButtons).catch(e => console.warn('[HE] favourites:', e));
      document.dispatchEvent(new CustomEvent('he:ready'));
    });
    onAuth(() => { renderAuth(); if (getUser()) favs.load(true).then(refreshFavButtons).catch(() => null); else refreshFavButtons(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
