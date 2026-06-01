import { test, expect } from '@playwright/test';

test('홈 화면에서 기본 내비게이션이 보인다', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText('내 블로그').first()).toBeVisible();
  await expect(page.getByRole('link', { name: '블로그' })).toBeVisible();
  await expect(page.getByRole('link', { name: '로그인' })).toBeVisible();
  await expect(page.getByRole('link', { name: '회원가입' })).toBeVisible();
});

test('/posts 페이지가 게시글 목록 또는 빈 상태 안내를 보여준다', async ({ page }) => {
  await page.goto('/posts');

  await expect(page.getByRole('heading', { name: '블로그 게시글' })).toBeVisible();
  await expect(
    page.getByText('아직 작성된 게시글이 없어요.').or(page.locator('article').first())
  ).toBeVisible();
});
