const ExerciseItem = ({
    exercise,
    onComplete,
    isCompleted = false,
}) => {
    const { name, sets, reps, weight, duration, calories } = exercise;

    return (
        <div className={`exercise-item ${isCompleted ? 'exercise-item--completed' : ''}`}>
        <div className="exercise-item__info">
        <h4 className="exercise-item__name">{name}</h4>
        <div className="exercise-item__stats">
        {sets && reps && (
            <span className="exercise-item__stat">
            📊 {sets} x {reps}
            </span>
        )}
        {weight && (
            <span className="exercise-item__stat">
            🏋️ {weight} кг
            </span>
        )}
        {duration && (
            <span className="exercise-item__stat">
            ⏱️ {duration} мин
            </span>
        )}
        {calories && (
            <span className="exercise-item__stat">
            🔥 {calories} ккал
            </span>
        )}
        </div>
        </div>
        {onComplete && (
            <button
            className={`exercise-item__btn ${isCompleted ? 'completed' : ''}`}
            onClick={() => onComplete(exercise)}
            >
            {isCompleted ? '✓ Выполнено' : '○ Выполнить'}
            </button>
        )}
        </div>
    );
};

export default ExerciseItem;
