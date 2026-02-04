import { useEffect, useState } from "react";
import AddHabitForm from "./AddHabitForm";
import { getCurrentUser } from "../auth/authUtils";
import { isWithinTime } from "../utils/timeUtils";

export default function HabitTracker() {
  const [habits, setHabits] = useState([]);
  const [user, setUser] = useState(null);

  /* ---------- LOAD USER ---------- */
  useEffect(() => {
    const u = getCurrentUser();
    if (u) setUser(u);
  }, []);

  /* ---------- LOAD HABITS ---------- */
  useEffect(() => {
    if (!user) return;

    const savedHabits = localStorage.getItem(`habits_${user}`);
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
  }, [user]);

  /* ---------- SAVE HABITS ---------- */
  useEffect(() => {
    if (!user) return;
    localStorage.setItem(`habits_${user}`, JSON.stringify(habits));
  }, [habits, user]);

  /* ---------- DAILY RESET (AFTER 11:30 PM OR NEXT OPEN) ---------- */
  useEffect(() => {
    if (!user) return;

    const now = new Date();
    const today = now.toDateString();
    const lastReset = localStorage.getItem(`lastReset_${user}`);

    // If app opened on a new day → reset
    if (lastReset !== today) {
      const resetHabits = habits.map(h => ({
        ...h,
        done: false
      }));

      setHabits(resetHabits);
      localStorage.setItem(`habits_${user}`, JSON.stringify(resetHabits));
      localStorage.setItem(`lastReset_${user}`, today);
    }
  }, [user]);

  /* ---------- MARK DONE ---------- */
  const markDone = (id) => {
    setHabits(habits.map(h =>
      h.id === id ? { ...h, done: true } : h
    ));
  };

  /* ---------- DELETE HABIT ---------- */
  const deleteHabit = (id) => {
    const updated = habits.filter(h => h.id !== id);
    setHabits(updated);
    localStorage.setItem(`habits_${user}`, JSON.stringify(updated));
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div>

      <h2>Habit Tracker</h2>

      {/*  Logged-in user */}
      <p style={{ fontWeight: "bold" }}>
        Logged in as: {user}
      </p>

      {/*  Time instruction */}
      <p>
        Please enter time in <strong>24-hour format</strong> (HH:MM).  
        Example: 09:00-11:00 or 13:00-15:00
      </p>

      <AddHabitForm habits={habits} setHabits={setHabits} />

      <ol>
        {habits.map(habit => {
          const canMark = isWithinTime(habit.time);

          return (
            <li key={habit.id} style={{ marginBottom: "12px" }}>
              <strong>{habit.name}</strong> ({habit.time})

              {/*  Completed text */}
              {habit.done && (
                <span style={{ color: "green", marginLeft: "10px" }}>
                  ✔ Completed
                </span>
              )}

              {/*  Done / Not in time */}
              {!habit.done && (
                <button
                  style={{ marginLeft: "10px" }}
                  disabled={!canMark}
                  onClick={() => markDone(habit.id)}
                >
                  {canMark ? "Done" : "Not in time"}
                </button>
              )}

              {/*  Delete */}
              <button
                style={{
                  marginLeft: "10px",
                  color: "red",
                  border: "1px solid red",
                  background: "transparent",
                  cursor: "pointer"
                }}
                onClick={() => deleteHabit(habit.id)}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ol>

    </div>
  );
}
