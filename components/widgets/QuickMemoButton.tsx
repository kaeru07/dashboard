'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface QuickMemo {
  id: string;
  text: string;
  createdAt: string;
}

const QUICK_MEMOS_KEY = 'dashboard-quick-memos';

export function QuickMemoButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [quickMemos, setQuickMemos] = useLocalStorage<QuickMemo[]>(QUICK_MEMOS_KEY, []);
  const [showList, setShowList] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen]);

  const handleSave = () => {
    if (!inputText.trim()) return;
    const newMemo: QuickMemo = {
      id: `qm-${Date.now()}`,
      text: inputText.trim(),
      createdAt: new Date().toISOString(),
    };
    setQuickMemos((prev) => [newMemo, ...prev]);
    setInputText('');
    setIsOpen(false);
  };

  const handleDelete = (id: string) => {
    setQuickMemos((prev) => prev.filter((m) => m.id !== id));
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('ja-JP', {
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <>
      {/* FAB button */}
      <div className="fixed bottom-20 right-4 z-50 flex flex-col items-end gap-2">
        {/* Memo count badge */}
        {quickMemos.length > 0 && !isOpen && (
          <button
            onClick={() => setShowList(true)}
            className="
              text-xs font-bold
              bg-amber-100 dark:bg-amber-900/40
              text-amber-700 dark:text-amber-400
              border border-amber-200 dark:border-amber-800
              px-2.5 py-1 rounded-full
              hover:bg-amber-200 dark:hover:bg-amber-900/60
              transition-colors
            "
          >
            クイックメモ {quickMemos.length}件
          </button>
        )}

        <button
          onClick={() => setIsOpen(true)}
          aria-label="クイックメモを開く"
          className="
            w-14 h-14 rounded-full
            bg-blue-500 hover:bg-blue-600 active:bg-blue-700
            text-white
            shadow-lg hover:shadow-xl
            flex items-center justify-center
            transition-all
            focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-700
          "
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </button>
      </div>

      {/* Quick Memo Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="クイックメモ"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal content */}
          <div className="
            relative w-full max-w-sm
            bg-white dark:bg-slate-800
            rounded-2xl shadow-2xl
            border border-slate-200 dark:border-slate-700
            animate-slide-up
          ">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                クイックメモ
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                aria-label="閉じる"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="p-4">
              <textarea
                ref={textareaRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="今すぐ記録したいことを書いてください..."
                rows={4}
                className="
                  w-full resize-none
                  bg-slate-50 dark:bg-slate-700/50
                  border border-slate-200 dark:border-slate-600
                  rounded-xl p-3
                  text-sm leading-relaxed
                  text-slate-800 dark:text-slate-100
                  placeholder-slate-400 dark:placeholder-slate-500
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                "
              />

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => setIsOpen(false)}
                  className="
                    flex-1 py-2.5 text-sm font-medium
                    bg-slate-100 dark:bg-slate-700
                    text-slate-600 dark:text-slate-300
                    rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600
                    transition-colors min-h-[44px]
                  "
                >
                  キャンセル
                </button>
                <button
                  onClick={handleSave}
                  disabled={!inputText.trim()}
                  className="
                    flex-1 py-2.5 text-sm font-medium
                    bg-blue-500 hover:bg-blue-600
                    disabled:bg-slate-200 dark:disabled:bg-slate-700
                    disabled:text-slate-400 dark:disabled:text-slate-500
                    text-white rounded-xl
                    transition-colors min-h-[44px]
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                    dark:focus:ring-offset-slate-800
                  "
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Memos List Modal */}
      {showList && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="クイックメモ一覧"
        >
          <div
            className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm"
            onClick={() => setShowList(false)}
          />
          <div className="
            relative w-full max-w-sm
            bg-white dark:bg-slate-800
            rounded-2xl shadow-2xl
            border border-slate-200 dark:border-slate-700
            animate-slide-up
            max-h-[70vh] flex flex-col
          ">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700 shrink-0">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                クイックメモ一覧（{quickMemos.length}件）
              </h3>
              <button
                onClick={() => setShowList(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                aria-label="閉じる"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="overflow-y-auto flex-1 p-4 space-y-2">
              {quickMemos.length === 0 ? (
                <p className="text-center text-sm text-slate-400 py-4">メモがありません</p>
              ) : (
                quickMemos.map((memo) => (
                  <div
                    key={memo.id}
                    className="group bg-slate-50 dark:bg-slate-700/40 rounded-xl p-3 border border-slate-100 dark:border-slate-700/50"
                  >
                    <p className="text-sm text-slate-800 dark:text-slate-100 leading-snug whitespace-pre-wrap">
                      {memo.text}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[11px] text-slate-400 dark:text-slate-500">
                        {formatTime(memo.createdAt)}
                      </span>
                      <button
                        onClick={() => handleDelete(memo.id)}
                        className="text-[11px] text-slate-300 dark:text-slate-600 hover:text-red-400 dark:hover:text-red-400 transition-colors min-h-[32px] px-2"
                      >
                        削除
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
