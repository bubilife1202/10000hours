import { Play, Pause, Square, Timer as TimerIcon, Coffee } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useTimer } from '../hooks/useTimer';
import { formatTime } from '../utils/date';
import { cn } from '../utils/cn';

interface TimerProps {
  skillId: string;
  skillName: string;
  skillColor: string;
}

export const Timer = ({ skillId }: TimerProps) => {
  const { timer, startTimer, pauseTimer, resumeTimer, stopTimer } = useStore();
  const { getRemainingSeconds } = useTimer();

  const isActiveTimer = timer.skillId === skillId && (timer.isRunning || timer.isPaused);
  const displaySeconds = isActiveTimer ? getRemainingSeconds() : 0;

  const handleStart = (mode: 'stopwatch' | 'pomodoro') => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    startTimer(skillId, mode);
  };

  const handlePause = () => {
    pauseTimer();
  };

  const handleResume = () => {
    resumeTimer();
  };

  const handleStop = () => {
    stopTimer();
  };

  const progressPercentage =
    timer.mode === 'pomodoro' && isActiveTimer
      ? ((timer.elapsedSeconds /
          (timer.pomodoroPhase === 'focus' ? 25 * 60 : 5 * 60)) *
          100)
      : 0;

  return (
    <div className="space-y-3">
      {/* Timer Display */}
      {isActiveTimer && (
        <div className="relative">
          <div
            className={cn(
              'bg-slate-700/50 rounded-lg p-4 border-2 transition-colors',
              timer.pomodoroPhase === 'focus'
                ? 'border-primary'
                : 'border-green-500'
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {timer.pomodoroPhase === 'focus' ? (
                  <TimerIcon className="w-4 h-4" />
                ) : (
                  <Coffee className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">
                  {timer.mode === 'pomodoro'
                    ? timer.pomodoroPhase === 'focus'
                      ? 'Focus Time'
                      : 'Break Time'
                    : 'Training'}
                </span>
              </div>
              {timer.mode === 'pomodoro' && (
                <span className="text-xs text-slate-400">
                  Session {timer.pomodoroCount + 1}
                </span>
              )}
            </div>

            <div className="text-3xl font-bold font-mono text-center mb-2">
              {formatTime(displaySeconds)}
            </div>

            {timer.mode === 'pomodoro' && (
              <div className="w-full bg-slate-600 rounded-full h-1.5 overflow-hidden">
                <div
                  className={cn(
                    'h-full transition-all duration-1000',
                    timer.pomodoroPhase === 'focus'
                      ? 'bg-primary'
                      : 'bg-green-500'
                  )}
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-2">
        {!isActiveTimer ? (
          <>
            <button
              onClick={() => handleStart('stopwatch')}
              className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium transition-colors text-sm"
            >
              <Play className="w-4 h-4" />
              Start
            </button>
            <button
              onClick={() => handleStart('pomodoro')}
              className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-2.5 px-4 rounded-lg font-medium transition-colors text-sm"
            >
              <TimerIcon className="w-4 h-4" />
              Pomodoro
            </button>
          </>
        ) : (
          <>
            {timer.isRunning && !timer.isPaused ? (
              <button
                onClick={handlePause}
                className="flex-1 flex items-center justify-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white py-2.5 px-4 rounded-lg font-medium transition-colors text-sm"
              >
                <Pause className="w-4 h-4" />
                Pause
              </button>
            ) : (
              <button
                onClick={handleResume}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2.5 px-4 rounded-lg font-medium transition-colors text-sm"
              >
                <Play className="w-4 h-4" />
                Resume
              </button>
            )}
            <button
              onClick={handleStop}
              className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2.5 px-4 rounded-lg font-medium transition-colors text-sm"
            >
              <Square className="w-4 h-4" />
              Stop
            </button>
          </>
        )}
      </div>
    </div>
  );
};
