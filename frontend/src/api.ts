import type { Board, Column, Task } from './types'

const API = '/api'

export const api = {
  boards: () => fetch(`${API}/boards`).then(r => r.json()) as Promise<Board[]>,
  columns: () => fetch(`${API}/columns`).then(r => r.json()) as Promise<Column[]>,
  tasks: () => fetch(`${API}/tasks`).then(r => r.json()) as Promise<Task[]>,
  createTask: (task: Task) =>
    fetch(`${API}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    }).then(r => r.json()) as Promise<Task>
}