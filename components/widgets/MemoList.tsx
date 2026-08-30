'use client';

import { Memo } from './MemoWidget';
import { MemoListItem } from './MemoListItem';

interface Props {
  memos: Memo[];
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  highlightedId?: string | null;
}

export function MemoList({ memos, onSelect, onNew, onDelete, highlightedId }: Props) {
  if (memos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-slate-300 dark:text-slate-600"
          aria-hidden="true"
        >
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
        <p className="text-sm text-slate-400 dark:text-slate-500">まだメモがありません</p>
        <button
          onClick={onNew}
          className="min-h-[44px] px-5 py-2 text-sm font-medium rounded-xl bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
        >
          最初のメモを作成
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-end">
        <button
          onClick={onNew}
          className="min-h-[36px] px-3 py-1 text-xs font-medium rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 transition-colors focus:outline-none"
        >
          + 新規作成
        </button>
      </div>
      <div className="flex flex-col gap-1 max-h-72 overflow-y-auto -mx-1 px-1">
        {memos.map((memo) => (
          <MemoListItem key={memo.id} memo={memo} onSelect={onSelect} onDelete={onDelete} isHighlighted={memo.id === highlightedId} />
        ))}
      </div>
    </div>
  );
}
