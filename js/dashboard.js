/* Member dashboard (user.html).
   Explicit states – never an endless spinner:
     loading → content | empty sections | unauthenticated | database error | network/timeout error
   Every request is time-limited (see app.js withTimeout) and only one load runs at a time. */
(function () {
  'use strict';
  const HE = window.HE; if (!HE) return;
  const { $, $$, esc, db } = HE;
  const STATES = ['loading', 'unauth', 'error', 'content'];
  let loading = false, user = null, profile = null, editing = false;

  function show(state) { STATES.forEach(s => { const el = $('#dash-' + s); if (el) el.hidden = s !== state; }); $('#dash-side').hidden = state !== 'content'; const w = $('#dash-wrap'); if (w) w.hidden = state !== 'content'; }
  function fail(e, title) {
    const kind = HE.classify(e);
    $('#err-title').textContent = title || ({ network: 'Cannot reach Supabase', timeout: 'Supabase is taking too long', setup: 'Database setup needed', permission: 'Database access was refused', config: 'Supabase is not configured' }[kind] || 'Something went wrong');
    $('#err-text').textContent = HE.explain(e);
    show('error');
  }

  const thumb = p => 'style="' + (p && p.image ? "background-image:url('" + esc(p.image) + "')" : '') + '"';
  const loc = p => [p.city, HE.stateName(p)].filter(Boolean).join(', ');
  const ago = iso => { try { return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); } catch (_) { return ''; } };

  function dedupFavs() {
    const seen = new Set(), out = [];
    HE.favs.rows.forEach(r => { const c = HE.canon(r.place_slug); if (!seen.has(c)) { seen.add(c); out.push({ slug: c, title: r.place_title, at: r.created_at, place: HE.placeBySlug(c) }); } });
    return out;
  }

  function renderWelcome() {
    const n = dedupFavs().length, name = (profile && profile.full_name) || HE.displayName(user);
    $('#welcome').innerHTML = '<div class="he-welcome-l">' + HE.avatarHTML(Object.assign({}, user, { user_metadata: Object.assign({}, user.user_metadata, { full_name: name }) })) +
      '<div><span class="he-eyebrow" style="margin:0 0 4px">Member dashboard</span><h1>Welcome back, ' + esc(name) + '.</h1><p>' +
      (n ? 'You have ' + n + ' saved ' + (n === 1 ? 'place' : 'places') + '. Pick up where you left off, or find the next story to explore.' : 'Your journey starts here. Explore forts, temples, caves and UNESCO sites, and save the ones you love.') + '</p></div></div>' +
      '<a class="he-btn he-btn-gold" href="explore.html"><span class="he-material">travel_explore</span>Quick Explore</a>';
    const side = $('#side-me'); side.innerHTML = HE.avatarHTML(user) + '<div><b>' + esc(name) + '</b><small>Member</small></div>';
  }
  function renderStats() {
    const favs = dedupFavs(), wish = HE.trip.rows || [], rec = HE.recent.get().filter(s => HE.placeBySlug(s));
    const monuments = favs.filter(f => f.place && ['monuments', 'forts-palaces', 'temples', 'colonial-christian'].includes(f.place.category)).length;
    const cards = [['bookmark', favs.length, 'Saved Places'], ['account_balance', monuments, 'Favourite Monuments'], ['history', rec.length, 'Recently Viewed'], ['luggage', wish.length, 'Wishlist']];
    $('#stats').innerHTML = cards.map(c => '<div class="he-stat"><span class="he-material">' + c[0] + '</span><b>' + c[1] + '</b><span class="l">' + c[2] + '</span></div>').join('');
  }

  function renderProfile() {
    const name = (profile && profile.full_name) || (user.user_metadata && user.user_metadata.full_name) || '';
    const av = HE.avatarUrl(user);
    $('#profile-panel').innerHTML = '<div class="he-profile">' + HE.avatarHTML(Object.assign({}, user, { user_metadata: Object.assign({}, user.user_metadata, { full_name: name || HE.displayName(user) }) })) +
      '<form id="profile-form" novalidate><div class="he-profile-grid">' +
      '<div class="he-field"><label for="pf-name">Full name</label><input class="he-input' + (editing ? '' : ' he-readonly') + '" id="pf-name" maxlength="80" value="' + esc(name) + '" ' + (editing ? '' : 'readonly') + ' placeholder="Your name"></div>' +
      '<div class="he-field"><label for="pf-email">Email</label><input class="he-input he-readonly" id="pf-email" value="' + esc(user.email || '') + '" readonly></div>' +
      '<div class="he-field" style="grid-column:1/-1"><label for="pf-avatar">Profile picture URL (optional, https)</label><input class="he-input' + (editing ? '' : ' he-readonly') + '" id="pf-avatar" type="url" value="' + esc(av) + '" ' + (editing ? '' : 'readonly') + ' placeholder="https://…/photo.jpg"></div></div>' +
      '<p class="he-help">Member since ' + esc(ago((profile && profile.created_at) || user.created_at)) + (profile && profile.role === 'admin' ? ' · Administrator' : '') + '</p>' +
      '<p class="he-msg" id="pf-msg" aria-live="polite"></p>' +
      '<div class="he-actions-row" style="display:flex;gap:10px;flex-wrap:wrap">' +
      (editing ? '<button class="he-btn he-btn-gold" type="submit" id="pf-save"><span class="he-material">check</span>Save Changes</button><button class="he-btn he-btn-light" type="button" id="pf-cancel">Cancel</button>'
        : '<button class="he-btn" type="button" id="pf-edit"><span class="he-material">edit</span>Edit Profile</button>') +
      '</div></form></div>';
    const form = $('#profile-form');
    form.addEventListener('submit', saveProfile);
    const ed = $('#pf-edit'); if (ed) ed.addEventListener('click', () => startEdit());
    const ca = $('#pf-cancel'); if (ca) ca.addEventListener('click', () => { editing = false; renderProfile(); });
  }
  function startEdit() {
    editing = true; renderProfile();
    const el = $('#profile'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const i = $('#pf-name'); if (i) i.focus();
  }
  async function saveProfile(e) {
    e.preventDefault();
    const msg = $('#pf-msg'), btn = $('#pf-save');
    const full_name = $('#pf-name').value.trim(), avatar = $('#pf-avatar').value.trim();
    msg.classList.remove('ok');
    if (full_name.length < 2) { msg.textContent = 'Please enter your name (at least 2 characters).'; return; }
    if (avatar && !/^https:\/\/[^\s]+$/i.test(avatar)) { msg.textContent = 'The picture URL must start with https://'; return; }
    btn.disabled = true; btn.setAttribute('aria-busy', 'true'); msg.textContent = 'Saving…';
    try {
      const { data: upd, error: pe } = await HE.withTimeout(db.from('profiles').update({ full_name }).eq('id', user.id).select('id'), 9000, 'Saving profile');
      if (pe) throw pe;
      const { data: au, error: ae } = await HE.withTimeout(db.auth.updateUser({ data: { full_name, avatar_url: avatar || null } }), 9000, 'Updating account');
      if (ae) throw ae;
      if (au && au.user) user = au.user;
      profile = Object.assign({}, profile || {}, { full_name });
      editing = false; renderProfile(); renderWelcome(); HE.renderAuth();
      $('#pf-msg').textContent = (upd && upd.length) ? 'Profile saved.' : 'Saved to your account (no profile row exists yet – run supabase/setup.sql to backfill it).';
      $('#pf-msg').classList.add('ok'); HE.toast('Profile updated.');
    } catch (err) { console.error(err); msg.textContent = HE.explain(err); btn.disabled = false; btn.removeAttribute('aria-busy'); }
  }

  function rowHTML(p, title, extra, actions) {
    return '<div class="he-row"><div class="th" ' + thumb(p) + '>' + (p && p.image ? '' : '<span class="he-material">' + (p ? HE.catIcon(p) : 'place') + '</span>') + '</div><div class="tx"><b>' + esc(p ? p.name : title) + '</b><small>' + esc(p ? loc(p) : 'Saved place') + '</small>' + (extra ? '<small style="display:block;margin-top:3px">' + extra + '</small>' : '') + '</div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">' + actions + '</div></div>';
  }
  function emptyHTML(icon, title, text, cta) { return '<div class="he-empty"><span class="he-material">' + icon + '</span><h3>' + title + '</h3><p>' + text + '</p>' + (cta || '<a class="he-btn he-btn-gold" href="explore.html">Explore More</a>') + '</div>'; }

  function renderFavs() {
    const list = dedupFavs();
    $('#fav-count').textContent = list.length + (list.length === 1 ? ' place' : ' places');
    $('#fav-list').innerHTML = list.length
      ? '<div class="he-list">' + list.map(f => rowHTML(f.place, f.title, f.at ? 'Saved ' + esc(ago(f.at)) : '',
        (f.place ? '<button class="he-btn he-btn-sm" type="button" data-open="' + esc(f.slug) + '">View Details</button>' : '<a class="he-btn he-btn-sm" href="explore.html?q=' + encodeURIComponent(f.title) + '">Find</a>') +
        '<button class="he-btn he-btn-danger he-btn-sm" type="button" data-unfav="' + esc(f.slug) + '"><span class="he-material">delete</span>Remove</button>')).join('') + '</div>'
      : emptyHTML('favorite', 'No favourites yet', 'Tap the heart on any heritage place in Explore to save it here.');
  }
  function renderWish() {
    const rows = HE.trip.rows || [];
    $('#wish-count').textContent = rows.length + (rows.length === 1 ? ' destination' : ' destinations');
    $('#wish-list').innerHTML = rows.length
      ? '<div class="he-list">' + rows.map(r => {
        const p = HE.places().find(x => x.id === r.place_id);
        const info = (r.visit_date ? '<span class="he-material" style="font-size:14px;vertical-align:-2px">event</span> ' + esc(ago(r.visit_date + 'T00:00:00')) : 'No date set') + (r.notes ? ' · ' + esc(r.notes) : '');
        return rowHTML(p, 'Destination #' + r.place_id, info, (p ? '<button class="he-btn he-btn-sm" type="button" data-plan="' + esc(p.slug) + '">Edit plan</button>' : '') +
          '<button class="he-btn he-btn-danger he-btn-sm" type="button" data-unplan="' + r.place_id + '"><span class="he-material">delete</span>Remove</button>');
      }).join('') + '</div>'
      : emptyHTML('luggage', 'Your wishlist is empty', 'Open a place and choose “Plan a visit” to add travel dates and notes.');
  }
  function renderRecent() {
    const slugs = HE.recent.get().filter(s => HE.placeBySlug(s));
    $('#recent-count').textContent = slugs.length + ' on this device';
    $('#recent-list').innerHTML = slugs.length
      ? '<div class="he-list">' + slugs.slice(0, 6).map(s => { const p = HE.placeBySlug(s); return rowHTML(p, s, '', '<button class="he-btn he-btn-sm" type="button" data-open="' + esc(s) + '">View Details</button><a class="he-btn he-btn-light he-btn-sm" href="map.html?place=' + encodeURIComponent(s) + '"><span class="he-material">public</span>Map</a>'); }).join('') + '</div>'
      : emptyHTML('history', 'Nothing viewed yet', 'Places you open from Explore will appear here (stored in this browser only).');
    $('#recent-clear').hidden = !slugs.length;
  }
  function renderAll() { renderWelcome(); renderStats(); renderProfile(); renderFavs(); renderWish(); renderRecent(); }

  async function load() {
    if (loading) return; loading = true;
    show('loading');
    try {
      if (!HE.configured || !db) { fail(HE.initError || Object.assign(new Error('x'), { code: 'NOCONFIG' })); return; }
      await HE.ready();                                   // bounded by a 7 s timeout inside app.js
      if (HE.authError && !HE.user()) { fail(HE.authError); return; }
      user = HE.user();
      if (!user) { show('unauth'); return; }
      const [pr, fv, tr] = await Promise.allSettled([
        HE.withTimeout(db.from('profiles').select('full_name,role,created_at').eq('id', user.id).maybeSingle(), 8000, 'Loading profile'),
        HE.favs.load(true),
        HE.trip.load(true)
      ]);
      const errs = [];
      if (pr.status === 'fulfilled' && !pr.value.error) profile = pr.value.data; else errs.push(pr.status === 'rejected' ? pr.reason : pr.value.error);
      if (fv.status === 'rejected') { errs.push(fv.reason); HE.favs.rows = []; HE.favs.set = new Set(); }
      if (tr.status === 'rejected') { errs.push(tr.reason); HE.trip.rows = []; }
      if (errs.length === 3) { fail(errs[0]); return; }   // nothing worked → one clear error state
      renderAll(); show('content');
      const sub = (id, e) => { if (e) { const el = $(id); el.innerHTML = '<div class="he-error"><h3>Could not load this section</h3><p>' + esc(HE.explain(e)) + '</p><button class="he-btn he-btn-sm" type="button" data-retry>Retry</button></div>'; } };
      if (fv.status === 'rejected') sub('#fav-list', fv.reason);
      if (tr.status === 'rejected') sub('#wish-list', tr.reason);
      if (location.hash) { const t = $(location.hash); if (t) setTimeout(() => t.scrollIntoView({ behavior: 'smooth' }), 150); }
    } catch (e) { console.error(e); fail(e); }
    finally { loading = false; }
  }

  function init() {
    show('loading');
    document.addEventListener('click', async e => {
      const t = e.target;
      if (t.closest('[data-retry]')) { e.preventDefault(); HE.favs.reset(); load(); return; }
      const un = t.closest('[data-unfav]');
      if (un) { un.disabled = true; await HE.favs.toggle(un.dataset.unfav); renderFavs(); renderStats(); renderWelcome(); return; }
      const up = t.closest('[data-unplan]');
      if (up) { const p = HE.places().find(x => x.id === Number(up.dataset.unplan)); up.disabled = true; if (p) await HE.trip.remove(p); renderWish(); renderStats(); return; }
      if (t.closest('#recent-clear')) { HE.recent.clear(); renderRecent(); renderStats(); return; }
      if (t.closest('[data-edit-profile]')) { e.preventDefault(); startEdit(); return; }
      if (t.closest('#send-reset')) {
        const b = t.closest('#send-reset'); b.disabled = true;
        try { const { error } = await HE.withTimeout(db.auth.resetPasswordForEmail(user.email, { redirectTo: location.origin + location.pathname.replace(/[^/]*$/, '') + 'login.html?mode=reset' }), 12000, 'Password reset'); if (error) throw error; HE.toast('Password reset email sent to ' + user.email); }
        catch (err) { HE.toast(HE.explain(err), true); }
        b.disabled = false; return;
      }
      const nav = t.closest('[data-nav]'); if (nav) { $$('#dash-side [data-nav]').forEach(a => a.classList.toggle('active', a === nav)); }
    });
    document.addEventListener('he:trip', () => { renderWish(); renderStats(); });
    document.addEventListener('he:viewed', () => { if (!$('#dash-content').hidden) { renderRecent(); renderStats(); } });
    HE.onAuth(ev => { if (ev === 'SIGNED_OUT') { user = null; profile = null; editing = false; show('unauth'); } });
    load();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
