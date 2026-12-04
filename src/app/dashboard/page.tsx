import BoardContainer from "@/components/BoardContainer";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { Board, BoardRow } from "@/types/types";

async function Dashboard() {
  const user = await getCurrentUser();
  const rows = (await sql` SELECT 
    b.id AS "boardId",
    b.board_name AS "boardName",
    c.id AS "columnId",
    c.columns_name AS "colName"
  FROM boards_kanban b
  INNER JOIN columns_kanban c
    ON b.id = c.board_id
  WHERE b.user_id = ${user?.id}
`) as BoardRow[];

  console.log(rows);
  const boardMap = new Map<number, Board>();

  for (const row of rows) {
    let board = boardMap.get(row.boardId);
    if (!board) {
      board = { id: row.boardId, name: row.boardName, columns: [] };
    }
    boardMap.set(row.boardId, board);

    if (row.colName !== null && row.columnId !== null) {
      board.columns.push({
        id: row.columnId,
        name: row.colName,
      });
    }
  }
  console.log(boardMap);
  
  const boards = Array.from(boardMap.values());
  console.log(boards);

  return (
    <div className="bg-page min-h-screen">
      <BoardContainer boards={boards} />
    </div>
  );
}

export default Dashboard;
