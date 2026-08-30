'use client';

import { useCallback } from 'react';
import { Task } from '@/lib/types/task';
import { mockTasks } from '@/lib/mock/tasks';
import { useLocalStorage } from './useLocalStorage';

const TASKS_KEY = 'dashboard-tasks';

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(TASKS_KEY, mockTasks);

  const toggleTask = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      );
    },
    [setTasks]
  );

  const addTask = useCallback(
    (title: string, priority: Task['priority'] = 'medium') => {
      if (!title.trim()) return;
      const newTask: Task = {
        id: `task-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        title: title.trim(),
        completed: false,
        priority,
      };
      setTasks((prev) => [...prev, newTask]);
    },
    [setTasks]
  );

  const updateTask = useCallback(
    (id: string, patch: Partial<Omit<Task, 'id'>>) => {
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? { ...task, ...patch } : task))
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    },
    [setTasks]
  );

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return { tasks, toggleTask, addTask, updateTask, deleteTask, completedCount, totalCount };
}
