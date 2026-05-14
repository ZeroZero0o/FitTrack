import { render, screen, fireEvent } from '@testing-library/react';
import Timer from '../features/Timer';

/**
 * @description Тестирует компонент таймера тренировки
 * @case Нормальное отображение времени
 * @case Кнопки управления и disabled-логика
 * @case Граничные значения (0 секунд, > 1 часа)
 */
describe('Timer', () => {
  test('показывает подсказку когда тренировка не выбрана и время = 0', () => {
    render(
      <Timer
        onStart={() => {}}
        onPause={() => {}}
        onFinish={() => {}}
        isRunning={false}
        elapsedSeconds={0}
      />
    );

    expect(screen.getByText('⏱️ Таймер тренировки')).toBeInTheDocument();
    expect(screen.getByText(/Выберите тренировку/i)).toBeInTheDocument();
    expect(screen.getByText('00:00')).toBeInTheDocument();
  });

  test('рендерит время в формате мм:сс', () => {
    render(
      <Timer
        onStart={() => {}}
        onPause={() => {}}
        onFinish={() => {}}
        isRunning={false}
        elapsedSeconds={65}
      />
    );

    expect(screen.getByText('01:05')).toBeInTheDocument();
  });

  test('рендерит время в формате чч:мм:сс когда прошло больше часа', () => {
    render(
      <Timer
        onStart={() => {}}
        onPause={() => {}}
        onFinish={() => {}}
        isRunning={false}
        elapsedSeconds={3661}
      />
    );

    expect(screen.getByText('01:01:01')).toBeInTheDocument();
  });

  test('вызывает колбэки управления и корректно отключает кнопки', () => {
    const onStart = jest.fn();
    const onPause = jest.fn();
    const onFinish = jest.fn();

    const { rerender } = render(
      <Timer
        onStart={onStart}
        onPause={onPause}
        onFinish={onFinish}
        isRunning={false}
        elapsedSeconds={10}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /старт/i }));
    expect(onStart).toHaveBeenCalledTimes(1);

    // Пауза должна быть disabled, пока не запущено
    expect(screen.getByRole('button', { name: /пауза/i })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: /завершить/i }));
    expect(onFinish).toHaveBeenCalledTimes(1);

    rerender(
      <Timer
        onStart={onStart}
        onPause={onPause}
        onFinish={onFinish}
        isRunning={true}
        elapsedSeconds={10}
      />
    );

    expect(screen.getByRole('button', { name: /выполняется/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /пауза/i })).not.toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: /пауза/i }));
    expect(onPause).toHaveBeenCalledTimes(1);
  });
});

