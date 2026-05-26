import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Card, Divider } from 'animal-island-ui'
import { supabase, type Post } from '../lib/supabase'
import CommentSection from '../components/CommentSection'

export default function PostDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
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
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[#9a835a]">加载中...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-[#9a835a]">需求不存在</p>
        <Button onClick={() => navigate('/')}>返回首页</Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 bg-[#f8f8f0]/90 backdrop-blur-sm border-b border-[#e5dfd0]">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
          <Button onClick={() => navigate('/')}>
            &larr; 返回
          </Button>
          <span className="text-lg font-bold text-[#725d42] truncate">{post.software}</span>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <Card className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-[#725d42]">{post.software}</h1>
            <span className="text-xs text-[#9a835a]">{formatTime(post.created_at)}</span>
          </div>
          <p className="text-xs text-[#9a835a] mb-4">提交者：{post.author}</p>

          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-[#725d42] mb-1">遇到的问题</h2>
              <p className="text-sm text-[#725d42] whitespace-pre-wrap bg-[#fc736d]/10 rounded-xl p-3">
                {post.problem}
              </p>
            </div>
            <Divider />
            <div>
              <h2 className="text-sm font-semibold text-[#725d42] mb-1">希望优化和改进的方面</h2>
              <p className="text-sm text-[#725d42] whitespace-pre-wrap bg-[#8ac68a]/10 rounded-xl p-3">
                {post.improvement}
              </p>
            </div>
          </div>
        </Card>

        <CommentSection postId={post.id} />
      </div>
    </div>
  )
}
