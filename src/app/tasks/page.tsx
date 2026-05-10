"use client";

import { useEffect, useMemo, useState } from "react";
import TaskFilter from "@/components/TaskFilter";
import TaskItem from "@/components/TaskItem";
import { FilterType, Task } from "@/types";
import { getTasks, saveTasks } from "@/utils/localStorage";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = () => {
    const value = title.trim();
    if (!value) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: value,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks((prev) => [newTask, ...prev]);
    setTitle("");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const filteredTasks = useMemo(() => {
    if (filter === "pending") return tasks.filter((task) => !task.completed);
    if (filter === "completed") return tasks.filter((task) => task.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <section className="mx-auto max-w-3xl p-4">
      <h1 className="text-2xl font-bold">Tasks</h1>
      <div className="mt-4 flex gap-2">
        <input
          className="flex-1 rounded border px-3 py-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
        />
        <button className="rounded bg-slate-900 px-4 py-2 text-white" onClick={addTask}>
          Add
        </button>
      </div>
      <div className="mt-3">
        <TaskFilter filter={filter} setFilter={setFilter} />
      </div>
      <p className="mt-3">
        <button className="rounded border px-3 py-1" onClick={clearCompleted}>
          Clear Completed
        </button>
      </p>
      {filteredTasks.length === 0 ? (
        <p className="mt-4 text-slate-500">No tasks found.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
