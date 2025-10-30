import { useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { useStore } from '../store'
import type { Task, Column } from '../types'
import TaskModal from './TaskModal'

const TaskCard = ({ task, index }: { task: Task; index: number }) => (
  <Draggable draggableId={task.id} index={index}>
    {(provided) => (
      <div
        ref={provided.innerRef}
        {...provided.draggableProps}
        {...provided.dragHandleProps}
        className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all cursor-move border border-gray-200 group"
      >
        <div className="font-semibold text-gray-800">{task.title}</div>
        {task.description && (
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">{task.description}</p>
        )}
      </div>
    )}
  </Draggable>
)

const Column = ({ column }: { column: Column }) => {
  const { tasks } = useStore()
  const [showModal, setShowModal] = useState(false)
  const columnTasks = tasks
    .filter(t => t.columnId === column.id)
    .sort((a, b) => a.order - b.order)

  return (
    <>
      <div className="bg-gray-50 rounded-xl p-4 min-w-80 flex flex-col">
        <h3 className="font-bold text-lg text-gray-800 mb-4">{column.title}</h3>
        <Droppable droppableId={column.id}>
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="space-y-3 flex-1 min-h-32"
            >
              {columnTasks.map((task, i) => (
                <TaskCard key={task.id} task={task} index={i} />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
        <button
          onClick={() => setShowModal(true)}
          className="mt-4 text-left text-gray-600 hover:text-indigo-600 text-sm font-medium flex items-center gap-1 transition"
        >
          <span className="text-xl">+</span> Add a card
        </button>
      </div>
      {showModal && (
        <TaskModal columnId={column.id} onClose={() => setShowModal(false)} />
      )}
    </>
  )
}

export default function Board() {
  const { boards, columns, activeBoardId, loading, moveTask } = useStore()

  if (loading) return <div className="p-8 text-center">Loading...</div>
  if (!activeBoardId) return <div className="p-8 text-center">No board</div>

  const board = boards.find(b => b.id === activeBoardId)
  const boardColumns = columns
    .filter(c => c.boardId === activeBoardId)
    .sort((a, b) => a.order - b.order)

  const onDragEnd = (result: any) => {
    const { destination, source, draggableId } = result
    if (!destination) return
    if (destination.droppableId === source.droppableId && destination.index === source.index) return

    moveTask(draggableId, destination.droppableId, destination.index)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-8">{board?.title}</h1>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 overflow-x-auto pb-6">
          {boardColumns.map(col => (
            <Column key={col.id} column={col} />
          ))}
        </div>
      </DragDropContext>
    </div>
  )
}