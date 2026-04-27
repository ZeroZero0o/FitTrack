import { useState, useRef, useEffect } from 'react';
import Header from './components/layout/Header';
import WorkoutCard from './components/features/WorkoutCard';
import ProgressChart from './components/features/ProgressChart';
import Timer from './components/features/Timer';
import Achievement from './components/features/Achievement';
import { workouts as initialWorkouts, achievements as initialAchievements, stats as initialStats } from './data/mockData';
import './App.css';

function App() {
  // Состояния
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerElapsedSeconds, setTimerElapsedSeconds] = useState(0);
  const [selectedWorkoutId, setSelectedWorkoutId] = useState(null);
  const [completedWorkouts, setCompletedWorkouts] = useState([]);
  const [workoutRepeatCount, setWorkoutRepeatCount] = useState({});
  const [completedExercisesMap, setCompletedExercisesMap] = useState({});
  const [workoutStats, setWorkoutStats] = useState(initialStats);
  const [unlockedAchievements, setUnlockedAchievements] = useState([]);
  const [trackingData, setTrackingData] = useState({
    totalWorkouts: 0,
    totalMinutes: 0,
    totalCalories: 0,
    yogaWorkouts: 0,
    morningWorkouts: 0,
  });
  const [weeklyProgressData, setWeeklyProgressData] = useState([
    { day: 'ПН', value: 0, color: '#3498db' },
    { day: 'ВТ', value: 0, color: '#2ecc71' },
    { day: 'СР', value: 0, color: '#e74c3c' },
    { day: 'ЧТ', value: 0, color: '#9b59b6' },
    { day: 'ПТ', value: 0, color: '#f39c12' },
    { day: 'СБ', value: 0, color: '#1abc9c' },
    { day: 'ВС', value: 0, color: '#3498db' },
  ]);
  const [workouts] = useState(initialWorkouts);
  const [searchTerm, setSearchTerm] = useState('');
  const [lastCompletedWorkout, setLastCompletedWorkout] = useState(null);
  const [achievements, setAchievements] = useState(initialAchievements);

  const timerIntervalRef = useRef(null);

  // Функция проверки и разблокировки достижений
  const checkAndUnlockAchievements = (newTrackingData) => {
    const newlyUnlocked = [];

    achievements.forEach(achievement => {
      // Если достижение еще не разблокировано
      if (!unlockedAchievements.includes(achievement.id)) {
        let currentValue = 0;

        switch (achievement.trackKey) {
          case 'totalWorkouts':
            currentValue = newTrackingData.totalWorkouts;
            break;
          case 'totalMinutes':
            currentValue = newTrackingData.totalMinutes;
            break;
          case 'totalCalories':
            currentValue = newTrackingData.totalCalories;
            break;
          case 'yogaWorkouts':
            currentValue = newTrackingData.yogaWorkouts;
            break;
          case 'morningWorkouts':
            currentValue = newTrackingData.morningWorkouts;
            break;
          default:
            currentValue = 0;
        }

        // Если достигнут порог - разблокируем
        if (currentValue >= achievement.requirement) {
          newlyUnlocked.push(achievement.id);
          showNotification(`✨ Достижение разблокировано: ${achievement.title}! +${achievement.xp} XP ✨`, 'achievement');
        }
      }
    });

    if (newlyUnlocked.length > 0) {
      setUnlockedAchievements(prev => [...prev, ...newlyUnlocked]);
    }
  };

  // Функция показа уведомления
  const showNotification = (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'achievement' ? 'linear-gradient(135deg, #f39c12, #e74c3c)' :
      type === 'success' ? 'linear-gradient(135deg, #27ae60, #2ecc71)' :
      type === 'warning' ? 'linear-gradient(135deg, #e67e22, #f39c12)' :
      '#3498db'};
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 1000;
      animation: slideIn 0.3s ease;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
      font-weight: 500;
      `;
      document.body.appendChild(notification);
      setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
      }, 3000);
  };

  // Добавление времени в график прогресса
  const addToWeeklyProgress = (minutes) => {
    const today = new Date().getDay();
    const dayIndex = today === 0 ? 6 : today - 1;

    const newWeeklyData = [...weeklyProgressData];
    if (newWeeklyData[dayIndex]) {
      newWeeklyData[dayIndex] = {
        ...newWeeklyData[dayIndex],
        value: newWeeklyData[dayIndex].value + minutes
      };
      setWeeklyProgressData(newWeeklyData);
    }
  };

  // Определение типа тренировки
  const getWorkoutType = (workout) => {
    const types = {
      isYoga: workout.title.toLowerCase().includes('йога') || workout.type === 'yoga',
      isMorning: workout.type === 'stretching' || workout.title.toLowerCase().includes('утренняя')
    };
    return types;
  };

  // Завершение тренировки
  const completeWorkout = (workout, elapsedMinutes, isRepeat = false) => {
    if (!workout) return;

    const finalMinutes = elapsedMinutes > 0 ? Math.ceil(elapsedMinutes) : workout.duration;
    const workoutTypes = getWorkoutType(workout);

    // Обновляем trackingData
    const newTrackingData = {
      totalWorkouts: trackingData.totalWorkouts + (isRepeat ? 0 : 1),
      totalMinutes: trackingData.totalMinutes + finalMinutes,
      totalCalories: trackingData.totalCalories + workout.calories,
      yogaWorkouts: trackingData.yogaWorkouts + (workoutTypes.isYoga ? 1 : 0),
      morningWorkouts: trackingData.morningWorkouts + (workoutTypes.isMorning ? 1 : 0),
    };

    setTrackingData(newTrackingData);

    // Обновляем статистику для отображения
    const newStats = {
      totalWorkouts: newTrackingData.totalWorkouts,
      totalMinutes: newTrackingData.totalMinutes,
      totalCalories: newTrackingData.totalCalories,
      currentStreak: workoutStats.currentStreak + 1,
      bestStreak: Math.max(workoutStats.bestStreak, workoutStats.currentStreak + 1)
    };
    setWorkoutStats(newStats);

    // Добавляем время в график прогресса
    addToWeeklyProgress(finalMinutes);

    // Проверяем достижения
    checkAndUnlockAchievements(newTrackingData);

    // Показываем уведомление о завершении
    showNotification(`🎉 Тренировка "${workout.title}" завершена за ${finalMinutes} мин!`, 'success');

    // Если это не повтор - отмечаем как пройденную
    if (!isRepeat) {
      setCompletedWorkouts([...completedWorkouts, workout.id]);
      setLastCompletedWorkout(workout);
    } else {
      // При повторе увеличиваем счетчик повторов
      const newRepeatCount = { ...workoutRepeatCount };
      newRepeatCount[workout.id] = (newRepeatCount[workout.id] || 0) + 1;
      setWorkoutRepeatCount(newRepeatCount);
      showNotification(`🔄 Тренировка "${workout.title}" повторена ${newRepeatCount[workout.id]} раз(а)!`, 'success');
    }

    // Отмечаем все упражнения как выполненные
    const allExerciseNames = workout.exercises.map(ex => ex.name);
    setCompletedExercisesMap({
      ...completedExercisesMap,
      [workout.id]: allExerciseNames
    });
  };

  // Повтор тренировки
  const handleRepeatWorkout = (workout) => {
    if (timerRunning) {
      showNotification('Сначала завершите или остановите текущую тренировку', 'warning');
      return;
    }

    setSelectedWorkoutId(workout.id);
    setTimerElapsedSeconds(0);
    setTimerRunning(false);

    const newMap = { ...completedExercisesMap };
    delete newMap[workout.id];
    setCompletedExercisesMap(newMap);

    showNotification(`🔄 Начинаем повтор тренировки "${workout.title}"!`, 'success');
  };

  // Обработчики
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleSelectWorkout = (workout) => {
    setSelectedWorkoutId(workout.id);
    showNotification(`✅ Выбрана тренировка: ${workout.title}`, 'success');
  };

  const handleCompleteExercise = (workoutId, exerciseName) => {
    const currentCompleted = completedExercisesMap[workoutId] || [];

    if (!currentCompleted.includes(exerciseName)) {
      const newCompleted = [...currentCompleted, exerciseName];
      const newMap = { ...completedExercisesMap, [workoutId]: newCompleted };
      setCompletedExercisesMap(newMap);

      const workout = workouts.find(w => w.id === workoutId);
      if (workout) {
        const allExercisesCompleted = workout.exercises.every(
          ex => newCompleted.includes(ex.name)
        );

        if (allExercisesCompleted) {
          const isRepeat = completedWorkouts.includes(workoutId);
          const elapsedMinutes = Math.ceil(timerElapsedSeconds / 60);
          completeWorkout(workout, elapsedMinutes > 0 ? elapsedMinutes : workout.duration, isRepeat);

          if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
          setTimerRunning(false);
          setTimerElapsedSeconds(0);

          if (!isRepeat) {
            setSelectedWorkoutId(null);
          }
        }
      }
    }
  };

  // Таймер
  const handleTimerStart = () => {
    if (timerRunning) {
      showNotification('Таймер уже запущен', 'info');
      return;
    }

    if (!selectedWorkoutId) {
      showNotification('⚠️ Сначала выберите тренировку (нажмите на карточку)!', 'warning');
      return;
    }

    const workout = workouts.find(w => w.id === selectedWorkoutId);
    if (!workout) return;

    setTimerRunning(true);
    showNotification(`▶ Тренировка "${workout.title}" началась!`, 'success');

    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

    timerIntervalRef.current = setInterval(() => {
      setTimerElapsedSeconds(prev => prev + 1);
    }, 1000);
  };

  const handleTimerPause = () => {
    if (!timerRunning) {
      showNotification('Таймер не запущен', 'info');
      return;
    }

    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    setTimerRunning(false);
    const minutes = Math.floor(timerElapsedSeconds / 60);
    const seconds = timerElapsedSeconds % 60;
    showNotification(`⏸ Тренировка на паузе. Пройдено: ${minutes} мин ${seconds} сек`, 'info');
  };

  const handleTimerFinish = () => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

    if (!selectedWorkoutId) {
      showNotification('⚠️ Нет выбранной тренировки для завершения', 'warning');
      return;
    }

    const workout = workouts.find(w => w.id === selectedWorkoutId);

    if (!workout) {
      showNotification('Тренировка не найдена', 'warning');
      return;
    }

    let elapsedMinutes = Math.ceil(timerElapsedSeconds / 60);
    if (elapsedMinutes === 0) elapsedMinutes = workout.duration;

    const isRepeat = completedWorkouts.includes(selectedWorkoutId);
    completeWorkout(workout, elapsedMinutes, isRepeat);

    if (!completedExercisesMap[selectedWorkoutId]) {
      const allExerciseNames = workout.exercises.map(ex => ex.name);
      setCompletedExercisesMap({
        ...completedExercisesMap,
        [selectedWorkoutId]: allExerciseNames
      });
    }

    setTimerRunning(false);
    setTimerElapsedSeconds(0);

    if (!isRepeat) {
      setSelectedWorkoutId(null);
    }
  };

  // Фильтрация тренировок
  const filteredWorkouts = workouts.filter(workout =>
  searchTerm === '' ||
  workout.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
  workout.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Очистка интервала при размонтировании
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, []);

  // Приветственное уведомление
  useEffect(() => {
    showNotification('💪 Добро пожаловать в FitTrack! Выберите тренировку и начните путь к здоровому телу!', 'success');
  }, []);

  // Получение текущих достижений для отображения с прогрессом
  const currentAchievements = achievements.map(ach => {
    let currentValue = 0;

    switch (ach.trackKey) {
      case 'totalWorkouts':
        currentValue = trackingData.totalWorkouts;
        break;
      case 'totalMinutes':
        currentValue = trackingData.totalMinutes;
        break;
      case 'totalCalories':
        currentValue = trackingData.totalCalories;
        break;
      case 'yogaWorkouts':
        currentValue = trackingData.yogaWorkouts;
        break;
      case 'morningWorkouts':
        currentValue = trackingData.morningWorkouts;
        break;
      default:
        currentValue = 0;
    }

    const progress = Math.min(100, (currentValue / ach.requirement) * 100);

    return {
      ...ach,
      unlocked: unlockedAchievements.includes(ach.id),
                                               currentValue: currentValue,
                                               requirement: ach.requirement,
                                               progress: progress,
                                               canClaim: false,
    };
  });

  return (
    <div className="app">
    <Header
    title="FitTrack"
    subtitle="Твой персональный фитнес-трекер"
    onSearch={handleSearch}
    />

    <main className="app__main">
    <div className="app__container">
    {/* Статистика */}
    <section className="app__section stats-section">
    <div className="stats-grid">
    <div className="stat-card">
    <span className="stat-card__icon">🏋️</span>
    <div>
    <h3>{workoutStats.totalWorkouts}</h3>
    <p>Всего тренировок</p>
    </div>
    </div>
    <div className="stat-card">
    <span className="stat-card__icon">⏱️</span>
    <div>
    <h3>{workoutStats.totalMinutes}</h3>
    <p>Минут тренировок</p>
    </div>
    </div>
    <div className="stat-card">
    <span className="stat-card__icon">🔥</span>
    <div>
    <h3>{workoutStats.totalCalories}</h3>
    <p>Сожжено калорий</p>
    </div>
    </div>
    <div className="stat-card">
    <span className="stat-card__icon">🧘</span>
    <div>
    <h3>{trackingData.yogaWorkouts}</h3>
    <p>Йога-тренировок</p>
    </div>
    </div>
    </div>
    {lastCompletedWorkout && (
      <div className="last-workout-badge">
      🏆 Последняя тренировка: {lastCompletedWorkout.title}
      </div>
    )}
    </section>

    {/* Таймер тренировки */}
    <section className="app__section">
    <Timer
    onStart={handleTimerStart}
    onPause={handleTimerPause}
    onFinish={handleTimerFinish}
    isRunning={timerRunning}
    elapsedSeconds={timerElapsedSeconds}
    selectedWorkout={workouts.find(w => w.id === selectedWorkoutId)}
    />
    </section>

    {/* Прогресс за неделю */}
    <section className="app__section">
    <ProgressChart
    weeklyData={weeklyProgressData}
    title="📈 Прогресс за неделю"
    />
    </section>

    {/* Список тренировок */}
    <section className="app__section">
    <h2 className="section-title">💪 Доступные тренировки</h2>
    <div className="workouts-grid">
    {filteredWorkouts.map((workout) => (
      <div
      key={workout.id}
      onClick={() => handleSelectWorkout(workout)}
      style={{ cursor: 'pointer' }}
      className={selectedWorkoutId === workout.id ? 'workout-card--selected-wrapper' : ''}
      >
      <WorkoutCard
      workout={workout}
      onStartWorkout={handleSelectWorkout}
      onCompleteExercise={(exercise) => handleCompleteExercise(workout.id, exercise.name)}
      onRepeatWorkout={handleRepeatWorkout}
      completedExercises={completedExercisesMap[workout.id] || []}
      isCompleted={completedWorkouts.includes(workout.id)}
      isSelected={selectedWorkoutId === workout.id}
      />
      </div>
    ))}
    </div>
    </section>

    {/* Достижения */}
    <section className="app__section">
    <Achievement
    achievements={currentAchievements}
    onClaimReward={(achievement) => {
      if (!unlockedAchievements.includes(achievement.id)) {
        setUnlockedAchievements([...unlockedAchievements, achievement.id]);
        showNotification(`🎁 Достижение получено: ${achievement.title}! +${achievement.xp} XP`, 'achievement');
      }
    }}
    />
    </section>
    </div>
    </main>

    <footer className="footer">
    <p>FitTrack — Твой путь к здоровому телу 💪</p>
    <p className="footer__small">© 2024 FitTrack. Все тренировки эффективны при регулярном выполнении.</p>
    </footer>
    </div>
  );
}

export default App;
