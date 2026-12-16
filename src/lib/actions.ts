"use server";

async function requireUser() {
  const result = await getCurrentUser();
  if (!result) {
    return null;
  }
  return result;
}

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "./auth";
import { sql } from "./db";

export async function addNewBoard(formData: FormData) {
  const rawNewBoard = formData.get("newboard");
  const rawNewColumn = formData.getAll("newcolumn");
  const newBoard = typeof rawNewBoard === "string" ? rawNewBoard.trim() : "";

  const newColumn = rawNewColumn.map((column) =>
    typeof column === "string" ? column.trim() : "",
  );

  const columnError = newColumn.map((colError) =>
    colError === "" ? "can't be empty" : "",
  );
  // Returns true if AT LEAST ONE string in columnError is not empty

  const hasColumnError = columnError.some((err) => err !== "");

  if (!newBoard || hasColumnError) {
    return {
      error: {
        board: newBoard ? "" : "Board can't be empty",
        column: columnError,
      },
    };
  }
  const user = await requireUser();
  if (!user) {
    return;
  }

  const [insertBoard] = await sql`
   INSERT INTO boards_kanban ( user_id , board_name ) 
   VALUES (${user.id} ,${newBoard})
   RETURNING id`;

  await Promise.all(
    newColumn.map(
      (col) =>
        sql`
      INSERT INTO columns_kanban (user_id , board_id, columns_name , position)
      VALUES ( ${user.id}, ${insertBoard.id}, ${col} , 50) `,
    ),
  );

  revalidatePath("/dashboard");
}

export async function addTask(formdata: FormData) {
  const rawTitle = formdata.get("task-title");
  const rawDescription = formdata.get("task-description");
  const rawSubtasks = formdata.getAll("subtask");
  const rawColId = formdata.get("colId");
  const coId = Number(rawColId);

  const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
  const description =
    typeof rawDescription === "string" ? rawDescription.trim() : "";

  const subtask = rawSubtasks.map((task) =>
    typeof task === "string" ? task.trim() : "",
  );
  const subtaskError = subtask.map((task) =>
    task === "" ? "Can't be empty" : "",
  );
  const hasSubtaskError = subtaskError.some((err) => err === "");

  if (!title || !description || hasSubtaskError) {
    return {
      error: {
        title: title ? "" : "Title can't be empty",
        description: description ? "" : "Description can't be empty",
        subtask: subtaskError,
      },
    };
  }

  const user = await requireUser();

  await sql`SELECT id FROM users_kanban
  WHERE id = ${user?.id}`;

  const [col] = await sql` SELECT id FROM columns_kanban
  WHERE id = ${coId}`;

  if (!col) {
    throw new Error("Somthing went wrong");
  }

  const [insertTask] = await sql`
   INSERT INTO tasks_kanban (user_id , column_id, title,description ,position)
   VALUES (${user?.id}, ${col.id} , ${title},${description},${99}) RETURNING id`;

  await Promise.all(
    subtask.map(
      (task) =>
        sql`INSERT INTO subtasks_kanban (user_id, task_id,title)
      VALUES(${user?.id} ,${insertTask.id},${task})`,
    ),
  );
  revalidatePath("/dashboard");
}

export async function editTask(formData: FormData) {
  const rawTitle = formData.get("title");
  const rawDescription = formData.get("description");
  const rawSubtasks = formData.getAll("subtask");
  const rawTaskId = formData.get("taskId");
  const rawSubtasksId = formData.getAll("subtaskId");
  const rawColId = formData.get("colId");

  const subtaskIds = rawSubtasksId.map((id) =>
    typeof id === "string" && id !== "" ? Number(id) : null,
  );

  const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
  const description =
    typeof rawDescription === "string" ? rawDescription.trim() : "";
  const taskId = Number(rawTaskId);
  const colId = Number(rawColId);

  const subtask = rawSubtasks.map((task) =>
    typeof task === "string" ? task.trim() : "",
  );

  const subtaskError = subtask.map((error) =>
    error === "" ? "Can't be empty" : "",
  );
  const hasError = subtask.some((err) => err === "");

  if (!title || !description || hasError) {
    return {
      error: {
        title: title ? "" : "Title can't be empty",
        description: description ? "" : "Description can't be empty",
        subtask: subtaskError,
      },
    };
  }

  const user = await requireUser();
  if (!user) {
    return null;
  }

  const [colExist] = await sql`
  SELECT id ,user_id FROM columns_kanban
  WHERE id = ${colId}
  AND user_id = ${user.id}`;

  if (!colExist) {
    return null;
  }
  await sql`
  UPDATE tasks_kanban
  SET column_id = ${colExist.id},
  title = ${title},
  description = ${description}
  WHERE id = ${taskId}
  AND user_id = ${user.id}`;

  const existingSubtasks = await sql`
  SELECT id FROM subtasks_kanban
  WHERE task_id = ${taskId}
  AND user_id = ${user.id}`;

  for (const row of existingSubtasks) {
    if (!subtaskIds.includes(row.id)) {
      await sql`
      DELETE FROM subtasks_kanban
      WHERE id = ${row.id}
      AND user_id = ${user.id}
      AND task_id = ${taskId}`;
    }
  }

  await Promise.all(
    subtask.map((title, index) => {
      const id = subtaskIds[index];

      if (id !== null) {
        return sql`
        UPDATE subtasks_kanban
        SET title = ${title}
        WHERE id = ${id}
        AND task_id = ${taskId}
        AND user_id = ${user.id}
      `;
      }

      return sql`
      INSERT INTO subtasks_kanban (user_id, task_id, title)
      VALUES (${user.id}, ${taskId}, ${title})
    `;
    }),
  );

  revalidatePath("/dashboard");
}

export async function editBoard(formData: FormData) {
  const rawBoard = formData.get("board");
  const rawColumns = formData.getAll("column");
  const rawBoardId = formData.get("boardId");
  const rawColId = formData.getAll("colId");

  const board = typeof rawBoard === "string" ? rawBoard.trim() : "";
  const columns = rawColumns.map((col) =>
    typeof col === "string" ? col.trim() : "",
  );
  const boardId = Number(rawBoardId);
  const colIds = rawColId.map((id) =>
    typeof id === "string" && id !== "" ? Number(id) : null,
  );

  const colError = columns.map((err) => (err === "" ? "Can't be empty" : ""));
  const hasError = colError.some((err) => err !== "");

  if (!board || hasError) {
    return {
      error: {
        board: board ? "" : "Board can't be empty",
        column: colError,
      },
    };
  }

  const user = await requireUser();
  if (!user) {
    return null;
  }

  await sql`
  UPDATE boards_kanban
  SET board_name = ${board}
  WHERE id = ${boardId}
  AND user_id = ${user.id}`;

  const existingCols = await sql`
  SELECT id FROM columns_kanban
  WHERE board_id = ${boardId}
  AND user_id = ${user.id}`;

  for (const row of existingCols) {
    if (!colIds.includes(row.id)) {
      await sql`
      DELETE FROM columns_kanban
      WHERE id = ${row.id}
      AND board_id = ${boardId}
      AND user_id = ${user.id}`;
    }
  }

  await Promise.all(
    columns.map((title, index) => {
      const id = colIds[index];
      if (id !== null) {
        return sql`
        UPDATE columns_kanban
        SET columns_name = ${title}
        WHERE id = ${id}
        AND board_id = ${boardId}
        AND user_id = ${user.id}
        `;
      }
      return sql`
      INSERT INTO columns_kanban (user_id, board_id, columns_name,position)
      VALUES (${user.id}, ${boardId}, ${title}, 40)
    `;
    }),
  );
  revalidatePath("/dashboard");
}

export async function deleteBoard(id: number) {
  const user = await requireUser();
  if (typeof id !== "number" || id < 0) {
    return null;
  }

  const [existingId] = await sql`
  SELECT id from boards_kanban
  WHERE user_id = ${user?.id}
  AND id = ${id}
  `;
  if (!existingId) {
    return null;
  }
  await sql`
  DELETE FROM boards_kanban
  WHERE id = ${existingId.id}
  AND user_id = ${user?.id}`;

  revalidatePath("/dashboard");
}
export async function deleteTask(id: number) {
  const user = await requireUser();
  if (typeof id !== "number" || id < 0) {
    return null;
  }

  const [existingId] = await sql`
  SELECT id from tasks_kanban
  WHERE user_id = ${user?.id}
  AND id = ${id}
  `;
  if (!existingId) {
    return null;
  }
  await sql`
  DELETE FROM tasks_kanban
  WHERE id = ${existingId.id}
  AND user_id = ${user?.id}`;

  revalidatePath("/dashboard");
}

export async function updateSubtaskStatus(id: number, status: boolean) {
  const user = await requireUser();
  if (!user) {
    return;
  }
  if (typeof id !== "number" || id < 0 || typeof status !== "boolean") {
    return;
  }

  const [existingSubtask] = await sql`
  SELECT id FROM subtasks_kanban
  WHERE user_id = ${user.id}
  AND id = ${id} `;

  if (!existingSubtask) {
    return;
  }

  await sql`
  UPDATE subtasks_kanban
  SET is_completed = ${status}
  WHERE id = ${id}
  AND user_id = ${user.id}`;

  revalidatePath("/dashboard");
}
export async function updateTaskCol(taskId: number, colId: number) {
  const user = await requireUser();
  if (
    typeof taskId !== "number" ||
    typeof colId !== "number" ||
    taskId < 0 ||
    colId < 0
  ) {
    return;
  }
  if (!user) {
    return;
  }
  const [existingCol] = await sql`
  SELECT id from columns_kanban
  WHERE user_id = ${user.id}
  AND id = ${colId}
  `;
  if (!existingCol) {
    return;
  }
  const [existingTask] = await sql`
  SELECT id  FROM tasks_kanban
  WHERE user_id = ${user.id}
  AND id  = ${taskId}`;
  if (!existingTask) {
    return;
  }

  await sql`
  UPDATE tasks_kanban
  SET column_id = ${colId}
  WHERE user_id = ${user.id}
  AND id = ${taskId}`;

  revalidatePath("/dashboard");
}
