"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("taskhub_user");
    if (!raw) {
      router.replace("/login");
      return;
    }
    try {
      setUser(JSON.parse(raw));
    } catch (err) {
      router.replace("/login");
    }
  }, [router]);

  function addTask(e) {
    e.preventDefault();
    if (!input.trim() || !dueDate) return;
    const newTask = {
      id: Date.now(),
      text: input.trim(),
      dueDate,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
    setInput("");
    setDueDate("");
  }

  function toggleComplete(id) {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function signOut() {
    localStorage.removeItem("taskhub_user");
    router.push("/login");
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-6">
        <div className="text-zinc-600">Checking session…</div>
      </div>
    );
  }

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-zinc-50 p-6">
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Header */}
        <div className="rounded-lg bg-white p-8 shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-zinc-900">Welcome, {user.name}</h1>
              <p className="mt-1 text-sm text-zinc-600">Manage your tasks efficiently.</p>
            </div>
            <button
              onClick={signOut}
              className="rounded-md border border-zinc-500 bg-white px-4 py-2 text-sm text-zinc-700 font-medium hover:bg-zinc-50"
            >
              Sign out
            </button>
          </div>
        </div>

        {/* Add Task Form */}
        <div className="rounded-lg bg-white p-6 shadow-md">
          <form onSubmit={addTask} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700">Add a new task</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter your task…"
                  className="flex-1 rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-700 placeholder-zinc-400 outline-none focus:border-black"
                />
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-40 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-700 placeholder-zinc-400 outline-none focus:border-black"
                />
                <button
                  type="submit"
                  className="rounded-md bg-zinc-900 px-6 py-2 text-sm font-medium text-white hover:opacity-95 disabled:opacity-60"
                  disabled={!input.trim() || !dueDate}
                >
                  Add
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Stats */}
        {tasks.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-white p-4 shadow-md text-center">
              <div className="text-2xl font-semibold text-zinc-900">{tasks.length}</div>
              <div className="text-xs text-zinc-600">Total tasks</div>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-md text-center">
              <div className="text-2xl font-semibold text-green-600">{completedCount}</div>
              <div className="text-xs text-zinc-600">Completed</div>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-md text-center sm:col-span-1 col-span-2">
              <div className="text-2xl font-semibold text-zinc-900">{tasks.length - completedCount}</div>
              <div className="text-xs text-zinc-600">Remaining</div>
            </div>
          </div>
        )}

        {/* Task List */}
        <div className="rounded-lg bg-white p-6 shadow-md">
          {tasks.length === 0 ? (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="mt-4 text-sm text-zinc-600">No tasks yet. Create one to get started!</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center gap-3 rounded-md border border-zinc-100 bg-zinc-50 p-4 hover:bg-white transition-colors"
                >
                  <button
                    onClick={() => toggleComplete(task.id)}
                    className={`flex-shrink-0 h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      task.completed
                        ? "border-green-500 bg-green-500"
                        : "border-zinc-300 hover:border-zinc-400"
                    }`}
                  >
                    {task.completed && (
                      <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  <span
                    className={`flex-1 text-sm transition-all ${
                      task.completed
                        ? "line-through text-zinc-400"
                        : "text-zinc-900"
                    }`}
                  >
                    {task.text}
                  </span>
                      {task.dueDate && (
                        <div className="text-xs text-zinc-500">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </div>
                      )}
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-zinc-400 hover:text-red-600 transition-colors"
                    title="Delete task"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
