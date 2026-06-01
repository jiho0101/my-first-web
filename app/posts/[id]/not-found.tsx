import Link from "next/link";

export default function PostNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-xl rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900">요청한 게시글을 찾을 수 없습니다</h1>
        <p className="mt-4 text-gray-600">
          게시글이 삭제되었거나 주소가 올바르지 않을 수 있습니다.
        </p>
        <Link
          href="/posts"
          className="mt-6 inline-flex justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          게시글 목록으로 이동
        </Link>
      </div>
    </div>
  );
}
