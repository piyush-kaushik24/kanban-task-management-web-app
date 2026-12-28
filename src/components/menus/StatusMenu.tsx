import { Board } from "@/types/types";
import { useState } from "react";
import Select from "../forms/Select";

type StatusMenuProps = {
  board: Board[];
  boardSelected: number | null;
};

function StatusMenu({ board, boardSelected }: StatusMenuProps) {
  const defaultBoard = board.find((board) => board.id === boardSelected);
  const defaultCol = defaultBoard?.columns[0]?.name ?? "";

  const [colSelected, setColSelected] = useState(defaultCol);
  const currentCol = defaultBoard?.columns.find(
    (col) => col.name === colSelected,
  );

  return (
    <div>
      <label htmlFor="task-status">Current Status</label>
      <Select
        name="status"
        id="task-status"
        onChange={(e) => setColSelected(e.target.value)}
        value={colSelected}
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
      </Select>
      <input type="hidden" name="colId" value={currentCol?.id ?? ""} />
    </div>
  );
}

export default StatusMenu;
