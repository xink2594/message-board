import { Link } from 'react-router-dom'
import { Button } from 'animal-island-ui'

interface TopBarProps {
  onSubmitClick: () => void
}

export default function TopBar({ onSubmitClick }: TopBarProps) {
  return (
    <header className="sticky top-0 z-10 bg-[#f8f8f0]/90 backdrop-blur-sm border-b border-[#e5dfd0]">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold text-[#725d42] hover:text-[#794f27] transition">
          需求收集板
        </Link>
        <Button type="primary" onClick={onSubmitClick}>
          + 提交需求
        </Button>
      </div>
    </header>
  )
}
