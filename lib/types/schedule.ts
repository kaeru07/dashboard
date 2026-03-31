export interface ScheduleItem {
  id: string;
  title: string;
  startTime: string;  // "HH:MM"
  endTime?: string;
  location?: string;
  isAllDay?: boolean;
  color?: string;     // tailwind color key
}
