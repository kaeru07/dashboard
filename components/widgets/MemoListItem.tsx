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
}

export function MemoListItem({ memo, onSelect }: Props) {
  const title = getTitle(memo.content);
  const preview = getPreview(memo.content);
  const isEmpty = !memo.content.trim();

  return (
    <button
      onClick={() => onSelect(memo.id)}
      className="w-full text-left px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 active:bg-slate-200 dark:active:bg-slate-600 transition-colors min-h-[44px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-inset"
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
  );
}
