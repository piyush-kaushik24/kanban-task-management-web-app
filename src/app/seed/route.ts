import { sql } from "@/lib/db";
import { NextResponse } from "next/server";

async function createTables() {
  await sql`CREATE TABLE IF NOT EXISTS users_kanban(
     id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
     username TEXT UNIQUE NOT NULL,
     email TEXT UNIQUE NOT NULL,
     password_hash TEXT NOT NULL
  )`;
  await sql`CREATE TABLE IF NOT EXISTS sessions_kanban (
    id TEXT PRIMARY KEY,
     user_id INTEGER REFERENCES users_kanban(id) ON DELETE CASCADE NOT NULL,
     expires_at TIMESTAMPTZ NOT NULL

  )`;

  await sql`CREATE TABLE IF NOT EXISTS boards_kanban(
     id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
     user_id INTEGER REFERENCES users_kanban(id) ON DELETE CASCADE NOT NULL,
    board_name TEXT NOT NULL,
    UNIQUE (user_id,board_name)
  )
  `;

  await sql`CREATE TABLE IF NOT EXISTS columns_kanban(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INTEGER REFERENCES users_kanban(id) ON DELETE CASCADE NOT NULL,
    board_id INTEGER REFERENCES boards_kanban(id) ON DELETE CASCADE NOT NULL ,
    columns_name TEXT  NOT NULL,
    position INTEGER NOT NULL,
    UNIQUE(board_id,columns_name)

 ) `;
  await sql`CREATE TABLE IF NOT EXISTS tasks_kanban(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INTEGER REFERENCES users_kanban(id) ON DELETE CASCADE NOT NULL,
    column_id INTEGER REFERENCES columns_kanban(id) ON DELETE CASCADE NOT NULL,
    title TEXT  NOT NULL,
    description TEXT NOT NULL,
    position INTEGER NOT NULL ,
     UNIQUE(column_id,title)

 ) `;
  await sql`CREATE TABLE IF NOT EXISTS subtasks_kanban(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INTEGER REFERENCES users_kanban(id) ON DELETE CASCADE NOT NULL,
    task_id INTEGER REFERENCES tasks_kanban(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE NOT NULL,
    UNIQUE(task_id,title)
 ) `;
}
export async function GET() {
  try {
    await createTables();
    return NextResponse.json({
      message: "Seeded successfully with users and auth tables!",
    });
  } catch (err: unknown) {
    console.error("Seed error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to seed database" },
      { status: 500 },
    );
  }
}
