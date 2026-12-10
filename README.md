# Ember & Oat — coffee shop site

A landing page with a live menu, plus a staff-only page to add, edit and delete menu items.

**Stack:** Next.js (App Router, static export), TypeScript, Tailwind CSS, Supabase (Postgres + Auth).

## 1. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste all of [`supabase/schema.sql`](supabase/schema.sql) and run it.
3. Open **Authentication > Users > Add user** and create your staff account (tick *Auto Confirm User*).
4. Make that account an admin. In the SQL Editor, with your own email:

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```

## 2. Run locally

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then paste your Project URL and publishable (anon) key
npm run dev
```

Open <http://localhost:3000>. The staff page is at <http://localhost:3000/admin>.
Without `.env.local` the landing page shows a sample menu.

## 3. Put it on GitHub

Create an empty repository on GitHub, then from this folder:

```bash
git init -b main
git add .
git commit -m "Coffee shop site"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## 4. Deploy with GitHub Pages

1. In the repository, **Settings > Pages > Source**: choose **GitHub Actions**.
2. **Settings > Secrets and variables > Actions > Variables**: add
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. **Actions > Deploy to GitHub Pages > Run workflow**. Deploys are manual, so run it again after later changes.

To use Vercel instead, import the repository there and add the same two variables.

## Security

The publishable (anon) key is visible in the browser by design. Row Level Security in
`schema.sql` is what protects the data: anyone can read the menu, only users in `admins`
can change it. Never use the secret / `service_role` key in this project.

## Project layout

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Landing page |
| `app/admin/page.tsx` | Staff page |
| `components/MenuManager.tsx` | Create, read, update, delete |
| `components/MenuSection.tsx` | Public menu with category filter |
| `lib/menu.ts` | Categories, currency, sample menu |
| `supabase/schema.sql` | Table, security rules, starter data |

The shop name, address and hours are made up. Change them to your own.
