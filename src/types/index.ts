export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export type FilterType = "all" | "pending" | "completed";

export interface User {
  name: string;
  email: string;
  password: string;
}