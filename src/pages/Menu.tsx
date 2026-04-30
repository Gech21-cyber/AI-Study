import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpenText,
  CalendarSync,
  ClipboardList,
  Hourglass,
  Settings,
  Sparkles,
  Timer,
  WandSparkles,
  Palmtree,
  Hand,
} from 'lucide-react';

type MenuItem = {
  id: string;
  label: string;
  icon: ReactNode;
  path?: string;
  disabled?: boolean;
};

const menuItems: MenuItem[] = [
  { id: 'tasks', label: 'Tasks', icon: <ClipboardList className="h-9 w-9" />, path: '/menu/tasks' },
  { id: 'classes', label: 'Classes', icon: <BookOpenText className="h-9 w-9" />, path: '/menu/classes' },
  { id: 'exams', label: 'Exams', icon: <Hand className="h-9 w-9" />, path: '/menu/exams' },
  { id: 'vacations', label: 'Vacations', icon: <Palmtree className="h-9 w-9" />, path: '/menu/vacations' },
  { id: 'xtra', label: 'Xtra', icon: <Sparkles className="h-9 w-9" />, path: '/menu/xtra' },
  { id: 'focus', label: 'Focus Timer', icon: <Timer className="h-9 w-9" />, disabled: true },
  { id: 'scan', label: 'AI Schedule Scan', icon: <WandSparkles className="h-9 w-9" />, disabled: true },
  { id: 'sync', label: 'Calendar Sync', icon: <CalendarSync className="h-9 w-9" />, disabled: true },
  { id: 'settings', label: 'Settings', icon: <Settings className="h-9 w-9" />, path: '/menu/settings' },
  { id: 'schedule-setup', label: 'Schedule Setup', icon: <Hourglass className="h-9 w-9" />, path: '/menu/schedule-setup' },
];

const Menu = () => {
  return (
    <div className="pb-24">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">Menu</h1>

      <div className="grid grid-cols-3 gap-4">
        {menuItems.map((item) => {
          const card = (
            <div className="h-36 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-2 text-gray-700 active:bg-slate-50 transition-all active:scale-95">
              <div className="text-sky-500">{item.icon}</div>
              <p className="text-base font-medium text-center leading-tight px-2">{item.label}</p>
            </div>
          );

          if (item.path) {
            return (
              <Link key={item.id} to={item.path}>
                {card}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              className="opacity-80 grayscale cursor-not-allowed"
              onClick={() => window.alert(`${item.label} is coming in the next version.`)}
              disabled={item.disabled}
            >
              {card}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Menu;