'use client';

import { useMemo } from 'react';
import { Card } from '@/components/ui/Card';
import { useTasks } from '@/hooks/useTasks';
import { Task } from '@/lib/types/task';

// ── Constants ─────────────────────────────────────────────────────────────────

const DAY_W = 36;     // px per day column
const TASK_H = 44;    // px per task row
const NAME_W = 116;   // px for sticky task name column
const HEADER_H = 36;  // px for date header row

// ── Date helpers ──────────────────────────────────────────────────────────────

function parseDate(str: string): Date {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

function diffDays(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

function todayLocal(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

// ── Sub-components ────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 py-6 text-center">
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
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="14" x2="16" y2="14" />
        <line x1="8" y1="18" x2="13" y2="18" />
      </svg>
      <div className="space-y-1">
        <p className="text-sm text-slate-400 dark:text-slate-500">
          ガントに表示するタスクがありません
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          タスクの ∨ を押して開始日・期限を設定すると
          <br />
          ここにチャートが表示されます
        </p>
      </div>
    </div>
  );
}

// ── Bar colors ────────────────────────────────────────────────────────────────

function barColors(task: Task, today: Date) {
  const dueDate = task.dueDate ? parseDate(task.dueDate) : null;
  const isOverdue = !task.completed && dueDate !== null && dueDate < today;

  if (task.completed) {
    return { bg: 'bg-slate-200 dark:bg-slate-600', fill: 'bg-slate-400 dark:bg-slate-500' };
  }
  if (isOverdue) {
    return { bg: 'bg-red-100 dark:bg-red-900/30', fill: 'bg-red-400 dark:bg-red-500' };
  }
  return { bg: 'bg-blue-100 dark:bg-blue-900/30', fill: 'bg-blue-500 dark:bg-blue-400' };
}

// ── Main widget ───────────────────────────────────────────────────────────────

export function GanttWidget() {
  const { tasks } = useTasks();
  const today = useMemo(todayLocal, []);

  // Only tasks with both startDate and dueDate
  const ganttTasks = useMemo(
    () => tasks.filter((t): t is Task & { startDate: string; dueDate: string } =>
      Boolean(t.startDate && t.dueDate)
    ),
    [tasks]
  );

  // Calculate chart date range
  const { chartStart, days } = useMemo(() => {
    let minD = addDays(today, -7);
    let maxD = addDays(today, 14);

    for (const t of ganttTasks) {
      const start = parseDate(t.startDate);
      const end = parseDate(t.dueDate);
      if (start < minD) minD = addDays(start, -2);
      if (addDays(end, 2) > maxD) maxD = addDays(end, 2);
    }

    const totalDays = diffDays(minD, maxD) + 1;
    const days: Date[] = Array.from({ length: totalDays }, (_, i) => addDays(minD, i));
    return { chartStart: minD, days };
  }, [ganttTasks, today]);

  const todayOffset = diffDays(chartStart, today);
  const chartWidth = days.length * DAY_W;

  return (
    <Card
      title="ガント"
      headerAction={
        ganttTasks.length > 0 ? (
          <span className="text-xs text-slate-400 dark:text-slate-500">
            {ganttTasks.length}件
          </span>
        ) : undefined
      }
    >
      {ganttTasks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="-mx-4 -mb-4">
          {/* Two-panel layout: fixed name column + scrollable chart */}
          <div className="flex">
            {/* ── Left: task name column (fixed) ── */}
            <div
              className="shrink-0 border-r border-slate-100 dark:border-slate-700/50"
              style={{ width: NAME_W }}
            >
              {/* Header */}
              <div
                className="flex items-end px-3 pb-1.5 border-b border-slate-100 dark:border-slate-700/50"
                style={{ height: HEADER_H }}
              >
                <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                  タスク
                </span>
              </div>

              {/* Task name rows */}
              {ganttTasks.map((task) => {
                const progress = task.progress ?? (task.completed ? 100 : 0);
                return (
                  <div
                    key={task.id}
                    className="flex flex-col justify-center px-3 py-1.5 border-b border-slate-50 dark:border-slate-700/30 last:border-b-0"
                    style={{ height: TASK_H }}
                  >
                    {task.project && (
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 truncate leading-none mb-0.5">
                        {task.project}
                      </span>
                    )}
                    <span
                      className={`text-xs leading-snug truncate ${
                        task.completed
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {task.title}
                    </span>
                    {progress > 0 && progress < 100 && (
                      <span className="text-[9px] text-blue-500 dark:text-blue-400 leading-none mt-0.5">
                        {progress}%
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ── Right: scrollable chart ── */}
            <div className="flex-1 overflow-x-auto">
              <div style={{ width: Math.max(chartWidth, 1) }}>
                {/* Date header */}
                <div
                  className="flex border-b border-slate-100 dark:border-slate-700/50"
                  style={{ height: HEADER_H }}
                >
                  {days.map((day, i) => {
                    const isToday = i === todayOffset;
                    const isWeekend = day.getDay() === 0 || day.getDay() === 6;
                    return (
                      <div
                        key={i}
                        style={{ width: DAY_W, flexShrink: 0 }}
                        className={`flex flex-col items-center justify-end pb-1 ${
                          isToday
                            ? 'bg-blue-50 dark:bg-blue-900/20'
                            : isWeekend
                            ? 'bg-slate-50/70 dark:bg-slate-700/20'
                            : ''
                        }`}
                      >
                        {day.getDate() === 1 && (
                          <span className="text-[8px] text-slate-400 dark:text-slate-500 leading-none">
                            {day.getMonth() + 1}月
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-medium leading-none ${
                            isToday
                              ? 'text-blue-600 dark:text-blue-400'
                              : isWeekend
                              ? 'text-slate-400 dark:text-slate-500'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {day.getDate()}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Task bar rows */}
                {ganttTasks.map((task) => {
                  const startD = parseDate(task.startDate);
                  const endD = parseDate(task.dueDate);
                  const startIdx = diffDays(chartStart, startD);
                  const endIdx = diffDays(chartStart, endD);
                  const clampedStart = Math.max(0, startIdx);
                  const clampedEnd = Math.min(days.length - 1, endIdx);
                  const barLeft = clampedStart * DAY_W;
                  const barWidth = Math.max(DAY_W * 0.5, (clampedEnd - clampedStart + 1) * DAY_W);
                  const progress = task.progress ?? (task.completed ? 100 : 0);
                  const { bg, fill } = barColors(task, today);
                  const showBar = clampedStart <= clampedEnd;

                  return (
                    <div
                      key={task.id}
                      className="relative border-b border-slate-50 dark:border-slate-700/30 last:border-b-0"
                      style={{ height: TASK_H, width: chartWidth }}
                    >
                      {/* Today column highlight */}
                      {todayOffset >= 0 && todayOffset < days.length && (
                        <div
                          className="absolute inset-y-0 bg-blue-50/50 dark:bg-blue-900/10 pointer-events-none"
                          style={{ left: todayOffset * DAY_W, width: DAY_W }}
                        />
                      )}

                      {/* Task bar */}
                      {showBar && (
                        <div
                          className={`absolute rounded-full overflow-hidden ${bg}`}
                          style={{
                            left: barLeft,
                            width: barWidth,
                            top: 10,
                            height: 24,
                          }}
                        >
                          {/* Progress fill */}
                          {progress > 0 && (
                            <div
                              className={`h-full rounded-full ${fill}`}
                              style={{ width: `${progress}%` }}
                            />
                          )}
                        </div>
                      )}

                      {/* Today vertical line */}
                      {todayOffset >= 0 && todayOffset < days.length && (
                        <div
                          className="absolute inset-y-0 w-px bg-blue-400/60 dark:bg-blue-400/50 pointer-events-none z-10"
                          style={{ left: todayOffset * DAY_W + Math.floor(DAY_W / 2) }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
