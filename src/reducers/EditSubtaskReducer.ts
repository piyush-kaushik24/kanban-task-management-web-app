import { TaskError } from "@/components/tasks/AddNewTask";
import { SubTask } from "@/types/types";

type EditSubtask = {
  subTaskId: number;
  subTaskTitle: string;
  status: boolean;
};
type Action =
  | { type: "add_subtask"; value: SubTask }
  | { type: "delete_subtask"; id: number; index: number }
  | { type: "edit_subtask"; value: string; index: number }
  | { type: "clear_field"; field: "title" | "description" }
  | { type: "set_errors"; error: null | TaskError };

type State = {
  editSubtasks: EditSubtask[];
  error: TaskError | null;
};

export function editSubtaskReducer(state: State, action: Action): State {
  switch (action.type) {
    case "add_subtask": {
      return {
        ...state,
        editSubtasks: [...state.editSubtasks, action.value],
      };
    }
    case "delete_subtask": {
      return {
        ...state,
        editSubtasks: state.editSubtasks.filter(
          (task) => task.subTaskId !== action.id,
        ),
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
        editSubtasks: state.editSubtasks.map((task, i) =>
          i === action.index ? { ...task, subTaskTitle: action.value } : task,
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

    case "clear_field": {
      if (!state.error) return state;

      return {
        ...state,
        error: { ...state.error, [action.field]: "" },
      };
    }
    case "set_errors": {
      return {
        ...state,
        error: action.error,
      };
    }
  }
}
