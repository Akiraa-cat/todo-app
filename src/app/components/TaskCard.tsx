interface Task {
  id: string
  title: string
  description?: string
  status: string
  priority: string
  dueDate?: string
  createdAt: string
  updatedAt: string
}

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: string) => void
}

import { Edit3, Trash2, Calendar } from 'lucide-react'

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'To-Do': return 'bg-red-100 text-red-800'
      case 'Progress': return 'bg-yellow-100 text-yellow-800'
      case 'Done': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'border-l-red-500'
      case 'Medium': return 'border-l-yellow-500'
      case 'Low': return 'border-l-green-500'
      default: return 'border-l-gray-500'
    }
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-4 border-l-4 ${getPriorityColor(task.priority)} hover:shadow-md transition-shadow`}>
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-gray-900 text-lg">{task.title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            className="text-gray-400 hover:text-blue-600 transition-colors"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="text-gray-400 hover:text-red-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {task.description && (
        <p className="text-gray-600 text-sm mb-4">{task.description}</p>
      )}
      
      <div className="flex justify-between items-center">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)} border-0 cursor-pointer`}
        >
          <option value="To-Do">To-Do</option>
          <option value="Progress">Progress</option>
          <option value="Done">Done</option>
        </select>
        
        {task.dueDate && (
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <Calendar className="w-4 h-4" />
            {new Date(task.dueDate).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  )
}
