'use client';

import { useState, useEffect } from 'react';
import { fetchXFeed } from '@/lib/fetchXFeed';
import { XPost } from '@/lib/types/xpost';

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}分前`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}時間前`;
  return `${Math.floor(hours / 24)}日前`;
}

function translateUrl(postUrl: string): string {
  return `https://translate.google.com/translate?sl=en&tl=ja&u=${encodeURIComponent(postUrl)}`;
}

// ── Post card ──────────────────────────────────────────────────────────────────

function XPostCard({ post }: { post: XPost }) {
  return (
    <div className="px-3 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
      {/* Header */}
      <div className="flex items-center gap-1.5 mb-1.5">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          {post.account}
        </span>
        <span className="text-[11px] text-slate-300 dark:text-slate-600">·</span>
        <span className="text-[11px] text-slate-400 dark:text-slate-500">
          {timeAgo(post.publishedAt)}
        </span>
      </div>

      {/* Content */}
      <p className="text-sm text-slate-800 dark:text-slate-100 leading-snug line-clamp-3 mb-2">
        {post.content}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-0.5 text-[11px] text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors min-h-[36px]"
          aria-label={`${post.account}の投稿をXで開く`}
        >
          Xで開く
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ml-0.5"
            aria-hidden="true"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>

        <a
          href={translateUrl(post.url)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-0.5 text-[11px] text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors min-h-[36px]"
          aria-label="Google翻訳で読む"
        >
          翻訳して読む
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ml-0.5"
            aria-hidden="true"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
    </div>
  );
}

// ── States ─────────────────────────────────────────────────────────────────────

function LoadingState() {
  return (
    <div className="flex flex-col gap-3 py-2 -mx-1 px-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="animate-pulse">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-3 w-20 bg-slate-200 dark:bg-slate-700 rounded" />
            <div className="h-3 w-10 bg-slate-100 dark:bg-slate-700/60 rounded" />
          </div>
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-700/60 rounded mb-1" />
          <div className="h-3 w-4/5 bg-slate-100 dark:bg-slate-700/60 rounded" />
        </div>
      ))}
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-8 text-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-slate-300 dark:text-slate-600"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <p className="text-sm text-slate-400 dark:text-slate-500">{message}</p>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export function XFeedTab() {
  const [posts, setPosts] = useState<XPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchXFeed().then((result) => {
      if (cancelled) return;
      if (!result.ok) {
        setError(result.error ?? '現在取得できません');
      } else {
        setPosts(result.posts);
      }
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (posts.length === 0) return <ErrorState message="投稿を取得できませんでした" />;

  return (
    <div className="space-y-0 -mx-1">
      {posts.map((post) => (
        <XPostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
