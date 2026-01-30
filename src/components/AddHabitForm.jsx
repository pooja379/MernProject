import { useState } from "react";

export default function AddHabitForm({ habits, setHabits }) {
  const [name, setName] = useState("");
  const [time, setTime] = useState("");

  const addHabit = () => {
    if (!name || !time) return;

    setHabits([
      ...habits,
      {
        id: Date.now(),
        name,
        time,
        done: false
      }
    ]);

    setName("");
    setTime("");
  };

  return (
    <div>
      <input placeholder="Habit name"
        value={name} onChange={e => setName(e.target.value)}/>
      <input placeholder="HH:MM-HH:MM"
        value={time} onChange={e => setTime(e.target.value)} />
      <button onClick={addHabit}>Add Habit</button>
    </div>
  );
}
