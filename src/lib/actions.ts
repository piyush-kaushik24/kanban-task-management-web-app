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

  const insertColumn = await Promise.all(
    newColumn.map(
      (col) =>
        sql`
      INSERT INTO columns_kanban (user_id , board_id, columns_name , position)
      VALUES ( ${user.id}, ${insertBoard.id}, ${col} , 50) `,
    ),
  );

  revalidatePath("/dashboard");
}
