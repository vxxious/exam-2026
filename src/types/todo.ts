export type TodoStatus = "TODO" | "IN_PROGRESS" | "DONE";
export type TodoPriority = "LOW" | "MEDIUM" | "HIGH";

export interface Todo {
  id: string;
  name: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  start?: string | null;
  end?: string | null;
  duration?: number | null;
  archived: boolean;
  owner?: string | null;
  tags?: string | null;
  completedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TodosResponse {
  data: Todo[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export type TodoResponse = Todo;

export interface AuthResponse {
  success: boolean;
  token: string;
  data?: User;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role?: string;
  createdAt?: string;
}

export interface UserResponse {
  success: boolean;
  data: User;
}

export interface CreateTodoInput {
  name: string;
  description?: string;
  status: TodoStatus;
  priority?: TodoPriority;
}

export interface UpdateTodoInput {
  name?: string;
  description?: string;
  status?: TodoStatus;
  priority?: TodoPriority;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface SignupInput {
  name: string;
  email: string;
  password: string;
}
