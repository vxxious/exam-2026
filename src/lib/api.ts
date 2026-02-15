import type {
  TodosResponse,
  TodoResponse,
  AuthResponse,
  UserResponse,
  CreateTodoInput,
  UpdateTodoInput,
  LoginInput,
  SignupInput,
} from "@/types/todo";

const BASE_URL = "https://api.oluwasetemi.dev";

function getToken(): string | null {
  return localStorage.getItem("auth_token");
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({ message: res.statusText }));
    const msg =
      typeof errorBody.message === "string"
        ? errorBody.message
        : typeof errorBody.error === "string"
          ? errorBody.error
          : typeof errorBody.error === "object" && errorBody.error?.issues
            ? errorBody.error.issues.map((i: { message: string }) => i.message).join(", ")
            : `Request failed: ${res.status}`;
    throw new Error(msg);
  }

  const text = await res.text();
  return (text ? JSON.parse(text) : {}) as T;
}

// Tasks
export function fetchTodos(page = 1, limit = 10) {
  return request<TodosResponse>(`/tasks?page=${page}&limit=${limit}`);
}

export function fetchTodo(id: string) {
  return request<TodoResponse>(`/tasks/${id}`);
}

export function createTodo(data: CreateTodoInput) {
  return request<TodoResponse>("/tasks", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateTodo(id: string, data: UpdateTodoInput) {
  return request<TodoResponse>(`/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteTodo(id: string) {
  return request<{ success: boolean }>(`/tasks/${id}`, {
    method: "DELETE",
  });
}

// Auth
export function login(data: LoginInput) {
  return request<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function signup(data: SignupInput) {
  return request<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function fetchCurrentUser() {
  return request<UserResponse>("/auth/me");
}

export function logout() {
  return request<{ success: boolean }>("/auth/logout", {
    method: "POST",
  });
}
