import CalendarHeatmap from 'react-calendar-heatmap';
import { subDays, format } from 'date-fns';
import { useStore } from '../store/useStore';
import { useState } from 'react';
import 'react-calendar-heatmap/dist/styles.css';

interface TooltipData {
  date: string;
  minutes: number;
  logs: Array<{ skillName: string; minutes: number }>;
}

interface HeatmapValue {
  date: string;
  count: number;
}

export const Heatmap = () => {
  const { logs, skills, getDailyMinutes } = useStore();
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const today = new Date();
  const startDate = subDays(today, 364);

  // Prepare data for heatmap
  const values: HeatmapValue[] = Array.from({ length: 365 }, (_, i) => {
    const date = subDays(today, 364 - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const minutes = getDailyMinutes(dateStr);

    return {
      date: dateStr,
      count: minutes,
    };
  });

  const getColorClass = (value: any): string => {
    if (!value || value.count === 0) return 'color-empty';

    const hours = value.count / 60;

    if (hours >= 4) return 'color-scale-4';
    if (hours >= 2) return 'color-scale-3';
    if (hours >= 1) return 'color-scale-2';
    return 'color-scale-1';
  };

  const handleMouseEnter = (
    event: React.MouseEvent,
    value: any
  ) => {
    if (!value || value.count === 0) return;

    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const dateStr = value.date;

    // Get all logs for this date
    const dateLogs = logs.filter((log) => log.date === dateStr);
    const skillMinutes = dateLogs.reduce((acc, log) => {
      const skill = skills.find((s) => s.id === log.skillId);
      if (!skill) return acc;

      const existing = acc.find((item) => item.skillName === skill.name);
      if (existing) {
        existing.minutes += log.minutes;
      } else {
        acc.push({ skillName: skill.name, minutes: log.minutes });
      }

      return acc;
    }, [] as Array<{ skillName: string; minutes: number }>);

    setTooltip({
      date: dateStr,
      minutes: value.count,
      logs: skillMinutes,
    });

    setTooltipPosition({
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  return (
    <div className="relative w-full">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
        <h2 className="text-xl font-semibold mb-4 text-slate-100">
          Your Mastery Journey
        </h2>

        <div className="overflow-x-auto">
          <CalendarHeatmap
            startDate={startDate}
            endDate={today}
            values={values}
            classForValue={getColorClass}
            showWeekdayLabels
            onMouseOver={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>

        <div className="flex items-center gap-2 mt-4 text-sm text-slate-400">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-sm bg-[#1e293b]"></div>
            <div className="w-3 h-3 rounded-sm bg-[#0e4429]"></div>
            <div className="w-3 h-3 rounded-sm bg-[#006d32]"></div>
            <div className="w-3 h-3 rounded-sm bg-[#26a641]"></div>
            <div className="w-3 h-3 rounded-sm bg-[#39d353]"></div>
          </div>
          <span>More</span>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-xl pointer-events-none transform -translate-x-1/2 -translate-y-full"
          style={{
            left: `${tooltipPosition.x}px`,
            top: `${tooltipPosition.y}px`,
          }}
        >
          <div className="text-sm">
            <div className="font-semibold text-slate-100 mb-1">
              {format(new Date(tooltip.date), 'MMM dd, yyyy')}
            </div>
            <div className="text-slate-300 mb-2">
              Total: {Math.floor(tooltip.minutes / 60)}h {tooltip.minutes % 60}m
            </div>
            {tooltip.logs.length > 0 && (
              <div className="border-t border-slate-700 pt-2 space-y-1">
                {tooltip.logs.map((log, idx) => (
                  <div key={idx} className="text-xs text-slate-400">
                    {log.skillName}: {Math.floor(log.minutes / 60)}h {log.minutes % 60}m
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
