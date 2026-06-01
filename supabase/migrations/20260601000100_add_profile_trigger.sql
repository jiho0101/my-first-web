-- Migration: add profile trigger for newly signed-up users
-- 회원가입 직후 auth.users에 생성된 사용자를 public.profiles에 자동으로 연결합니다.
-- posts.user_id가 profiles(id)를 참조하므로, 이 트리거가 없으면 새 사용자의 글 작성 INSERT가 외래키 제약에서 실패할 수 있습니다.

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'name', split_part(NEW.email, '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 이미 가입된 사용자가 있다면 profiles 누락분을 보정합니다.
INSERT INTO public.profiles (id, username)
SELECT
  id,
  COALESCE(raw_user_meta_data ->> 'name', split_part(email, '@', 1))
FROM auth.users
ON CONFLICT (id) DO NOTHING;
