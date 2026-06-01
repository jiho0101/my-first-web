"use client";

import { useState, FormEvent } from "react";

interface PostFormProps {
  onSubmit: (title: string, content: string) => void;
  disabled?: boolean;
}

export default function PostForm({ onSubmit, disabled = false }: PostFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [titleError, setTitleError] = useState("");
  const [contentError, setContentError] = useState("");

  const validate = () => {
    let valid = true;
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      setTitleError("제목은 필수 입력 항목입니다.");
      valid = false;
    } else if (trimmedTitle.length < 2) {
      setTitleError("제목은 최소 2자 이상 입력해야 합니다.");
      valid = false;
    } else {
      setTitleError("");
    }

    if (!trimmedContent) {
      setContentError("내용은 필수 입력 항목입니다.");
      valid = false;
    } else if (trimmedContent.length < 10) {
      setContentError("내용은 최소 10자 이상 입력해야 합니다.");
      valid = false;
    } else {
      setContentError("");
    }

    return valid;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit(title.trim(), content.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="mb-10 bg-gray-50 p-6 rounded-xl border border-gray-200">
      <h3 className="text-xl font-bold mb-4 text-gray-800">새 게시글 작성</h3>
      
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">제목 *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (titleError) {
              setTitleError("");
            }
          }}
          placeholder="게시물 제목을 입력하세요."
          className={`block w-full px-4 py-2 rounded-lg sm:text-sm focus:outline-none ${titleError ? 'border-red-300 ring-1 ring-red-300' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`}
          disabled={disabled}
        />
        {titleError && <p className="mt-2 text-sm text-red-600">{titleError}</p>}
      </div>
      
      <div className="mb-4">
        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">내용 *</label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (contentError) {
              setContentError("");
            }
          }}
          rows={6}
          placeholder="게시물 내용을 자유롭게 작성하세요."
          className={`block w-full px-4 py-2 rounded-lg sm:text-sm focus:outline-none ${contentError ? 'border-red-300 ring-1 ring-red-300' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`}
          disabled={disabled}
        ></textarea>
        {contentError && <p className="mt-2 text-sm text-red-600">{contentError}</p>}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={disabled}
          className={`inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white ${disabled ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
        >
          {disabled ? '제출 중...' : '등록하기'}
        </button>
      </div>
    </form>
  );
}
