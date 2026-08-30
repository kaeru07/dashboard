export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority?: 'high' | 'medium' | 'low';
  dueTime?: string;
  // Gantt fields
  startDate?: string;  // 'YYYY-MM-DD'
  dueDate?: string;    // 'YYYY-MM-DD'
  progress?: number;   // 0–100
  project?: string;
}
