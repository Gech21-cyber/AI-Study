import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { cn } from '../utils/cn';

const FocusTimer = () => {
  const [time, setTime] = useState(25 * 60); // 25 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<'focus' | 'break'>('focus');
  const [cycles, setCycles] = useState(0);

  const phases = {
    focus: { time: 25 * 60, label: 'Focus Time', color: 'bg-blue-500' },
    break: { time: 5 * 60, label: 'Break Time', color: 'bg-green-500' },
    longBreak: { time: 15 * 60, label: 'Long Break', color: 'bg-purple-500' }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setTime(prevTime => {
          if (prevTime <= 1) {
            handlePhaseChange();
            return phases[currentPhase].time;
          }
          return prevTime - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, currentPhase]);

  const handlePhaseChange = () => {
    if (currentPhase === 'focus') {
      const newCycles = cycles + 1;
      setCycles(newCycles);
      if (newCycles % 4 === 0) {
        setCurrentPhase('break');
        setTime(phases.longBreak.time);
      } else {
        setCurrentPhase('break');
        setTime(phases.break.time);
      }
    } else {
      setCurrentPhase('focus');
      setTime(phases.focus.time);
    }
    setIsActive(false);
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTime(phases.focus.time);
    setCurrentPhase('focus');
    setCycles(0);
  };

  const skipPhase = () => {
    handlePhaseChange();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentPhaseConfig = currentPhase === 'focus' ? phases.focus : 
                          (cycles % 4 === 0 && currentPhase === 'break') ? phases.longBreak : phases.break;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">Focus Timer</h1>
        
        <div className="text-center mb-8">
          <div 
            className={cn(
              "w-64 h-64 mx-auto rounded-full flex items-center justify-center text-6xl font-bold text-white shadow-lg",
              currentPhaseConfig.color
            )}
          >
            {formatTime(time)}
          </div>
          <p className="text-xl font-semibold mt-4">{currentPhaseConfig.label}</p>
          <p className="text-gray-600 mt-2">Cycle {cycles + 1}/4</p>
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={toggleTimer}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg"
          >
            {isActive ? <Pause size={24} /> : <Play size={24} />}
          </button>
          <button
            onClick={resetTimer}
            className="bg-gray-600 hover:bg-gray-700 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg"
          >
            <RotateCcw size={24} />
          </button>
          <button
            onClick={skipPhase}
            className="bg-purple-600 hover:bg-purple-700 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-4">
          <h2 className="text-lg font-semibold mb-2">Pomodoro Technique</h2>
          <p className="text-gray-600 text-sm">
            The Pomodoro Technique is a time management method that uses a timer to break work into intervals, traditionally 25 minutes in length, separated by short breaks. After four Pomodoros, take a longer break.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FocusTimer;