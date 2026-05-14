import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../layout/Header';

/**
 * @description Тестирует шапку приложения
 * @case Нормальный рендер заголовка/подзаголовка
 * @case Поиск вызывает onSearch
 * @case Крайний случай: без subtitle / без onSearch
 */
describe('Header', () => {
  test('отображает title и subtitle', () => {
    render(<Header title="FitTrack" subtitle="Подзаголовок" onSearch={() => {}} />);
    expect(screen.getByText('FitTrack')).toBeInTheDocument();
    expect(screen.getByText('Подзаголовок')).toBeInTheDocument();
  });

  test('вызывает onSearch при вводе текста', () => {
    const onSearch = jest.fn();
    render(<Header title="FitTrack" subtitle="S" onSearch={onSearch} />);

    const input = screen.getByPlaceholderText('Поиск тренировок...');
    fireEvent.change(input, { target: { value: 'йога' } });

    expect(onSearch).toHaveBeenCalledWith('йога');
  });

  test('не показывает поле поиска если onSearch не передан', () => {
    render(<Header title="FitTrack" subtitle={null} />);
    expect(screen.getByText('FitTrack')).toBeInTheDocument();
    expect(screen.queryByPlaceholderText('Поиск тренировок...')).not.toBeInTheDocument();
  });
});

