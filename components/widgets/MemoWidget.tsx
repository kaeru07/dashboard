'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const MEMO_KEY = 'dashboard-memo';

export function MemoWidget() {
  const [savedMemo, setSavedMemo] = useLocalStorage<string>(MEMO_KEY, '');
  const [localText, setLocalText] = useState(savedMemo);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstRender = useRef(true);

  // Sync from storage on hydration
  useEffect(() => {
    setLocalText(savedMemo);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = useCallback(
    (value: string) => {
      setLocalText(value);
      setSaveStatus('saving');

      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }

      saveTimerRef.current = setTimeout(() => {
        setSavedMemo(value);
        setSaveStatus('saved');
        saveTimerRef.current = setTimeout(() => {
          setSaveStatus('idle');
        }, 2000);
      }, 800);
    },
    [setSavedMemo]
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setLocalText(savedMemo);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savedMemo]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  return (
    <Card
      title="メモ"
      headerAction={
        <span
          className={`
            text-xs font-medium transition-opacity duration-300
            ${saveStatus === 'saved'
              ? 'text-green-500 dark:text-green-400 opacity-100'
              : saveStatus === 'saving'
              ? 'text-slate-400 dark:text-slate-500 opacity-100'
              : 'opacity-0'
            }
          `}
        >
          {saveStatus === 'saved' ? '保存済み ✓' : '保存中...'}
        </span>
      }
    >
      <textarea
        value={localText}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="ここにメモを書いてください..."
        rows={8}
        className="
          w-full resize-none
          bg-transparent
          text-sm leading-relaxed
          text-slate-800 dark:text-slate-100
          placeholder-slate-400 dark:placeholder-slate-500
          focus:outline-none
          font-mono
        "
        aria-label="メモ"
      />
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 dark:border-slate-700/50">
        <span className="text-[11px] text-slate-300 dark:text-slate-600">
          {localText.length} 文字
        </span>
        <button
          onClick={() => {
            if (window.confirm('メモをクリアしますか？')) {
              handleChange('');
            }
          }}
          className="text-[11px] text-slate-400 dark:text-slate-500 hover:text-red-400 dark:hover:text-red-400 transition-colors min-h-[44px] px-2"
        >
          クリア
        </button>
      </div>
    </Card>
  );
}
