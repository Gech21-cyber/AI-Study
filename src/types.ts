export type Priority = 'low' | 'medium' | 'high';
export type TaskCategory = 'tasks' | 'classes' | 'exams' | 'vacations' | 'xtra' | 'schedule-setup';

export interface Task {
  id: string;
  title: string;
  subject: string;
  category: TaskCategory;
  deadline: Date;
  priority: Priority;
  estimatedDurationMinutes: number; // How long it takes
  completed: boolean;
  createdAt: Date;
}

export interface UserProfile {
  name: string;
  uid: string;
  department: string;
}
