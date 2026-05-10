import { Task } from "@/types";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li className="flex items-center gap-3 rounded border bg-white p-3">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span className="flex-1">{task.completed ? <s>{task.title}</s> : task.title}</span>
      <small className="text-xs text-slate-500">{new Date(task.createdAt).toLocaleString()}</small>
      <button className="rounded border px-2 py-1" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}
