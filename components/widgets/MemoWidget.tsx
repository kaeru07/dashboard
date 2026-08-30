'use client';

import { useState, useCallback, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { MemoList } from './MemoList';
import { MemoEditor } from './MemoEditor';

export interface Memo {
  id: string;
  content: string;
  updatedAt: string;
}

export const MEMOS_KEY = 'dashboard-memos';

export function MemoWidget() {
  const [memos, setMemos] = useLocalStorage<Memo[]>(MEMOS_KEY, []);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const { id } = (e as CustomEvent<{ id: string }>).detail;
      setEditingId(null);
      setHighlightedId(id);
      setTimeout(() => setHighlightedId(null), 2500);
    };
    window.addEventListener('memo-quick-added', handler);
    return () => window.removeEventListener('memo-quick-added', handler);
  }, []);

  const editingMemo = editingId != null
    ? (memos.find((m) => m.id === editingId) ?? null)
    : null;

  const handleNew = useCallback(() => {
    const newMemo: Memo = {
      id: `memo-${Date.now()}`,
      content: '',
      updatedAt: new Date().toISOString(),
    };
    setMemos((prev) => [newMemo, ...prev]);
    setEditingId(newMemo.id);
  }, [setMemos]);

  const handleSelect = useCallback((id: string) => {
    setEditingId(id);
  }, []);

  const handleSave = useCallback(
    (id: string, content: string) => {
      setMemos((prev) =>
        prev.map((m) =>
          m.id === id ? { ...m, content, updatedAt: new Date().toISOString() } : m
        )
      );
    },
    [setMemos]
  );

  const handleDelete = useCallback(
    (id: string) => {
      setMemos((prev) => prev.filter((m) => m.id !== id));
      setEditingId(null);
    },
    [setMemos]
  );

  const handleBack = useCallback(() => {
    setEditingId(null);
  }, []);

  return (
    <Card
      title="メモ"
      headerAction={
        !editingMemo && memos.length > 0 ? (
          <span className="text-xs text-slate-400 dark:text-slate-500">{memos.length}件</span>
        ) : undefined
      }
    >
      {editingMemo ? (
        <MemoEditor
          memo={editingMemo}
          onSave={handleSave}
          onDelete={handleDelete}
          onBack={handleBack}
        />
      ) : (
        <MemoList memos={memos} onSelect={handleSelect} onNew={handleNew} onDelete={handleDelete} highlightedId={highlightedId} />
      )}
    </Card>
  );
}
