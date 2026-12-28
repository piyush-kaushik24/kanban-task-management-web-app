"use server";

import bcrypt from "bcrypt";
import { sql } from "./db";
import { cookies } from "next/headers";
import { AuthUser } from "@/types/types";
import { redirect } from "next/navigation";

function handleActionError(error: unknown, action: string) {
  console.error(`${action} failed:`, error);
  return {
    error: {
      form: "Something went wrong. Please try again",
    },
  };
}

export async function signup(formdata: FormData) {
  const rawName = formdata.get("name");
  const rawEmail = formdata.get("email");
  const rawPassword = formdata.get("password");
  const rawConfirmPassword = formdata.get("confirmPassword");

  const name = typeof rawName === "string" ? rawName.trim() : "";
  const email =
    typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  const password = typeof rawPassword === "string" ? rawPassword.trim() : "";
  const confirmPassword =
    typeof rawConfirmPassword === "string" ? rawConfirmPassword.trim() : "";

  if (!name || !email || !password || !confirmPassword) {
    return {
      error: {
        name: name ? "" : "Name cannot be empty",
        email: email ? "" : "Email cannot be empty",
        password: password ? "" : "Password cannot be empty",
        confirmPassword: confirmPassword
          ? ""
          : "Confirm password cannot be empty",
      },
    };
  }

  if (password !== confirmPassword) {
    return {
      error: {
        confirmPassword: "Password does not match",
      },
    };
  }
  if (password.length < 8) {
    return {
      error: {
        password: "Password must be at least 8 characters",
      },
    };
  }
  try {
    const userExist = await sql`
  SELECT id FROM users_kanban
  WHERE email = ${email}
  OR username = ${name}`;

    if (userExist.length > 0) {
      return {
        error: {
          name: "Username not availabele",
          email: "Email already registered",
        },
      };
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [newUser] = await sql`
  INSERT INTO users_kanban (username , email , password_hash)
  VALUES (${name} , ${email} , ${passwordHash}) 
  RETURNING id`;

    const sessionId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    await sql`
   INSERT INTO sessions_kanban (id,user_id, expires_at)
   VALUES (${sessionId}, ${newUser.id} , ${expiresAt})`;

    const cookieStore = await cookies();
    cookieStore.set("session_id", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      expires: expiresAt,
      path: "/",
    });
  } catch (error) {
    return handleActionError(error, "signup");
  }

  redirect("/dashboard");
}

export async function login(formdata: FormData) {
  const rawEmail = formdata.get("email");
  const rawPassword = formdata.get("password");

  const email =
    typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  const password = typeof rawPassword === "string" ? rawPassword.trim() : "";

  if (!email || !password) {
    return {
      error: {
        email: email ? "" : "Email cannot be empty",
        password: password ? "" : "Password cannot be empty",
      },
    };
  }

  try {
    const [accountExists] = await sql`
   SELECT id, email , password_hash FROM users_kanban
  WHERE email = ${email}`;

    if (!accountExists) {
      return {
        error: {
          email: "Invalid details",
          password: "Invalid details",
        },
      };
    }
    const isMatch = await bcrypt.compare(password, accountExists.password_hash);
    if (!isMatch) {
      return {
        error: {
          email: "Invalid details",
          password: "Invalid details",
        },
      };
    }

    const sessionId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    await sql`
  INSERT INTO sessions_kanban (id,user_id,expires_at)
  VALUES (${sessionId},${accountExists.id},${expiresAt})`;

    const cookieStore = await cookies();
    cookieStore.set("session_id", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      expires: expiresAt,
      path: "/",
    });
  } catch (error) {
    return handleActionError(error, "login");
  }

  redirect("/dashboard");
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("session_id")?.value;

  if (!sessionId) {
    return null;
  }

  try {
    const [row] = await sql`
  SELECT u.id, u.username,s.expires_at
  FROM users_kanban u
  JOIN sessions_kanban s ON s.user_id = u.id
  WHERE s.id = ${sessionId}
  AND s.expires_at > NOW() `;

    if (!row) {
      return null;
    }
    return row as AuthUser;
  } catch (error) {
    console.error("getCurrentUser failed:", error);
    return null;
  }
}

export async function logOut() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("session_id")?.value;

  if (sessionId) {
    try {
      await sql`DELETE FROM sessions_kanban WHERE id = ${sessionId}`;
    } catch (error) {
      return handleActionError(error, "logOut");
    }
    cookieStore.delete("session_id");
  }

  redirect("/login");
}
