import { differenceInCalendarDays, format, isAfter, isBefore, startOfWeek, endOfWeek } from 'date-fns';

export function daysUntilDue(dueDate: string): number {
  return differenceInCalendarDays(new Date(dueDate), new Date());
}

export function isOverdue(dueDate: string, status: string): boolean {
  if (status === 'completed' || status === 'approved') return false;
  return isBefore(new Date(dueDate), new Date());
}

export function isDueSoon(dueDate: string, status: string, thresholdDays = 3): boolean {
  if (status === 'completed' || status === 'approved') return false;
  const days = daysUntilDue(dueDate);
  return days >= 0 && days <= thresholdDays;
}

export function isCompletedThisWeek(completedAt: string | undefined): boolean {
  if (!completedAt) return false;
  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(now, { weekStartsOn: 1 });
  const date = new Date(completedAt);
  return isAfter(date, weekStart) && isBefore(date, weekEnd);
}

export function formatDate(dateStr: string): string {
  return format(new Date(dateStr), 'MMM d, yyyy');
}

export function formatDateShort(dateStr: string): string {
  return format(new Date(dateStr), 'MMM d');
}

export function dueDateLabel(dueDate: string, status: string): string {
  if (status === 'completed' || status === 'approved') return formatDateShort(dueDate);
  const days = daysUntilDue(dueDate);
  if (days < 0) return `${Math.abs(days)}d overdue`;
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  if (days <= 7) return `${days}d left`;
  return formatDateShort(dueDate);
}
