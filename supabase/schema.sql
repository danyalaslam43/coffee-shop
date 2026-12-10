-- Run this once in the Supabase dashboard: SQL Editor > New query > Run.

create table if not exists public.menu_items (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(trim(name)) between 1 and 80),
  description text not null default '' check (char_length(description) <= 300),
  category    text not null check (category in ('Coffee', 'Cold Drinks', 'Tea', 'Bakery')),
  price       numeric(8, 2) not null check (price >= 0),
  available   boolean not null default true,
  created_at  timestamptz not null default now()
);

-- Users listed here may edit the menu. Signing up alone gives no write access.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

alter table public.menu_items enable row level security;
alter table public.admins enable row level security;

revoke all on public.admins from anon, authenticated;
revoke all on public.menu_items from anon, authenticated;
grant select on public.menu_items to anon, authenticated;
grant insert, update, delete on public.menu_items to authenticated;

drop policy if exists "Anyone can read the menu" on public.menu_items;
create policy "Anyone can read the menu"
  on public.menu_items for select
  using (true);

drop policy if exists "Admins can add items" on public.menu_items;
create policy "Admins can add items"
  on public.menu_items for insert to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can edit items" on public.menu_items;
create policy "Admins can edit items"
  on public.menu_items for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete items" on public.menu_items;
create policy "Admins can delete items"
  on public.menu_items for delete to authenticated
  using (public.is_admin());

-- Starter menu, only added while the table is empty.
insert into public.menu_items (name, description, category, price)
select * from (values
  ('Espresso',          'A short, syrupy shot with notes of dark chocolate.', 'Coffee',      3.00),
  ('Flat White',        'Double ristretto under silky steamed milk.',         'Coffee',      4.50),
  ('Cinnamon Latte',    'House cinnamon syrup, espresso and oat milk.',       'Coffee',      5.00),
  ('Cold Brew',         'Steeped for 18 hours. Smooth and naturally sweet.',  'Cold Drinks', 4.75),
  ('Iced Mocha',        'Espresso, cocoa and cold milk over ice.',            'Cold Drinks', 5.25),
  ('Masala Chai',       'Black tea simmered with cardamom and ginger.',       'Tea',         4.00),
  ('Butter Croissant',  'Laminated by hand, baked every morning.',            'Bakery',      3.75),
  ('Banana Bread',      'Thick cut, toasted, with salted butter.',            'Bakery',      4.25)
) as seed (name, description, category, price)
where not exists (select 1 from public.menu_items);
