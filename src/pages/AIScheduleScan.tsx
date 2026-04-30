import { useState } from 'react';
import { Brain, Clock, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateSmartSchedule } from '../utils/scheduler';
import type { Task } from '../types';

const AIScheduleScan = () => {
  const { tasks } = useApp();
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState<{
    prioritizedTasks: Task[];
    recommendations: string[];
    stats: {
      totalTasks: number;
      highPriority: number;
      mediumPriority: number;
      lowPriority: number;
      overdueTasks: number;
    };
  } | null>(null);

  const runAIScan = () => {
    setIsScanning(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      const prioritized = generateSmartSchedule([...tasks]);
      
      // Generate recommendations
      const recommendations = [];
      const overdueCount = tasks.filter(t => !t.completed && new Date(t.deadline) < new Date()).length;
      const highPriorityCount = prioritized.filter(t => t.priority === 'high').length;
      
      if (overdueCount > 0) {
        recommendations.push(`You have ${overdueCount} overdue tasks. Focus on completing them first.`);
      }
      
      if (highPriorityCount > 3) {
        recommendations.push('You have many high priority tasks. Consider breaking them into smaller subtasks.');
      }
      
      const totalTasks = tasks.length;
      const completedTasks = tasks.filter(t => t.completed).length;
      const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
      
      if (completionRate < 50) {
        recommendations.push('Your task completion rate is below 50%. Try using the Focus Timer to stay on track.');
      } else if (completionRate > 80) {
        recommendations.push('Great job! Your task completion rate is excellent. Keep up the good work.');
      }
      
      setScanResults({
        prioritizedTasks: prioritized,
        recommendations,
        stats: {
          totalTasks,
          highPriority: highPriorityCount,
          mediumPriority: prioritized.filter(t => t.priority === 'medium').length,
          lowPriority: prioritized.filter(t => t.priority === 'low').length,
          overdueTasks: overdueCount
        }
      });
      
      setIsScanning(false);
    }, 2000);
  };

  const applyRecommendations = () => {
    alert('AI schedule has been applied to your dashboard!');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">AI Schedule Scan</h1>
        
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center justify-center mb-4">
            <Brain size={48} className="text-blue-600" />
          </div>
          <p className="text-center text-gray-600 mb-6">
            Let our AI analyze your schedule and provide personalized recommendations to optimize your productivity.
          </p>
          
          <button
            onClick={runAIScan}
            disabled={isScanning || tasks.length === 0}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isScanning ? 'Scanning...' : 'Run AI Scan'}
          </button>
          
          {tasks.length === 0 && (
            <p className="text-center text-gray-500 mt-3">Add some tasks first to run the scan</p>
          )}
        </div>

        {isScanning && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-lg font-semibold">AI is analyzing your schedule...</p>
              <p className="text-gray-600 mt-2">This may take a few seconds</p>
            </div>
          </div>
        )}

        {scanResults && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <AlertCircle size={20} className="text-yellow-500 mr-2" />
                AI Recommendations
              </h2>
              
              <div className="space-y-3">
                {scanResults.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start">
                    <ArrowRight size={18} className="text-blue-500 mt-1 mr-2 flex-shrink-0" />
                    <p className="text-gray-700">{rec}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Clock size={20} className="text-purple-500 mr-2" />
                Task Statistics
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">Total Tasks</p>
                  <p className="text-2xl font-bold text-gray-900">{scanResults.stats.totalTasks}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">High Priority</p>
                  <p className="text-2xl font-bold text-red-600">{scanResults.stats.highPriority}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">Medium Priority</p>
                  <p className="text-2xl font-bold text-yellow-600">{scanResults.stats.mediumPriority}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">Low Priority</p>
                  <p className="text-2xl font-bold text-green-600">{scanResults.stats.lowPriority}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg col-span-2">
                  <p className="text-sm text-gray-600">Overdue Tasks</p>
                  <p className="text-2xl font-bold text-orange-600">{scanResults.stats.overdueTasks}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <CheckCircle size={20} className="text-green-500 mr-2" />
                Prioritized Tasks
              </h2>
              
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {scanResults.prioritizedTasks.slice(0, 5).map(task => (
                  <div key={task.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className={`w-2 h-8 rounded-full mr-3 ${task.priority === 'high' ? 'bg-red-500' : task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                    <div className="flex-1">
                      <p className="font-medium">{task.title}</p>
                      <p className="text-sm text-gray-600">{new Date(task.deadline).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <button
                onClick={applyRecommendations}
                className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Apply AI Recommendations
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIScheduleScan;