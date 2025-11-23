import {
  format,
  subDays,
} from 'date-fns';

export const formatDate = (date: Date | string): string => {
  return format(new Date(date), 'yyyy-MM-dd');
};

export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const getLast365Days = (): string[] => {
  const today = new Date();
  const days: string[] = [];

  for (let i = 364; i >= 0; i--) {
    days.push(formatDate(subDays(today, i)));
  }

  return days;
};

export const getWeekDays = (): string[] => {
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
};

export const getMonthLabels = (): { month: string; offset: number }[] => {
  const today = new Date();
  const labels: { month: string; offset: number }[] = [];
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  for (let i = 11; i >= 0; i--) {
    const date = subDays(today, i * 30);
    const monthIndex = date.getMonth();
    labels.push({
      month: months[monthIndex],
      offset: (11 - i) * 30,
    });
  }

  return labels;
};
