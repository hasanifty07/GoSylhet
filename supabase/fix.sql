-- Run AFTER schema.sql, in the Supabase SQL Editor. Safe to run more than once.

-- 1. Double-booking check must see everyone's bookings, not only the caller's
alter function prevent_overlap() security definer set search_path = public;

-- 2. Role lookup that does not recurse through the profiles policies
create or replace function my_role() returns text language sql security definer
set search_path = public as $$ select role from profiles where id = auth.uid() $$;

drop policy if exists "own profile update" on profiles;
create policy "own profile update" on profiles for update
  using (auth.uid() = id) with check (role = my_role());

-- 3. Only providers can add vehicles
drop policy if exists "provider inserts" on vehicles;
create policy "provider inserts" on vehicles for insert
  with check (provider_id = auth.uid() and my_role() in ('provider','admin'));

-- 4. Customers can only create pending bookings, and only cancel them
drop policy if exists "customer creates booking" on bookings;
create policy "customer creates booking" on bookings for insert
  with check (customer_id = auth.uid() and status = 'pending');
drop policy if exists "customer updates own" on bookings;
create policy "customer updates own" on bookings for update
  using (customer_id = auth.uid())
  with check (customer_id = auth.uid() and status = 'cancelled');

-- 5. The database calculates the price; after that only the status can change
create or replace function protect_booking() returns trigger language plpgsql
security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    select (new.end_date - new.start_date + 1) * price_per_day into new.total_cost
      from vehicles where id = new.vehicle_id and available;
    if new.total_cost is null then
      raise exception 'This vehicle is not available';
    end if;
  else
    new.vehicle_id := old.vehicle_id;       new.customer_id := old.customer_id;
    new.start_date := old.start_date;       new.end_date := old.end_date;
    new.total_cost := old.total_cost;       new.pickup_location := old.pickup_location;
    new.pickup_lat := old.pickup_lat;       new.pickup_lng := old.pickup_lng;
  end if;
  return new;
end $$;
drop trigger if exists bookings_protect on bookings;
create trigger bookings_protect before insert or update on bookings
  for each row execute function protect_booking();

-- 6. Providers can delete bookings made for their own vehicles
drop policy if exists "provider deletes vehicle bookings" on bookings;
create policy "provider deletes vehicle bookings" on bookings for delete
  using (exists (select 1 from vehicles v where v.id = vehicle_id and v.provider_id = auth.uid()));
