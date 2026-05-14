import { render, screen, fireEvent } from '@testing-library/react';
import ExerciseItem from '../features/ExerciseItem';

/**
 * @description Тестирует карточку упражнения (ExerciseItem)
 * @case Нормальный рендер полей упражнения
 * @case Крайние случаи (частичные данные)
 * @case Обработка клика "Выполнить"
 */
describe('ExerciseItem', () => {
  test('отображает название и основные статы', () => {
    const exercise = { name: 'Приседания', sets: 3, reps: 10, weight: 20, duration: 5, calories: 50 };
    render(<ExerciseItem exercise={exercise} />);

    expect(screen.getByText('Приседания')).toBeInTheDocument();
    expect(screen.getByText(/3 x 10/i)).toBeInTheDocument();
    expect(screen.getByText(/20 кг/i)).toBeInTheDocument();
    expect(screen.getByText(/5 мин/i)).toBeInTheDocument();
    expect(screen.getByText(/50 ккал/i)).toBeInTheDocument();
  });

  test('не рендерит необязательные статы если их нет', () => {
    const exercise = { name: 'Планка' };
    render(<ExerciseItem exercise={exercise} />);

    expect(screen.getByText('Планка')).toBeInTheDocument();
    expect(screen.queryByText(/ккал/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/кг/i)).not.toBeInTheDocument();
  });

  test('вызывает onComplete с объектом упражнения', () => {
    const onComplete = jest.fn();
    const exercise = { name: 'Отжимания', sets: 2, reps: 12 };
    render(<ExerciseItem exercise={exercise} onComplete={onComplete} isCompleted={false} />);

    fireEvent.click(screen.getByRole('button', { name: /выполнить/i }));
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith(exercise);
  });

  test('меняет текст кнопки если упражнение выполнено', () => {
    const onComplete = jest.fn();
    const exercise = { name: 'Бёрпи', sets: 1, reps: 5 };
    render(<ExerciseItem exercise={exercise} onComplete={onComplete} isCompleted />);

    expect(screen.getByRole('button', { name: /выполнено/i })).toBeInTheDocument();
  });
});

