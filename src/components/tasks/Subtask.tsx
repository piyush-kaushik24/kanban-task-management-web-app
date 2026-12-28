import {
  Board,
  Column,
  FormError,
  MenuProps,
  SubTask,
  Task,
} from "@/types/types";
import { useState } from "react";
import Dialog from "../overlays/Dialog";
import EditTask from "./EditTask";
import Button from "../buttons/button";
import IconSvg, { ICON } from "@/components/ui/Icons";
import ActionsMenu from "../menus/ActionsMenu";
import { deleteTask, updateSubtaskStatus, updateTaskCol } from "@/lib/actions";
import DeleteModel from "../overlays/DeleteModel";
import Select from "../forms/Select";
import AlertModel from "../overlays/AlertModel";
import Loader from "../feedback/Loader";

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
  const [showLoader, setShowLoader] = useState(false);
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
    setShowLoader(true);
    const result = await deleteTask(currentTask.id);
    if (result?.error) {
      setError(result.error);
    }
    setIsDeleteModel(false);
    setShowLoader(false);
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
              <li key={task.subTaskId}>
                <label
                  htmlFor={`subTask-${task.subTaskId}`}
                  className="bg-page hover:bg-brand-hover/20 group/subtask has-focus-visible:outline-brand flex cursor-pointer items-center gap-4 rounded-lg p-4 text-sm font-bold has-focus-visible:outline-2"
                >
                  <span className="grid">
                    <input
                      name="subtask"
                      id={`subTask-${task.subTaskId}`}
                      defaultChecked={task.status}
                      type="checkbox"
                      onChange={async (e) => {
                        const newStatus = e.currentTarget.checked;

                        await handleUpdateStatus(task.subTaskId, newStatus);
                      }}

                      className="border-text-muted group-has-checked/subtask:bg-brand group-has-checked/subtask:border-brand col-start-1 row-start-1 size-4 appearance-none rounded-sm border-2 focus-visible:outline-transparent"
                    />
                    <IconSvg
                      icon={ICON.check}
                      className="col-start-1 row-start-1 hidden place-self-center group-has-checked/subtask:block"
                    />
                  </span>

                  <span className="group-has-checked/subtask:text-text-muted group-has-checked/subtask:decoration-text-main group-has-checked/subtask:line-through">
                    {task.subTaskTitle}
                  </span>
                </label>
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
              onOpen={onOpen}
              onClose={handleActionMenu}
              menu={menuItems}
              className="absolute top-10 right-0"
            />
          )}
        </div>
      </Dialog>
      {showLoader && <Loader />}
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
