import React from "react";

export default function TodoList({ todos, searching }) {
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
        <li key={todo._id || i} className="studio-task-row">
          <span className="task-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <span className="task-text">{todo.text}</span>
          <span className="task-tag">TASK</span>
        </li>
      ))}
    </ul>
  );
}
