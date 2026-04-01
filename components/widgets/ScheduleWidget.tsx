'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { useSchedule } from '@/hooks/useSchedule';
import { ScheduleItem } from '@/lib/types/schedule';

const colorMap: Record<string, string> = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
  red: 'bg-red-500',
  pink: 'bg-pink-500',
};

function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

function getCurrentTimeMinutes(): number {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function ScheduleItemRow({
  item,
  isNow,
  isPast,
  onDelete,
}: {
  item: ScheduleItem;
  isNow: boolean;
  isPast: boolean;
  onDelete: (id: string) => void;
}) {
  const dotColor = colorMap[item.color ?? 'blue'] ?? 'bg-blue-500';

  return (
    <div className={`flex items-center gap-3 py-2 group ${isPast ? 'opacity-40' : ''}`}>
      {/* Time */}
      <div className="w-12 shrink-0 text-right">
        <span className={`text-xs font-mono font-semibold ${isNow ? 'text-blue-500 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}`}>
          {item.startTime}
        </span>
      </div>

      {/* Dot */}
      <div className={`w-2 h-2 rounded-full shrink-0 ${dotColor} ${isNow ? 'ring-2 ring-blue-300 dark:ring-blue-700 ring-offset-1 dark:ring-offset-slate-800' : ''}`} />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm leading-snug truncate ${isNow ? 'font-medium text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'}`}>
          {item.title}
        </p>
        {item.location && (
          <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate">{item.location}</p>
        )}
      </div>

      {isNow && (
        <span className="shrink-0 text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-1.5 py-0.5 rounded-full">
          進行中
        </span>
      )}

      <button
        onClick={() => onDelete(item.id)}
        aria-label="予定を削除"
        className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-slate-300 dark:text-slate-600 hover:text-red-400 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 opacity-0 group-hover:opacity-100 transition-all focus:outline-none focus:opacity-100"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}

export function ScheduleWidget() {
  const [currentMinutes, setCurrentMinutes] = useState(getCurrentTimeMinutes());
  const { items, deleteItem } = useSchedule();

  useEffect(() => {
    const interval = setInterval(() => setCurrentMinutes(getCurrentTimeMinutes()), 60000);
    return () => clearInterval(interval);
  }, []);

  const sorted = [...items].sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));

  const isNow = (item: ScheduleItem) => {
    const start = timeToMinutes(item.startTime);
    const end = item.endTime ? timeToMinutes(item.endTime) : start + 60;
    return currentMinutes >= start && currentMinutes < end;
  };

  const isPast = (item: ScheduleItem) => {
    const end = item.endTime ? timeToMinutes(item.endTime) : timeToMinutes(item.startTime) + 60;
    return currentMinutes > end;
  };

  // Show up to 4 items: current/upcoming first, past appended
  const upcoming = sorted.filter((i) => !isPast(i));
  const past = sorted.filter((i) => isPast(i));
  const display = [...upcoming, ...past].slice(0, 4);

  return (
    <Card
      title="今日の予定"
      headerAction={
        <span className="text-xs text-slate-400 dark:text-slate-500">
          {upcoming.length}件予定
        </span>
      }
    >
      {sorted.length === 0 ? (
        <p className="text-center text-sm text-slate-400 dark:text-slate-500 py-3">
          今日の予定はありません
        </p>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
          {display.map((item) => (
            <ScheduleItemRow
              key={item.id}
              item={item}
              isNow={isNow(item)}
              isPast={isPast(item)}
              onDelete={deleteItem}
            />
          ))}
          {sorted.length > 4 && (
            <p className="text-center text-xs text-slate-400 dark:text-slate-500 pt-2">
              他 {sorted.length - 4} 件
            </p>
          )}
        </div>
      )}
    </Card>
  );
}
