import { Board, Column, SubTask, Task } from "@/types/types";
import { useState } from "react";
import Subtask from "../tasks/Subtask";
import NewColumn from "./NewColumns";
type AddNewColumnProps = {
  board: Board[];
  boardSelected: number | null;
  onOpen: (status: boolean) => void;
};
function Columns({ board, boardSelected, onOpen }: AddNewColumnProps) {
  const [currentSubTask, setCurrentSubTask] = useState<SubTask[] | null>();
  const [currentCol, setCurrentCol] = useState<Column | null>(null);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  function handleOpen(status: boolean) {
    setIsOpen(status);
  }

  const currentBoard = board.find((board) => board.id === boardSelected);

  function handleTaskClick(colId: number, taskId: number) {
    const currentCol = currentBoard?.columns.find((col) => col.id === colId);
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
  const columnColors = ["#49c4e5", "#8471f2", "#67e2ae"];

  return (
    <main className="min-h-0 flex-1 overflow-auto px-4 py-6">
      <ul className="flex min-h-full w-max gap-6">
        {board
          .filter(({ id }) => id === boardSelected)
          .flatMap(({ columns }) =>
            columns.map((col, index) => (
              <li key={col.id} className="flex min-w-70 flex-col">
                <div className="text-title-sm text-text-muted flex items-center gap-2">
                  <span
                    className="h-4 w-4 rounded-full"
                    style={{
                      backgroundColor: columnColors[index % columns.length],
                    }}
                  ></span>
                  <h2> {col.name}</h2>
                  <span>({col.task.length})</span>
                </div>
                <div
                  className={`${col.task.length <= 0 ? "outline-border mt-5 flex-1 rounded-xl outline-2" : ""}`}
                >
                  {col.task.map((task) => (
                    <button
                      key={task.id}
                      onClick={() => handleTaskClick(col.id, task.id)}
                      className="bg-card shadow-card group mt-5 flex w-full max-w-70 flex-col gap-2 rounded-xl px-4 py-6 text-left"
                    >
                      <span className="text-title-md group-hover:text-brand transition-all duration-300">
                        {task.title}
                      </span>
                      <span className="text-body text-text-muted flex gap-1 font-bold">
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
                </div>
              </li>
            )),
          )}
        <NewColumn onOpen={onOpen} />
      </ul>

      <Subtask
        key={currentTask?.id}
        currentSubTask={currentSubTask}
        currentBoard={currentBoard}
        currentTask={currentTask}
        currentCol={currentCol}
        onOpen={handleOpen}
        isOpen={isOpen}
        board={board}
        boardSelected={boardSelected}
      />
    </main>
  );
}

export default Columns;
