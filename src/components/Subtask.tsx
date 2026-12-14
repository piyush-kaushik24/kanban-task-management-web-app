"use client";
import { Board, Column, SubTask, Task } from "@/types/types";
import { useState } from "react";
import Dialog from "./Dialog";
import EditTask from "./EditTask";
import Button from "./buttons/button";
import IconSvg from "./IconSvg";
import { ICON } from "@/constants/Icons";
import ActionMenu from "./ActionMenu";

type SubtaskProps = {
  currentSubTask: SubTask[] | null | undefined;
  currentBoard: Board | undefined;
  currentTask: Task | null;
  currentCol: Column | null;
  onOpen: (status: boolean) => void;
  isOpen: boolean;
  board: Board[];
  boardSelected: number | null;
};
function Subtask({
  currentSubTask,
  currentBoard,
  currentTask,
  currentCol,
  onOpen,
  isOpen,
}: SubtaskProps) {
  const [activeCol, setActiveCol] = useState(currentCol?.name);
  const [isEditing, setIsEditing] = useState(false);
  const [isActionMenu, setIsActionMenu] = useState(false);
  function handleEditMenu(status: boolean) {
    setIsEditing(status);
  }
  function handleActionMenu(status: boolean) {
    setIsActionMenu(status);
  }
  if (!currentSubTask || !currentBoard || !currentTask) {
    return null;
  }

  const subtasksDone = currentSubTask.filter((task) => task.status).length;
  const totalSubtasks = currentSubTask.length;
  function handleActivecol(name: string) {
    setActiveCol(name);
  }

  return (
    <div>
      <Dialog onOpen={onOpen} isOpen={isOpen}>
        <div className="relative flex flex-col gap-6 p-6">
          <div className="grid grid-cols-[1fr_2rem]">
            <p className="text-title-lg">{currentTask.title}</p>
            <Button
              onClick={() => setIsActionMenu(!isActionMenu)}
              className="justify-self-end"
            >
              <IconSvg icon={ICON.verticalEllipsis} />
            </Button>
          </div>
          {currentTask.description ? (
            <p className="text-text-muted">{currentTask.description}</p>
          ) : null}

          <p className="text-text-muted text-sm font-bold">
            Subtasks ( {subtasksDone} of {totalSubtasks} )
          </p>
          <ul className="space-y-2">
            {currentSubTask.map((task) => (
              <li
                key={task.subTaskId}
                className="bg-page flex flex-row-reverse items-center justify-end gap-4 rounded-lg p-4 text-sm font-bold"
              >
                {/* <label htmlFor="">{task.subTaskTitle}</label>
                <input
                  id={`subTask-${task.subTaskId}`}
                  checked={task.status}
                  type="checkbox"
                /> */}
              </li>
            ))}
          </ul>
          <div className="space-y-2">
            <p className="text-text-muted text-sm font-bold">Current Status</p>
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
          </div>
          {isActionMenu && (
            <ActionMenu onEdit={handleEditMenu} onAction={handleActionMenu} />
          )}
        </div>
      </Dialog>
      {isEditing && (
        <EditTask
          isOpen={isEditing}
          onOpen={handleEditMenu}
          currentCol={currentCol}
          currentBoard={currentBoard}
          currentTask={currentTask}
          currentSubTask={currentSubTask}
        />
      )}
    </div>
  );
}

export default Subtask;
