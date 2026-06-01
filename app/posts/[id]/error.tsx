"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function PostDetailError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-xl rounded-3xl border border-red-200 bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900">게시글을 불러오는 중 문제가 발생했습니다</h1>
        <p className="mt-4 text-gray-600">
          선택한 게시글을 가져오는 중 오류가 발생했습니다. 뒤로 가기 후 다시 시도해 주세요.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            다시 시도
          </button>
          <a
            href="/posts"
            className="inline-flex justify-center rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            게시글 목록으로
          </a>
        </div>
      </div>
    </div>
  );
}
