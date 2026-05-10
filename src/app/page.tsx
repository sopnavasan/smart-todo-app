"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Task } from "@/types";
import { getTasks } from "@/utils/localStorage";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const total = tasks.length;
  const completed = useMemo(() => tasks.filter((t) => t.completed).length, [tasks]);
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight text-slate-900">Smart Todo App</h1>
        <p className="mt-4 text-lg text-slate-500">
          Stay organised. Stay productive. One task at a time.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/tasks"
            className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white shadow-sm hover:bg-indigo-700"
          >
            Manage Tasks
          </Link>
          <Link
            href="/signup"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 hover:bg-slate-50"
          >
            Get Started
          </Link>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-indigo-100 bg-indigo-50 p-6 text-center">
          <p className="text-3xl font-bold text-indigo-700">{total}</p>
          <p className="mt-1 text-slate-600">Total Tasks</p>
        </article>
        <article className="rounded-xl border border-amber-100 bg-amber-50 p-6 text-center">
          <p className="text-3xl font-bold text-amber-700">{pending}</p>
          <p className="mt-1 text-slate-600">Pending</p>
        </article>
        <article className="rounded-xl border border-emerald-100 bg-emerald-50 p-6 text-center">
          <p className="text-3xl font-bold text-emerald-700">{completed}</p>
          <p className="mt-1 text-slate-600">Completed</p>
        </article>
      </div>

      <div className="mt-5">
        <div className="h-2 w-full rounded-full bg-slate-200">
          <div
            className="h-2 rounded-full bg-indigo-600 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-2 text-right text-sm text-slate-500">Progress: {percent}%</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Add Tasks Quickly</h2>
          <p className="mt-2 text-slate-500">Type your task and press Enter. Its that simple.</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Filter with Ease</h2>
          <p className="mt-2 text-slate-500">Switch between All, Pending, and Completed views.</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Saved Automatically</h2>
          <p className="mt-2 text-slate-500">All your tasks are stored in localStorage.</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Fully Responsive</h2>
          <p className="mt-2 text-slate-500">Works beautifully on desktop, tablet, and mobile.</p>
        </article>
      </div>
    </section>
  );
}
