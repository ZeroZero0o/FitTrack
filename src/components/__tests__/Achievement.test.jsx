import { render, screen } from '@testing-library/react';
import Achievement from '../features/Achievement';

/**
 * @description Тестирует список достижений
 * @case Нормальный рендер (locked/unlocked)
 * @case Крайний случай: пустой список
 * @case Отображение прогресса и требований
 */
describe('Achievement', () => {
  test('рендерит пустой список без падения', () => {
    render(<Achievement achievements={[]} onClaimReward={() => {}} />);
    expect(screen.getByText('🏆 Мои достижения')).toBeInTheDocument();
  });

  test('отображает locked достижение с требованием и прогрессом', () => {
    render(
      <Achievement
        achievements={[
          {
            title: 'Новичок',
            description: 'Сделай 5 тренировок',
            xp: 150,
            rarity: 'common',
            unit: 'тренировок',
            requirement: 5,
            currentValue: 2,
            progress: 40,
            unlocked: false,
          },
        ]}
        onClaimReward={() => {}}
      />
    );

    expect(screen.getByText('Новичок')).toBeInTheDocument();
    expect(screen.getByText('Сделай 5 тренировок')).toBeInTheDocument();
    expect(screen.getByText('+150 XP')).toBeInTheDocument();
    expect(screen.getByText(/2\/5 тренировок/i)).toBeInTheDocument();
  });

  test('отображает unlocked достижение с бейджем', () => {
    render(
      <Achievement
        achievements={[
          {
            title: 'Первый шаг',
            description: 'Заверши первую тренировку',
            xp: 100,
            rarity: 'rare',
            unlocked: true,
          },
        ]}
        onClaimReward={() => {}}
      />
    );

    expect(screen.getByText('Первый шаг')).toBeInTheDocument();
    expect(screen.getByText('✓ Получено')).toBeInTheDocument();
  });
});

