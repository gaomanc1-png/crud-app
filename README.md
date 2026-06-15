# CRUD App — Todo List

A React CRUD skill assessment project.

## Tech Stack

- React 19
- Vite
- React Router
- Context API
- react-hook-form + Zod (validation)
- react-toastify (notifications)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:8080 in your browser.

## Features

- View all tasks with loading & error states
- Add new tasks (validated via Zod schema)
- Toggle task completion
- Inline edit task title (Enter to save, Escape to cancel)
- Delete task with confirmation
- Search/filter tasks by title
- Toast notifications for all CRUD operations
- Visual distinction between completed/incomplete tasks
- Empty state messaging (no tasks / no search results)
