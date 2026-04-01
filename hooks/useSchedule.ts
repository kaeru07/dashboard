'use client';

import { useCallback } from 'react';
import { ScheduleItem } from '@/lib/types/schedule';
import { mockSchedule } from '@/lib/mock/schedule';
import { useLocalStorage } from './useLocalStorage';

const SCHEDULE_KEY = 'dashboard-schedule';

export function useSchedule() {
  const [items, setItems] = useLocalStorage<ScheduleItem[]>(SCHEDULE_KEY, mockSchedule);

  const addItem = useCallback(
    (item: Omit<ScheduleItem, 'id'>) => {
      const newItem: ScheduleItem = {
        ...item,
        id: `sch-${Date.now()}`,
      };
      setItems((prev) => [...prev, newItem].sort((a, b) => a.startTime.localeCompare(b.startTime)));
    },
    [setItems]
  );

  const deleteItem = useCallback(
    (id: string) => {
      setItems((prev) => prev.filter((i) => i.id !== id));
    },
    [setItems]
  );

  return { items, addItem, deleteItem };
}
