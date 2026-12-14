"use client";

import Button from "@/components/buttons/button";
import FormSubmit from "@/components/buttons/FormSubmit";
import Input from "@/components/Input";
import { useState } from "react";
import IconSvg from "./IconSvg";
import { ICON } from "@/constants/Icons";
import { Board } from "@/types/types";
import StatusMenu from "./StatusMenu";
import { addTask } from "@/lib/actions";
import Dialog from "./Dialog";

type Task = {
  id: string;
  name: string;
  title: string;
};
type TaskError = {
  title: string;
  description: string;
  subtask: string[];
};
type AddNewTaskProps = {
  board: Board[];
  boardSelected: number | null;
  onOpen: (status: boolean) => void;
  isOpen: boolean;
};
function AddNewTask({ board, boardSelected, isOpen, onOpen }: AddNewTaskProps) {
  const [task, setTask] = useState<Task[] | []>([]);
  const [error, setError] = useState<TaskError | null>(null);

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
    setTask([...task, newTask]);
  }
  async function handleSubmitTask(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    setError(null);
    const result = await addTask(formdata);
    if (result?.error) {
      setError(result.error);
    }
  }
  function handleSubtaskValue(value: string, index: number) {
    setTask((prev) =>
      prev.map((task, i) => (i === index ? { ...task, title: value } : task)),
    );
  }
  function handleDeleteSubtask(id: string, index: number) {
    if (error?.subtask) {
      setError({
        ...error,
        subtask: error?.subtask.filter((_, i) => i !== index),
      });
    }

    setTask((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <Dialog onOpen={onOpen} isOpen={isOpen}>
      <div className="p-6">
        <h2>Add New Task</h2>
        <form onSubmit={handleSubmitTask} className="flex flex-col gap-6">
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
              name="task-description"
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
              {task.map((task, index) => (
                <li key={task.id} className="mb-3 flex items-center gap-4">
                  <Input
                    id={`subtask-${task.id}`}
                    name={task.name}
                    value={task.title}
                    errorMessage={error?.subtask?.[index]}
                    placeholder="e.g. Make coffee"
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
                  <Button
                    type="button"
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

          <FormSubmit className="w-full py-2">Create Task</FormSubmit>
        </form>
      </div>
    </Dialog>
  );
}

export default AddNewTask;
