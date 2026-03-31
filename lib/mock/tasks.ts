import { Task } from '@/lib/types/task';

export const mockTasks: Task[] = [
  {
    id: '1',
    title: '週次レポートを作成して提出する',
    completed: false,
    priority: 'high',
    dueTime: '17:00',
  },
  {
    id: '2',
    title: 'プロダクトレビューのスライドを準備する',
    completed: false,
    priority: 'high',
    dueTime: '14:30',
  },
  {
    id: '3',
    title: 'メールの返信（田中さん、佐藤さん）',
    completed: true,
    priority: 'medium',
  },
  {
    id: '4',
    title: 'Githubのプルリクエストをレビューする',
    completed: false,
    priority: 'medium',
  },
  {
    id: '5',
    title: '本を読む（30分）',
    completed: true,
    priority: 'low',
  },
];
