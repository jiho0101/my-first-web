-- Migration: add_posts_rls
-- Adds Row Level Security policies for the `posts` table.
-- IMPORTANT: Verify that identically named policies do not already exist
-- in the target database before applying this migration.

ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY allow_select_posts
	ON public.posts
	FOR SELECT
	USING (true);

CREATE POLICY allow_insert_posts_authenticated
	ON public.posts
	FOR INSERT
	WITH CHECK (auth.uid() = user_id);

CREATE POLICY allow_update_posts_owner
	ON public.posts
	FOR UPDATE
	USING (auth.uid() = user_id)
	WITH CHECK (auth.uid() = user_id);

CREATE POLICY allow_delete_posts_owner
	ON public.posts
	FOR DELETE
	USING (auth.uid() = user_id);

-- End of migration
