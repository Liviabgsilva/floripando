
-- ROLES
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null default 'user',
  created_at timestamptz not null default now(),
  unique(user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "Users view own roles" on public.user_roles for select to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "Admins manage roles" on public.user_roles for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- PROFILES
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update to authenticated using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)), new.raw_user_meta_data->>'avatar_url');
  insert into public.user_roles (user_id, role) values (new.id, 'user');
  return new;
end; $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- updated_at helper
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- FAVORITOS
create table public.favoritos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  destino_id text not null,
  destino_nome text,
  created_at timestamptz not null default now(),
  unique(user_id, destino_id)
);
alter table public.favoritos enable row level security;
create policy "Users manage own favoritos" on public.favoritos for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- EVENTOS
create table public.eventos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descricao text,
  local text,
  data_inicio timestamptz not null,
  data_fim timestamptz,
  imagem_url text,
  link text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.eventos enable row level security;
create policy "Eventos públicos" on public.eventos for select using (true);
create policy "Admins gerenciam eventos" on public.eventos for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create trigger eventos_updated_at before update on public.eventos for each row execute function public.set_updated_at();

-- PACOTES
create table public.pacotes (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  duracao text not null,
  preco_centavos integer not null check (preco_centavos >= 0),
  descricao text,
  inclui text[] not null default '{}',
  imagem_url text,
  ativo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.pacotes enable row level security;
create policy "Pacotes ativos públicos" on public.pacotes for select using (ativo = true or public.has_role(auth.uid(), 'admin'));
create policy "Admins gerenciam pacotes" on public.pacotes for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create trigger pacotes_updated_at before update on public.pacotes for each row execute function public.set_updated_at();

-- RESERVAS
create type public.reserva_status as enum ('pendente', 'confirmada', 'cancelada');

create table public.reservas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  pacote_id uuid not null references public.pacotes(id) on delete restrict,
  data_checkin date not null,
  num_pessoas integer not null check (num_pessoas > 0),
  observacoes text,
  status reserva_status not null default 'pendente',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.reservas enable row level security;
create policy "Users veem próprias reservas" on public.reservas for select to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "Users criam próprias reservas" on public.reservas for insert to authenticated
  with check (auth.uid() = user_id);
create policy "Users atualizam próprias reservas" on public.reservas for update to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "Admins deletam reservas" on public.reservas for delete to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create trigger reservas_updated_at before update on public.reservas for each row execute function public.set_updated_at();

-- NEWSLETTER
create table public.newsletter_inscricoes (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);
alter table public.newsletter_inscricoes enable row level security;
create policy "Qualquer um se inscreve" on public.newsletter_inscricoes for insert with check (true);
create policy "Admins veem inscrições" on public.newsletter_inscricoes for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "Admins gerenciam inscrições" on public.newsletter_inscricoes for delete to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- CONTATO
create table public.contato_mensagens (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text not null,
  assunto text,
  mensagem text not null,
  lida boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.contato_mensagens enable row level security;
create policy "Qualquer um envia mensagem" on public.contato_mensagens for insert with check (true);
create policy "Admins veem mensagens" on public.contato_mensagens for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));
create policy "Admins gerenciam mensagens" on public.contato_mensagens for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
