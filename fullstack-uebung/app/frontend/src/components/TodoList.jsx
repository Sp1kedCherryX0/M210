import React from "react";

export default function TodoList({ todos, searching, onToggle, busy, updatingId }) {
  if (!todos.length) {
    return (
      <div className="studio-empty">
        <span className="empty-icon" aria-hidden="true">✳</span>
        <strong>{searching ? "No matching tasks" : "A fresh start."}</strong>
        <p>{searching ? "Try a different search." : "Add your first task and make a little progress today."}</p>
      </div>
    );
  }

  return (
    <ul className="studio-list">
      {todos.map((todo, i) => (
        <li key={todo._id || i} className={"studio-task-row" + (todo.completed ? " is-completed" : "")}>
          <label className="studio-task-check">
            <input type="checkbox" checked={Boolean(todo.completed)}
              disabled={busy || !todo._id} onChange={() => onToggle(todo)}
              aria-label={todo.text} />
            <span className="studio-checkmark" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none"><path d="m4 10 4 4 8-8" /></svg>
            </span>
            <span className="task-text">{todo.text}</span>
          </label>
          <span className="task-tag">{updatingId === todo._id ? "SAVING" : todo.completed ? "DONE" : "OPEN"}</span>
        </li>
      ))}
    </ul>
  );
}
