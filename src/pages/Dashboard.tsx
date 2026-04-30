import { useApp } from '../context/AppContext';
import TaskCard from '../components/TaskCard';
import { Link } from 'react-router-dom';
import { Calendar as CalendarIcon, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const { tasks, user, toggleTask, schedule } = useApp();

  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;
  
  // Get top priority task
  const nextTask = schedule.find(t => !t.completed);

  return (
    <div className="pb-24">
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Hello, {user.name.split(' ')[0]}!</h1>
        <p className="text-gray-500">Let's see what needs to be done today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-xl shadow-sm border border-blue-100 flex flex-col items-center justify-center">
          <div className="text-3xl font-bold text-blue-600 mb-1">{pendingCount}</div>
          <div className="text-xs text-blue-400 font-medium uppercase tracking-wide">Pending Tasks</div>
        </div>
        <div className="bg-green-50 p-4 rounded-xl shadow-sm border border-green-100 flex flex-col items-center justify-center">
          <div className="text-3xl font-bold text-green-600 mb-1">{completedCount}</div>
          <div className="text-xs text-green-400 font-medium uppercase tracking-wide">Completed</div>
        </div>
      </div>

      {/* Priority Task */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Top Priority
          </h2>
        </div>
        
        {nextTask ? (
          <div className="transform scale-105 transition-transform origin-center">
            <TaskCard task={nextTask} onToggle={toggleTask} showScore />
          </div>
        ) : (
          <div className="bg-gray-50 p-6 rounded-xl text-center border border-dashed border-gray-300">
            <p className="text-gray-500">No pending tasks! Great job.</p>
            <Link to="/add" className="text-blue-600 font-medium mt-2 inline-block">Add a new task</Link>
          </div>
        )}
      </div>

      {/* Today's Schedule Preview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-blue-500" />
            Up Next
          </h2>
          <Link to="/menu" className="text-sm text-blue-600 hover:underline">Open Menu</Link>
        </div>
        
        <div className="space-y-3">
          {schedule.filter(t => !t.completed && t.id !== nextTask?.id).slice(0, 3).map(task => (
            <TaskCard key={task.id} task={task} onToggle={toggleTask} />
          ))}
          {schedule.filter(t => !t.completed).length === 0 && (
             <p className="text-center text-gray-400 text-sm py-4">Your schedule is clear.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
