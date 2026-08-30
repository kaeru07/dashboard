'use client';

import { useState, KeyboardEvent } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useTasks } from '@/hooks/useTasks';
import { Task } from '@/lib/types/task';

const priorityConfig: Record<NonNullable<Task['priority']>, { label: string; variant: 'danger' | 'warning' | 'default' }> = {
  high: { label: '高', variant: 'danger' },
  medium: { label: '中', variant: 'warning' },
  low: { label: '低', variant: 'default' },
};

// ── Task row ──────────────────────────────────────────────────────────────────

function TaskRow({
  task,
  onToggle,
  onDelete,
  onUpdate,
}: {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, patch: Partial<Omit<Task, 'id'>>) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const priority = task.priority ? priorityConfig[task.priority] : null;
  const progress = task.progress ?? (task.completed ? 100 : 0);
  const hasGanttData = task.startDate || task.dueDate || task.project;

  return (
    <div className="border-b border-slate-100 dark:border-slate-700/50 last:border-b-0">
      {/* Main row */}
      <div className="flex items-center gap-3 py-2.5 group">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          aria-label={task.completed ? 'タスクを未完了にする' : 'タスクを完了にする'}
          className={`
            shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
            transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
            dark:focus:ring-offset-slate-800
            ${task.completed
              ? 'bg-blue-500 border-blue-500'
              : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500'
            }
          `}
        >
          {task.completed && (
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </button>

        {/* Task content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-sm leading-snug ${task.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'}`}>
              {task.title}
            </span>
            {priority && !task.completed && (
              <Badge variant={priority.variant}>{priority.label}</Badge>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            {task.dueTime && !task.completed && (
              <p className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {task.dueTime}まで
              </p>
            )}
            {task.project && (
              <span className="text-[11px] text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">
                {task.project}
              </span>
            )}
            {task.dueDate && !task.completed && (
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                〜{task.dueDate.slice(5).replace('-', '/')}
              </span>
            )}
          </div>
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? '詳細を閉じる' : '詳細を編集'}
          className={`shrink-0 w-7 h-7 flex items-center justify-center rounded-lg transition-colors focus:outline-none ${
            expanded || hasGanttData
              ? 'text-blue-400 dark:text-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400'
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {/* Delete button */}
        <button
          onClick={() => onDelete(task.id)}
          aria-label="タスクを削除"
          className="
            shrink-0 w-8 h-8 flex items-center justify-center
            rounded-lg text-slate-300 dark:text-slate-600
            hover:text-red-400 dark:hover:text-red-400
            hover:bg-red-50 dark:hover:bg-red-900/20
            opacity-0 group-hover:opacity-100 focus:opacity-100
            transition-all focus:outline-none
          "
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Expand panel */}
      {expanded && (
        <div className="pb-3 pl-9 pr-2 space-y-3">
          {/* Date row */}
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-[10px] font-medium text-slate-400 dark:text-slate-500 mb-1">開始日</label>
              <input
                type="date"
                value={task.startDate ?? ''}
                onChange={(e) => onUpdate(task.id, { startDate: e.target.value || undefined })}
                className="w-full min-h-[36px] px-2 text-xs bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex-1">
              <label className="block text-[10px] font-medium text-slate-400 dark:text-slate-500 mb-1">期限</label>
              <input
                type="date"
                value={task.dueDate ?? ''}
                onChange={(e) => onUpdate(task.id, { dueDate: e.target.value || undefined })}
                className="w-full min-h-[36px] px-2 text-xs bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Progress slider */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[10px] font-medium text-slate-400 dark:text-slate-500">進捗</label>
              <span className="text-[10px] font-medium text-blue-500 dark:text-blue-400">{progress}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={progress}
              onChange={(e) => onUpdate(task.id, { progress: Number(e.target.value) })}
              className="w-full h-1.5 accent-blue-500"
            />
          </div>

          {/* Project */}
          <div>
            <label className="block text-[10px] font-medium text-slate-400 dark:text-slate-500 mb-1">プロジェクト</label>
            <input
              type="text"
              value={task.project ?? ''}
              onChange={(e) => onUpdate(task.id, { project: e.target.value || undefined })}
              placeholder="プロジェクト名（任意）"
              className="w-full min-h-[36px] px-2 text-xs bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main widget ───────────────────────────────────────────────────────────────

export function TaskWidget() {
  const { tasks, toggleTask, addTask, updateTask, deleteTask, completedCount, totalCount } = useTasks();
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim()) {
      addTask(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAdd();
  };

  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <Card
      title="タスク"
      headerAction={
        <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
          {completedCount}/{totalCount} 完了
        </span>
      }
    >
      {/* Progress bar */}
      {totalCount > 0 && (
        <div className="mb-3 -mt-1">
          <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Task list */}
      <div className="-mx-1 px-1">
        {tasks.length === 0 ? (
          <p className="text-center text-sm text-slate-400 dark:text-slate-500 py-4">
            タスクがありません
          </p>
        ) : (
          tasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onUpdate={updateTask}
            />
          ))
        )}
      </div>

      {/* Add task input */}
      <div className="mt-3 flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="タスクを追加..."
          className="
            flex-1 min-h-[44px] px-3 text-sm
            bg-slate-50 dark:bg-slate-700/50
            border border-slate-200 dark:border-slate-600 rounded-xl
            text-slate-900 dark:text-slate-100
            placeholder-slate-400 dark:placeholder-slate-500
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            dark:focus:ring-blue-400
          "
        />
        <button
          onClick={handleAdd}
          disabled={!inputValue.trim()}
          aria-label="タスクを追加"
          className="
            min-w-[44px] min-h-[44px] px-3
            bg-blue-500 hover:bg-blue-600
            disabled:bg-slate-200 dark:disabled:bg-slate-700
            disabled:text-slate-400 dark:disabled:text-slate-500
            text-white rounded-xl transition-colors
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            dark:focus:ring-offset-slate-800
          "
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>
    </Card>
  );
}
