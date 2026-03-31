'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { mockSchedule } from '@/lib/mock/schedule';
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

interface ScheduleItemRowProps {
  item: ScheduleItem;
  isNow: boolean;
  isPast: boolean;
}

function ScheduleItemRow({ item, isNow, isPast }: ScheduleItemRowProps) {
  const dotColor = colorMap[item.color ?? 'blue'] ?? 'bg-blue-500';

  return (
    <div
      className={`
        flex items-start gap-3 py-3 relative
        ${isPast ? 'opacity-50' : ''}
      `}
    >
      {/* Time column */}
      <div className="w-14 shrink-0 text-right">
        <span className={`text-xs font-mono font-semibold ${isNow ? 'text-blue-500 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}`}>
          {item.startTime}
        </span>
        {item.endTime && (
          <div className="text-[10px] text-slate-300 dark:text-slate-600 font-mono">
            {item.endTime}
          </div>
        )}
      </div>

      {/* Timeline line and dot */}
      <div className="flex flex-col items-center shrink-0 pt-1">
        <div className={`w-2.5 h-2.5 rounded-full ${dotColor} ${isNow ? 'ring-2 ring-blue-300 dark:ring-blue-700 ring-offset-1 dark:ring-offset-slate-800' : ''}`} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pb-1">
        <p className={`text-sm font-medium leading-snug ${isNow ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'}`}>
          {item.title}
        </p>
        {item.location && (
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {item.location}
          </p>
        )}
      </div>

      {isNow && (
        <span className="shrink-0 text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-1.5 py-0.5 rounded-full">
          進行中
        </span>
      )}
    </div>
  );
}

export function ScheduleWidget() {
  const [currentMinutes, setCurrentMinutes] = useState(getCurrentTimeMinutes());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMinutes(getCurrentTimeMinutes());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const schedule = mockSchedule.sort((a, b) =>
    timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
  );

  const isItemNow = (item: ScheduleItem) => {
    const start = timeToMinutes(item.startTime);
    const end = item.endTime ? timeToMinutes(item.endTime) : start + 60;
    return currentMinutes >= start && currentMinutes < end;
  };

  const isItemPast = (item: ScheduleItem) => {
    const end = item.endTime ? timeToMinutes(item.endTime) : timeToMinutes(item.startTime) + 60;
    return currentMinutes > end;
  };

  return (
    <Card title="今日の予定">
      {schedule.length === 0 ? (
        <div className="text-center py-8 text-slate-400 dark:text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-2" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <p className="text-sm">今日の予定はありません</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-700/50 -my-1">
          {schedule.map((item) => (
            <ScheduleItemRow
              key={item.id}
              item={item}
              isNow={isItemNow(item)}
              isPast={isItemPast(item)}
            />
          ))}
        </div>
      )}
    </Card>
  );
}
