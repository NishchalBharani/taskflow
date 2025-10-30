import { create } from 'zustand'
import type { Task, Column, Board } from './types'
import { api } from './api'

interface State {
    boards: Board[]
    columns: Column[]
    tasks: Task[]
    activeBoardId: string | null
    loading: boolean
}

interface Actions {
    load: () => Promise<void>
    setActiveBoard: (id: string) => void
    createTask: (task: Task) => Promise<void>
    moveTask: (taskId: string, toColumn: string, index: number) => Promise<void>
}

export const useStore = create<State & Actions>((set, get) => ({
    boards: [],
    columns: [],
    tasks: [],
    activeBoardId: null,
    loading: true,

    load: async () => {
        const [boards, columns, tasks] = await Promise.all([
            api.boards(),
            api.columns(),
            api.tasks()
        ])
        const activeBoardId = boards[0]?.id || null
        set({ boards, columns, tasks, activeBoardId, loading: false })
    },

    setActiveBoard: (id: string) => set({ activeBoardId: id }),

    createTask: async (task: Task) => {
        const newTask = { ...task, id: `task-${Date.now()}` }
        set((s: State) => {
            const tasks = [...s.tasks, newTask]
            fetch('/api/tasks', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tasks)
            }).catch(() => { })
            return { tasks }
        })
    },

    moveTask: async (taskId: string, toColumn: string, index: number) => {
        set((s: State) => {
            const tasks = s.tasks.map((t: Task) =>
                t.id === taskId ? { ...t, columnId: toColumn, order: index } : t
            )
            fetch('/api/tasks', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tasks)
            }).catch(() => { })
            return { tasks }
        })
    }
}))