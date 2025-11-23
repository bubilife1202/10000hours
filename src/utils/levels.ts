import { Level } from '../types';

export const LEVELS: Level[] = [
  { name: 'Novice', minHours: 0, maxHours: 100, color: '#6b7280' },
  { name: 'Apprentice', minHours: 100, maxHours: 1000, color: '#3b82f6' },
  { name: 'Practitioner', minHours: 1000, maxHours: 3000, color: '#8b5cf6' },
  { name: 'Expert', minHours: 3000, maxHours: 5000, color: '#ec4899' },
  { name: 'Master', minHours: 5000, maxHours: 10000, color: '#f59e0b' },
  { name: 'Legend', minHours: 10000, maxHours: Infinity, color: '#10b981' },
];

export const getCurrentLevel = (totalHours: number): Level => {
  return LEVELS.find(
    (level) => totalHours >= level.minHours && totalHours < level.maxHours
  ) || LEVELS[0];
};

export const getProgressPercentage = (totalHours: number): number => {
  return Math.min((totalHours / 10000) * 100, 100);
};

export const getRemainingHours = (totalHours: number): number => {
  return Math.max(10000 - totalHours, 0);
};

export const getNextLevel = (totalHours: number): Level | null => {
  const currentLevel = getCurrentLevel(totalHours);
  const currentIndex = LEVELS.indexOf(currentLevel);
  return currentIndex < LEVELS.length - 1 ? LEVELS[currentIndex + 1] : null;
};

export const getProgressToNextLevel = (totalHours: number): number => {
  const currentLevel = getCurrentLevel(totalHours);
  const nextLevel = getNextLevel(totalHours);

  if (!nextLevel) return 100;

  const levelRange = nextLevel.minHours - currentLevel.minHours;
  const progressInLevel = totalHours - currentLevel.minHours;

  return (progressInLevel / levelRange) * 100;
};
