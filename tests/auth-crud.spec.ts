import { test, expect } from '@playwright/test';

// 테스트에 사용될 환경변수 읽기
const TEST_EMAIL = process.env.TEST_EMAIL;
const TEST_PASSWORD = process.env.TEST_PASSWORD;

test.describe('인증 및 게시글 CRUD E2E 테스트', () => {
  
  test('테스트 1 — 행복 경로: 로그인 후 새 게시글 작성 및 목록 조회', async ({ page }) => {
    // 0. 환경변수 검증
    expect(TEST_EMAIL, 'TEST_EMAIL 환경변수가 제공되어야 합니다.').toBeDefined();
    expect(TEST_PASSWORD, 'TEST_PASSWORD 환경변수가 제공되어야 합니다.').toBeDefined();

    // 1. /login에서 로그인 진행
    await page.goto('/login');
    
    // getByLabel 및 getByRole 활용
    await page.getByLabel('이메일').fill(TEST_EMAIL!);
    await page.getByLabel('비밀번호').fill(TEST_PASSWORD!);
    await page.getByRole('button', { name: '로그인', exact: true }).click();

    // 로그인 완료 후 /posts 또는 원래 페이지(/posts/new)로 리다이렉션 대기
    await expect(page).toHaveURL(/\/posts/);

    // 2. /posts/new에서 제목/내용 입력 후 저장
    await page.goto('/posts/new');
    await expect(page).toHaveURL('/posts/new');

    const testTitle = `E2E 테스트 글 제목 - ${Date.now()}`;
    const testContent = 'E2E 테스트용 게시물 본문 내용입니다. 최소 10자 이상 조건을 충족하기 위해 길게 씁니다.';

    await page.getByLabel('제목 *').fill(testTitle);
    await page.getByLabel('내용 *').fill(testContent);
    await page.getByRole('button', { name: '등록하기' }).click();

    // 등록 성공 시 생성된 글 상세 화면(/posts/[id])으로 이동하는지 검증
    await expect(page).toHaveURL(/\/posts\/[0-9a-fA-F-]{36}/);

    // 3. /posts 목록에서 새 글 제목 확인
    await page.goto('/posts');
    await expect(page.getByText(testTitle)).toBeVisible();
  });

  test('테스트 2 — 거절 경로: 비로그인 상태로 보호된 라우트 접근 시 리다이렉트', async ({ page }) => {
    // 새 브라우저 컨텍스트 (비로그인 상태)로 보호된 /posts/new 접속
    await page.goto('/posts/new');

    // /login 페이지로 리다이렉션 확인 (redirectTo 쿼리스트링 포함 여부 상관없이 /login 주소 검증)
    await expect(page).toHaveURL(/\/login/);
  });
  
});
