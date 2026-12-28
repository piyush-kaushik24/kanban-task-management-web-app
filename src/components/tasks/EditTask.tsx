import { useReducer, useState } from "react";
import Dialog from "../overlays/Dialog";
import Input from "../forms/Input";
import Button from "../buttons/button";
import FormSubmit from "../buttons/FormSubmit";
import IconSvg, { ICON } from "@/components/ui/Icons";
import { Board, Column, SubTask, Task } from "@/types/types";
import { editTask } from "@/lib/actions";
import Select from "../forms/Select";
import Label from "../forms/Label";
import { editSubtaskReducer } from "@/reducers/EditSubtaskReducer";
import ErrorMessage from "../feedback/ErrorMessage";
type EditTaskProps = {
  onOpen: (status: boolean) => void;
  isOpen: boolean;
  currentCol: Column | null;
  currentBoard: Board | undefined;
  currentTask: Task | null;
  currentSubTask: SubTask[] | null | undefined;
};
type EditTask = {
  id: string;
  name: string;
  title: string;
};

function EditTask({
  onOpen,
  isOpen,
  currentCol,
  currentBoard,
  currentTask,
  currentSubTask,
}: EditTaskProps) {
  const [activeCol, setActiveCol] = useState(
    currentCol?.id ? String(currentCol.id) : "",
  );

  const [{ editSubtasks, error }, dispatch] = useReducer(editSubtaskReducer, {
    editSubtasks: currentSubTask ?? [],
    error: null,
  });

  const [taskForm, setTaskForm] = useState({
    title: currentTask?.title,
    description: currentTask?.description,
  });

  function handleSubtask() {
    const newTask = {
      subTaskId: -Date.now(),
      subTaskTitle: "",
      status: false,
    };
    dispatch({
      type: "add_subtask",
      value: newTask,
    });
  }
  async function handleEditTask(formdata: FormData) {
    dispatch({
      type: "set_errors",
      error: null,
    });
    const result = await editTask(formdata);

    if (result?.error) {
      dispatch({
        type: "set_errors",
        error: result?.error,
      });
    } else {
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
  function handleDeleteSubtask(id: number, index: number) {
    dispatch({
      type: "delete_subtask",
      id: id,
      index: index,
    });
  }
  function handleActivecol(name: string) {
    setActiveCol(name);
  }

  return (
    <Dialog onOpen={onOpen} isOpen={isOpen} title="Edit Task">
      {error?.form && <ErrorMessage message={error.form} />}
      <form
        action={handleEditTask}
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
          name="title"
          placeholder="e.g. Take coffee break"
          errorMessage={error?.title}
          onChange={(e) => {
            setTaskForm({ ...taskForm, title: e.target.value });
            dispatch({
              type: "clear_field",
              field: "title",
            });
          }}
        />
        <div>
          <Label htmlFor="description">Description</Label>
          <textarea
            value={taskForm.description}
            name="description"
            id="description"
            placeholder="e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little."
            className="ring-border mt-2 min-h-28 w-full rounded-lg px-4 py-1.5 ring-2"
            onChange={(e) => {
              setTaskForm({ ...taskForm, description: e.target.value });
              dispatch({
                type: "clear_field",
                field: "description",
              });
            }}
          ></textarea>
          {error?.description && (
            <p className="text-caption text-danger mt-1">{error.description}</p>
          )}
        </div>

        <div>
          <p className="text-text-muted text-sm font-bold">Subtasks</p>
          <ul>
            {editSubtasks?.map((task, index) => (
              <li
                key={task.subTaskId}
                className="mb-3 grid grid-cols-[1fr_2rem]"
              >
                <Input
                  id={`subtask-${task.subTaskId}`}
                  name="subtask"
                  value={task.subTaskTitle}
                  errorMessage={error?.subtask?.[index]}
                  aria-label={`Subtask ${index + 1}`}
                  onChange={(e) => {
                    handleSubtaskValue(e.target.value, index);
                  }}
                />
                <input
                  type="hidden"
                  name="subtaskId"
                  value={
                    typeof task.subTaskId === "number" && task.subTaskId > 0
                      ? task.subTaskId
                      : ""
                  }
                />
                <Button
                  type="button"
                  aria-label={`Remove Subtask${index + 1}`}
                  onClick={() => handleDeleteSubtask(task.subTaskId, index)}
                  className="justify-self-end"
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
        <Select
          name="colId"
          id="columns"
          value={activeCol}
          onChange={(e) => handleActivecol(e.target.value)}
        >
          {currentBoard?.columns.map((col) => (
            <option key={col.id} value={col.id}>
              {col.name}
            </option>
          ))}
        </Select>
        <FormSubmit text="Saving..." className="w-full py-2">
          {error?.form ? "Try again" : "Save Changes"}
        </FormSubmit>
        <input type="hidden" name="taskId" value={currentTask?.id} />
      </form>
    </Dialog>
  );
}

export default EditTask;
