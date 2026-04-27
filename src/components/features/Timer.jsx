import Card from '../ui/Card';
import Button from '../ui/Button';

const Timer = ({
    onStart,
    onPause,
    onFinish,
    isRunning = false,
    elapsedSeconds = 0,
}) => {
    const hours = Math.floor(elapsedSeconds / 3600);
    const minutes = Math.floor((elapsedSeconds % 3600) / 60);
    const seconds = elapsedSeconds % 60;

    const formatTime = () => {
        if (hours > 0) {
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const maxExpectedTime = 3600;
    const progressPercent = Math.min((elapsedSeconds / maxExpectedTime) * 100, 100);
    const isActive = elapsedSeconds > 0;

    return (
        <Card title="⏱️ Таймер тренировки" className="timer-card">
        <div className="timer__display">
        <div className="timer__time">{formatTime()}</div>
        <div className="timer__progress">
        <div
        className="timer__progress-fill"
        style={{ width: `${progressPercent}%` }}
        />
        </div>
        <div className="timer__controls">
        <Button
        variant="primary"
        onClick={onStart}
        disabled={isRunning}
        >
        {isRunning ? '▶ Выполняется' : '▶ Старт'}
        </Button>
        <Button
        variant="secondary"
        onClick={onPause}
        disabled={!isRunning}
        >
        ⏸ Пауза
        </Button>
        <Button
        variant="success"
        onClick={onFinish}
        >
        🏁 Завершить
        </Button>
        </div>
        </div>
        {isActive && !isRunning && elapsedSeconds > 0 && (
            <div style={{ textAlign: 'center', marginTop: '1rem', color: '#f39c12' }}>
            ⏸ Тренировка на паузе. Пройдено: {minutes} мин {seconds} сек
            </div>
        )}
        {elapsedSeconds === 0 && !isRunning && (
            <div style={{ textAlign: 'center', marginTop: '1rem', color: '#7f8c8d' }}>
            💪 Выберите тренировку (нажмите на карточку) и нажмите "Старт"
            </div>
        )}
        </Card>
    );
};

export default Timer;
