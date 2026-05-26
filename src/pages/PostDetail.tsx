import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase, type Post } from '../lib/supabase'
import CommentSection from '../components/CommentSection'

export default function PostDetail() {
  const { id } = useParams<{ id: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPost() {
      if (!id) return
      const { data } = await supabase
        .from('posts')
        .select('*')
        .eq('id', Number(id))
        .single()

      if (data) setPost(data)
      setLoading(false)
    }
    fetchPost()
  }, [id])

  function formatTime(iso: string) {
    return new Date(iso).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400">加载中...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <p className="text-gray-400">需求不存在</p>
        <Link to="/" className="text-sm text-blue-500 hover:underline">返回首页</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link to="/" className="px-3 py-1 text-sm border-2 border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition font-medium">
            &larr; 返回
          </Link>
          <span className="text-lg font-bold text-gray-800 truncate">{post.software}</span>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-800">{post.software}</h1>
            <span className="text-xs text-gray-400">{formatTime(post.created_at)}</span>
          </div>
          <p className="text-xs text-gray-400 mb-4">提交者：{post.author}</p>

          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-600 mb-1">遇到的问题</h2>
              <p className="text-sm text-gray-700 whitespace-pre-wrap bg-red-50/50 rounded-lg p-3">
                {post.problem}
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-600 mb-1">希望优化和改进的方面</h2>
              <p className="text-sm text-gray-700 whitespace-pre-wrap bg-green-50/50 rounded-lg p-3">
                {post.improvement}
              </p>
            </div>
          </div>
        </div>

        <CommentSection postId={post.id} />
      </div>
    </div>
  )
}
