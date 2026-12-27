import {
  Board,
  Column,
  FormError,
  MenuProps,
  SubTask,
  Task,
} from "@/types/types";
import { useState } from "react";
import Dialog from "./Dialog";
import EditTask from "./EditTask";
import Button from "./buttons/button";
import IconSvg, { ICON } from "@/components/Icons";
import ActionsMenu from "./ActionsMenu";
import { deleteTask, updateSubtaskStatus, updateTaskCol } from "@/lib/actions";
import DeleteModel from "./DeleteModel";
import Select from "./Select";
import AlertModel from "./AlertModel";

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
  const [isDeleteModel, setIsDeleteModel] = useState(false);
  const [error, setError] = useState<FormError | null>(null);
  function handleEditMenu(status: boolean) {
    setIsEditing(status);
  }
  function handleActionMenu(status: boolean) {
    setIsActionMenu(status);
  }
  function handleDeleteModel(status: boolean) {
    setIsDeleteModel(status);
  }
  if (!currentSubTask || !currentBoard || !currentTask) {
    return null;
  }

  const subtasksDone = currentSubTask.filter((task) => task.status).length;
  const totalSubtasks = currentSubTask.length;
  function handleActivecol(name: string) {
    setActiveCol(name);
  }
  async function handleDeleteTask() {
    if (!currentTask?.id) {
      return;
    }
    setError(null);
    const result = await deleteTask(currentTask.id);
    if (result?.error) {
      setError(result.error);
    }
  }
  async function handleUpdateStatus(id: number, status: boolean) {
    setError(null);
    const result = await updateSubtaskStatus(id, status);
    if (result?.error) {
      setError(result.error);
    }
  }
  async function handleUpdateCol(taskId: number, colId: number) {
    setError(null);
    const result = await updateTaskCol(taskId, colId);
    if (result?.error) {
      setError(result.error);
    }
  }
  const menuItems: MenuProps[] = [
    {
      label: "Edit Task",
      onClick: () => setIsEditing(true),
    },
    {
      label: "Delete Task",
      variant: "danger",
      onClick: () => setIsDeleteModel(true),
    },
  ];

  return (
    <div>
      {error?.form && <AlertModel key={error.form} message={error.form} />}
      <Dialog onOpen={onOpen} isOpen={isOpen}>
        <div className="relative flex flex-col gap-6">
          <div className="grid grid-cols-[1fr_2rem]">
            <h2 className="text-title-lg">{currentTask.title}</h2>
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
                <label htmlFor={`subTask-${task.subTaskId}`}>
                  {task.status ? (
                    <del className="text-text-muted"> {task.subTaskTitle}</del>
                  ) : (
                    <span> {task.subTaskTitle}</span>
                  )}
                </label>
                <input
                  name="subtask"
                  id={`subTask-${task.subTaskId}`}
                  defaultChecked={task.status}
                  type="checkbox"
                  onChange={async (e) => {
                    const newStatus = e.currentTarget.checked;

                    await handleUpdateStatus(task.subTaskId, newStatus);
                  }}
                />
              </li>
            ))}
          </ul>
          <div className="space-y-2">
            <label
              htmlFor="currentStatus"
              className="text-text-muted text-sm font-bold"
            >
              Current Status
            </label>
            <Select
              name="currentStatus"
              id="currentStatus"
              value={activeCol}
              onChange={(e) => {
                handleActivecol(e.target.value);
                const selectedName = e.currentTarget.value;
                const selectedColumn = currentBoard.columns.find(
                  (col) => col.name === selectedName,
                );
                if (selectedColumn) {
                  handleUpdateCol(currentTask.id, selectedColumn.id);
                }
              }}
            >
              {currentBoard.columns.map((col) => (
                <option key={col.id} value={col.name}>
                  {col.name}
                </option>
              ))}
            </Select>
          </div>
          {isActionMenu && (
            <ActionsMenu
              onClose={handleActionMenu}
              menu={menuItems}
              className="absolute top-10 right-0"
            />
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
      {isDeleteModel && (
        <DeleteModel
          text="task"
          text2="task and its subtasks? This action cannot be reversed."
          current={currentTask.title}
          isOpen={isDeleteModel}
          onOpen={handleDeleteModel}
          onDelete={handleDeleteTask}
        />
      )}
    </div>
  );
}

export default Subtask;
