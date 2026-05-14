import { render, screen, fireEvent } from '@testing-library/react';
import WorkoutCard from '../features/WorkoutCard';

/**
 * @description Тестирует композитный компонент карточки тренировки
 * @case Нормальный рендер данных тренировки
 * @case Прогресс выполнения упражнений
 * @case Колбэки выбора/повтора
 */
describe('WorkoutCard', () => {
  const workout = {
    id: 1,
    title: 'Тест тренировка',
    type: 'cardio',
    duration: 25,
    difficulty: 'easy',
    calories: 200,
    exercises: [{ name: 'A' }, { name: 'B' }],
    image: 'test.jpg',
  };

  test('отображает основные поля тренировки', () => {
    render(
      <WorkoutCard
        workout={workout}
        onStartWorkout={() => {}}
        onCompleteExercise={() => {}}
        completedExercises={[]}
        isCompleted={false}
        isSelected={false}
      />
    );

    expect(screen.getByText('Тест тренировка')).toBeInTheDocument();
    expect(screen.getByText(/25 мин/i)).toBeInTheDocument();
    expect(screen.getByText(/200 ккал/i)).toBeInTheDocument();
    expect(screen.getByText(/2 упражнений/i)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Тест тренировка' })).toHaveAttribute('src', 'test.jpg');
  });

  test('показывает прогресс и вызывает onStartWorkout при выборе', () => {
    const onStartWorkout = jest.fn();
    render(
      <WorkoutCard
        workout={workout}
        onStartWorkout={onStartWorkout}
        onCompleteExercise={() => {}}
        completedExercises={['A']}
        isCompleted={false}
        isSelected={true}
      />
    );

    expect(screen.getByText(/1\/2 выполнено/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /выбрать|выбрана/i }));
    expect(onStartWorkout).toHaveBeenCalledWith(workout);
  });

  test('в завершённом состоянии показывает кнопку повтора', () => {
    const onRepeatWorkout = jest.fn();
    render(
      <WorkoutCard
        workout={workout}
        onStartWorkout={() => {}}
        onCompleteExercise={() => {}}
        onRepeatWorkout={onRepeatWorkout}
        completedExercises={['A', 'B']}
        isCompleted
        isSelected={false}
      />
    );

    expect(screen.getByText(/Тренировка завершена/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /повторить/i }));
    expect(onRepeatWorkout).toHaveBeenCalledWith(workout);
  });
});

