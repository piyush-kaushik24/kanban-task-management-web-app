"use client";
import Header from "./Header";
import { Board } from "@/types/types";
import { useState } from "react";
import Columns from "./Columns";
import AddNewBoard from "./AddNewBoard";
type BoardContainerProps = {
  boards: Board[];
};
function BoardContainer({ boards }: BoardContainerProps) {
  const [boardSelected, setBoardSelected] = useState<number | null>(null);
  const [isBoardMenuOpen, setIsBoardMenuOpen] = useState(false);
  function handleBoard(id: number) {
    setBoardSelected(id);
  }
  function handleAddBoardMenu(status: boolean) {
    setIsBoardMenuOpen(status);
  }

  return (
    <div>
      <Header
        board={boards}
        boardSelected={boardSelected}
        onBoardSelect={handleBoard}
        onAddBoard={handleAddBoardMenu}
      />
      <Columns board={boards} boardSelected={boardSelected} />

      {/* <AddNewColumns /> */}
      {isBoardMenuOpen && (
        <AddNewBoard
          onBoardOpen={handleAddBoardMenu}
          isOpen={isBoardMenuOpen}
        />
      )}
    </div>
  );
}

export default BoardContainer;
