-- Назначение владельца сайта после создания аккаунта в Supabase Auth.
-- Сначала создайте пользователя: Supabase -> Authentication -> Users -> Add user.
-- Затем укажите его email ниже и выполните этот SQL.
-- Скрипт НЕ создаёт пароль и НЕ удаляет существующих пользователей.

do $$
declare
  owner_email text := 'ВПИШИТЕ_EMAIL_ВЛАДЕЛЬЦА';
  owner_id uuid;
begin
  select id into owner_id
  from auth.users
  where lower(email) = lower(owner_email)
  limit 1;

  if owner_id is null then
    raise exception 'Пользователь с email % не найден. Сначала создайте его в Authentication -> Users.', owner_email;
  end if;

  insert into public.site_admins (user_id)
  values (owner_id)
  on conflict (user_id) do nothing;
end $$;

-- Проверка: покажет назначенного владельца.
select u.id, u.email, a.created_at as owner_added_at
from public.site_admins a
join auth.users u on u.id = a.user_id;
