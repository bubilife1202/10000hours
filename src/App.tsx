import { useState } from 'react';
import { Plus, Settings as SettingsIcon, Github } from 'lucide-react';
import { useStore } from './store/useStore';
import { ProgressBar } from './components/ProgressBar';
import { Heatmap } from './components/Heatmap';
import { SkillCard } from './components/SkillCard';
import { AddSkillModal } from './components/AddSkillModal';
import { Settings } from './components/Settings';
import { EmptyState } from './components/EmptyState';

function App() {
  const { skills } = useStore();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center font-bold text-white text-lg">
                10K
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">
                  Ten Thousand
                </h1>
                <p className="text-xs text-slate-400">Mastery Tracker</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="Settings"
              >
                <SettingsIcon className="w-5 h-5" />
              </button>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Progress Bar */}
          <ProgressBar />

          {/* Heatmap */}
          <Heatmap />

          {/* Skills Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-100">Your Skills</h2>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add Skill
              </button>
            </div>

            {skills.length === 0 ? (
              <EmptyState onAddSkill={() => setIsAddModalOpen(true)} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill) => (
                  <SkillCard key={skill.id} skill={skill} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-slate-400">
            <p className="mb-1">
              Built with passion for deliberate practice and continuous improvement
            </p>
            <p>
              Inspired by Malcolm Gladwell's{' '}
              <span className="text-primary font-medium">10,000-Hour Rule</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AddSkillModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
      <Settings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

export default App;
