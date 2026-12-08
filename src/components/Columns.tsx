"use client";

import { Board, Column, SubTask, Task } from "@/types/types";
import { useState } from "react";
import Subtask from "./Subtask";
type AddNewColumnProps = {
  board: Board[];
  boardSelected: number | null;
};
function Columns({ board, boardSelected }: AddNewColumnProps) {
  const [currentSubTask, setCurrentSubTask] = useState<SubTask[] | null>();
  const [currentCol, setCurrentCol] = useState<Column | null>(null);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const currentBoard = board.find((board) => board.id === boardSelected);

  function handleTaskClick(colId: number, taskId: number) {
    console.log(currentBoard);

    const currentCol = currentBoard?.columns.find((col) => col.id === colId);
    console.log(currentCol);
    if (currentCol) {
      setCurrentCol(currentCol);
    }

    const currentTask = currentCol?.task.find((task) => task.id === taskId);
    if (currentTask) {
      setCurrentTask(currentTask);
    }
    if (currentTask?.subTask) {
      setCurrentSubTask(currentTask.subTask);
    }
  }
  return (
    <main className="min-h-screen overflow-auto px-4 py-6">
      <ul className="flex gap-6">
        {board
          .filter(({ id }) => id === boardSelected)
          .flatMap(({ columns }) =>
            columns.map((col) => (
              <li key={col.id} className="min-w-70">
                <p>{col.name}</p>

                {col.task.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => handleTaskClick(col.id, task.id)}
                    className="bg-card mt-5 w-full rounded-xl px-4 py-6 text-left"
                  >
                    <span>{task.title}</span>
                  </button>
                ))}
              </li>
            )),
          )}
      </ul>
      <Subtask key={currentTask?.id}
        currentSubTask={currentSubTask}
        currentBoard={currentBoard}
        currentTask={currentTask}
        currentCol={currentCol}
      />
    </main>
  );
}

export default Columns;
