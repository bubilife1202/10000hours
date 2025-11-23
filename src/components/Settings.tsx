import { useState } from 'react';
import { Download, Upload, Trash2, X, AlertTriangle } from 'lucide-react';
import { useStore } from '../store/useStore';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Settings = ({ isOpen, onClose }: SettingsProps) => {
  const { exportData, importData, clearAllData } = useStore();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ten-thousand-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = event.target?.result as string;
            importData(data);
            alert('Data imported successfully!');
            onClose();
          } catch (error) {
            alert('Failed to import data. Please check the file format.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleClear = () => {
    clearAllData();
    setShowClearConfirm(false);
    onClose();
    alert('All data has been cleared.');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-slate-800 rounded-xl p-6 max-w-md w-full border border-slate-700 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-100">Settings</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-100 transition-colors p-1 hover:bg-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {/* Export Data */}
          <button
            onClick={handleExport}
            className="w-full flex items-center gap-3 bg-slate-700 hover:bg-slate-600 text-slate-100 p-4 rounded-lg transition-colors"
          >
            <Download className="w-5 h-5 text-green-400" />
            <div className="text-left">
              <div className="font-medium">Export Data</div>
              <div className="text-sm text-slate-400">
                Download backup as JSON file
              </div>
            </div>
          </button>

          {/* Import Data */}
          <button
            onClick={handleImport}
            className="w-full flex items-center gap-3 bg-slate-700 hover:bg-slate-600 text-slate-100 p-4 rounded-lg transition-colors"
          >
            <Upload className="w-5 h-5 text-blue-400" />
            <div className="text-left">
              <div className="font-medium">Import Data</div>
              <div className="text-sm text-slate-400">
                Restore from backup file
              </div>
            </div>
          </button>

          {/* Clear All Data */}
          {!showClearConfirm ? (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="w-full flex items-center gap-3 bg-slate-700 hover:bg-red-900/50 text-slate-100 p-4 rounded-lg transition-colors"
            >
              <Trash2 className="w-5 h-5 text-red-400" />
              <div className="text-left">
                <div className="font-medium">Clear All Data</div>
                <div className="text-sm text-slate-400">
                  Delete all skills and logs
                </div>
              </div>
            </button>
          ) : (
            <div className="bg-red-900/20 border-2 border-red-500 rounded-lg p-4">
              <div className="flex items-start gap-3 mb-3">
                <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-red-400 mb-1">
                    Are you absolutely sure?
                  </div>
                  <div className="text-sm text-slate-300">
                    This will permanently delete all your skills, logs, and progress.
                    This action cannot be undone.
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-100 py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleClear}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Delete Everything
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mt-6 pt-6 border-t border-slate-700">
          <div className="text-xs text-slate-400 text-center">
            <p className="mb-1">Ten Thousand v1.0.0</p>
            <p>All data is stored locally in your browser</p>
          </div>
        </div>
      </div>
    </div>
  );
};
