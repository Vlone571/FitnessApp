import { useState } from 'react';

export function useSettings() {
  const [age, setAge] = useState(21);
  const [weight, setWeight] = useState(80);
  const [height, setHeight] = useState(180);
  const [activity, setActivity] = useState('medium');
  const [goal, setGoal] = useState('maintain');
  const [workouts, setWorkouts] = useState(3);

  return {
    age, setAge,
    weight, setWeight,
    height, setHeight,
    activity, setActivity,
    goal, setGoal,
    workouts, setWorkouts,
  };
}
