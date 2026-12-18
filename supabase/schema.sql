-- Wasla portal: tabeller, roller og adgangsregler. Kør hele filen i Supabase > SQL Editor.
create table if not exists firmaer (
  id uuid primary key default gen_random_uuid(),
  navn text not null,
  cvr text,
  pakke text default 'Synlig',
  ai_aktiv boolean default true,
  oprettet timestamptz default now()
);
create table if not exists profiler (
  id uuid primary key references auth.users on delete cascade,
  navn text,
  email text,
  rolle text not null default 'kunde' check (rolle in ('admin','kunde')),
  firma_id uuid references firmaer on delete set null,
  online_til timestamptz
);
create table if not exists beskeder (
  id bigint generated always as identity primary key,
  firma_id uuid not null references firmaer on delete cascade,
  afsender uuid references auth.users,
  fra text not null check (fra in ('kunde','admin','ai')),
  navn text,
  tekst text not null,
  oprettet timestamptz default now()
);
create table if not exists opgaver (
  id bigint generated always as identity primary key,
  firma_id uuid not null references firmaer on delete cascade,
  titel text not null,
  status text default 'I gang' check (status in ('Venter','I gang','Færdig')),
  oprettet timestamptz default now()
);
create table if not exists bilag (
  id bigint generated always as identity primary key,
  firma_id uuid not null references firmaer on delete cascade,
  fil text,
  beskrivelse text,
  beloeb numeric,
  status text default 'Modtaget' check (status in ('Modtaget','Bogført','Mangler info')),
  oprettet timestamptz default now()
);

create or replace function er_admin() returns boolean language sql stable security definer as
$$ select exists(select 1 from profiler where id = auth.uid() and rolle = 'admin') $$;
create or replace function mit_firma() returns uuid language sql stable security definer as
$$ select firma_id from profiler where id = auth.uid() $$;

alter table firmaer enable row level security;
alter table profiler enable row level security;
alter table beskeder enable row level security;
alter table opgaver enable row level security;
alter table bilag enable row level security;

create policy "firmaer læs" on firmaer for select using (er_admin() or id = mit_firma());
create policy "firmaer admin" on firmaer for all using (er_admin()) with check (er_admin());
create policy "profiler læs" on profiler for select using (er_admin() or id = auth.uid());
create policy "profiler egen" on profiler for update using (id = auth.uid() or er_admin());
create policy "profiler admin" on profiler for insert with check (er_admin() or id = auth.uid());
create policy "beskeder læs" on beskeder for select using (er_admin() or firma_id = mit_firma());
create policy "beskeder skriv" on beskeder for insert with check (
  (er_admin() and fra = 'admin') or (firma_id = mit_firma() and fra = 'kunde'));
create policy "opgaver læs" on opgaver for select using (er_admin() or firma_id = mit_firma());
create policy "opgaver admin" on opgaver for all using (er_admin()) with check (er_admin());
create policy "bilag læs" on bilag for select using (er_admin() or firma_id = mit_firma());
create policy "bilag kunde" on bilag for insert with check (er_admin() or firma_id = mit_firma());
create policy "bilag admin" on bilag for update using (er_admin());

-- Ny bruger får automatisk en kundeprofil
create or replace function ny_bruger() returns trigger language plpgsql security definer as
$$ begin insert into profiler(id, navn, email) values (new.id, coalesce(new.raw_user_meta_data->>'navn', new.email), new.email); return new; end $$;
drop trigger if exists ny_bruger on auth.users;
create trigger ny_bruger after insert on auth.users for each row execute function ny_bruger();

-- Live chat
alter publication supabase_realtime add table beskeder;

-- Bilag-filer
insert into storage.buckets (id, name, public) values ('bilag','bilag', false) on conflict do nothing;
create policy "bilag filer" on storage.objects for all using (
  bucket_id = 'bilag' and (er_admin() or (storage.foldername(name))[1] = mit_firma()::text))
  with check (bucket_id = 'bilag' and (er_admin() or (storage.foldername(name))[1] = mit_firma()::text));

-- Gør Ali og Aland til admins (kør efter de har oprettet sig i portalen):
-- update profiler set rolle = 'admin' where email in ('ALI-MAIL','ALAND-MAIL');
