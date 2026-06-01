"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-xl rounded-3xl border border-red-200 bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900">문제가 발생했습니다</h1>
        <p className="mt-4 text-gray-600">
          요청을 처리하는 중에 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            다시 시도
          </button>
          <a
            href="/"
            className="inline-flex justify-center rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            홈으로 이동
          </a>
        </div>
      </div>
    </div>
  );
}
