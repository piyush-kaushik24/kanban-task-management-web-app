# Frontend Mentor - Kanban Task Management Web App

This is my solution to the [Kanban task management web app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/kanban-task-management-web-app-wgQLt-HlbB).

The original challenge uses static JSON data. I wanted to take it further, so I built a full-stack version with a PostgreSQL database, user authentication, and separate data for each user.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Features](#features)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the app on different screen sizes.
- See hover and focus states on interactive elements.
- Create, edit, and delete boards and tasks.
- Get validation messages when submitting forms.
- Mark subtasks as complete.
- Move tasks between columns.
- Hide and show the sidebar.
- Switch between light and dark themes.
- Create an account, log in, and keep their boards and tasks saved in the database.

### Screenshots

![Desktop screenshot](./public/screenshots/desktop.png)

![Mobile screenshot](./public/screenshots/mobile.png)

### Links

- Solution URL: [GitHub](https://github.com/piyush-kaushik24/kanban-task-management-web-app)
- Live Site URL: [View Live Project](https://kanban-task-management-web-app-tjmv-kmiwm3b2i-piyush-629a.vercel.app/login)

## My process

### Built with

- Semantic HTML5
- Mobile-first responsive design
- CSS Grid and Flexbox
- [TypeScript](https://www.typescriptlang.org/)
- [React 19](https://react.dev/)
- [Next.js 16](https://nextjs.org/) - App Router
- [Tailwind CSS v4](https://tailwindcss.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [Neon](https://neon.com/) - Serverless PostgreSQL
- Server Actions
- Custom session-based authentication
- `bcrypt` for password hashing
- Native HTML `<dialog>` and SVGR

### Features

**Authentication**

- User registration, login, and logout.
- Password hashing using `bcrypt`.
- Database-backed sessions with 30-day expiration.
- `httpOnly` session cookies.

**Boards, columns, tasks & subtasks**

- Create, edit, and delete boards.
- Add and manage columns for each board.
- Create, edit, view, and delete tasks.
- Add, edit, and delete subtasks.
- Mark subtasks as complete.
- Move tasks between columns.
- Automatic task ordering using `COALESCE(MAX(position), -1) + 1`.
- Empty states for boards and columns.

**Validation & loading**

- Server-side validation for empty inputs and duplicate board columns.
- Used `useReducer` to manage subtask form state.
- Full-screen loading overlay using `useFormStatus()` to prevent multiple submissions.
- Confirmation dialogs before deleting boards and tasks.

**UI & theming**

- Light and dark themes using CSS variables and Tailwind v4 theme tokens.
- Collapsible desktop sidebar.
- Mobile navigation drawer.
- Reusable modals using the native `<dialog>` element and `showModal()`.

**Server-side protection**

- Protected dashboard route using session validation.
- Session checks and user ownership checks in Server Actions.
- Users can only access and modify their own data.

### What I learned

This project took me beyond building individual React components. I had to work with databases, server-side logic, authentication, and how different parts of an application communicate with each other.

Here are some things I learned while building it:

**1. PostgreSQL and relational data**

I created a database with six tables: `users_kanban`, `sessions_kanban`, `boards_kanban`, `columns_kanban`, `tasks_kanban`, and `subtasks_kanban`.

I used foreign keys and `ON DELETE CASCADE` to manage relationships between tables. I also learned how to use `LEFT JOIN` to fetch related data and `Map` to turn flat SQL results into nested TypeScript objects.

**2. Server Actions and form validation**

I learned how to work with `FormData` inside Server Actions and validate user input on the server.

I also worked on returning field-specific errors and displaying them in forms using React state and `useReducer`.

**3. Native dialog and browser Top Layer**

I used the native HTML `<dialog>` element with `showModal()`.

While working on modals and loading screens, I learned how the browser's Top Layer works and why normal `z-index` values cannot always control the stacking order of elements.

**4. SSR and hydration errors**

I ran into hydration issues when working with browser APIs and dynamically generated IDs.

I learned why using things like `localStorage` or generating random IDs during the initial render can cause differences between server and client output.

**5. Authentication and data ownership**

I learned that hiding data on the frontend isn't enough to protect it.

I added session checks and user ownership checks to my Server Actions so users can only access, update, and delete their own boards, columns, tasks, and subtasks.

## Author

- GitHub - [@piyush-kaushik24](https://github.com/piyush-kaushik24)
- Frontend Mentor - [@piyush-kaushik24](https://www.frontendmentor.io/profile/piyush-kaushik24)
