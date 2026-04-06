"use client";

import { useState, useEffect, FormEvent } from "react";
import { Task } from "@/types";

const STORAGE_KEY = "dashboard-tasks";

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setTasks(JSON.parse(stored));
    } catch {
      // localStorage unavailable
    }
  }, []);

  function save(updated: Task[]) {
    setTasks(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  }

  function addTask(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    save([newTask, ...tasks]);
    setInput("");
  }

  function toggleTask(id: string) {
    save(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function deleteTask(id: string) {
    save(tasks.filter((t) => t.id !== id));
  }

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-700">Tasks</h2>
        {mounted && tasks.length > 0 && (
          <span className="text-xs text-slate-400">
            {completedCount}/{tasks.length} done
          </span>
        )}
      </div>

      <form onSubmit={addTask} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-400 bg-slate-50"
        />
        <button
          type="submit"
          className="text-sm px-4 py-2 bg-violet-500 text-white rounded-lg hover:bg-violet-600 transition-colors"
        >
          Add
        </button>
      </form>

      {!mounted && (
        <div className="text-sm text-slate-400 text-center py-4">
          Loading tasks...
        </div>
      )}

      {mounted && tasks.length === 0 && (
        <div className="text-sm text-slate-400 text-center py-6">
          No tasks yet. Add one above!
        </div>
      )}

      {mounted && tasks.length > 0 && (
        <ul className="flex flex-col gap-2 max-h-72 overflow-y-auto">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center gap-3 group rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors"
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
                  task.completed
                    ? "bg-violet-500 border-violet-500"
                    : "border-slate-300 hover:border-violet-400"
                }`}
                aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
              >
                {task.completed && (
                  <svg
                    className="w-full h-full text-white p-0.5"
                    viewBox="0 0 12 12"
                    fill="none"
                  >
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              <span
                className={`flex-1 text-sm ${
                  task.completed ? "line-through text-slate-400" : "text-slate-700"
                }`}
              >
                {task.text}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 transition-all text-lg leading-none"
                aria-label="Delete task"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {mounted && completedCount > 0 && (
        <button
          onClick={() => save(tasks.filter((t) => !t.completed))}
          className="text-xs text-slate-400 hover:text-red-400 transition-colors self-start"
        >
          Clear {completedCount} completed
        </button>
      )}
    </div>
  );
}
