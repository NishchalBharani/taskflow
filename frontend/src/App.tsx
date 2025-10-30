import { useEffect } from 'react'
import { useStore } from './store'
import Board from './components/Board'

export default function App() {
  const { load, loading } = useStore()

  useEffect(() => {
    load()
  }, [load])

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      {loading ? (
        <div className="p-8 text-center">Loading TaskFlow...</div>
      ) : (
        <Board />
      )}
    </div>
  )
}