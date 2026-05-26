import { useNavigate } from 'react-router-dom'
import { Card } from 'animal-island-ui'
import type { Post } from '../lib/supabase'

const CARD_COLORS = [
  'app-pink', 'app-blue', 'app-yellow', 'app-orange',
  'app-teal', 'app-green', 'app-red', 'purple',
  'lime-green', 'warm-peach-pink',
] as const

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const navigate = useNavigate()
  const color = CARD_COLORS[post.id % CARD_COLORS.length]

  function formatTime(iso: string) {
    return new Date(iso).toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Card
      color={color}
      onClick={() => navigate(`/post/${post.id}`)}
      className="cursor-pointer h-full"
    >
      <h3 className="font-semibold mb-2 truncate">{post.software}</h3>
      <p className="text-sm opacity-80 flex-1 line-clamp-3">
        {post.problem.length > 60 ? post.problem.slice(0, 60) + '...' : post.problem}
      </p>
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/20">
        <span className="text-xs opacity-70">{post.author}</span>
        <span className="text-xs opacity-70">{formatTime(post.created_at)}</span>
      </div>
    </Card>
  )
}
