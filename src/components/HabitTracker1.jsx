import { useEffect, useState } from "react";
import AddHabitForm from "./AddHabitForm";
import HabitItem from "./HabitItem";
import { getCurrentUser } from "../auth/authUtils";

export default function HabitTracker() {
  const [habits, setHabits] = useState([]);
  const [user, setUser] = useState(null);

  // Load user safely
  useEffect(() => {
    const u = getCurrentUser();
    if (u) setUser(u);
  }, []);

  // Load habits after user exists
  useEffect(() => {
    if (!user) return;

    const saved = localStorage.getItem(`habits_${user}`);
    if (saved) setHabits(JSON.parse(saved));
  }, [user]);

  // Save habits
  useEffect(() => {
    if (!user) return;
    localStorage.setItem(`habits_${user}`, JSON.stringify(habits));
  }, [habits, user]);

  // Reset ONLY at 11:30 PM
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      const now = new Date();
      if (now.getHours() === 23 && now.getMinutes() === 30) {
        const reset = habits.map(h => ({ ...h, done: false }));
        setHabits(reset);
        localStorage.setItem(`habits_${user}`, JSON.stringify(reset));
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [habits, user]);

  const markDone = (id) => {
    setHabits(habits.map(h =>
      h.id === id ? { ...h, done: true } : h
    ));
  };

  if (!user) return <p>Loading...</p>;
const userEmail = localStorage.getItem("loggedInUser");
  return (
    
    <div>

      <h2>Habit Tracker</h2>
      <p>Please enter time in 24‑hour format (HH:MM). Example: 09:00‑11:00 or 13:00‑15:00</p>
      <p>
        
      </p>
      <section>
      <AddHabitForm habits={habits} setHabits={setHabits} />
      <ol>
        {habits.map(habit => (
          <HabitItem
            key={habit.id}
            habit={habit}
            markDone={markDone}
          />
        ))}
      </ol>
      </section>
    </div>
  );
}
