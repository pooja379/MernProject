import { useEffect, useState } from "react";
import Header from "./components/Header";
import AddHabitForm from "./components/AddHabitForm";
import HabitList from "./components/HabitList";
import Summary from "./components/Summary";

// 🔹 Default habits (added only once)
const DEFAULT_HABITS = [
  {
    id: 1,
    name: "Wakeup early",
    startTime: "4:30 AM",
    endTime: "5:00 AM",
    startTime24:"04:30",
    endTime24:"05:00",
    completedDates: [],
  },
  {
    id: 2,
    name: "Jogging",
    startTime: "6:00 AM",
    endTime: "6:30 AM",
    startTime24:"6:00",
    endTime24:"6:30",
    completedDates: [],
  },
  {
    id: 3,
    name: "Taking food in time",
    startTime: "6:00 AM",
    endTime: "9:00 PM",
    startTime24:"6:00",
    endTime24:"21:00",
    completedDates: [],
  },
  {
    id: 4,
    name: "Drink water (4 liters per day)",
    startTime: "5:00 AM",
    endTime: "10:00 PM",
    startTime24:"5:00",
    endTime24:"20:00",
    completedDates: [],
  },
  {
    id:5,
    name:"learn or spend 4 hrs to upskill  your knowledge",
    startTime:"6:00 AM",
    endTime:"10:00 PM",
    startTime24:"6:00",
    endTime24:"20:00",
    completedDates:[],
  },
  {
    id: 6,
    name: "Read a chapter or page from book",
    startTime: "10:00 PM",
    endTime: "11:00 PM",
    startTime24:"20:00",
    endTime24:"21:00",
    completedDates: [],
  },
];

export default function HabitTracker() {
  const [habits, setHabits] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // 🔹 Load from localStorage or set defaults
 useEffect(() => {
  const saved = localStorage.getItem("habits");

  if (saved) {
    const parsed = JSON.parse(saved);

    if (parsed.length > 0) {
      setHabits(parsed);
    } else {
      setHabits(DEFAULT_HABITS);
      localStorage.setItem("habits", JSON.stringify(DEFAULT_HABITS));
    }
  } else {
    setHabits(DEFAULT_HABITS);
    localStorage.setItem("habits", JSON.stringify(DEFAULT_HABITS));
  }
}, []);


  // 🔹 Save habits whenever changed
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (habit) => {
    setHabits([...habits, habit]);
    setShowForm(false);
  };

  const toggleHabit = (id) => {
    const today = new Date().toISOString().split("T")[0];
    setHabits(
      habits.map((h) =>
        h.id === id
          ? {
              ...h,
              completedDates: h.completedDates.includes(today)
                ? h.completedDates.filter((d) => d !== today)
                : [...h.completedDates, today],
            }
          : h
      )
    );
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  return (
    <div className="app">
      <Header />
      <AddHabitForm
        show={showForm}
        onToggle={() => setShowForm(!showForm)}
        onAdd={addHabit}
      />
      <HabitList
        habits={habits}
        onToggle={toggleHabit}
        onDelete={deleteHabit}
      />
      <Summary habits={habits} />
    </div>
  );
}
