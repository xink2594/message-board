import { useEffect, useState } from 'react'
import { supabase, type Comment } from '../lib/supabase'

interface CommentSectionProps {
  postId: number
}

export default function CommentSection({ postId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [content, setContent] = useState('')
  const [replyFloor, setReplyFloor] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchComments()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId])

  async function fetchComments() {
    const { data } = await supabase
      .from('comments')
      .select('*')
      .eq('post_id', postId)
      .order('created_at', { ascending: true })

    if (data) setComments(data)
  }

  function handleReply(floor: number) {
    setReplyFloor(floor)
    setContent(`回复#${floor}：`)
  }

  function handleCancelReply() {
    setReplyFloor(null)
    setContent('')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return

    setLoading(true)
    await supabase.from('comments').insert({
      post_id: postId,
      author: '',
      content: content.trim(),
      reply_floor: replyFloor,
    })
    setContent('')
    setReplyFloor(null)
    setLoading(false)
    fetchComments()
  }

  function formatTime(iso: string) {
    return new Date(iso).toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        评论 ({comments.length})
      </h3>

      <div className="space-y-3 mb-6">
        {comments.length === 0 && (
          <p className="text-sm text-gray-400 py-4">还没有评论，来说点什么吧</p>
        )}
        {comments.map((c, i) => (
          <div key={c.id} className="bg-gray-50 rounded-lg p-4 group">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono text-blue-500">#{i + 1}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{formatTime(c.created_at)}</span>
                <button
                  onClick={() => handleReply(i + 1)}
                  className="text-xs px-2 py-0.5 rounded border border-gray-200 text-gray-500 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition"
                >
                  回复
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{c.content}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
        {replyFloor && (
          <div className="flex items-center justify-between bg-blue-50 text-blue-600 text-xs px-3 py-1.5 rounded-lg">
            <span>回复 #{replyFloor}</span>
            <button type="button" onClick={handleCancelReply} className="hover:text-blue-800 transition">
              取消
            </button>
          </div>
        )}
        <textarea
          placeholder="写点评论..."
          rows={2}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 shadow-md transition text-sm font-semibold"
        >
          {loading ? '发送中...' : '发表评论'}
        </button>
      </form>
    </div>
  )
}
