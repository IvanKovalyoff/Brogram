import { useState } from "react"
import { workoutProgram as training_plan } from '../utils/index.js'
import WorkoutCard from '../components/WorkoutCard.jsx'

export default function Grid() {
  const [savedWorkouts, setSavedWorkouts] = useState(() => {
    const stored = localStorage.getItem('brogram');
    return stored ? JSON.parse(stored) : {};
  });
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const completedWorkouts = Object.keys(savedWorkouts || {}).filter((val) => {
    return savedWorkouts[val].isComplete;
  });

  function handleSave(index, data) {
    const newObject = {
      ...savedWorkouts,
      [index]: {
        ...data,
        isComplete: !!data.isComplete || !!savedWorkouts?.[index]?.isComplete,
      }
    }

    setSavedWorkouts(newObject);
    localStorage.setItem('brogram', JSON.stringify(newObject));
  }

  function handleComplete(index, data) {
    const newObject = { ...data };
    newObject.isComplete = true;
    handleSave(index, newObject);
  }

  return (
    <div className="training-plan-grid">
      {Object.keys(training_plan).map((workout, workoutIndex) => {
        const isCompleted = completedWorkouts.includes(`${workoutIndex}`);
        const prevCompleted = workoutIndex === 0 || completedWorkouts.includes(`${workoutIndex - 1}`);
        const isLocked = !isCompleted && !prevCompleted;

        const type = workoutIndex % 3 === 0
          ? 'Push'
          : workoutIndex % 3 === 1
            ? 'Pull'
            : 'Legs'

        const trainingPlan = training_plan[workoutIndex];
        const dayNum = (workoutIndex + 1) < 10 ? '0' + (workoutIndex + 1) : workoutIndex + 1;
        const icon = workoutIndex % 3 === 0 ? (
          <i className="fa-solid fa-dumbbell"></i>
        ) : (
          workoutIndex % 3 === 1 ? (
            <i className="fa-solid fa-weight-hanging"></i>
          ) : (
            <i className="fa-solid fa-bolt"></i>
          )
        );

        if (workoutIndex === selectedWorkout) {
          return (
            <WorkoutCard key={workoutIndex}
              trainingPlan={trainingPlan}
              workoutIndex={workoutIndex}
              type={type}
              dayNum={dayNum}
              icon={icon}
              handleComplete={handleComplete}
              handleSave={handleSave}
              savedWeights={savedWorkouts?.[workoutIndex]?.weights}
              onClose={() => setSelectedWorkout(null)}
            />
          )
        }

        return (
          <button onClick={() => {
            if (isLocked) { return }
            setSelectedWorkout(workoutIndex)
          }} className={'card plan-card ' + (isLocked ? 'inactive' : '')} key={workoutIndex}>
            <div className="plan-card-header">
              <p>Day {dayNum}</p>
            </div>
            {isLocked ? (
              <i className="fa-solid fa-lock"></i>
            ) : (icon)}
            <div className="plan-card-header">
              <h4><b>{type}</b></h4>
            </div>
          </button>
        )
      })}
    </div>
  )
}
