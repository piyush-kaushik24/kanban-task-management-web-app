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
  const [isOpen, setIsOpen] = useState(false);
  function handleOpen(status: boolean) {
    setIsOpen(status);
  }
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
    setIsOpen(true);
  }
  const columnColors = ["#49c4e5", "#a8a4fe", "#d54044"];

  return (
    <main className="min-h-screen overflow-auto px-4 py-6">
      <ul className="flex gap-6">
        {board
          .filter(({ id }) => id === boardSelected)
          .flatMap(({ columns }) =>
            columns.map((col, index) => (
              <li key={col.id} className="min-w-70">
                <p className="text-title-sm text-text-muted flex items-center gap-2 uppercase">
                  <span
                    className="h-4 w-4 rounded-full"
                    style={{
                      backgroundColor: columnColors[index % columns.length],
                    }}
                  ></span>
                  <span> {col.name}</span>
                  <span>({col.task.length})</span>
                </p>
                {col.task.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => handleTaskClick(col.id, task.id)}
                    className="bg-card shadow-card mt-5 flex w-full flex-col gap-2 rounded-xl px-4 py-6 text-left"
                  >
                    <span className="text-title-md">{task.title}</span>
                    <span className="text-body text-text-muted flex gap-1">
                      <span>
                        {task.subTask.filter((task) => task.status).length}
                        {""} of
                      </span>
                      <span>
                        {task.subTask.length}
                        {""} subtask
                      </span>
                    </span>
                  </button>
                ))}
              </li>
            )),
          )}
      </ul>
      {isOpen && (
        <Subtask
          key={currentTask?.id}
          currentSubTask={currentSubTask}
          currentBoard={currentBoard}
          currentTask={currentTask}
          currentCol={currentCol}
          onOpen={handleOpen}
          isOpen={isOpen}
          board = {board}
          boardSelected = {boardSelected}
        />
      )}
    </main>
  );
}

export default Columns;
