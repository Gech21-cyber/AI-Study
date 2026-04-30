import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task, UserProfile } from '../types';
import { generateSmartSchedule } from '../utils/scheduler';

interface AppContextType {
  tasks: Task[];
  user: UserProfile;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  schedule: Task[]; // The sorted/prioritized list
  setUser: (user: UserProfile) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial Dummy Data
const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Research Proposal Draft',
    subject: 'Research Methods',
    category: 'tasks',
    deadline: new Date(new Date().setDate(new Date().getDate() + 2)), // Due in 2 days
    priority: 'high',
    estimatedDurationMinutes: 120,
    completed: false,
    createdAt: new Date(),
  },
  {
    id: '2',
    title: 'Mobile App UI Design',
    subject: 'Mobile Dev',
    category: 'classes',
    deadline: new Date(new Date().setDate(new Date().getDate() + 5)), // Due in 5 days
    priority: 'medium',
    estimatedDurationMinutes: 180,
    completed: false,
    createdAt: new Date(),
  },
  {
    id: '3',
    title: 'Data Structures Quiz',
    subject: 'Computer Science',
    category: 'exams',
    deadline: new Date(new Date().setDate(new Date().getDate() + 1)), // Due tomorrow
    priority: 'high',
    estimatedDurationMinutes: 60,
    completed: false,
    createdAt: new Date(),
  }
];

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [schedule, setSchedule] = useState<Task[]>([]);
  const [user, setUser] = useState<UserProfile>({
    name: 'Goitom Gebremeskel',
    uid: 'MIT/UR/058/12',
    department: 'Information Technology'
  });

  // Whenever tasks change, recalculate the AI schedule
  useEffect(() => {
    setSchedule(generateSmartSchedule(tasks));
  }, [tasks]);

  const addTask = (newTask: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const task: Task = {
      ...newTask,
      id: Math.random().toString(36).substr(2, 9),
      completed: false,
      createdAt: new Date(),
    };
    setTasks((prev) => [...prev, task]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => 
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider value={{ tasks, user, addTask, toggleTask, deleteTask, schedule, setUser }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
