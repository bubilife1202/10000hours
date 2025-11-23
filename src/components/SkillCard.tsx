import { Trash2, TrendingUp } from 'lucide-react';
import { Skill } from '../types';
import { useStore } from '../store/useStore';
import { Timer } from './Timer';
import { getCurrentLevel, getProgressToNextLevel, getNextLevel } from '../utils/levels';

interface SkillCardProps {
  skill: Skill;
}

export const SkillCard = ({ skill }: SkillCardProps) => {
  const { deleteSkill } = useStore();

  const hours = skill.totalMinutes / 60;
  const currentLevel = getCurrentLevel(hours);
  const nextLevel = getNextLevel(hours);
  const progressToNextLevel = getProgressToNextLevel(hours);

  const handleDelete = () => {
    if (window.confirm(`Delete "${skill.name}"? This cannot be undone.`)) {
      deleteSkill(skill.id);
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-5 border border-slate-700 hover:border-slate-600 transition-all">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: skill.color }}
            />
            <h3 className="text-lg font-semibold text-slate-100">{skill.name}</h3>
          </div>

          {/* Stats */}
          <div className="space-y-1">
            <div className="text-2xl font-bold text-primary">
              {Math.floor(hours)}
              <span className="text-sm font-normal text-slate-400 ml-1">
                hours
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: currentLevel.color + '20',
                  color: currentLevel.color,
                }}
              >
                {currentLevel.name}
              </div>
              {nextLevel && (
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {Math.floor(progressToNextLevel)}% to {nextLevel.name}
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={handleDelete}
          className="text-slate-400 hover:text-red-400 transition-colors p-2 hover:bg-slate-700/50 rounded-lg"
          aria-label="Delete skill"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Progress Bar to Next Level */}
      {nextLevel && (
        <div className="mb-4">
          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="h-full transition-all duration-500"
              style={{
                width: `${progressToNextLevel}%`,
                backgroundColor: currentLevel.color,
              }}
            />
          </div>
        </div>
      )}

      {/* Timer Component */}
      <Timer
        skillId={skill.id}
        skillName={skill.name}
        skillColor={skill.color}
      />
    </div>
  );
};
