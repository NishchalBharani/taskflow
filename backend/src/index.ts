import Fastify from 'fastify'
import cors from '@fastify/cors'
import {db} from './db'
import type { Task, Board, Column } from './types'

const app = Fastify({ logger: true })

app.register(cors, { origin: 'http://localhost:5173' })

const ensureDefaultBoard = () => {
  let boards = db.boards.get()
  if (boards.length === 0) {
    const board: Board = { id: 'board-1', title: 'My First Board', userId: 'user-1' }
    boards = [board]
    db.boards.set(boards)

    const columns: Column[] = [
      { id: 'col-1', title: 'To Do', boardId: 'board-1', order: 0 },
      { id: 'col-2', title: 'In Progress', boardId: 'board-1', order: 1 },
      { id: 'col-3', title: 'Done', boardId: 'board-1', order: 2 }
    ]
    db.columns.set(columns)
  }
}

app.get('/api/boards', async () => {
  ensureDefaultBoard()
  return db.boards.get()
})

app.get('/api/columns', async () => {
  ensureDefaultBoard()
  return db.columns.get()
})

app.get('/api/tasks', async () => {
  return db.tasks.get()
})

app.post('/api/tasks', async (req) => {
  const task = req.body as Task
  const tasks = db.tasks.get()
  tasks.push(task)
  db.tasks.set(tasks)
  return task
})

app.put('/api/tasks', async (req) => {
  const tasks = req.body as Task[]
  db.tasks.set(tasks)
  return { success: true }
})

const start = async () => {
  try {
    await app.listen({ port: 4000, host: '0.0.0.0' })
    console.log('API: http://localhost:4000/api/*')
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()