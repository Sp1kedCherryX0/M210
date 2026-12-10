import React, { useState } from "react";

export default function AddTodo({ handleAddTodo, saving, disabled }) {
  const [value, setValue] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const text = value.trim();
    if (!text || saving || disabled) return;
    if (await handleAddTodo(text)) setValue("");
  }

  return (
    <form className="studio-add" onSubmit={handleSubmit}>
      <label className="studio-input-wrap">
        <span className="studio-input-label">NEW TASK</span>
        <input name="value" type="text" aria-label="New task" required
          placeholder="What needs to be done?" value={value}
          disabled={saving || disabled} onChange={(e) => setValue(e.target.value)} />
      </label>
      <button type="submit" className="studio-add-button" disabled={!value.trim() || saving || disabled}>
        <span aria-hidden="true">+</span> {saving ? "Adding…" : "Add Todo"}
      </button>
    </form>
  );
}
