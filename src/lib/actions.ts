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
  revalidatePath('/dashboard')
}
