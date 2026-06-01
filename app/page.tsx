import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-[0_40px_120px_-30px_rgba(15,23,42,0.8)]">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-slate-900 via-slate-950 to-transparent opacity-90" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-6">
            <p className="inline-flex rounded-full bg-cyan-500/15 px-4 py-1 text-sm font-semibold text-cyan-200 ring-1 ring-cyan-500/20">
              개발자 개인 블로그
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              생각을 정리하고,
              <span className="block text-cyan-300">깔끔하게 기록하는 공간</span>
            </h1>
            <p className="text-lg leading-8 text-slate-300">
              프로젝트, 학습 기록, 일상 이야기를 한 곳에 담아보세요. 간결하고 집중할 수 있는 레이아웃으로 누구나 편하게 읽고 작성할 수 있습니다.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/posts"
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-300"
              >
                게시글 보기
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                회원가입 하러 가기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">간결한 글쓰기</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            필요한 내용만 담은 깔끔한 글쓰기 환경을 제공합니다. 제목과 내용을 빠르게 작성해보세요.
          </p>
        </article>
        <article className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">모바일 최적화</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            반응형 디자인으로 데스크톱과 모바일 모두에서 편안하게 읽을 수 있습니다.
          </p>
        </article>
        <article className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">안전한 인증</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            이메일 기반 로그인으로 안전하게 접근할 수 있습니다. 회원 관리도 간편하게 처리됩니다.
          </p>
        </article>
      </section>

      <section className="rounded-[2rem] bg-white p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.15)]">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500">시작하기</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
              지금 바로 나만의 게시글을 만들어보세요.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              처음 방문한 사용자도 부담 없이 시작할 수 있는 심플한 UI. 로그인만 하면 바로 작성 페이지로 이동할 수 있습니다.
            </p>
          </div>
          <div className="space-y-4 rounded-[1.75rem] bg-slate-950 p-6 text-slate-50 shadow-[0_20px_40px_-20px_rgba(15,23,42,0.35)]">
            <div className="rounded-3xl bg-slate-900/80 p-5">
              <p className="text-sm text-cyan-300">빠른 액세스</p>
              <p className="mt-3 text-lg font-semibold">게시글 목록과 신규 작성 버튼으로 곧바로 이동</p>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-5">
              <p className="text-sm text-cyan-300">심플한 관리</p>
              <p className="mt-3 text-lg font-semibold">게시글 수정, 삭제 기능이 깔끔하게 담겨 있습니다.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
