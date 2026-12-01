/* Login page: sign in, sign up, forgot password, set new password (recovery), password visibility. */
(function () {
  'use strict';
  const HE = window.HE; if (!HE) return;
  const { $, $$, db } = HE;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let mode = 'signin', busy = false;
  const q = new URLSearchParams(location.search);
  const form = () => $('#auth-form');
  const msg = (text, ok) => { const m = $('#auth-message'); m.textContent = text || ''; m.classList.toggle('ok', !!ok); };

  const COPY = {
    signin: { h: 'Welcome back, explorer.', sub: 'Log in to save heritage places, plan visits and manage your profile.', btn: 'Log in' },
    signup: { h: 'Create your account.', sub: 'Join to save favourite monuments and build a travel wishlist.', btn: 'Create account' },
    forgot: { h: 'Reset your password.', sub: 'Enter your email and we will send you a secure link to choose a new password.', btn: 'Send reset link' },
    reset: { h: 'Choose a new password.', sub: 'Enter and confirm your new password below.', btn: 'Save new password' }
  };

  function setMode(m) {
    mode = m; msg('');
    $('#auth-title').textContent = COPY[m].h; $('#auth-sub').textContent = COPY[m].sub; $('#auth-submit-label').textContent = COPY[m].btn;
    $('#row-name').hidden = m !== 'signup';
    $('#row-email').hidden = m === 'reset';
    $('#row-password').hidden = m === 'forgot';
    $('#row-confirm').hidden = !(m === 'signup' || m === 'reset');
    $('#auth-tabs').hidden = m === 'forgot' || m === 'reset';
    $('#forgot-link').hidden = m !== 'signin';
    $('#back-link').hidden = m !== 'forgot';
    $('#resend-wrap').hidden = true;
    $$('#auth-tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.mode === m)));
    $('#auth-password').setAttribute('autocomplete', m === 'signin' ? 'current-password' : 'new-password');
    $('#auth-password').required = m !== 'forgot'; $('#auth-confirm').required = m === 'signup' || m === 'reset'; $('#auth-email').required = m !== 'reset';
    $('#auth-password-label').textContent = m === 'reset' ? 'New password' : 'Password';
  }
  function friendly(e) {
    const m = (e && e.message) || '';
    if (/invalid login credentials/i.test(m)) return 'Incorrect email or password.';
    if (/email not confirmed/i.test(m)) { $('#resend-wrap').hidden = false; return 'Please confirm your email first – check your inbox (and spam folder).'; }
    if (/already registered|already been registered/i.test(m)) return 'An account with this email already exists. Try logging in.';
    if (/password should be at least|weak/i.test(m)) return 'Choose a stronger password (at least 6 characters).';
    if (/rate limit|too many/i.test(m)) return 'Too many attempts. Please wait a minute and try again.';
    return HE.explain(e);
  }
  const baseUrl = () => location.origin + location.pathname.replace(/[^/]*$/, '');

  async function submit(e) {
    e.preventDefault(); if (busy) return;
    if (!db) { msg(HE.explain(HE.initError), false); return; }
    const email = $('#auth-email').value.trim().toLowerCase(), pw = $('#auth-password').value, pw2 = $('#auth-confirm').value, name = $('#auth-name').value.trim();
    if (mode !== 'reset' && !EMAIL_RE.test(email)) return msg('Enter a valid email address.');
    if ((mode === 'signin' || mode === 'signup' || mode === 'reset') && pw.length < 6) return msg('Password must be at least 6 characters.');
    if (mode === 'signup' && name.length < 2) return msg('Enter your full name.');
    if ((mode === 'signup' || mode === 'reset') && pw !== pw2) return msg('Passwords do not match.');
    busy = true; const btn = $('#auth-submit'); btn.disabled = true; btn.setAttribute('aria-busy', 'true'); msg('');
    try {
      if (mode === 'signin') {
        const { error } = await HE.withTimeout(db.auth.signInWithPassword({ email, password: pw }), 12000, 'Login');
        if (error) throw error;
        msg('Logged in – redirecting…', true);
        location.href = HE.safeNext(q.get('next'));
      } else if (mode === 'signup') {
        const { data, error } = await HE.withTimeout(db.auth.signUp({ email, password: pw, options: { data: { full_name: name }, emailRedirectTo: baseUrl() + 'user.html' } }), 12000, 'Sign up');
        if (error) throw error;
        if (data.user && data.user.identities && data.user.identities.length === 0) { msg('An account with this email already exists. Try logging in.'); setMode('signin'); $('#auth-email').value = email; return; }
        if (data.session) { msg('Account created – redirecting…', true); location.href = HE.safeNext(q.get('next')); }
        else { setMode('signin'); $('#auth-email').value = email; msg('Account created. Check your email to confirm your address, then log in.', true); }
      } else if (mode === 'forgot') {
        const { error } = await HE.withTimeout(db.auth.resetPasswordForEmail(email, { redirectTo: baseUrl() + 'login.html?mode=reset' }), 12000, 'Password reset');
        if (error) throw error;
        msg('If an account exists for that email, a reset link is on its way.', true);
      } else if (mode === 'reset') {
        const { error } = await HE.withTimeout(db.auth.updateUser({ password: pw }), 12000, 'Updating password');
        if (error) throw error;
        msg('Password updated. Redirecting to your dashboard…', true);
        setTimeout(() => { location.href = 'user.html'; }, 900);
      }
    } catch (err) { console.warn('[HE] auth:', err.message); msg(friendly(err)); }
    finally { busy = false; btn.disabled = false; btn.removeAttribute('aria-busy'); }
  }

  function showSignedIn(u) {
    $('#auth-flow').hidden = true; const s = $('#auth-signedin'); s.hidden = false;
    $('#signedin-name').textContent = HE.displayName(u); $('#signedin-email').textContent = u.email || '';
    const nxt = HE.safeNext(q.get('next')); $('#signedin-go').href = nxt;
  }

  function init() {
    const cfgBox = $('#setup-box');
    if (location.protocol === 'file:') { cfgBox.hidden = false; cfgBox.innerHTML = '<b>Open this site over http.</b> Supabase Auth cannot work from <code>file://</code>. Run <code>python -m http.server 5500</code> in the project folder and open <code>http://127.0.0.1:5500</code>.'; }
    else if (!db) { cfgBox.hidden = false; cfgBox.innerHTML = '<b>Supabase is not available.</b> ' + HE.esc(HE.explain(HE.initError)); }
    const m = q.get('mode'); setMode(m === 'signup' ? 'signup' : m === 'reset' ? 'reset' : 'signin');
    form().addEventListener('submit', submit);
    $('#auth-tabs').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode); });
    $('#forgot-link').addEventListener('click', () => setMode('forgot'));
    $('#back-link').addEventListener('click', () => setMode('signin'));
    $$('[data-toggle-pw]').forEach(b => b.addEventListener('click', () => {
      const inp = $('#' + b.dataset.togglePw); const show = inp.type === 'password'; inp.type = show ? 'text' : 'password';
      $('.he-material', b).textContent = show ? 'visibility_off' : 'visibility'; b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); b.setAttribute('aria-pressed', String(show));
    }));
    $('#resend-btn').addEventListener('click', async () => {
      const email = $('#auth-email').value.trim().toLowerCase(); if (!EMAIL_RE.test(email)) return msg('Enter your email first.');
      try { const { error } = await HE.withTimeout(db.auth.resend({ type: 'signup', email, options: { emailRedirectTo: baseUrl() + 'user.html' } }), 12000, 'Resend'); if (error) throw error; msg('Confirmation email sent.', true); } catch (err) { msg(friendly(err)); }
    });
    $('#signedin-logout').addEventListener('click', async () => { await HE.signOut(); $('#auth-signedin').hidden = true; $('#auth-flow').hidden = false; HE.renderAuth(); HE.toast('You have been logged out.'); });
    HE.ready().then(() => {
      const u = HE.user();
      if (u && mode !== 'reset') showSignedIn(u);
    });
    // Supabase opens a temporary recovery session from the emailed link
    HE.onAuth(ev => { if (ev === 'PASSWORD_RECOVERY') { $('#auth-signedin').hidden = true; $('#auth-flow').hidden = false; setMode('reset'); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
