"use client";
import { Board, ThemePreference } from "@/types/types";
import IconSvg from "./IconSvg";
import { ICON } from "@/constants/Icons";
import Button from "./buttons/button";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

type BoardMenuProps = {
  board: Board[];
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
  onMenuOpen: (status: boolean) => void;
  onSelect: (id: number) => void;
  selectedBoard: number | null;
  isMenuOpen: boolean;
};

function BoardMenu({
  board,
  onBoardSelect,
  onAddBoard,
  onMenuOpen,
  isMenuOpen,
  selectedBoard,
  onSelect,
}: BoardMenuProps) {
  const [theme, setTheme] = useState<ThemePreference>("system");
  function handleTheme(theme: ThemePreference) {
    setTheme(theme);
  }
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (isMenuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isMenuOpen && dialog.open) {
      dialog.close();
    }
  }, [isMenuOpen]);

  const boardsTotal = board.length;
  return (
    <dialog
      onClose={() => onMenuOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onMenuOpen(false);
        }
      }}
      ref={dialogRef}
      className="fixed top-20 left-1/2 -translate-x-1/2"
    >
      <div className="bg-card text-text-muted text-title-md mt-4 flex h-80.5 w-66 flex-col gap-3 rounded-xl">
        <p className="px-7.5">ALL BOARDS ( {boardsTotal} )</p>
        <ul className="pr-4 pl-1.5">
          {board.map(({ id, name }) => (
            <li key={id}>
              <button
                aria-pressed={id === selectedBoard}
                type="button"
                className={`${id === selectedBoard ? "bg-brand rounded-r-full text-white" : ""} flex h-12 w-full items-center gap-3 px-6 focus-visible:rounded-r-full`}
                onClick={() => {
                  onBoardSelect(id);
                  onSelect(id);
                  onMenuOpen(false);
                }}
              >
                <IconSvg icon={ICON.board} />
                <p>{name}</p>
              </button>
            </li>
          ))}
          <Button
            className="text-brand flex gap-3 px-6 py-4 focus-visible:rounded-r-full"
            onClick={() => {
              onAddBoard(true);
              onMenuOpen(false);
            }}
          >
            <IconSvg icon={ICON.board} />
            <span> + Create New Board</span>
          </Button>
          <ThemeToggle onTheme={handleTheme} theme={theme} />
        </ul>
      </div>
    </dialog>
  );
}

export default BoardMenu;
