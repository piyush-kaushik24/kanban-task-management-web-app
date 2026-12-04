"use client";
import Header from "./Header";
import { Board } from "@/types/types";
import { useState } from "react";
import Columns from "./Columns";
type BoardContainerProps = {
  boards: Board[];
};
function BoardContainer({ boards }: BoardContainerProps) {
  const [boardSelected, setBoardSelected] = useState(1);
  function handleBoard(id: number) {
    setBoardSelected(id);
  }

  return (
    <div>
      <Header
        board={boards}
        boardSelected={boardSelected}
        onBoardSelect={handleBoard}
      />
      <Columns board={boards} boardSelected={boardSelected} />
      {/* <AddNewColumns/> */}
    </div>
  );
}

export default BoardContainer;
