import { Board } from "@/types/types";
import { useEffect, useRef } from "react";
import Nav from "./Nav";

type BoardMenuProps = {
  board: Board[];
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
  onMenuOpen: (status: boolean) => void;
  onSelect: (id: number) => void;
  selectedBoard: number | null;
  isMenuOpen: boolean;
};

function NavbarMobile({
  board,
  onBoardSelect,
  onAddBoard,
  onMenuOpen,
  isMenuOpen,
  selectedBoard,
  onSelect,
}: BoardMenuProps) {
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

  return (
    <dialog
      onClose={() => onMenuOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onMenuOpen(false);
        }
      }}
      ref={dialogRef}
      className="fixed top-20 left-1/2 -translate-x-1/2 rounded-xl backdrop:bg-black/50"
    >
      <Nav
        board={board}
        onMenuOpen={onMenuOpen}
        onAddBoard={onAddBoard}
        onBoardSelect={onBoardSelect}
        onSelect={onSelect}
        selectedBoard={selectedBoard}
      />
    </dialog>
  );
}

export default NavbarMobile;
