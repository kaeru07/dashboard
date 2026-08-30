'use client';

import { Memo } from './MemoWidget';

function getTitle(content: string): string {
  const first = content.split('\n')[0].trim();
  if (!first) return '無題のメモ';
  return first.length > 32 ? first.slice(0, 32) + '…' : first;
}

function getPreview(content: string): string {
  const rest = content.split('\n').slice(1).join(' ').trim();
  if (!rest) return '';
  return rest.length > 44 ? rest.slice(0, 44) + '…' : rest;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) {
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

interface Props {
  memo: Memo;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  isHighlighted?: boolean;
}

export function MemoListItem({ memo, onSelect, onDelete, isHighlighted }: Props) {
  const title = getTitle(memo.content);
  const preview = getPreview(memo.content);
  const isEmpty = !memo.content.trim();

  return (
    <div className="flex items-stretch gap-1">
      <button
        onClick={() => onSelect(memo.id)}
        className={`flex-1 text-left px-3 py-2.5 rounded-xl transition-colors min-h-[44px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-inset ${
          isHighlighted
            ? 'bg-amber-50 dark:bg-amber-900/20 ring-2 ring-amber-300 dark:ring-amber-500'
            : 'bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 active:bg-slate-200 dark:active:bg-slate-600'
        }`}
      >
        <div className="flex items-baseline justify-between gap-2">
          <span
            className={`text-sm font-medium truncate flex-1 ${
              isEmpty
                ? 'text-slate-400 dark:text-slate-500 italic'
                : 'text-slate-700 dark:text-slate-200'
            }`}
          >
            {title}
          </span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500 shrink-0">
            {formatDate(memo.updatedAt)}
          </span>
        </div>
        {preview && (
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 truncate">{preview}</p>
        )}
      </button>

      <button
        onClick={() => onDelete(memo.id)}
        aria-label={`「${title}」を削除`}
        className="shrink-0 w-9 flex items-center justify-center rounded-xl text-slate-300 dark:text-slate-600 hover:text-red-400 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 active:bg-red-100 dark:active:bg-red-900/30 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-inset min-h-[44px]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        </svg>
      </button>
    </div>
  );
}
