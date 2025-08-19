import { CheckCircle2, Clock, FileText, User } from 'lucide-react'

interface SidebarProps {
  stats: {
    total: number
    todo: number
    progress: number
    done: number
  }
}

export default function Sidebar({ stats }: SidebarProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
          <User className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Good Morning, Emiralfameh!</h3>
          <p className="text-gray-600 text-sm">You have {stats.total} tasks this month</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-red-800 font-semibold text-xl">{stats.todo}</p>
              <p className="text-red-600 text-sm">To-Do</p>
            </div>
          </div>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-yellow-600" />
            <div>
              <p className="text-yellow-800 font-semibold text-xl">{stats.progress}</p>
              <p className="text-yellow-600 text-sm">Progress</p>
            </div>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-green-800 font-semibold text-xl">{stats.done}</p>
              <p className="text-green-600 text-sm">Done</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}