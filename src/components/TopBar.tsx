import { Link } from 'react-router-dom'

interface TopBarProps {
  onSubmitClick: () => void
}

export default function TopBar({ onSubmitClick }: TopBarProps) {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold text-gray-800 hover:text-gray-600 transition">
          需求收集板
        </Link>
        <button
          onClick={onSubmitClick}
          className="px-5 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 active:bg-blue-800 shadow-md hover:shadow-lg transition font-semibold"
        >
          + 提交需求
        </button>
      </div>
    </header>
  )
}
