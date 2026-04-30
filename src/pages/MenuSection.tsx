import { Link, useParams, useNavigate } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import TaskCard from '../components/TaskCard';
import { LogOut, User, Bell, Moon, ShieldCheck } from 'lucide-react';

const SECTION_META: Record<string, { title: string; subtitle: string }> = {
  tasks: { title: 'Tasks', subtitle: 'General study tasks and reminders' },
  classes: { title: 'Classes', subtitle: 'Classwork, attendance, and materials' },
  exams: { title: 'Exams', subtitle: 'Exam preparation and revision plans' },
  vacations: { title: 'Vacations', subtitle: 'Personal breaks and travel planning' },
  xtra: { title: 'Xtra', subtitle: 'Extra personal productivity items' },
  'schedule-setup': { title: 'Schedule Setup', subtitle: 'Build and tune your study schedule' },
  'settings': { title: 'Settings', subtitle: 'App preferences and system configuration' },
};

const MenuSection = () => {
  const { section } = useParams();
  const navigate = useNavigate();
  const { tasks, toggleTask, user } = useApp();
  
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [userEmail, setUserEmail] = useState('');
  
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [notifications, setNotifications] = useState(true);

  // Apply Theme Effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const storedEmail = localStorage.getItem('mit-profile-email');
    const defaultEmail = `${user.name.toLowerCase().replace(/\s+/g, '')}@mit.edu.et`;
    setUserEmail(storedEmail ?? defaultEmail);
  }, [user.name]);

  if (!section || !SECTION_META[section]) {
    return (
      <div className="pb-24 text-center pt-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Section not found</h1>
        <Link to="/menu" className="text-blue-600 font-medium">Back to Menu</Link>
      </div>
    );
  }

  if (section === 'settings') {
    return (
      <div className="pb-24 px-4 pt-4 min-h-screen transition-colors duration-300 dark:bg-slate-950">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-widest text-sky-600 font-bold italic">System</p>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mt-1">Settings</h1>
        </div>

        <div className="space-y-4">
          {/* Profile Summary */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-sky-100 dark:bg-sky-500/20 flex items-center justify-center text-sky-600">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100">{user.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{userEmail}</p>
              </div>
            </div>
            <button onClick={() => navigate('/profile')} className="text-xs font-bold text-sky-600 bg-sky-50 dark:bg-sky-500/10 px-3 py-2 rounded-xl">
              Edit
            </button>
          </div>

          {/* Preferences Group */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Preferences</h3>
            
            {/* Dark Mode Row */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>
                  <Moon className="h-5 w-5" />
                </div>
                <span className="font-bold text-slate-700 dark:text-slate-200">Dark Mode</span>
              </div>
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`w-14 h-7 rounded-full transition-all duration-300 relative flex items-center px-1 ${isDarkMode ? 'bg-sky-500' : 'bg-slate-300'}`}
              >
                <div className={`h-5 w-5 bg-white rounded-full shadow-md transition-all duration-300 transform ${isDarkMode ? 'translate-x-7' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Notifications Row */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${notifications ? 'bg-sky-100 text-sky-600' : 'bg-slate-100 text-slate-500'}`}>
                  <Bell className="h-5 w-5" />
                </div>
                <span className="font-bold text-slate-700 dark:text-slate-200">Notifications</span>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-14 h-7 rounded-full transition-all duration-300 relative flex items-center px-1 ${notifications ? 'bg-sky-500' : 'bg-slate-300'}`}
              >
                <div className={`h-5 w-5 bg-white rounded-full shadow-md transition-all duration-300 transform ${notifications ? 'translate-x-7' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          {/* Security Group */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="font-bold text-slate-700 dark:text-slate-200">Local Encryption</span>
              </div>
              <span className="text-[10px] font-black text-emerald-500 uppercase">Active</span>
            </div>
          </div>

          <button 
            onClick={() => window.alert('Signed out.')}
            className="w-full py-5 rounded-3xl bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-500 font-black flex items-center justify-center gap-3 mt-4 border border-rose-100 dark:border-rose-900/30 active:scale-95 transition-all"
          >
            <LogOut className="h-5 w-5" /> Sign Out from IT
          </button>
        </div>
      </div>
    );
  }

  // --- Task List Logic (Unchanged but fixed dark mode support) ---
  const sectionTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (task.category !== section) return false;
      if (filter === 'pending') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    });
  }, [tasks, filter, section]);

  return (
    <div className="pb-24 px-1 dark:bg-slate-950">
      <div className="mb-5">
        <p className="text-xs uppercase tracking-widest text-sky-600 font-bold italic">Menu Section</p>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mt-1">{SECTION_META[section].title}</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{SECTION_META[section].subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 shadow-sm text-center">
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-widest">Pending</p>
          <p className="text-4xl font-black text-amber-500">
            {tasks.filter((t) => t.category === section && !t.completed).length}
          </p>
        </div>
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 shadow-sm text-center">
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-widest">Completed</p>
          <p className="text-4xl font-black text-emerald-500">
            {tasks.filter((t) => t.category === section && t.completed).length}
          </p>
        </div>
      </div>

      <div className="flex gap-2 mb-6 bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl w-fit">
        {(['all', 'pending', 'completed'] as const).map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`px-5 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
              filter === item ? 'bg-white dark:bg-slate-800 text-sky-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <Link
        to={`/add?category=${section}`}
        className="block w-full text-center bg-sky-600 text-white py-4 rounded-3xl font-bold shadow-lg shadow-sky-100 dark:shadow-none mb-6 active:scale-95 transition-all"
      >
        Add New {SECTION_META[section].title}
      </Link>

      <div className="space-y-3">
        {sectionTasks.length > 0 ? (
          sectionTasks.map((task) => <TaskCard key={task.id} task={task} onToggle={toggleTask} />)
        ) : (
          <div className="rounded-3xl bg-white dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 p-12 text-center text-slate-400 font-medium">
            No items found here.
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuSection;