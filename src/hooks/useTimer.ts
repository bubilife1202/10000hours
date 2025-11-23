import { useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';

const POMODORO_FOCUS_DURATION = 25 * 60; // 25 minutes in seconds
const POMODORO_BREAK_DURATION = 5 * 60; // 5 minutes in seconds

export const useTimer = () => {
  const { timer, updateTimerElapsed, switchPomodoroPhase } = useStore();
  const intervalRef = useRef<number | null>(null);
  const notificationSentRef = useRef(false);

  useEffect(() => {
    if (timer.isRunning && !timer.isPaused) {
      intervalRef.current = window.setInterval(() => {
        const newElapsed = timer.elapsedSeconds + 1;

        if (timer.mode === 'pomodoro') {
          const targetDuration =
            timer.pomodoroPhase === 'focus'
              ? POMODORO_FOCUS_DURATION
              : POMODORO_BREAK_DURATION;

          if (newElapsed >= targetDuration) {
            // Play notification sound or show notification
            if (!notificationSentRef.current) {
              notifyPhaseComplete();
              notificationSentRef.current = true;
            }

            switchPomodoroPhase();
            notificationSentRef.current = false;
            return;
          }
        }

        updateTimerElapsed(newElapsed);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timer.isRunning, timer.isPaused, timer.elapsedSeconds, timer.mode, timer.pomodoroPhase, updateTimerElapsed, switchPomodoroPhase]);

  const notifyPhaseComplete = () => {
    const message =
      timer.pomodoroPhase === 'focus'
        ? 'Focus session complete! Time for a break.'
        : 'Break complete! Ready to focus again?';

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Ten Thousand', { body: message });
    }

    // Audio notification (optional)
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUKvo77RgGwU7k9n0yH4yBSh+zPLaizsKGGS56+mmUhQMRp/h8bllHAU2jdXzzn8yBSl+zPDbjTsLGGS56+mnUxYORqDi8bllHQU3jdX0z4AzBSp/zfDbjTwMGGS56+mnVBgPRqDi8rxkHAU3jdX0z4AzBSp/zfDcjTwMGGS56+mnVBgPR6Hi8rxkHQU3jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkPR6Hi8rxkHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8bxlHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8bxlHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8bxlHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8rxlHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8rxlHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8rxlHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8rxlHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8rxlHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8rxlHQU4jdX1z4AzBSp/zfDcjTwMGGS56+mnVRkQSKHi8rxlHQU4jdX1z4A=');
    audio.play().catch(() => {
      // Ignore audio play errors
    });
  };

  return {
    timer,
    getRemainingSeconds: () => {
      if (timer.mode === 'pomodoro') {
        const targetDuration =
          timer.pomodoroPhase === 'focus'
            ? POMODORO_FOCUS_DURATION
            : POMODORO_BREAK_DURATION;
        return Math.max(0, targetDuration - timer.elapsedSeconds);
      }
      return timer.elapsedSeconds;
    },
  };
};
