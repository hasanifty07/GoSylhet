-- Run in Supabase SQL Editor
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, phone text,
  role text not null default 'customer' check (role in ('customer','provider','admin'))
);
create table vehicles (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references profiles(id) on delete cascade,
  name text not null, brand text, type text not null,
  seats int not null default 4,
  transmission text default 'Manual', fuel text default 'Octane',
  price_per_day numeric not null check (price_per_day > 0),
  location text default 'Sylhet', description text, image_url text,
  available boolean not null default true,
  created_at timestamptz default now()
);
create table bookings (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references vehicles(id) on delete cascade,
  customer_id uuid not null references profiles(id) on delete cascade,
  start_date date not null, end_date date not null,
  pickup_location text, pickup_lat double precision, pickup_lng double precision,
  total_cost numeric not null,
  status text not null default 'pending' check (status in ('pending','confirmed','rejected','cancelled','completed')),
  created_at timestamptz default now(),
  check (end_date >= start_date)
);

-- profile on signup (role limited to customer/provider)
create function handle_new_user() returns trigger language plpgsql security definer as $$
begin
  insert into profiles (id, full_name, phone, role) values (
    new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone',
    case when new.raw_user_meta_data->>'role' = 'provider' then 'provider' else 'customer' end);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

-- block double booking
create function prevent_overlap() returns trigger language plpgsql as $$
begin
  if new.status in ('pending','confirmed') and exists (
    select 1 from bookings b where b.vehicle_id = new.vehicle_id and b.id <> new.id
      and b.status in ('pending','confirmed')
      and b.start_date <= new.end_date and b.end_date >= new.start_date) then
    raise exception 'Vehicle is already booked for these dates';
  end if;
  return new;
end $$;
create trigger bookings_no_overlap before insert or update on bookings for each row execute function prevent_overlap();

alter table profiles enable row level security;
alter table vehicles enable row level security;
alter table bookings enable row level security;

create policy "own profile read" on profiles for select using (auth.uid() = id);
create policy "own profile update" on profiles for update using (auth.uid() = id) with check (role = (select role from profiles where id = auth.uid()));

create policy "public reads vehicles" on vehicles for select using (true);
create policy "provider inserts" on vehicles for insert with check (provider_id = auth.uid());
create policy "provider updates" on vehicles for update using (provider_id = auth.uid());
create policy "provider deletes" on vehicles for delete using (provider_id = auth.uid());

create policy "customer reads own bookings" on bookings for select using (customer_id = auth.uid());
create policy "provider reads vehicle bookings" on bookings for select using (exists (select 1 from vehicles v where v.id = vehicle_id and v.provider_id = auth.uid()));
create policy "customer creates booking" on bookings for insert with check (customer_id = auth.uid());
create policy "customer updates own" on bookings for update using (customer_id = auth.uid());
create policy "provider updates vehicle bookings" on bookings for update using (exists (select 1 from vehicles v where v.id = vehicle_id and v.provider_id = auth.uid()));

-- booked date ranges are public so the calendar can show availability, without personal data
create view vehicle_busy_dates as
  select vehicle_id, start_date, end_date from bookings where status in ('pending','confirmed');
grant select on vehicle_busy_dates to anon, authenticated;

-- providers can see name/phone of customers who booked their vehicles
create policy "provider reads booking customers" on profiles for select using (exists (
  select 1 from bookings b join vehicles v on v.id = b.vehicle_id
  where b.customer_id = profiles.id and v.provider_id = auth.uid()));
