'use client';

import { useState, useEffect, useRef } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useTasks } from '@/hooks/useTasks';
import { useSchedule } from '@/hooks/useSchedule';
import { type Memo, MEMOS_KEY } from './MemoWidget';

type ModalType = 'task' | 'memo' | 'schedule' | null;

// ── Toast ──────────────────────────────────────────────────────────────────────

interface ToastProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss: () => void;
}

function Toast({ message, actionLabel, onAction, onDismiss }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[72px] left-4 right-4 z-50 flex items-center justify-between gap-3 px-4 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-2xl shadow-xl animate-in"
    >
      <div className="flex items-center gap-2 min-w-0">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-green-400"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <span className="text-sm">{message}</span>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {actionLabel && onAction && (
          <button
            onClick={onAction}
            className="text-sm font-medium text-amber-300 hover:text-amber-200 transition-colors min-h-[36px] px-2 shrink-0"
          >
            {actionLabel}
          </button>
        )}
        <button
          onClick={onDismiss}
          aria-label="閉じる"
          className="flex items-center justify-center w-6 h-6 text-slate-400 hover:text-white transition-colors"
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
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export function QuickMemoButton() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  // Toast
  const [toast, setToast] = useState<{ message: string; targetId: string } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Memo
  const [memoText, setMemoText] = useState('');
  const [, setMemos] = useLocalStorage<Memo[]>(MEMOS_KEY, []);

  // Task
  const [taskText, setTaskText] = useState('');
  const { addTask } = useTasks();

  // Schedule
  const [schedTitle, setSchedTitle] = useState('');
  const [schedStart, setSchedStart] = useState('');
  const [schedEnd, setSchedEnd] = useState('');
  const [schedLocation, setSchedLocation] = useState('');
  const { addItem: addScheduleItem } = useSchedule();

  const openModal = (type: ModalType) => {
    setIsMenuOpen(false);
    setActiveModal(type);
  };

  const closeModal = () => {
    setActiveModal(null);
    setMemoText('');
    setTaskText('');
    setSchedTitle('');
    setSchedStart('');
    setSchedEnd('');
    setSchedLocation('');
  };

  const showToast = (message: string, targetId: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, targetId });
    toastTimerRef.current = setTimeout(() => setToast(null), 3500);
  };

  const dismissToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  };

  const scrollToSection = (id: string) => {
    dismissToast();
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // header height
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeModal) closeModal();
        else setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeModal]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleSaveMemo = () => {
    if (!memoText.trim()) return;
    const newMemo = { id: `memo-${Date.now()}`, content: memoText.trim(), updatedAt: new Date().toISOString() };
    setMemos((prev) => [newMemo, ...prev]);
    closeModal();
    showToast('メモウィジェットに保存しました', 'memo');
    window.dispatchEvent(new CustomEvent('memo-quick-added', { detail: { id: newMemo.id } }));
  };

  const handleSaveTask = () => {
    if (!taskText.trim()) return;
    addTask(taskText.trim());
    closeModal();
  };

  const handleSaveSchedule = () => {
    if (!schedTitle.trim() || !schedStart) return;
    addScheduleItem({
      title: schedTitle.trim(),
      startTime: schedStart,
      endTime: schedEnd || undefined,
      location: schedLocation.trim() || undefined,
      color: 'blue',
    });
    closeModal();
  };

  const subButtons = [
    {
      type: 'schedule' as ModalType,
      label: '予定追加',
      color: 'bg-green-500 hover:bg-green-600 focus:ring-green-400',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
    },
    {
      type: 'task' as ModalType,
      label: 'タスク追加',
      color: 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-400',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
    },
    {
      type: 'memo' as ModalType,
      label: 'メモ追加',
      color: 'bg-amber-500 hover:bg-amber-600 focus:ring-amber-400',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* FAB */}
      <div className="fixed bottom-20 right-4 z-50 flex flex-col items-end gap-2">
        {subButtons.map((btn, i) => (
          <div
            key={btn.type}
            className="flex items-center gap-2 transition-all duration-200"
            style={{
              opacity: isMenuOpen ? 1 : 0,
              transform: isMenuOpen ? 'translateY(0)' : 'translateY(12px)',
              pointerEvents: isMenuOpen ? 'auto' : 'none',
              transitionDelay: isMenuOpen ? `${i * 40}ms` : '0ms',
            }}
          >
            <span className="text-xs font-medium text-white bg-slate-700/90 dark:bg-slate-600/90 px-2.5 py-1 rounded-lg shadow whitespace-nowrap">
              {btn.label}
            </span>
            <button
              onClick={() => openModal(btn.type)}
              aria-label={btn.label}
              className={`w-11 h-11 rounded-full ${btn.color} text-white shadow-lg flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900`}
            >
              {btn.icon}
            </button>
          </div>
        ))}

        {/* Main FAB */}
        <button
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={isMenuOpen}
          className={`
            w-14 h-14 rounded-full
            bg-blue-500 hover:bg-blue-600 active:bg-blue-700
            text-white shadow-lg hover:shadow-xl
            flex items-center justify-center
            transition-transform duration-300
            focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-700
            ${isMenuOpen ? 'rotate-45' : 'rotate-0'}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      {/* Menu backdrop */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsMenuOpen(false)} />
      )}

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          actionLabel="メモ一覧で確認 →"
          onAction={() => scrollToSection(toast.targetId)}
          onDismiss={dismissToast}
        />
      )}

      {/* Memo Modal */}
      {activeModal === 'memo' && (
        <FABModal title="クイックメモ" onClose={closeModal}>
          <p className="text-xs text-slate-400 dark:text-slate-500 -mt-1">
            メモウィジェットに保存されます
          </p>
          <textarea
            autoFocus
            value={memoText}
            onChange={(e) => setMemoText(e.target.value)}
            placeholder="メモを書いてください..."
            rows={4}
            className="w-full resize-none bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl p-3 text-sm leading-relaxed text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          />
          <ModalActions onCancel={closeModal} onSave={handleSaveMemo} disabled={!memoText.trim()} saveColor="bg-amber-500 hover:bg-amber-600" />
        </FABModal>
      )}

      {/* Task Modal */}
      {activeModal === 'task' && (
        <FABModal title="タスク追加" onClose={closeModal}>
          <input
            autoFocus
            type="text"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSaveTask()}
            placeholder="タスクを入力..."
            className="w-full min-h-[44px] px-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <ModalActions onCancel={closeModal} onSave={handleSaveTask} disabled={!taskText.trim()} saveColor="bg-blue-500 hover:bg-blue-600" />
        </FABModal>
      )}

      {/* Schedule Modal */}
      {activeModal === 'schedule' && (
        <FABModal title="予定追加" onClose={closeModal}>
          <div className="space-y-2">
            <input
              autoFocus
              type="text"
              value={schedTitle}
              onChange={(e) => setSchedTitle(e.target.value)}
              placeholder="タイトル（必須）"
              className="w-full min-h-[44px] px-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={schedStart}
                onChange={(e) => setSchedStart(e.target.value)}
                className="flex-1 min-h-[44px] px-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <span className="text-slate-400 text-sm shrink-0">〜</span>
              <input
                type="time"
                value={schedEnd}
                onChange={(e) => setSchedEnd(e.target.value)}
                className="flex-1 min-h-[44px] px-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <input
              type="text"
              value={schedLocation}
              onChange={(e) => setSchedLocation(e.target.value)}
              placeholder="場所（任意）"
              className="w-full min-h-[44px] px-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <ModalActions onCancel={closeModal} onSave={handleSaveSchedule} disabled={!schedTitle.trim() || !schedStart} saveColor="bg-green-500 hover:bg-green-600" />
        </FABModal>
      )}
    </>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function FABModal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="閉じる"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="p-4 space-y-3">{children}</div>
      </div>
    </div>
  );
}

function ModalActions({
  onCancel,
  onSave,
  disabled,
  saveColor,
}: {
  onCancel: () => void;
  onSave: () => void;
  disabled: boolean;
  saveColor: string;
}) {
  return (
    <div className="flex gap-2">
      <button
        onClick={onCancel}
        className="flex-1 py-2.5 text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors min-h-[44px]"
      >
        キャンセル
      </button>
      <button
        onClick={onSave}
        disabled={disabled}
        className={`flex-1 py-2.5 text-sm font-medium ${saveColor} disabled:bg-slate-200 dark:disabled:bg-slate-700 disabled:text-slate-400 dark:disabled:text-slate-500 text-white rounded-xl transition-colors min-h-[44px] focus:outline-none`}
      >
        保存
      </button>
    </div>
  );
}
