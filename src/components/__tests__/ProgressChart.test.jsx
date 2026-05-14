import { render, screen } from '@testing-library/react';
import ProgressChart from '../features/ProgressChart';

/**
 * @description Тестирует компонент прогресса по дням недели
 * @case Нормальный рендер со списком дней
 * @case Крайний случай: пустые данные
 * @case Проверка подсчёта суммарных минут и лучшего дня
 */
describe('ProgressChart', () => {
  test('рендерит заголовок и бары по дням', () => {
    const weeklyData = [
      { day: 'ПН', value: 10, color: '#111' },
      { day: 'ВТ', value: 20, color: '#222' },
    ];

    render(<ProgressChart weeklyData={weeklyData} title="📈 Прогресс за неделю" />);

    expect(screen.getByText('📈 Прогресс за неделю')).toBeInTheDocument();
    expect(screen.getByText('ПН')).toBeInTheDocument();
    expect(screen.getByText('ВТ')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('20')).toBeInTheDocument();
  });

  test('не показывает блок totals при пустых данных', () => {
    render(<ProgressChart weeklyData={[]} title="Тест" />);
    expect(screen.getByText('Тест')).toBeInTheDocument();
    expect(screen.queryByText(/Всего за неделю/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Лучший день/i)).not.toBeInTheDocument();
  });

  test('показывает корректную сумму и лучший день', () => {
    const weeklyData = [
      { day: 'ПН', value: 0 },
      { day: 'ВТ', value: 15 },
      { day: 'СР', value: 5 },
    ];

    render(<ProgressChart weeklyData={weeklyData} title="Прогресс" />);

    expect(screen.getByText(/Всего за неделю:\s*20 мин/i)).toBeInTheDocument();
    expect(screen.getByText(/Лучший день:\s*ВТ/i)).toBeInTheDocument();
  });
});

