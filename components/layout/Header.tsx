'use client';

import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface HeaderProps {
  isDark: boolean;
  onToggleDark: () => void;
}

function formatJapaneseDate(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
  const weekday = weekdays[date.getDay()];
  return `${year}年${month}月${day}日（${weekday}）`;
}

export function Header({ isDark, onToggleDark }: HeaderProps) {
  const today = new Date();

  return (
    <header className="
      sticky top-0 z-40
      bg-white/80 dark:bg-slate-900/80
      backdrop-blur-md
      border-b border-slate-200 dark:border-slate-700/50
      px-4 py-3
    ">
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
            My Dashboard
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {formatJapaneseDate(today)}
          </p>
        </div>
        <ThemeToggle isDark={isDark} onToggle={onToggleDark} />
      </div>
    </header>
  );
}
