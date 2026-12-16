"use client";
import { ICON } from "@/constants/Icons";
import IconSvg from "./IconSvg";
import { useState } from "react";
import Button from "./buttons/button";
import { Board, MenuProps } from "@/types/types";
import BoardMenu from "./BoardMenu";
import AddNewTask from "./AddNewTask";
import ActionsMenu from "./ActionsMenu";
import EditBoard from "./EditBoard";
import { deleteBoard } from "@/lib/actions";
import DeleteModel from "./DeleteModel";
import { logOut } from "@/lib/auth";
type HeaderProps = {
  board: Board[];
  boardSelected: number | null;
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
  selectedBoard: number;
};

function Header({
  board,
  boardSelected,
  onBoardSelect,
  onAddBoard,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTaskMenuOpen, setIsTaskMenuOpen] = useState(false);
  const [boardId, setBoardId] = useState<number | null>(null);
  const [isEditingBoard, setIsEditingBoard] = useState(false);
  const [isActionMenu, setIsActionMenu] = useState(false);
  const [isDeleteModel, setIsDeleteModel] = useState(false);

  async function handleLogOut() {
    const result = await logOut();
  }

  const findBoard = board.find((b) => b.id === boardSelected);
  const currentBoard = findBoard?.name ?? "";
  function handleBoardMenu(status: boolean) {
    setIsMenuOpen(status);
  }
  function handleSelectedBoard(id: number) {
    setBoardId(id);
  }
  function handleEditBoard(status: boolean) {
    setIsEditingBoard(status);
  }
  function handleActionMenu(status: boolean) {
    setIsActionMenu(status);
  }
  function handleDeleteModel(status: boolean) {
    setIsDeleteModel(status);
  }
  async function handleDeleteBoard() {
    if (!boardSelected) {
      return;
    }
    const result = await deleteBoard(boardSelected);
  }
  const menuItems: MenuProps[] = [
    {
      label: "Edit Board",
      onClick: () => setIsEditingBoard(true),
    },
    {
      label: "Delete Board",
      variant: "danger",
      onClick: () => setIsDeleteModel(true),
    },
  ];

  return (
    <div className="relative">
      <header className="bg-card flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <IconSvg icon={ICON.logoMobile} className="h-6" />
          <Button
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2"
          >
            <span className="text-title-lg">
              {findBoard ? <p>{currentBoard}</p> : <p>No boards</p>}
            </span>
            {isMenuOpen ? (
              <IconSvg icon={ICON.chevronUp} />
            ) : (
              <IconSvg icon={ICON.chevronDown} />
            )}
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <Button
            className="bg-brand flex h-8 w-12 items-center justify-center rounded-full"
            onClick={() => setIsTaskMenuOpen(true)}
          >
            <IconSvg icon={ICON.addTaskMobile} />
          </Button>
          <Button onClick={handleLogOut}>
            <IconSvg icon={ICON.logOut} />
          </Button>

          <Button onClick={() => setIsActionMenu(true)} className="h-4">
            <IconSvg icon={ICON.verticalEllipsis} />
          </Button>
        </div>
      </header>
      {isTaskMenuOpen && (
        <AddNewTask
          board={board}
          boardSelected={boardSelected}
          onOpen={setIsTaskMenuOpen}
          isOpen={isTaskMenuOpen}
        />
      )}

      {isMenuOpen && (
        <BoardMenu
          board={board}
          onBoardSelect={onBoardSelect}
          onAddBoard={onAddBoard}
          onMenuOpen={handleBoardMenu}
          isMenuOpen={isMenuOpen}
          selectedBoard={boardId}
          onSelect={handleSelectedBoard}
        />
      )}
      {isActionMenu && (
        <ActionsMenu
          onClose={handleActionMenu}
          // onDelete={handleDeleteBoard}
          menu={menuItems}
        />
      )}
      {isEditingBoard && (
        <EditBoard
          isOpen={isEditingBoard}
          onOpen={handleEditBoard}
          currentBoard={findBoard}
        />
      )}
      {isDeleteModel && (
        <DeleteModel
          text="board"
          text2="board? This action will remove all columns and tasks and cannot be reversed."
          current={findBoard?.name}
          isOpen={isDeleteModel}
          onOpen={handleDeleteModel}
          onDelete={handleDeleteBoard}
        />
      )}
    </div>
  );
}

export default Header;
