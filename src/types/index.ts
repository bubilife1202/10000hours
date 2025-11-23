export interface Skill {
  id: string;
  name: string;
  color: string;
  totalMinutes: number;
  createdAt: string;
}

export interface TimeLog {
  id: string;
  skillId: string;
  date: string; // YYYY-MM-DD format
  minutes: number;
  startTime?: string;
  endTime?: string;
}

export interface TimerState {
  skillId: string | null;
  mode: 'stopwatch' | 'pomodoro';
  isRunning: boolean;
  isPaused: boolean;
  elapsedSeconds: number;
  pomodoroPhase: 'focus' | 'break';
  pomodoroCount: number;
}

export interface DayData {
  date: string;
  count: number; // minutes
}

export interface Level {
  name: string;
  minHours: number;
  maxHours: number;
  color: string;
}
