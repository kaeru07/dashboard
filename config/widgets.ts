export interface WidgetConfig {
  id: string;
  label: string;
  enabled: boolean;
  order: number;
}

export const defaultWidgetConfig: WidgetConfig[] = [
  { id: 'schedule', label: '今日の予定', enabled: true, order: 0 },
  { id: 'tasks',    label: 'タスク',     enabled: true, order: 1 },
  { id: 'gantt',    label: 'ガント',     enabled: true, order: 2 },
  { id: 'news',     label: 'ニュース',   enabled: true, order: 3 },
  { id: 'stocks',   label: '株価',       enabled: true, order: 4 },
  { id: 'memo',     label: 'メモ',       enabled: true, order: 5 },
];
