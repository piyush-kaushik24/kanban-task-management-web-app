import { AuthUser, Board } from "@/types/types";
import { useEffect, useRef } from "react";
import Nav from "./Nav";

type BoardMenuProps = {
  board: Board[];
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
  onMenuOpen: (status: boolean) => void;
  selectedBoard: number | null;
  isMenuOpen: boolean;
  user: AuthUser;
};

function NavbarMobile({
  board,
  onBoardSelect,
  onAddBoard,
  onMenuOpen,
  isMenuOpen,
  selectedBoard,
  user,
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
        selectedBoard={selectedBoard}
        user={user}
      />
    </dialog>
  );
}

export default NavbarMobile;
