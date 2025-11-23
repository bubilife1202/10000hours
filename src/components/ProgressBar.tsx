import { Trophy } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getCurrentLevel, getProgressPercentage, getRemainingHours } from '../utils/levels';

export const ProgressBar = () => {
  const { getTotalHours } = useStore();
  const totalHours = getTotalHours();
  const currentLevel = getCurrentLevel(totalHours);
  const progressPercentage = getProgressPercentage(totalHours);
  const remainingHours = getRemainingHours(totalHours);

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 shadow-xl">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 mb-1">
            Journey to 10,000 Hours
          </h2>
          <p className="text-slate-400 text-sm">
            {totalHours >= 10000
              ? 'You are a Legend! 🎉'
              : `${remainingHours.toFixed(0)} hours remaining`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Trophy
            className="w-8 h-8"
            style={{ color: currentLevel.color }}
          />
        </div>
      </div>

      {/* Main Progress Bar */}
      <div className="space-y-2">
        <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden shadow-inner">
          <div
            className="h-full transition-all duration-1000 ease-out bg-gradient-to-r from-primary to-purple-500 relative"
            style={{ width: `${progressPercentage}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse" />
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span
              className="px-3 py-1 rounded-full font-semibold text-sm"
              style={{
                backgroundColor: currentLevel.color + '30',
                color: currentLevel.color,
              }}
            >
              {currentLevel.name}
            </span>
          </div>
          <div className="text-slate-300 font-bold">
            {totalHours.toFixed(1)} / 10,000 hrs
          </div>
        </div>

        <div className="text-center text-lg font-bold text-primary">
          {progressPercentage.toFixed(2)}%
        </div>
      </div>

      {/* Level Milestones */}
      <div className="mt-4 pt-4 border-t border-slate-700">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
          {[
            { name: 'Novice', hours: 0, color: '#6b7280' },
            { name: 'Apprentice', hours: 100, color: '#3b82f6' },
            { name: 'Practitioner', hours: 1000, color: '#8b5cf6' },
            { name: 'Expert', hours: 3000, color: '#ec4899' },
            { name: 'Master', hours: 5000, color: '#f59e0b' },
            { name: 'Legend', hours: 10000, color: '#10b981' },
          ].map((level) => (
            <div
              key={level.name}
              className={`flex items-center gap-2 p-2 rounded-lg ${
                totalHours >= level.hours
                  ? 'bg-slate-700/50'
                  : 'bg-slate-800/30 opacity-50'
              }`}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: level.color }}
              />
              <div>
                <div className="font-medium" style={{ color: level.color }}>
                  {level.name}
                </div>
                <div className="text-slate-500 text-xs">{level.hours}h</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
