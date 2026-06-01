export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-lg text-center">
        <p className="text-lg font-semibold text-gray-900">로딩 중입니다...</p>
        <p className="mt-3 text-gray-600">잠시만 기다려 주세요. 데이터를 불러오는 중입니다.</p>
      </div>
    </div>
  );
}
