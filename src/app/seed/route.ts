import { getCurrentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

type SeedData = {
  boards: {
    name: string;
    columns: {
      name: string;
      tasks: {
        title: string;
        description: string;
        status: string;
        subtasks: {
          title: string;
          isCompleted: boolean;
        }[];
      }[];
    }[];
  }[];
};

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
    UNIQUE (user_id, board_name)
  )`;
  await sql`CREATE TABLE IF NOT EXISTS columns_kanban(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INTEGER REFERENCES users_kanban(id) ON DELETE CASCADE NOT NULL,
    board_id INTEGER REFERENCES boards_kanban(id) ON DELETE CASCADE NOT NULL,
    columns_name TEXT NOT NULL,
    position INTEGER NOT NULL,
    UNIQUE (board_id, columns_name)
  )`;
  await sql`CREATE TABLE IF NOT EXISTS tasks_kanban(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INTEGER REFERENCES users_kanban(id) ON DELETE CASCADE NOT NULL,
    column_id INTEGER REFERENCES columns_kanban(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    position INTEGER NOT NULL,
    UNIQUE (column_id, title)
  )`;
  await sql`CREATE TABLE IF NOT EXISTS subtasks_kanban(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INTEGER REFERENCES users_kanban(id) ON DELETE CASCADE NOT NULL,
    task_id INTEGER REFERENCES tasks_kanban(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE NOT NULL,
    UNIQUE (task_id, title)
  )`;
}

async function seedBoardsForUser(userId: number) {
  // process.cwd() points to .../solution, so ".." reaches .../starter-code/data.json
  const filePath = path.join(process.cwd(), "..", "starter-code", "data.json");
  const fileContents = await readFile(filePath, "utf-8");
  const data: SeedData = JSON.parse(fileContents);

  for (const board of data.boards) {
    const [insertedBoard] = await sql`
      INSERT INTO boards_kanban (user_id, board_name)
      VALUES (${userId}, ${board.name})
      ON CONFLICT (user_id, board_name)
      DO UPDATE SET board_name = EXCLUDED.board_name
      RETURNING id
    `;

    for (const [colIndex, column] of board.columns.entries()) {
      const [insertedColumn] = await sql`
        INSERT INTO columns_kanban (user_id, board_id, columns_name, position)
        VALUES (${userId}, ${insertedBoard.id}, ${column.name}, ${colIndex})
        ON CONFLICT (board_id, columns_name)
        DO UPDATE SET position = EXCLUDED.position
        RETURNING id
      `;

      for (const [taskIndex, task] of column.tasks.entries()) {
        const [insertedTask] = await sql`
          INSERT INTO tasks_kanban (user_id, column_id, title, description, position)
          VALUES (${userId}, ${insertedColumn.id}, ${task.title}, ${task.description}, ${taskIndex})
          ON CONFLICT (column_id, title)
          DO UPDATE SET
            description = EXCLUDED.description,
            position = EXCLUDED.position
          RETURNING id
        `;

        for (const subtask of task.subtasks) {
          await sql`
            INSERT INTO subtasks_kanban (user_id, task_id, title, is_completed)
            VALUES (${userId}, ${insertedTask.id}, ${subtask.title}, ${subtask.isCompleted})
            ON CONFLICT (task_id, title)
            DO UPDATE SET is_completed = EXCLUDED.is_completed
          `;
        }
      }
    }
  }
}

export async function GET() {
  try {
    await createTables();

    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Please log in before seeding your boards." },
        { status: 401 },
      );
    }

    await seedBoardsForUser(user.id);

    return NextResponse.json({
      message: `Seeded data.json successfully for user ${user.username}!`,
    });
  } catch (err: unknown) {
    console.error("Seed error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to seed database" },
      { status: 500 },
    );
  }
}
