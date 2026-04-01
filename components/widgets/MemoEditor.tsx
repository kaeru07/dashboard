'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Memo } from './MemoWidget';

interface Props {
  memo: Memo;
  onSave: (id: string, content: string) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

export function MemoEditor({ memo, onSave, onDelete, onBack }: Props) {
  const [content, setContent] = useState(memo.content);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const contentRef = useRef(content);
  contentRef.current = content;

  const scheduleSave = useCallback(
    (value: string) => {
      setSaveStatus('saving');
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        onSave(memo.id, value);
        setSaveStatus('saved');
        saveTimerRef.current = setTimeout(() => setSaveStatus('idle'), 2000);
      }, 800);
    },
    [memo.id, onSave]
  );

  const handleChange = useCallback(
    (value: string) => {
      setContent(value);
      scheduleSave(value);
    },
    [scheduleSave]
  );

  const handleBack = useCallback(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    const current = contentRef.current;
    if (!current.trim()) {
      // 空のまま戻ったら削除
      onDelete(memo.id);
    } else {
      onSave(memo.id, current);
      onBack();
    }
  }, [memo.id, onSave, onDelete, onBack]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col gap-2">
      {/* ツールバー */}
      <div className="flex items-center justify-between -mt-1">
        <button
          onClick={handleBack}
          className="flex items-center gap-1 min-h-[36px] px-2 py-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          一覧に戻る
        </button>
        <span
          className={`text-xs font-medium transition-opacity duration-300 ${
            saveStatus === 'saved'
              ? 'text-green-500 dark:text-green-400 opacity-100'
              : saveStatus === 'saving'
              ? 'text-slate-400 dark:text-slate-500 opacity-100'
              : 'opacity-0'
          }`}
        >
          {saveStatus === 'saved' ? '保存済み ✓' : '保存中...'}
        </span>
      </div>

      {/* エディター */}
      <textarea
        autoFocus
        value={content}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="ここにメモを書いてください..."
        rows={10}
        className="w-full resize-none bg-transparent text-sm leading-relaxed text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none font-mono"
        aria-label="メモ本文"
      />

      {/* フッター */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/50">
        <span className="text-[11px] text-slate-300 dark:text-slate-600">{content.length} 文字</span>
        <button
          onClick={() => {
            if (window.confirm('このメモを削除しますか？')) onDelete(memo.id);
          }}
          className="text-[11px] text-slate-400 dark:text-slate-500 hover:text-red-400 dark:hover:text-red-400 transition-colors min-h-[44px] px-2"
        >
          削除
        </button>
      </div>
    </div>
  );
}
