import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Skill, TimeLog, TimerState } from '../types';
import { format } from 'date-fns';

interface StoreState {
  // Skills
  skills: Skill[];
  addSkill: (name: string, color: string) => void;
  updateSkill: (id: string, updates: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;

  // Time Logs
  logs: TimeLog[];
  addLog: (log: Omit<TimeLog, 'id'>) => void;
  deleteLog: (id: string) => void;
  getLogsByDate: (date: string) => TimeLog[];
  getLogsBySkill: (skillId: string) => TimeLog[];

  // Timer
  timer: TimerState;
  startTimer: (skillId: string, mode: 'stopwatch' | 'pomodoro') => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  stopTimer: () => void;
  updateTimerElapsed: (seconds: number) => void;
  switchPomodoroPhase: () => void;

  // Stats
  getTotalMinutes: () => number;
  getTotalHours: () => number;
  getSkillMinutes: (skillId: string) => number;
  getDailyMinutes: (date: string) => number;

  // Data Export/Import
  exportData: () => string;
  importData: (jsonData: string) => void;
  clearAllData: () => void;
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Initial state
      skills: [],
      logs: [],
      timer: {
        skillId: null,
        mode: 'stopwatch',
        isRunning: false,
        isPaused: false,
        elapsedSeconds: 0,
        pomodoroPhase: 'focus',
        pomodoroCount: 0,
      },

      // Skills actions
      addSkill: (name: string, color: string) => {
        const newSkill: Skill = {
          id: generateId(),
          name,
          color,
          totalMinutes: 0,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          skills: [...state.skills, newSkill],
        }));
      },

      updateSkill: (id: string, updates: Partial<Skill>) => {
        set((state) => ({
          skills: state.skills.map((skill) =>
            skill.id === id ? { ...skill, ...updates } : skill
          ),
        }));
      },

      deleteSkill: (id: string) => {
        set((state) => ({
          skills: state.skills.filter((skill) => skill.id !== id),
          logs: state.logs.filter((log) => log.skillId !== id),
        }));
      },

      // Logs actions
      addLog: (log: Omit<TimeLog, 'id'>) => {
        const newLog: TimeLog = {
          ...log,
          id: generateId(),
        };

        set((state) => {
          // Update skill total minutes
          const skill = state.skills.find((s) => s.id === log.skillId);
          if (skill) {
            return {
              logs: [...state.logs, newLog],
              skills: state.skills.map((s) =>
                s.id === log.skillId
                  ? { ...s, totalMinutes: s.totalMinutes + log.minutes }
                  : s
              ),
            };
          }
          return { logs: [...state.logs, newLog] };
        });
      },

      deleteLog: (id: string) => {
        const log = get().logs.find((l) => l.id === id);
        if (log) {
          set((state) => ({
            logs: state.logs.filter((l) => l.id !== id),
            skills: state.skills.map((s) =>
              s.id === log.skillId
                ? { ...s, totalMinutes: Math.max(0, s.totalMinutes - log.minutes) }
                : s
            ),
          }));
        }
      },

      getLogsByDate: (date: string) => {
        return get().logs.filter((log) => log.date === date);
      },

      getLogsBySkill: (skillId: string) => {
        return get().logs.filter((log) => log.skillId === skillId);
      },

      // Timer actions
      startTimer: (skillId: string, mode: 'stopwatch' | 'pomodoro') => {
        set({
          timer: {
            skillId,
            mode,
            isRunning: true,
            isPaused: false,
            elapsedSeconds: 0,
            pomodoroPhase: 'focus',
            pomodoroCount: 0,
          },
        });
      },

      pauseTimer: () => {
        set((state) => ({
          timer: {
            ...state.timer,
            isPaused: true,
            isRunning: false,
          },
        }));
      },

      resumeTimer: () => {
        set((state) => ({
          timer: {
            ...state.timer,
            isPaused: false,
            isRunning: true,
          },
        }));
      },

      stopTimer: () => {
        const { timer } = get();

        if (timer.skillId && timer.elapsedSeconds > 0) {
          const minutes = Math.floor(timer.elapsedSeconds / 60);

          if (minutes > 0) {
            const today = format(new Date(), 'yyyy-MM-dd');
            get().addLog({
              skillId: timer.skillId,
              date: today,
              minutes,
              startTime: new Date(Date.now() - timer.elapsedSeconds * 1000).toISOString(),
              endTime: new Date().toISOString(),
            });
          }
        }

        set({
          timer: {
            skillId: null,
            mode: 'stopwatch',
            isRunning: false,
            isPaused: false,
            elapsedSeconds: 0,
            pomodoroPhase: 'focus',
            pomodoroCount: 0,
          },
        });
      },

      updateTimerElapsed: (seconds: number) => {
        set((state) => ({
          timer: {
            ...state.timer,
            elapsedSeconds: seconds,
          },
        }));
      },

      switchPomodoroPhase: () => {
        set((state) => {
          const newPhase = state.timer.pomodoroPhase === 'focus' ? 'break' : 'focus';
          const newCount = newPhase === 'focus'
            ? state.timer.pomodoroCount + 1
            : state.timer.pomodoroCount;

          return {
            timer: {
              ...state.timer,
              pomodoroPhase: newPhase,
              pomodoroCount: newCount,
              elapsedSeconds: 0,
            },
          };
        });
      },

      // Stats
      getTotalMinutes: () => {
        return get().skills.reduce((sum, skill) => sum + skill.totalMinutes, 0);
      },

      getTotalHours: () => {
        return get().getTotalMinutes() / 60;
      },

      getSkillMinutes: (skillId: string) => {
        const skill = get().skills.find((s) => s.id === skillId);
        return skill?.totalMinutes || 0;
      },

      getDailyMinutes: (date: string) => {
        return get()
          .logs.filter((log) => log.date === date)
          .reduce((sum, log) => sum + log.minutes, 0);
      },

      // Data Export/Import
      exportData: () => {
        const { skills, logs } = get();
        return JSON.stringify({ skills, logs }, null, 2);
      },

      importData: (jsonData: string) => {
        try {
          const data = JSON.parse(jsonData);
          if (data.skills && data.logs) {
            set({
              skills: data.skills,
              logs: data.logs,
            });
          }
        } catch (error) {
          console.error('Failed to import data:', error);
        }
      },

      clearAllData: () => {
        set({
          skills: [],
          logs: [],
          timer: {
            skillId: null,
            mode: 'stopwatch',
            isRunning: false,
            isPaused: false,
            elapsedSeconds: 0,
            pomodoroPhase: 'focus',
            pomodoroCount: 0,
          },
        });
      },
    }),
    {
      name: 'ten-thousand-storage',
      version: 1,
    }
  )
);
