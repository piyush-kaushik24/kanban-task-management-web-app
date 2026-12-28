import { TaskError } from "@/components/tasks/AddNewTask";

export type SubtaskItem = {
  id: string;
  name: string;
  title: string;
  placeholder?: string;
};

type Action =
  | { type: "add_subtask"; value: SubtaskItem }
  | { type: "delete_subtask"; id: string; index: number }
  | { type: "edit_subtask"; index: number; value: string }
  | { type: "set_errors"; error: null | TaskError }
  | { type: "clear_field_error"; field: "title" | "description" }
  | { type: "clear_subtasks"; value: SubtaskItem[] };

type State = {
  subtask: SubtaskItem[];
  error: TaskError | null;
};

export function subtasksReducer(state: State, action: Action): State {
  switch (action.type) {
    case "add_subtask": {
      return {
        ...state,
        subtask: [...state.subtask, action.value],
      };
    }

    case "delete_subtask": {
      return {
        ...state,
        subtask: state.subtask.filter((task) => task.id !== action.id),
        error: state.error?.subtask
          ? {
              ...state.error,
              subtask: state.error.subtask.filter((_, i) => i !== action.index),
            }
          : null,
      };
    }

    case "edit_subtask": {
      return {
        ...state,
        subtask: state.subtask.map((task, i) =>
          i === action.index ? { ...task, title: action.value } : task,
        ),

        error: state.error?.subtask
          ? {
              ...state.error,
              subtask: state.error.subtask.map((err, i) =>
                i === action.index ? "" : err,
              ),
            }
          : null,
      };
    }
    case "set_errors": {
      return {
        ...state,
        error: action.error,
      };
    }

    case "clear_field_error": {
      if (!state.error) return state;
      return {
        ...state,
        error: {
          ...state.error,
          [action.field]: "",
        },
      };
    }
    case "clear_subtasks": {
      return {
        ...state,
        subtask: action.value,
      };
    }
  }
}
