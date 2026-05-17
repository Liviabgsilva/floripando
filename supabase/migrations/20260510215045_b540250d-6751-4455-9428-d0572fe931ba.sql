
-- Fix function search_path
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end; $$;

-- Restrict execution of SECURITY DEFINER functions to internal use (RLS still works)
revoke execute on function public.has_role(uuid, public.app_role) from anon, authenticated, public;
revoke execute on function public.handle_new_user() from anon, authenticated, public;
revoke execute on function public.set_updated_at() from anon, authenticated, public;

-- Tighten public INSERT policies with input length validations
drop policy "Qualquer um se inscreve" on public.newsletter_inscricoes;
create policy "Qualquer um se inscreve" on public.newsletter_inscricoes
  for insert with check (
    char_length(email) between 5 and 255
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  );

drop policy "Qualquer um envia mensagem" on public.contato_mensagens;
create policy "Qualquer um envia mensagem" on public.contato_mensagens
  for insert with check (
    char_length(nome) between 1 and 100
    and char_length(email) between 5 and 255
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    and char_length(mensagem) between 1 and 2000
    and (assunto is null or char_length(assunto) <= 200)
  );
