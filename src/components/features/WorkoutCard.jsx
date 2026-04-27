import Card from '../ui/Card';
import ExerciseItem from './ExerciseItem';

const WorkoutCard = ({
    workout,
    onStartWorkout,
    onCompleteExercise,
    onRepeatWorkout,
    completedExercises = [],
    isCompleted = false,
    isSelected = false,
}) => {
    const { id, title, type, duration, difficulty, exercises, calories, image } = workout;

    const getDifficultyColor = (level) => {
        const colors = {
            easy: '#27ae60',
            medium: '#f39c12',
            hard: '#e74c3c',
        };
        return colors[level] || '#95a5a6';
    };

    const getTypeIcon = (workoutType) => {
        const icons = {
            cardio: '🏃',
            strength: '💪',
            yoga: '🧘',
            hiit: '⚡',
            stretching: '🤸',
        };
        return icons[workoutType] || '🏋️';
    };

    const completedCount = completedExercises.length;
    const totalExercises = exercises.length;
    const progressPercent = totalExercises > 0 ? (completedCount / totalExercises) * 100 : 0;
    const isWorkoutCompleted = isCompleted || (completedCount === totalExercises && totalExercises > 0);

    return (
        <Card title={title} className={`workout-card ${isSelected ? 'workout-card--selected' : ''}`}>
        <div className="workout-card__header">
        <span className="workout-card__type">
        {getTypeIcon(type)} {type.charAt(0).toUpperCase() + type.slice(1)}
        </span>
        <span
        className="workout-card__difficulty"
        style={{ backgroundColor: getDifficultyColor(difficulty) }}
        >
        {difficulty === 'easy' && 'Легкая'}
        {difficulty === 'medium' && 'Средняя'}
        {difficulty === 'hard' && 'Сложная'}
        </span>
        </div>

        {image && (
            <div className="workout-card__image">
            <img src={image} alt={title} />
            </div>
        )}

        <div className="workout-card__stats">
        <div className="workout-card__stat">
        <span className="workout-card__stat-icon">⏱️</span>
        <span>{duration} мин</span>
        </div>
        <div className="workout-card__stat">
        <span className="workout-card__stat-icon">🔥</span>
        <span>{calories} ккал</span>
        </div>
        <div className="workout-card__stat">
        <span className="workout-card__stat-icon">📋</span>
        <span>{totalExercises} упражнений</span>
        </div>
        </div>

        {totalExercises > 0 && (
            <div className="workout-card__progress">
            <div className="workout-card__progress-bar">
            <div
            className="workout-card__progress-fill"
            style={{ width: `${progressPercent}%` }}
            />
            </div>
            <span className="workout-card__progress-text">
            {completedCount}/{totalExercises} выполнено
            {isWorkoutCompleted && ' 🎉 Тренировка завершена!'}
            </span>
            </div>
        )}

        <div className="workout-card__exercises">
        <h4>Упражнения:</h4>
        {exercises.map((exercise, index) => (
            <ExerciseItem
            key={index}
            exercise={exercise}
            onComplete={isWorkoutCompleted ? null : onCompleteExercise}
            isCompleted={completedExercises.includes(exercise.name)}
            />
        ))}
        </div>

        <div className="workout-card__buttons">
        <button
        className="workout-card__select-btn"
        onClick={(e) => {
            e.stopPropagation();
            onStartWorkout(workout);
        }}
        disabled={isWorkoutCompleted}
        style={{
            opacity: isWorkoutCompleted ? 0.6 : 1,
            cursor: isWorkoutCompleted ? 'not-allowed' : 'pointer'
        }}
        >
        {isWorkoutCompleted ? '✅ Пройдена' : (isSelected ? '✓ Выбрана' : '▶ Выбрать')}
        </button>

        {isWorkoutCompleted && onRepeatWorkout && (
            <button
            className="workout-card__repeat-btn"
            onClick={(e) => {
                e.stopPropagation();
                onRepeatWorkout(workout);
            }}
            >
            🔄 Повторить
            </button>
        )}
        </div>
        </Card>
    );
};

export default WorkoutCard;
