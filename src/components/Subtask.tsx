"use client";
import { Board, Column, SubTask, Task } from "@/types/types";
import { useState } from "react";

type SubtaskProps = {
  currentSubTask: SubTask[] | null | undefined;
  currentBoard: Board | undefined;
  currentTask: Task | null;
  currentCol: Column | null;
};
function Subtask({
  currentSubTask,
  currentBoard,
  currentTask,
  currentCol,
}: SubtaskProps) {
  const [activeCol, setActiveCol] = useState(currentCol?.name);
  if (!currentSubTask || !currentBoard || !currentTask) {
    return;
  }

  const subtasksDone = currentSubTask.filter((task) => task.status).length;
  const totalSubtasks = currentSubTask.length;
  function handleActivecol(name: string) {
    setActiveCol(name);
  }

  return (
    <dialog
      open
      className="absolute top-1/2 left-1/2 h-3/4 w-full -translate-x-1/2 -translate-y-1/2 space-y-6 p-6"
    >
      <p className="text-title-lg">{currentTask.title}</p>
      <p className="text-text-muted">{currentTask.description}</p>
      <p>
        {subtasksDone} of {totalSubtasks}
      </p>
      <ul>
        {currentSubTask.map((task) => (
          <li key={task.subTaskId}>
            <label htmlFor="">{task.subTaskTitle}</label>
            <input
              id={`subTask-${task.subTaskId}`}
              checked={task.status}
              type="checkbox"
            />
          </li>
        ))}
        <select
          name=""
          id=""
          value={activeCol}
          onChange={(e) => handleActivecol(e.target.value)}
        >
          {currentBoard.columns.map((col) => (
            <option key={col.id} value={col.name}>
              {col.name}
            </option>
          ))}
        </select>
      </ul>
    </dialog>
  );
}

export default Subtask;
