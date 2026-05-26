import { useNavigate } from 'react-router-dom'
import type { Post } from '../lib/supabase'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const navigate = useNavigate()

  function formatTime(iso: string) {
    return new Date(iso).toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div
      onClick={() => navigate(`/post/${post.id}`)}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 cursor-pointer hover:shadow-md hover:border-gray-200 transition flex flex-col"
    >
      <h3 className="font-semibold text-gray-800 mb-2 truncate">{post.software}</h3>
      <p className="text-sm text-gray-500 flex-1 line-clamp-3">
        {post.problem.length > 60 ? post.problem.slice(0, 60) + '...' : post.problem}
      </p>
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
        <span className="text-xs text-gray-400">{post.author}</span>
        <span className="text-xs text-gray-400">{formatTime(post.created_at)}</span>
      </div>
    </div>
  )
}
