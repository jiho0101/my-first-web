'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { updatePost, deletePost } from '@/lib/posts';
import { getErrorMessage } from '@/lib/error-message';

interface PostActionsProps {
  postId: string;
  userId: string;
  initialTitle: string;
  initialContent: string;
}

export default function PostActions({ postId, userId, initialTitle, initialContent }: PostActionsProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [titleError, setTitleError] = useState('');
  const [contentError, setContentError] = useState('');

  // UI-only 분기입니다. 실제 권한 차단은 Supabase RLS에서 처리됩니다.
  const isAuthor = user?.id === userId;

  if (!isAuthor) {
    return null;
  }

  const validateEditForm = () => {
    let isValid = true;
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      setTitleError('제목은 필수 입력 항목입니다.');
      isValid = false;
    } else if (trimmedTitle.length < 2) {
      setTitleError('제목은 최소 2자 이상 입력해야 합니다.');
      isValid = false;
    } else {
      setTitleError('');
    }

    if (!trimmedContent) {
      setContentError('내용은 필수 입력 항목입니다.');
      isValid = false;
    } else if (trimmedContent.length < 10) {
      setContentError('내용은 최소 10자 이상 입력해야 합니다.');
      isValid = false;
    } else {
      setContentError('');
    }

    return isValid;
  };

  const handleUpdate = async () => {
    setErrorMessage('');

    if (!validateEditForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const updatedPost = await updatePost(postId, title.trim(), content.trim());
      if (!updatedPost) {
        throw new Error('Supabase update failed or returned null.');
      }
      router.push('/posts');
      router.refresh();
    } catch (error) {
      console.error('게시글 수정 중 서버/Supabase 에러 발생:', error);
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm('정말로 이 게시글을 삭제하시겠습니까?');
    if (!confirmed) {
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const deleted = await deletePost(postId);
      if (!deleted) {
        throw new Error('Supabase delete failed.');
      }
      router.push('/posts');
      router.refresh();
    } catch (error) {
      console.error('게시글 삭제 중 서버/Supabase 에러 발생:', error);
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-6">
      {errorMessage && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {errorMessage}
        </div>
      )}

      {isEditing ? (
        <div className="space-y-4">
          <div>
            <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700 mb-2">
              제목
            </label>
            <input
              id="edit-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (titleError) {
                  setTitleError('');
                }
              }}
              disabled={isSubmitting}
              className={`block w-full rounded-lg border bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 ${titleError ? 'border-red-300 ring-red-300' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`}
            />
            {titleError && <p className="mt-2 text-sm text-red-600">{titleError}</p>}
          </div>
          <div>
            <label htmlFor="edit-content" className="block text-sm font-medium text-gray-700 mb-2">
              내용
            </label>
            <textarea
              id="edit-content"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (contentError) {
                  setContentError('');
                }
              }}
              rows={6}
              disabled={isSubmitting}
              className={`block w-full rounded-lg border bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 ${contentError ? 'border-red-300 ring-red-300' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`}
            />
            {contentError && <p className="mt-2 text-sm text-red-600">{contentError}</p>}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleUpdate}
              disabled={isSubmitting}
              className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-white ${isSubmitting ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              {isSubmitting ? '저장 중...' : '저장'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setTitle(initialTitle);
                setContent(initialContent);
                setTitleError('');
                setContentError('');
                setErrorMessage('');
              }}
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              취소
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            수정
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? '삭제 중...' : '삭제'}
          </button>
        </div>
      )}
    </div>
  );
}
