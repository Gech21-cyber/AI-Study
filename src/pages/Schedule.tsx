import { useApp } from '../context/AppContext';
import TaskCard from '../components/TaskCard';
import { isToday, isTomorrow, isAfter, isBefore, addDays } from 'date-fns';

const Schedule = () => {
  const { schedule, toggleTask } = useApp();

  const todayTasks = schedule.filter(t => isToday(new Date(t.deadline)) && !t.completed);
  const tomorrowTasks = schedule.filter(t => isTomorrow(new Date(t.deadline)) && !t.completed);
  const laterTasks = schedule.filter(t => isAfter(new Date(t.deadline), addDays(new Date(), 1)) && !t.completed);
  const overdueTasks = schedule.filter(t => isBefore(new Date(t.deadline), new Date()) && !isToday(new Date(t.deadline)) && !t.completed);

  return (
    <div className="pb-24">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Schedule</h1>

      {overdueTasks.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-red-600 mb-2">Overdue</h2>
          <div className="space-y-2">
            {overdueTasks.map(t => <TaskCard key={t.id} task={t} onToggle={toggleTask} showScore />)}
          </div>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Today</h2>
        <div className="space-y-2">
          {todayTasks.length > 0 ? (
            todayTasks.map(t => <TaskCard key={t.id} task={t} onToggle={toggleTask} showScore />)
          ) : (
            <p className="text-gray-400 text-sm italic">Nothing due today.</p>
          )}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Tomorrow</h2>
        <div className="space-y-2">
          {tomorrowTasks.length > 0 ? (
            tomorrowTasks.map(t => <TaskCard key={t.id} task={t} onToggle={toggleTask} />)
          ) : (
            <p className="text-gray-400 text-sm italic">Nothing due tomorrow.</p>
          )}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Later</h2>
        <div className="space-y-2">
          {laterTasks.length > 0 ? (
            laterTasks.map(t => <TaskCard key={t.id} task={t} onToggle={toggleTask} />)
          ) : (
            <p className="text-gray-400 text-sm italic">Nothing upcoming.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
