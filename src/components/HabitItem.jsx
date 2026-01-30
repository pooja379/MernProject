import { isWithinTime } from "../utils/timeUtils";

export default function HabitItem({ habit, markDone }) {
  const canMark = isWithinTime(habit.time);

  return (
    <li style={{ marginBottom: "10px" }}>
      <strong>{habit.name}</strong> ({habit.time})

      {/* ✅ Status text */}
      {habit.done && (
        <span style={{ color: "green", marginLeft: "10px" }}>
          ✔ Completed
        </span>
      )}

      {/* ✅ Button */}
      {!habit.done && (
        <button
          style={{ marginLeft: "10px" }}
          disabled={!canMark}
          onClick={() => markDone(habit.id)}
        >
          {canMark ? "Done" : "Not in time"}
        </button>
      )}
    </li>
  );
}
