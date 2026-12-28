import BoardContainer from "@/components/boards/BoardContainer";
import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { Board, BoardRow, Column, Task } from "@/types/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function Dashboard() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const rows = (await sql` SELECT 
    b.id AS "boardId",
    b.board_name AS "boardName",
    c.id AS "columnId",
    c.columns_name AS "colName",
    t.id as "taskId",
    t.title as "taskName",
    t.description As "taskDescription" ,
    s.id AS "subTaskId" ,
    s.title AS "subTaskTitle" ,
    s.is_completed AS "status"
    FROM boards_kanban b
    LEFT JOIN columns_kanban c
    ON b.id = c.board_id
    LEFT JOIN tasks_kanban t 
    ON t.column_id = c.id
    LEFT JOIN subtasks_kanban s
    ON s.task_id = t.id
    WHERE b.user_id = ${user?.id}
    ORDER BY b.id ASC , c.id ASC , t.position ASC, s.id ASC 
`) as BoardRow[];

  const boardMap = new Map<number, Board>();
  const colMap = new Map<number, Column>();
  const taskMap = new Map<number, Task>();

  for (const row of rows) {
    // 1. Get or create the board
    let board = boardMap.get(row.boardId);

    if (!board) {
      board = {
        id: row.boardId,
        name: row.boardName,
        columns: [],
      };

      boardMap.set(row.boardId, board);
    }
    if (row.columnId === null || row.colName === null) {
      continue;
    }
    let col = colMap.get(row.columnId);

    if (!col) {
      col = {
        id: row.columnId,
        name: row.colName,
        task: [],
      };

      colMap.set(row.columnId, col);
      board.columns.push(col);
    }

    if (
      row.taskId === null ||
      row.taskName === null ||
      row.taskDescription === null
    ) {
      continue;
    }
    let task = taskMap.get(row.taskId);
    if (!task) {
      task = {
        id: row.taskId,
        title: row.taskName,
        description: row.taskDescription,
        subTask: [],
      };
      taskMap.set(row.taskId, task);
      col.task.push(task);
    }

    if (row.subTaskId === null || row.subTaskTitle === null) {
      continue;
    }
    task.subTask.push({
      subTaskId: row.subTaskId,
      subTaskTitle: row.subTaskTitle,
      status: row.status,
    });
  }

  const boards = Array.from(boardMap.values());
  const isDark = (await cookies()).get("theme")?.value === "dark";

  return (
    <div className="bg-page min-h-screen">
      <BoardContainer boards={boards} user={user} initialTheme={isDark} />
    </div>
  );
}

export default Dashboard;
