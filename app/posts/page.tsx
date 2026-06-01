import Link from "next/link";
import { fetchPosts } from "../../lib/posts";
import PostList from "../../components/PostList";

export const metadata = {
  title: "게시글 목록",
  description: "작성된 모든 게시글을 확인할 수 있습니다.",
};

export default async function PostsPage() {
  const fetchedPosts = await fetchPosts();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          블로그 게시글
        </h1>
        <p className="mt-4 text-xl text-gray-500">
          최신 기술과 일상 등 다양한 주제의 글을 만나보세요.
        </p>
      </header>

      {fetchedPosts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
          <p className="text-gray-600 text-lg">아직 작성된 게시글이 없어요.</p>
          <p className="mt-3 text-gray-500">
            첫 게시글을 작성하고 블로그를 채워보세요.
          </p>
          <Link
            href="/posts/new"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
          >
            새 글 작성하기
          </Link>
        </div>
      ) : (
        <PostList initialPosts={fetchedPosts} />
      )}
    </div>
  );
}
