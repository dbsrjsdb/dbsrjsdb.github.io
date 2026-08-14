"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { STORAGE_KEY, Todo } from "@/lib/todos";

type Filter = "all" | "active" | "completed";

const initialTodos: Todo[] = [];

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setTodos(JSON.parse(stored) as Todo[]);
    } catch { /* Use the empty list if storage is unavailable or malformed. */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, hydrated]);

  const visibleTodos = useMemo(() => todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  }), [todos, filter]);
  const remaining = todos.filter((todo) => !todo.completed).length;

  function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTodos((current) => [{ id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() }, ...current]);
    setInput("");
  }

  function saveEdit(id: string) {
    const text = editingText.trim();
    if (text) setTodos((current) => current.map((todo) => todo.id === id ? { ...todo, text } : todo));
    setEditingId(null);
  }

  return (
    <main className="min-h-screen px-5 py-10 sm:px-8 sm:py-16">
      <section className="mx-auto max-w-2xl">
        <header className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">Your day, in focus</p>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Daylist<span className="text-[var(--accent)]">.</span></h1>
          </div>
          <p className="mb-1 text-right text-sm text-[var(--muted)]"><span className="font-bold text-[var(--ink)]">{remaining}</span><br />{remaining === 1 ? "task" : "tasks"} left</p>
        </header>

        <form onSubmit={addTodo} className="mb-7 flex rounded-2xl border border-[var(--line)] bg-white p-2 shadow-sm">
          <input aria-label="New todo" value={input} onChange={(event) => setInput(event.target.value)} placeholder="What needs doing?" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base outline-none placeholder:text-[#9aa69d]" />
          <button type="submit" className="rounded-xl bg-[var(--accent)] px-5 py-3 font-bold text-white transition hover:bg-[#1e553a]">Add</button>
        </form>

        <nav aria-label="Filter todos" className="mb-5 flex gap-1 rounded-xl bg-[#edf2ed] p-1">
          {(["all", "active", "completed"] as Filter[]).map((name) => (
            <button key={name} type="button" onClick={() => setFilter(name)} className={`flex-1 rounded-lg px-3 py-2 text-sm font-bold capitalize transition ${filter === name ? "bg-white text-[var(--ink)] shadow-sm" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}>{name}</button>
          ))}
        </nav>

        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-sm">
          {visibleTodos.length === 0 ? (
            <div className="px-6 py-16 text-center"><div className="mb-4 text-4xl" aria-hidden="true">✦</div><h2 className="mb-2 text-lg font-bold">{todos.length === 0 ? "A clear mind starts here" : `No ${filter} tasks`}</h2><p className="text-sm text-[var(--muted)]">{todos.length === 0 ? "Add your first todo above and make today count." : "Try another filter to see your list."}</p></div>
          ) : (
            <ul aria-label="Todo items">
              {visibleTodos.map((todo) => (
                <li key={todo.id} className="group flex items-center gap-3 border-b border-[var(--line)] px-4 py-4 last:border-0 sm:px-5">
                  <button type="button" aria-label={todo.completed ? `Mark ${todo.text} active` : `Complete ${todo.text}`} onClick={() => setTodos((current) => current.map((item) => item.id === todo.id ? { ...item, completed: !item.completed } : item))} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition ${todo.completed ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-[#b8c6ba] hover:border-[var(--accent)]"}`}>{todo.completed && "✓"}</button>
                  {editingId === todo.id ? <input autoFocus aria-label="Edit todo" value={editingText} onChange={(event) => setEditingText(event.target.value)} onBlur={() => saveEdit(todo.id)} onKeyDown={(event) => { if (event.key === "Enter") saveEdit(todo.id); if (event.key === "Escape") setEditingId(null); }} className="min-w-0 flex-1 rounded-lg border border-[var(--accent)] px-2 py-1 outline-none" /> : <span className={`min-w-0 flex-1 break-words ${todo.completed ? "text-[var(--muted)] line-through" : ""}`}>{todo.text}</span>}
                  <div className="flex shrink-0 gap-1 opacity-100 sm:opacity-0 sm:transition group-hover:opacity-100 group-focus-within:opacity-100">
                    <button type="button" aria-label={`Edit ${todo.text}`} onClick={() => { setEditingId(todo.id); setEditingText(todo.text); }} className="rounded-lg px-2 py-1 text-sm text-[var(--muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]">Edit</button>
                    <button type="button" aria-label={`Delete ${todo.text}`} onClick={() => setTodos((current) => current.filter((item) => item.id !== todo.id))} className="rounded-lg px-2 py-1 text-sm text-[var(--muted)] hover:bg-[#fcebea] hover:text-[#b4473c]">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="mt-5 text-center text-xs text-[var(--muted)]">Saved automatically in this browser</p>
      </section>
    </main>
  );
}
