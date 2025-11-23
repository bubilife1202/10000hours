import { Target, Plus } from 'lucide-react';

interface EmptyStateProps {
  onAddSkill: () => void;
}

export const EmptyState = ({ onAddSkill }: EmptyStateProps) => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center max-w-md px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-800 rounded-full mb-6">
          <Target className="w-10 h-10 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-slate-100 mb-3">
          Start Your Mastery Journey
        </h2>

        <p className="text-slate-400 mb-6">
          The path to mastery begins with a single step. Add your first skill and
          start tracking your way to 10,000 hours of deliberate practice.
        </p>

        <button
          onClick={onAddSkill}
          className="inline-flex items-center gap-2 bg-primary hover:bg-blue-600 text-white py-3 px-6 rounded-lg font-medium transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Your First Skill
        </button>

        <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
          <p className="text-sm text-slate-400 italic">
            "The expert in anything was once a beginner."
          </p>
        </div>
      </div>
    </div>
  );
};
