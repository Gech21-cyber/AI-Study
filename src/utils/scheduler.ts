import { Task, Priority } from '../types';
import { differenceInHours, isPast } from 'date-fns';

const PRIORITY_WEIGHTS: Record<Priority, number> = {
  high: 1.5,
  medium: 1.2,
  low: 1.0,
};

// "AI" scoring function
export function calculateUrgencyScore(task: Task): number {
  if (task.completed) return -1;

  const now = new Date();
  const hoursUntilDeadline = differenceInHours(new Date(task.deadline), now);
  
  // If deadline is passed, it's CRITICAL (or failed), give it max score
  if (hoursUntilDeadline <= 0) return 9999;

  // Base score is inverse of time remaining (closer = higher score)
  // We add 1 to avoid division by zero or huge numbers for <1 hour
  let score = 1000 / (hoursUntilDeadline + 1);

  // Apply priority multiplier
  score *= PRIORITY_WEIGHTS[task.priority];

  // Adjust for duration: 
  // Maybe prefer shorter tasks if urgency is similar (Quick wins)?
  // Or prefer longer tasks to ensure they get done?
  // Let's slightly boost tasks that take longer if they are due soon to avoid "cramming"
  if (task.estimatedDurationMinutes > 120 && hoursUntilDeadline < 48) {
      score *= 1.1; // Boost long tasks due within 2 days
  }

  return score;
}

export function generateSmartSchedule(tasks: Task[]): Task[] {
  // Filter out completed tasks for scheduling (or push them to bottom)
  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  // Sort active tasks by urgency score descending
  activeTasks.sort((a, b) => calculateUrgencyScore(b) - calculateUrgencyScore(a));

  // Return combined list
  return [...activeTasks, ...completedTasks];
}

export function getStats(tasks: Task[]) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const overdue = tasks.filter(t => !t.completed && isPast(new Date(t.deadline))).length;
  
  return { total, completed, pending, overdue };
}
