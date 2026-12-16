"use client";
import { useState } from "react";
import Dialog from "./Dialog";
import Input from "./Input";
import Button from "./buttons/button";
import FormSubmit from "./buttons/FormSubmit";
import IconSvg from "./IconSvg";
import { ICON } from "@/constants/Icons";
import { Board, Column, SubTask, Task } from "@/types/types";
import { editTask } from "@/lib/actions";
import Select from "./Select";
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
type TaskError = {
  title: string;
  description: string;
  subtask: string[];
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
  const [task, setTask] = useState(currentSubTask);
  const [error, setError] = useState<TaskError | null>(null);

  const [taskForm, setTaskForm] = useState({
    title: currentTask?.title,
    description: currentTask?.description,
  });
  const newTask = {
    subTaskId: -Date.now(),
    subTaskTitle: "",
    status: false,
  };
  function handleSubtask() {
    if (task) {
      setTask([...task, newTask]);
    }
  }
  async function handleSubmitTask(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);

    setError(null);
    const result = await editTask(formdata);
    if (result?.error) {
      setError(result.error);
    }
    // onOpen(false)
  }
  function handleSubtaskValue(value: string, index: number) {
    setTask((prev) =>
      prev?.map((task, i) =>
        i === index ? { ...task, subTaskTitle: value } : task,
      ),
    );
  }
  function handleDeleteSubtask(id: number, index: number) {
    if (error?.subtask) {
      setError({
        ...error,
        subtask: error?.subtask.filter((_, i) => i !== index),
      });
    }

    setTask((prev) => prev?.filter((task) => task.subTaskId !== id));
  }
  function handleActivecol(name: string) {
    setActiveCol(name);
  }

  return (
    <Dialog onOpen={onOpen} isOpen={isOpen}>
      <div className="p-6">
        <h2>Edit Task</h2>
        <form onSubmit={handleSubmitTask} className="flex flex-col gap-6">
          <Input
            value={taskForm.title}
            id="title"
            label="Title"
            name="title"
            placeholder="e.g. Take coffee break"
            errorMessage={error?.title}
            onChange={(e) => {
              setTaskForm({ ...taskForm, title: e.target.value });
              if (error) {
                setError({ ...error, title: "" });
              }
            }}
          />
          <div>
            <label htmlFor="description" className="text-sm">
              Description
            </label>
            <textarea
              value={taskForm.description}
              name="description"
              id="description"
              placeholder="e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little."
              className="ring-border mt-2 min-h-28 w-full rounded-lg px-4 py-1.5 ring-2"
              onChange={(e) => {
                setTaskForm({ ...taskForm, description: e.target.value });
                if (error) {
                  setError({ ...error, description: "" });
                }
              }}
            ></textarea>
          </div>
          {error?.description && (
            <p className="text-caption text-danger mt-1">{error.description}</p>
          )}
          <div>
            <p className="text-sm">Subtasks</p>
            <ul>
              {task?.map((task, index) => (
                <li
                  key={task.subTaskId}
                  className="mb-3 grid grid-cols-[1fr_2rem]"
                >
                  <Input
                    id={`subtask-${task.subTaskId}`}
                    name="subtask"
                    value={task.subTaskTitle}
                    errorMessage={error?.subtask?.[index]}
                    onChange={(e) => {
                      handleSubtaskValue(e.target.value, index);
                      if (error?.subtask) {
                        setError({
                          ...error,
                          subtask: error.subtask.map((err, i) =>
                            i === index ? "" : err,
                          ),
                        });
                      }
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
          <FormSubmit className="w-full py-2">Create Task</FormSubmit>
          <input type="hidden" name="taskId" value={currentTask?.id} />
        </form>
      </div>
    </Dialog>
  );
}

export default EditTask;
