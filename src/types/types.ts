export type BoardRow = {
  boardId: number;
  boardName: string;
  columnId: number | null;
  colName: string | null;
};

export type Column = {
  id: number;
  name: string;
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
