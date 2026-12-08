"use client";
import { ICON } from "@/constants/Icons";
import IconSvg from "./IconSvg";
import { useState } from "react";
import Button from "./buttons/button";
import { Board } from "@/types/types";
import BoardMenu from "./BoardMenu";
import AddNewTask from "./AddNewTask";
type HeaderProps = {
  board: Board[];
  boardSelected: number | null;
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
};

function Header({
  board,
  boardSelected,
  onBoardSelect,
  onAddBoard,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTaskMenuOpen, setIsTaskMenuOpen] = useState(false);
  const findBoard = board.find((b) => b.id === boardSelected);
  const currentBoard = findBoard?.name ?? "";
  function handleBoardMenu(status:boolean) {
    setIsMenuOpen(status)
  }

  return (
    <div className="relative">
      <header className="bg-card flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <IconSvg icon={ICON.logoMobile} className="h-6" />
          <div className="text-title-xl">
            {findBoard ? <p>{currentBoard}</p> : <p>No boards</p>}
          </div>
          <Button
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="h-1"
          >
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
            onClick={() => setIsTaskMenuOpen(!isTaskMenuOpen)}
          >
            <IconSvg icon={ICON.addTaskMobile} />
          </Button>

          <Button className="h-4">
            <IconSvg icon={ICON.verticalEllipsis} />
          </Button>
        </div>
      </header>
      {isTaskMenuOpen && (
        <AddNewTask board={board} boardSelected={boardSelected} />
      )}

      {isMenuOpen && (
        <BoardMenu
          board={board}
          onBoardSelect={onBoardSelect}
          onAddBoard={onAddBoard}
          onMenuOpen = {handleBoardMenu}
        />
      )}
    </div>
  );
}

export default Header;
