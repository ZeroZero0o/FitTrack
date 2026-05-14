export function calculateCalories(exercises) {
  if (!Array.isArray(exercises)) return 0;

  return exercises.reduce((sum, ex) => {
    if (!ex || typeof ex !== 'object') return sum;
    const value = Number(ex.calories);
    return Number.isFinite(value) && value > 0 ? sum + value : sum;
  }, 0);
}

export function formatWorkoutTime(totalSeconds) {
  const secondsNum = Number(totalSeconds);
  if (!Number.isFinite(secondsNum) || secondsNum < 0) return '00:00';

  const whole = Math.floor(secondsNum);
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const seconds = whole % 60;

  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

