# Heritage Explorer — Supabase connection guide

The frontend Supabase configuration is already set in `js/supabase-config.js`:

- Project URL: `https://ehxnelyotwqgaixjnvii.supabase.co`
- Browser key: the supplied `sb_publishable_...` key

The publishable key is intended for browser use. Do not add a Supabase `service_role` or secret key to this website.

## 1. Create the database tables and sample data

1. Open the Supabase Dashboard for project `ehxnelyotwqgaixjnvii`.
2. Open **SQL Editor** and create a new query.
3. Open this project's `supabase/setup.sql`.
4. Copy the entire file into the SQL Editor and run it once.
5. Confirm the query finishes successfully. If it fails, read and resolve the first error shown in the Results panel before continuing.

The setup script creates the tables, seed data, authentication profile trigger, Row Level Security policies, and website-specific saved destination/newsletter tables.

## 2. Configure authentication redirect URLs

In Supabase Dashboard:

1. Open **Authentication → URL Configuration**.
2. Set **Site URL** to:
   `http://127.0.0.1:5500`
3. Add these to **Redirect URLs**:
   `http://127.0.0.1:5500/**`
   `http://localhost:5500/**`
4. Save the changes.

Email confirmation and password reset links depend on these URLs.

## 3. Run the website locally

Open PowerShell in the `heritage-explorer` project folder and run:

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Then open:

- Home: http://127.0.0.1:5500/index.html
- Explore: http://127.0.0.1:5500/explore.html
- States: http://127.0.0.1:5500/states.html
- Map: http://127.0.0.1:5500/map.html
- Login / Signup: http://127.0.0.1:5500/login.html
- User dashboard: http://127.0.0.1:5500/user.html

Keep the PowerShell server window open while using the website. Do not open the HTML files directly with `file://`.

## 4. Test the connection

1. Open the homepage in the browser.
2. Open browser Developer Tools (F12) → Console.
3. Check that there are no errors saying the Supabase SDK or configuration failed to load.
4. Open Explore and check whether database-backed heritage rows load. If the SQL setup has not been run, the site may fall back to its built-in catalogue.
5. Open Login / Signup and create a test account.
6. If email confirmation is enabled, confirm the email before logging in.
7. Open the User dashboard and test profile and saved-place features.

## Important security note

The supplied `sb_publishable_...` key is a browser-safe publishable key. Database security must be enforced by the Row Level Security policies in `supabase/setup.sql`. Never expose a `service_role` key in HTML or JavaScript.
