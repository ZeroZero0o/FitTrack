import { calculateCalories, formatWorkoutTime } from '../workoutUtils';

/**
 * @description Unit-тесты утилит фитнес-трекера
 * @case Нормальные значения
 * @case Крайние значения и пустые данные
 * @case Ошибочные входные данные
 */
describe('workoutUtils', () => {
  describe('calculateCalories', () => {
    test('корректно суммирует калории упражнений', () => {
      const exercises = [
        { name: 'A', calories: 10 },
        { name: 'B', calories: 25 },
        { name: 'C', calories: 0 },
      ];

      expect(calculateCalories(exercises)).toBe(35);
    });

    test('обрабатывает крайние случаи (пустой массив, отсутствующие/нечисловые значения)', () => {
      expect(calculateCalories([])).toBe(0);
      expect(calculateCalories([{ calories: '12' }, {}, null, { calories: -5 }])).toBe(12);
    });

    test('не падает на некорректном типе входа', () => {
      expect(calculateCalories(null)).toBe(0);
      expect(calculateCalories('oops')).toBe(0);
    });
  });

  describe('formatWorkoutTime', () => {
    test('форматирует нормальный случай (мм:сс)', () => {
      expect(formatWorkoutTime(0)).toBe('00:00');
      expect(formatWorkoutTime(5)).toBe('00:05');
      expect(formatWorkoutTime(65)).toBe('01:05');
    });

    test('форматирует случай больше часа (чч:мм:сс)', () => {
      expect(formatWorkoutTime(3600)).toBe('01:00:00');
      expect(formatWorkoutTime(3661)).toBe('01:01:01');
    });

    test('обрабатывает ошибки и крайние случаи', () => {
      expect(formatWorkoutTime(-1)).toBe('00:00');
      expect(formatWorkoutTime('bad')).toBe('00:00');
    });
  });
});

