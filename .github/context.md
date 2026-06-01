# Repository Context - Ch10 Posts CRUD

## Project Status
- Next.js 16.2.1 App Router based project.
- Tailwind CSS and shadcn/ui styling.
- **Ch8 Complete**: Supabase CLI connected, `posts` and `profiles` tables created in schema.
- **Ch9 Complete**: Email/password auth (signup, login, logout), session persistence, protected `/posts/new` route via middleware.
- **Ch10 Complete**: Supabase CRUD implemented in `lib/posts.ts`, pages wired, and UI workflows verified.
- **Ch12 Complete**: Error handling and UX improvements implemented. Centralized error mapping (using `lib/error-message.ts`), robust client-side input validation (PostForm), and page-level loading/error boundaries (`error.tsx`/`loading.tsx`) added across all key routes.

## Current Pages (Ch9)
- `/` — Home
- `/posts` — Post list (READ)
- `/posts/new` — Create post form (protected)
- `/posts/[id]` — Post detail (READ)
- `/login` — Login form
- `/signup` — Signup form

## Ch10 Scope: Posts CRUD
- **READ** (GET): `/posts` list, `/posts/[id]` detail
- **CREATE** (POST): `/posts/new` form → insert to Supabase
- **UPDATE** (PUT): Edit UI in post detail with `updatePost()`
- **DELETE** (DELETE): Delete button in post detail with `deletePost()`

### Completed Ch10 Pages
- `/posts` — Server page renders post list from Supabase
- `/posts/[id]` — Server page renders post detail; edit/delete UI shown only to author
- `/posts/new` — Client page with `PostForm`, createPost, and auth redirect

### Supabase Query Pattern
- `supabase.from('posts').select('id, user_id, title, content, created_at').order('created_at', { ascending: false })`
- `supabase.from('posts').select('id, user_id, title, content, created_at').eq('id', id).single()`
- `supabase.from('posts').insert([{ title, content, user_id }])`
- `supabase.from('posts').update({ title, content }).eq('id', id)`
- `supabase.from('posts').delete().eq('id', id)`

### Author UI Branch
- edit/delete buttons are shown only when `useAuth().user?.id === post.user_id`
- this is a UX check only; actual security will be enforced by Ch11 RLS

### Database Schema (Ch8)
**posts table:**
- `id` (uuid, primary key)
- `user_id` (uuid, foreign key → profiles)
- `title` (text)
- `content` (text)
- `created_at` (timestamptz, default now())

**profiles table:**
- `id` (uuid, primary key, auth.users 참조)
- `username` (text)
- `avatar_url` (text)
- `role` (text)
- `created_at` (timestamptz, default now())

## Key Architecture Decisions
1. Use `lib/supabase/client.ts` (createBrowserClient) for data operations
2. Use `contexts/AuthContext.tsx` (useAuth hook) to check logged-in user
3. Use Server Components for data fetching, Client Components for forms/interactions
4. UI controls for edit/delete (show only to post author), actual security via RLS (Ch11)
5. `lib/posts.ts` now implements Supabase CRUD: fetchPosts, getPost, createPost, updatePost, deletePost

## Version Policy
| Package | 교재 기준 | 실제 설치 |
|---------|----------|----------|
| Next.js | 16.2.1 | 16.2.1 |
| @supabase/supabase-js | 2.47.12 | ^2.105.4 |
| @supabase/ssr | 0.5.2 | ^0.10.3 |

- 수업 설명은 교재 기준으로 통일
- 코드 작성은 실제 설치 버전 (^2.105.4, ^0.10.3)에 맞춤
- 빌드 오류는 package.json 버전 기준으로 진단
## Ch12 Error Handling & UX Scope
### 1. Added Error & Loading Pages
- `/app/error.tsx` — Global client error fallback with retry logic
- `/app/loading.tsx` — Global route transition loading boundary
- `/app/posts/error.tsx` — Post-specific error boundary with retry UI
- `/app/posts/loading.tsx` — Posts list skeleton loading boundary
- `/lib/error-message.ts` [NEW] — Centralized error translation and mapping helper

### 2. Screen-by-Screen UX States
- **Posts List (`/posts`):**
  - **Loading:** Renders elegant gray text indicating content loading.
  - **Empty:** Displays a friendly placeholder message when no posts are available.
  - **Error:** Catches fetch failures and renders `app/posts/error.tsx` with a reload retry button.
- **Post Detail (`/posts/[id]`):**
  - **Loading:** Shows page-level skeleton / loading indicator.
  - **Error:** Uses Next.js boundary to handle invalid UUIDs or DB fetching errors gracefully.
- **Login/Signup Pages:**
  - **Loading:** Disables submit buttons and shows `"로그인 중..."` or `"가입 중..."`.
  - **Error:** Friendly translated Korean error is presented below inputs; exact tech error is logged to `console.error`.

### 3. Form Client Validation Rules (`components/PostForm.tsx`)
- **Title (제목):**
  - Required (공백 불가): `"제목은 필수 입력 항목입니다."`
  - Minimum Length (최소 2자): `"제목은 최소 2자 이상 입력해야 합니다."`
- **Content (내용):**
  - Required (공백 불가): `"내용은 필수 입력 항목입니다."`
  - Minimum Length (최소 10자): `"내용은 최소 10자 이상 입력해야 합니다."`
- **Submission Prevention:** Inputs and buttons are disabled during active submission state (`disabled={isSubmitting}`).

### 4. Error Message Centralized Translation (`lib/error-message.ts`)
- **RLS Permission (Code 42501 / "row-level security"):** `"이 작업을 수행할 권한이 없습니다."`
- **Network Outage ("Failed to fetch" / "Network Error"):** `"인터넷 연결을 확인해주세요."`
- **Resource Not Found (Code "PGRST116" / "not found"):** `"요청한 게시글을 찾을 수 없습니다."`
- **Login Credentials mismatch:** `"이메일 또는 비밀번호가 올바르지 않습니다."`
- **Duplicate Account Register:** `"이미 가입된 이메일 주소입니다."`
- **Fallback (기본값):** `"일시적인 오류가 발생했습니다. 잠시 후 다시 시도해주세요."`

### 5. Playwright E2E Tests Scope (`tests/auth-crud.spec.ts`)
- **Test 1 - Happy Path:**
  - Performs login using `TEST_EMAIL` and `TEST_PASSWORD` env parameters on `/login`.
  - Navigates to `/posts/new`, populates valid inputs, and submits.
  - Verifies dynamic redirect to newly generated UUID route `/posts/[uuid]`.
  - Navigates to `/posts` and verifies the title is present in the list.
- **Test 2 - Rejected Path:**
  - Opens private `/posts/new` path in an unauthenticated clean browser context.
  - Verifies immediate middleware intercept redirection back to `/login`.
- **E2E Configuration (`playwright.config.ts`):**
  - Dotenv configured to load `.env.local` variables automatically.
  - `baseURL: 'http://localhost:3000'` defined.
  - Auto webServer script configured (`command: 'npm run dev'`).

## Restrictions
- ❌ Pages Router / `next/router`
- ❌ Social login
- ❌ `service_role` key in client
- ✅ App Router only, `next/navigation`
