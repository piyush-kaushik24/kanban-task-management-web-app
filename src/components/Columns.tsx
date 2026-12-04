"use client";
import { Board } from "@/types/types";
type AddNewColumnProps = {
  board: Board[];
  boardSelected: number;
};
function Columns({ board, boardSelected }: AddNewColumnProps) {
  return (
    <main>
      <ul>
        {board.map(({ id, columns }) => (
          <li key={id}>
            {boardSelected === id && (
              <ul className="flex gap-4">
                {columns.map((col) => (
                  <li key={col.id}>
                    <button type="button">
                      <span>{col.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Columns;
