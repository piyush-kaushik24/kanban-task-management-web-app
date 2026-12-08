"use client";
import { Board } from "@/types/types";
import IconSvg from "./IconSvg";
import { ICON } from "@/constants/Icons";
import Button from "./buttons/button";
import { useState } from "react";

type BoardMenuProps = {
  board: Board[];
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
  onMenuOpen: (status: boolean) => void;
};

function BoardMenu({
  board,
  onBoardSelect,
  onAddBoard,
  onMenuOpen,
}: BoardMenuProps) {
  const [isBoardMenuOpen, setIsBoardMenuOpen] = useState(false);
  const boardsTotal = board.length;
  return (
    <div className="bg-card text-text-muted text-title-md absolute top-full left-1/2 mt-4 flex h-80.5 w-66 -translate-x-1/2 flex-col gap-3 rounded-xl py-4 pr-4">
      <p>ALL BOARDS ( {boardsTotal} )</p>
      <ul>
        {board.map(({ id, name }) => (
          <li key={id}>
            <button
              type="button"
              className="flex h-12 w-full items-center gap-3"
              onClick={() => onBoardSelect(id)}
            >
              <IconSvg icon={ICON.board} />
              <p>{name}</p>
            </button>
          </li>
        ))}
      </ul>
      <Button
        className="text-brand flex gap-3"
        onClick={() => {
          onAddBoard(true);
          onMenuOpen(false);
        }}
      >
        <IconSvg icon={ICON.board} />
        <span> + Create New Boar</span>
      </Button>
    </div>
  );
}

export default BoardMenu;
