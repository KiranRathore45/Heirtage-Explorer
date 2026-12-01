# Testing checklist

Automated run (headless Chromium, Supabase mocked): 87/91 passed; the 4 non-passes were test-environment artefacts (Tailwind CDN blocked offline ×3, one expected console message for a wrong password – since downgraded to a warning). **Not yet verified against your live Supabase project – do the manual section below.**

## Manual – needs your live Supabase
- [ ] Sign up → confirmation email arrives → link opens `user.html` signed in
- [ ] Log in / wrong password message / logout
- [ ] Forgot password → email → `login.html?mode=reset` → new password saves
- [ ] Heart a place on Explore → appears in Dashboard → Remove works
- [ ] "Plan a visit" saves date + notes; edit; remove
- [ ] Edit Profile → Save Changes persists after reload
- [ ] Second account cannot see the first account's favourites (RLS)
- [ ] Newsletter subscribe (about.html) inserts a row; repeat shows "already subscribed"
- [ ] Explore shows "Live data from Supabase" badge

## Per page
- Home: nav, hero search (+category), Explore/Discover buttons, featured "Explore Site" links, region buttons, newsletter, footer
- Explore: search (name/city/state), state, category, UNESCO, period, realm, sort, clear, paging, details modal, Google Maps, Directions, ESC/close
- States: 36 cards, search (also by place), region + UT filters, Explore State, map link
- Map: pick place, search, state filter, Directions, Google Maps, no-coordinates note
- Login: tabs, toggle, errors, signup, forgot
- Dashboard: loading → content, unauthenticated, error + Retry (stop Supabase to test), empty states
- Responsive: 390 px, 768 px, 1280 px – no horizontal scroll, burger menu works
