import { FilterType } from "@/types";

interface Props {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
}

export default function TaskFilter({ filter, setFilter }: Props) {
  return (
    <div className="flex gap-2">
      <button
        className="rounded border px-3 py-1 disabled:bg-slate-200"
        disabled={filter === "all"}
        onClick={() => setFilter("all")}
      >
        All
      </button>
      <button
        className="rounded border px-3 py-1 disabled:bg-slate-200"
        disabled={filter === "pending"}
        onClick={() => setFilter("pending")}
      >
        Pending
      </button>
      <button
        className="rounded border px-3 py-1 disabled:bg-slate-200"
        disabled={filter === "completed"}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
    </div>
  );
}
