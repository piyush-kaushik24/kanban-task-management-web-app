"use client";
import { Board } from "@/types/types";
import { useState } from "react";

type StatusMenuProps = {
  board: Board[];
  boardSelected: number | null;
 
};

function StatusMenu({ board, boardSelected }: StatusMenuProps) {
  const defaultBoard = board.find((board) => board.id === boardSelected);
  const defaultCol = defaultBoard?.columns[0].name ?? "";

  const [colSelected, setColSelected] = useState(defaultCol);
  const currentCol = defaultBoard?.columns.find(
    (col) => col.name === colSelected,
  );

  return (
    <div>
      <label htmlFor="task-status"></label>
      <select
        name="status"
        id="task-status"
        onChange={(e) => setColSelected(e.target.value)}
        value={colSelected}
        className="w-full bg-yellow-300"
        
      >
        {board
          .filter(({ id }) => id === boardSelected)
          .flatMap(({ columns }) =>
            columns.map((col) => (
              <option key={col.id} value={col.name}>
                {col.name}
              </option>
            )),
          )}
      </select>

      <input type="hidden" name="colId" value={currentCol?.id ?? ""} />
    </div>
  );
}

export default StatusMenu;
