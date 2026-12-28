import Button from "@/components/buttons/button";
import FormSubmit from "@/components/buttons/FormSubmit";
import Input from "@/components/forms/Input";
import { useReducer, useState } from "react";
import IconSvg, { ICON } from "@/components/ui/Icons";
import { Board } from "@/types/types";
import StatusMenu from "../menus/StatusMenu";
import { addTask } from "@/lib/actions";
import Dialog from "../overlays/Dialog";
import Label from "../forms/Label";
import { subtasksReducer } from "@/reducers/subtasksReducer";
import AlertModel from "../overlays/AlertModel";

export type TaskError = {
  title?: string;
  description?: string;
  subtask?: string[];
  form?: string;
};
type AddNewTaskProps = {
  board: Board[];
  boardSelected: number | null;
  onOpen: (status: boolean) => void;
  isOpen: boolean;
};
function AddNewTask({ board, boardSelected, isOpen, onOpen }: AddNewTaskProps) {
  const initailvalue = [
    {
      id: "subtask-1",
      name: "subtask",
      title: "",
      placeholder: "e.g. Make coffee",
    },
    {
      id: "subtask-2",
      name: "subtask",
      title: "",
      placeholder: "e.g. Drink coffee & smile",
    },
  ];

  const [{ subtask, error }, dispatch] = useReducer(subtasksReducer, {
    subtask: initailvalue,
    error: null,
  });

  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
  });
  const newTask = {
    id: crypto.randomUUID(),
    name: "subtask",
    title: "",
  };
  function handleSubtask() {
    dispatch({
      type: "add_subtask",
      value: newTask,
    });
  }
  async function handleSubmitTask(formData: FormData) {
    dispatch({
      type: "set_errors",
      error: null,
    });
    const result = await addTask(formData);
    if (result?.error) {
      dispatch({
        type: "set_errors",
        error: result.error,
      });
    } else {
      setTaskForm({
        title: "",
        description: "",
      });
      dispatch({
        type: "clear_subtasks",
        value: initailvalue,
      });
      onOpen(false);
    }
  }
  function handleSubtaskValue(value: string, index: number) {
    dispatch({
      type: "edit_subtask",
      value: value,
      index: index,
    });
  }
  function handleDeleteSubtask(id: string, index: number) {
    dispatch({
      type: "delete_subtask",
      id: id,
      index: index,
    });
  }

  return (
    <div>
      {error?.form && <AlertModel key={error.form} message={error.form} />}
      <Dialog onOpen={onOpen} isOpen={isOpen} title="Add New Task ">
        <form
          action={handleSubmitTask}
          onSubmit={() =>
            dispatch({
              type: "set_errors",
              error: null,
            })
          }
          className="flex flex-col gap-6"
        >
          <Input
            value={taskForm.title}
            id="title"
            label="Title"
            name="task-title"
            placeholder="e.g. Take coffee break"
            errorMessage={error?.title}
            onChange={(e) => {
              setTaskForm({ ...taskForm, title: e.target.value });
              if (error) {
                dispatch({
                  type: "clear_field_error",
                  field: "title",
                });
              }
            }}
          />
          <div>
            <Label htmlFor="description"> Description</Label>
            <textarea
              value={taskForm.description}
              name="task-description"
              id="description"
              placeholder="e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little."
              className="ring-border mt-2 min-h-28 w-full rounded-lg px-4 py-1.5 ring-2"
              onChange={(e) => {
                setTaskForm({ ...taskForm, description: e.target.value });
                if (error) {
                  dispatch({
                    type: "clear_field_error",
                    field: "description",
                  });
                }
              }}
            ></textarea>
            {error?.description && (
              <p className="text-caption text-danger">{error.description}</p>
            )}
          </div>

          <div>
            <p className="text-text-muted text-sm font-bold">Subtasks</p>
            <ul>
              {subtask.map((task, index) => (
                <li key={task.id} className="mb-3 flex items-center gap-4">
                  <Input
                    id={`subtask-${task.id}`}
                    name={task.name}
                    value={task.title}
                    errorMessage={error?.subtask?.[index]}
                    aria-label={`Subtask ${index + 1}`}
                    placeholder={task.placeholder}
                    onChange={(e) => {
                      handleSubtaskValue(e.target.value, index);
                    }}
                  />
                  <Button
                    type="button"
                    aria-label={`Remove Subtask${index + 1}`}
                    onClick={() => handleDeleteSubtask(task.id, index)}
                  >
                    <IconSvg icon={ICON.cross} className="h-4.5" />
                  </Button>
                </li>
              ))}
              <Button
                type="button"
                onClick={handleSubtask}
                className="bg-btn-secondary text-brand w-full rounded-full py-2 font-bold"
              >
                + Add New Subtask
              </Button>
            </ul>
          </div>
          <StatusMenu
            key={boardSelected}
            board={board}
            boardSelected={boardSelected}
          />

          <FormSubmit text="Creating task..." className="w-full py-2">
            {error?.form ? "Try again" : "Create Task"}
          </FormSubmit>
        </form>
      </Dialog>
    </div>
  );
}

export default AddNewTask;
