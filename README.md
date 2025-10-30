# TaskFlow – A Trello Clone I Actually Use

A simple, fast Kanban board. Drag & drop. Add tasks with title and description. Everything saves. Refresh — still there.

No login. No bloat. Just works.

---

## Features

- **Drag & drop** between columns
- **Popup modal** for task title + description
- **Persistent storage** using JSON files
- **Instant feedback** — optimistic updates
- **Clean UI** with Tailwind CSS

---

## Tech Stack

| Layer | Tech |
|------|------|
| Frontend | React, TypeScript, Vite, Zustand, Tailwind |
| Backend | Fastify, TypeScript |
| Drag & Drop | `@hello-pangea/dnd` |
| Storage | `backend/data/*.json` |

---

## How to Run

```bash
# Clone the repo
git clone https://github.com/NishchalBharani/taskflow.git
cd taskflow

# Backend
cd backend
npm install
npm run dev

# Frontend (in a new terminal)
cd ../frontend
npm install
npm run dev
