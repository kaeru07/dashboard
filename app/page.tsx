'use client';

import { useDarkMode } from '@/hooks/useDarkMode';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { ScheduleWidget } from '@/components/widgets/ScheduleWidget';
import { NewsWidget } from '@/components/widgets/NewsWidget';
import { StockWidget } from '@/components/widgets/StockWidget';
import { TaskWidget } from '@/components/widgets/TaskWidget';
import { MemoWidget } from '@/components/widgets/MemoWidget';
import { GanttWidget } from '@/components/widgets/GanttWidget';
import { QuickMemoButton } from '@/components/widgets/QuickMemoButton';
import { defaultWidgetConfig } from '@/config/widgets';

const widgetComponents: Record<string, React.ReactNode> = {
  schedule: <ScheduleWidget />,
  tasks: <TaskWidget />,
  gantt: <GanttWidget />,
  news: <NewsWidget />,
  stocks: <StockWidget />,
  memo: <MemoWidget />,
};

export default function Home() {
  const { isDark, toggleDarkMode } = useDarkMode();

  const enabledWidgets = defaultWidgetConfig
    .filter((w) => w.enabled)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Header isDark={isDark} onToggleDark={toggleDarkMode} />

      <main className="max-w-2xl mx-auto px-4 pt-4 pb-28 space-y-3">
        {enabledWidgets.map((widget) => {
          const component = widgetComponents[widget.id];
          if (!component) return null;
          return (
            <section key={widget.id} id={widget.id} aria-label={widget.label}>
              {component}
            </section>
          );
        })}
      </main>

      <QuickMemoButton />
      <BottomNav />
    </div>
  );
}
