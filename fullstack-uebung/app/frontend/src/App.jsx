import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.scss";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  async function loadTodos() {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get("/api");
      setTodos(response.data.data);
    } catch {
      setError("Could not load your tasks. Check the connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadTodos(); }, []);

  async function handleAddTodo(value) {
    setSaving(true);
    setError("");
    try {
      const response = await axios.post("/api/todos", { text: value });
      setTodos((current) => [...current, response.data.data]);
      setQuery("");
      return true;
    } catch {
      setError("Your task could not be saved. Please try again.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(todo) {
    if (!todo._id || updatingId || saving || loading) return;
    setUpdatingId(todo._id);
    setError("");
    try {
      const response = await axios.patch(`/api/todos/${todo._id}`, {
        completed: !Boolean(todo.completed),
      });
      const updated = response.data.data;
      setTodos((current) =>
        current.map((item) => item._id === todo._id ? { ...item, ...updated } : item)
      );
    } catch {
      setError("Could not update this task. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  }

  const completedCount = todos.filter((todo) => todo.completed).length;
  const progress = todos.length ? Math.round(completedCount / todos.length * 100) : 0;
  const visible = todos.filter((todo) =>
    String(todo.text).toLowerCase().includes(query.trim().toLowerCase())
  );
  const date = new Intl.DateTimeFormat("en-GB", {
    weekday: "long", day: "numeric", month: "long"
  }).format(new Date());

  return (
    <div className="todo-studio">
      <div className="studio-shell">
        <header className="studio-nav">
          <div className="studio-brand">
            <span className="studio-logo" aria-hidden="true"><i /><i /><i /><i /></span>
            <span>form<span className="brand-dot">.</span> <small>task studio</small></span>
          </div>
          <span className="studio-edition">M210 <span /> WORKSPACE</span>
        </header>

        <main>
          <section className="studio-hero" aria-labelledby="studio-title">
            <div className="hero-copy">
              <p className="studio-eyebrow"><span /> PERSONAL WORKSPACE / 01</p>
              <h1 id="studio-title">Make space.<br /><span>Get things done.</span></h1>
              <p>A little clarity goes a long way. Organise your thoughts, one task at a time.</p>
              <div className="hero-date"><span aria-hidden="true">✳</span> {date}</div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="art-stripe" /><div className="art-dots" />
              <div className="art-ring" /><div className="art-orbit" />
              <div className="art-disc" /><div className="art-square" />
              <div className="art-label"><span>01 / FOCUS</span><strong>Less noise.<br />More clarity.</strong></div>
              <div className="art-caption">A SMALL STEP IS STILL A STEP.</div>
            </div>
          </section>

          <div className="studio-board">
            <aside className="studio-sidebar">
              <section className="studio-count" aria-label="Task count">
                <p className="studio-kicker">YOUR COLLECTION</p>
                <div className="count-number">{String(todos.length).padStart(2, "0")}</div>
                <p>{todos.length === 1 ? "Task in your list" : "Tasks in your list"}</p>
                <div className="studio-progress-label"><span>{completedCount} of {todos.length} done</span><span>{progress}%</span></div>
                <progress className="studio-progress" value={completedCount} max={todos.length || 1} aria-label="Task completion" />
                <div className="count-decoration" aria-hidden="true"><i /><i /><i /></div>
              </section>
              <section className="studio-note">
                <span className="note-mark" aria-hidden="true">✳</span>
                <p>Small actions.<br />Steady progress.</p>
                <small>Start with one thing.</small>
              </section>
            </aside>

            <section className="studio-tasks" aria-labelledby="tasks-title">
              <div className="tasks-heading">
                <div><p className="studio-kicker">01 / THE LIST</p><h2 id="tasks-title">Todos</h2></div>
                <button className="studio-refresh" type="button" onClick={loadTodos}
                  disabled={loading || saving || Boolean(updatingId)} aria-label="Refresh tasks" title="Refresh tasks">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6M20 5v6h-6" /></svg>
                  <span>Refresh</span>
                </button>
              </div>
              <AddTodo handleAddTodo={handleAddTodo} saving={saving} disabled={loading || Boolean(updatingId)} />
              {error && <div className="studio-error" role="alert">{error}</div>}
              <div className="tasks-toolbar">
                <span className="list-label">{query.trim() ? `${visible.length} of ${todos.length} tasks` : `${todos.length} ${todos.length === 1 ? "task" : "tasks"}`}</span>
                <label className="studio-search">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
                  <input type="search" placeholder="Find a task" aria-label="Find a task" value={query}
                    onChange={(e) => setQuery(e.target.value)} />
                </label>
              </div>
              {loading ? <p className="studio-loading" role="status">Loading your tasks…</p> :
                <TodoList todos={visible} searching={Boolean(query.trim())} onToggle={handleToggle}
                  busy={saving || Boolean(updatingId)} updatingId={updatingId} />}
            </section>
          </div>
        </main>
        <footer className="studio-footer">
          <span>FORM. / A LITTLE MORE ORGANISED.</span>
          <span>REACT <i /> EXPRESS <i /> MONGODB</span>
        </footer>
      </div>
    </div>
  );
}
