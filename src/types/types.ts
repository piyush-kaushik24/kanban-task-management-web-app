export type BoardRow = {
  boardId: number;
  boardName: string;
  columnId: number | null;
  colName: string | null;
  taskId: number | null;
  taskName: string | null;
  taskDescription: string | null;
  subTaskId: number | null;
  subTaskTitle: string | null;
  status: boolean;
};

export type Column = {
  id: number;
  name: string;
  task: Task[];
};
export type Task = {
  id: number;
  title: string;
  description: string;
  subTask: SubTask[];
};

export type SubTask = {
  subTaskId: number;
  subTaskTitle: string;
  status: boolean;
};

export type Board = {
  id: number;
  name: string;
  columns: Column[];
};

export type FormError = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  board?: string;
  column?: string[];
};

export type AuthUser = {
  id: number;
  username: string;
};

export type MenuProps = {
  label: string;
  variant?: "default" | "danger";
  onClick: () => void | Promise<void>;
};
export type ThemePreference = "system" | "light" | "dark";
