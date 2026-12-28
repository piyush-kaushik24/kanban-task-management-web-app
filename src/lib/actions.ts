"use server";
import { redirect } from "next/navigation";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "./auth";
import { sql } from "./db";
async function requireUser() {
  const result = await getCurrentUser();
  if (!result) {
    redirect("/login");
  }
  return result;
}
function handleActionError(error: unknown, action: string) {
  console.error(`${action} failed:`, error);

  return {
    error: {
      form: "Something went wrong. Please try again",
    },
  };
}
function handleInvalidId(field: string) {
  return {
    error: {
      form: `${field} not found or you don't have permission to access it.`,
    },
  };
}
export async function addNewBoard(formData: FormData) {
  const rawNewBoard = formData.get("newboard");
  const rawNewColumn = formData.getAll("newcolumn");

  const newBoard = typeof rawNewBoard === "string" ? rawNewBoard.trim() : "";

  const newColumn = rawNewColumn.map((column) =>
    typeof column === "string" ? column.trim() : "",
  );

  const seenColumns = new Set<string>();

  const columnError = newColumn.map((col) => {
    if (col === "") return "can't be empty";

    const key = col.toLowerCase();
    if (seenColumns.has(key)) return "Used already";

    seenColumns.add(key);
    return "";
  });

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

  try {
    const [insertBoard] = await sql`
      INSERT INTO boards_kanban (user_id, board_name)
      VALUES (${user.id}, ${newBoard})
      RETURNING id
    `;

    await Promise.all(
      newColumn.map(
        (col) => sql`
          INSERT INTO columns_kanban
            (user_id, board_id, columns_name)
          VALUES
            (${user.id}, ${insertBoard.id}, ${col})
        `,
      ),
    );
  } catch (error) {
    return handleActionError(error, "addNewBoard");
  }

  revalidatePath("/dashboard");
}
export async function addTask(formdata: FormData) {
  const rawTitle = formdata.get("task-title");
  const rawDescription = formdata.get("task-description");
  const rawSubtasks = formdata.getAll("subtask");
  const rawColId = formdata.get("colId");

  const colId = Number(rawColId);
  if (!Number.isInteger(colId) || colId <= 0) {
    return handleInvalidId("Column");
  }

  const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
  const description =
    typeof rawDescription === "string" ? rawDescription.trim() : "";

  const subtasks = rawSubtasks.map((task) =>
    typeof task === "string" ? task.trim() : "",
  );
  const subtaskError = subtasks.map((task) =>
    task === "" ? "Can't be empty" : "",
  );
  const hasSubtaskError = subtaskError.some((err) => err !== "");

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

  try {
    const [col] = await sql`
      SELECT c.id
      FROM columns_kanban c
      JOIN boards_kanban b ON b.id = c.board_id
      WHERE c.id = ${colId}
      AND b.user_id = ${user.id}
    `;

    if (!col) {
      return handleInvalidId("Column");
    }

    const [insertTask] = await sql`
      INSERT INTO tasks_kanban (user_id, column_id, title, description, position)
      SELECT
        ${user.id},
        ${col.id},
        ${title},
        ${description},
        COALESCE(MAX(position), -1) + 1
      FROM tasks_kanban
      WHERE column_id = ${col.id}
      AND user_id = ${user.id}
      RETURNING id
    `;

    await Promise.all(
      subtasks.map(
        (task) => sql`
          INSERT INTO subtasks_kanban (user_id, task_id, title)
          VALUES (${user.id}, ${insertTask.id}, ${task})
        `,
      ),
    );
  } catch (error) {
    return handleActionError(error, "addTask");
  }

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
  if (!Number.isInteger(taskId) || taskId <= 0) {
    return handleInvalidId("Task");
  }

  if (!Number.isInteger(colId) || colId <= 0) {
    return handleInvalidId("Column");
  }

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
  try {
    const [colExist] = await sql`
  SELECT id ,user_id FROM columns_kanban
  WHERE id = ${colId}
  AND user_id = ${user.id}`;

    if (!colExist) {
      return handleInvalidId("Column");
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
  } catch (error) {
    return handleActionError(error, "editTask");
  }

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
  if (!Number.isInteger(boardId) || boardId <= 0) {
    return handleInvalidId("Board");
  }

  const colIds = rawColId.map((id) =>
    typeof id === "string" && id !== "" ? Number(id) : null,
  );

  const seenColumns = new Set<string>();

  const colError = columns.map((col) => {
    if (col === "") return "Can't be empty";

    const key = col.toLowerCase();
    if (seenColumns.has(key)) return "Used already";

    seenColumns.add(key);
    return "";
  });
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
  try {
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
      INSERT INTO columns_kanban (user_id, board_id, columns_name)
      VALUES (${user.id}, ${boardId}, ${title})
    `;
      }),
    );
  } catch (error) {
    return handleActionError(error, "editBoard");
  }

  revalidatePath("/dashboard");
}

export async function deleteBoard(id: number) {
  const user = await requireUser();

  if (!Number.isInteger(id) || id <= 0) {
    return handleInvalidId("Board");
  }
  try {
    const [existingId] = await sql`
  SELECT id from boards_kanban
  WHERE user_id = ${user?.id}
  AND id = ${id}
  `;
    if (!existingId) {
      return handleInvalidId("Board");
    }
    await sql`
  DELETE FROM boards_kanban
  WHERE id = ${existingId.id}
  AND user_id = ${user?.id}`;
  } catch (error) {
    return handleActionError(error, "deleteBoard");
  }

  revalidatePath("/dashboard");
}
export async function deleteTask(id: number) {
  const user = await requireUser();
  if (!Number.isInteger(id) || id <= 0) {
    return handleInvalidId("Task");
  }
  try {
    const [existingId] = await sql`
  SELECT id from tasks_kanban
  WHERE user_id = ${user?.id}
  AND id = ${id}
  `;
    if (!existingId) {
      return handleInvalidId("Task");
    }
    await sql`
  DELETE FROM tasks_kanban
  WHERE id = ${existingId.id}
  AND user_id = ${user?.id}`;
  } catch (error) {
    return handleActionError(error, "deleteTask");
  }

  revalidatePath("/dashboard");
}

export async function updateSubtaskStatus(id: number, status: boolean) {
  const user = await requireUser();
  if (!Number.isInteger(id) || id <= 0 || typeof status !== "boolean") {
    return handleInvalidId("SubTask");
  }
  try {
    const [existingSubtask] = await sql`
  SELECT id FROM subtasks_kanban
  WHERE user_id = ${user.id}
  AND id = ${id} `;

    if (!existingSubtask) {
      return handleInvalidId("subTask");
    }

    await sql`
  UPDATE subtasks_kanban
  SET is_completed = ${status}
  WHERE id = ${id}
  AND user_id = ${user.id}`;
  } catch (error) {
    return handleActionError(error, "updateSubtaskStatus");
  }

  revalidatePath("/dashboard");
}
export async function updateTaskCol(taskId: number, colId: number) {
  const user = await requireUser();
  if (
    !Number.isInteger(taskId) ||
    !Number.isInteger(colId) ||
    taskId <= 0 ||
    colId <= 0
  ) {
    return handleInvalidId("Column");
  }

  try {
    const [existingCol] = await sql`
  SELECT id from columns_kanban
  WHERE user_id = ${user.id}
  AND id = ${colId}
  `;
    if (!existingCol) {
      return handleInvalidId("Column");
    }
    const [existingTask] = await sql`
  SELECT id  FROM tasks_kanban
  WHERE user_id = ${user.id}
  AND id  = ${taskId}`;
    if (!existingTask) {
      return handleInvalidId("Task");
    }

    await sql`
  UPDATE tasks_kanban
  SET column_id = ${colId}
  WHERE user_id = ${user.id}
  AND id = ${taskId}`;
  } catch (error) {
    return handleActionError(error, "updateTaskCol");
  }

  revalidatePath("/dashboard");
}
