import { ScheduleItem } from '@/lib/types/schedule';

export const mockSchedule: ScheduleItem[] = [
  {
    id: '1',
    title: '朝会・チームスタンドアップ',
    startTime: '09:00',
    endTime: '09:30',
    location: 'Zoom',
    color: 'blue',
  },
  {
    id: '2',
    title: 'ランチミーティング（田中さんと）',
    startTime: '12:00',
    endTime: '13:00',
    location: '丸の内 カフェ',
    color: 'green',
  },
  {
    id: '3',
    title: 'プロダクトレビュー',
    startTime: '15:00',
    endTime: '16:30',
    location: '会議室A',
    color: 'purple',
  },
  {
    id: '4',
    title: 'ジム・トレーニング',
    startTime: '18:30',
    endTime: '19:30',
    location: 'エニタイムフィットネス',
    color: 'orange',
  },
];
