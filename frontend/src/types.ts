export type Task = {
  id: string
  title: string
  description?: string
  columnId: string
  order: number
}

export type Column = {
  id: string
  title: string
  boardId: string
  order: number
}

export type Board = {
  id: string
  title: string
  userId: string
}