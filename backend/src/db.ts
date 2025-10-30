import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'
import type { Task, Column, Board } from './types'

const dataDir = join(__dirname, '../data')

const readJSON = <T>(file: string): T => {
  const path = join(dataDir, file)
  if (!existsSync(path)) return [] as T
  return JSON.parse(readFileSync(path, 'utf-8'))
}

const writeJSON = <T>(file: string, data: T) => {
  writeFileSync(join(dataDir, file), JSON.stringify(data, null, 2))
}

export const db = {
  boards: {
    get: () => readJSON<Board[]>('boards.json'),
    set: (data: Board[]) => writeJSON('boards.json', data)
  },
  columns: {
    get: () => readJSON<Column[]>('columns.json'),
    set: (data: Column[]) => writeJSON('columns.json', data)
  },
  tasks: {
    get: () => readJSON<Task[]>('tasks.json'),
    set: (data: Task[]) => writeJSON('tasks.json', data)
  }
}

export const updateTasks = (tasks: Task[]) => writeJSON('tasks.json', tasks)