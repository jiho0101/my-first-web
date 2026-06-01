export default function PostDetailLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-lg rounded-3xl border border-gray-200 bg-white p-8 shadow-lg text-center">
        <p className="text-lg font-semibold text-gray-900">게시글을 불러오는 중입니다...</p>
        <p className="mt-2 text-gray-600">조금만 기다려 주세요.</p>
      </div>
    </div>
  );
}
