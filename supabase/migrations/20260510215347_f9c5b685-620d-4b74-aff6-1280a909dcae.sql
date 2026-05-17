
alter table public.profiles
  add column if not exists phone text,
  add column if not exists city_country text,
  add column if not exists bio text,
  add column if not exists travel_types text[] not null default '{}',
  add column if not exists preferred_destinations text[] not null default '{}',
  add column if not exists two_factor_enabled boolean not null default false,
  add column if not exists countries_visited integer not null default 0,
  add column if not exists km_traveled integer not null default 0,
  add column if not exists trips_completed integer not null default 0;
