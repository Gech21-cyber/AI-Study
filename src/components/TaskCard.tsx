import React from 'react';
import { Task } from '../types';
import { Clock, CheckCircle2, Circle } from 'lucide-react';
import { format, differenceInHours } from 'date-fns';
import { calculateUrgencyScore } from '../utils/scheduler';

const CATEGORY_LABELS: Record<Task['category'], string> = {
  tasks: 'Tasks',
  classes: 'Classes',
  exams: 'Exams',
  vacations: 'Vacations',
  xtra: 'Xtra',
  'schedule-setup': 'Setup',
};

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  showScore?: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, showScore = false }) => {
  const urgency = calculateUrgencyScore(task);
  const isUrgent = urgency > 500;
  const hoursLeft = differenceInHours(new Date(task.deadline), new Date());

  return (
    <div className={`p-4 mb-3 rounded-xl shadow-sm border transition-all ${
      task.completed 
        ? 'bg-gray-50 border-gray-200 opacity-75' 
        : isUrgent 
          ? 'bg-red-50 border-red-200' 
          : 'bg-white border-gray-100'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              task.priority === 'high' ? 'bg-red-100 text-red-700' :
              task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              {task.priority.toUpperCase()}
            </span>
            <span className="text-xs text-gray-500">{task.subject}</span>
            <span className="text-xs text-gray-400">• {CATEGORY_LABELS[task.category]}</span>
          </div>
          
          <h3 className={`font-semibold text-lg ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
            {task.title}
          </h3>
          
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
            <div className={`flex items-center gap-1 ${hoursLeft < 24 && !task.completed ? 'text-red-600 font-medium' : ''}`}>
              <Clock className="w-4 h-4" />
              {format(new Date(task.deadline), 'MMM d, h:mm a')}
            </div>
            <div className="flex items-center gap-1">
              <span>{task.estimatedDurationMinutes} min</span>
            </div>
          </div>
          
          {showScore && !task.completed && (
            <div className="mt-2 text-xs text-gray-400">
              AI Priority Score: {urgency.toFixed(1)}
            </div>
          )}
        </div>

        <button 
          onClick={() => onToggle(task.id)}
          className={`p-2 rounded-full transition-colors ${
            task.completed ? 'text-green-500 hover:text-green-600' : 'text-gray-300 hover:text-blue-500'
          }`}
        >
          {task.completed ? <CheckCircle2 className="w-8 h-8" /> : <Circle className="w-8 h-8" />}
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
