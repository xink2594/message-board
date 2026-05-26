import { useEffect, useState } from 'react'
import { Button } from 'animal-island-ui'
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
      <h3 className="text-lg font-semibold text-[#725d42] mb-4">
        评论 ({comments.length})
      </h3>

      <div className="space-y-3 mb-6">
        {comments.length === 0 && (
          <p className="text-sm text-[#9a835a] py-4">还没有评论，来说点什么吧</p>
        )}
        {comments.map((c, i) => (
          <div key={c.id} className="bg-[#f0ece0] rounded-xl p-4 group">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono text-[#19c8b9]">#{i + 1}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#9a835a]">{formatTime(c.created_at)}</span>
                <Button size="small" onClick={() => handleReply(i + 1)}>
                  回复
                </Button>
              </div>
            </div>
            <p className="text-sm text-[#725d42] whitespace-pre-wrap">{c.content}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="bg-white/60 border border-[#e5dfd0] rounded-xl p-4 space-y-3">
        {replyFloor && (
          <div className="flex items-center justify-between bg-[#19c8b9]/10 text-[#19c8b9] text-xs px-3 py-1.5 rounded-lg">
            <span>回复 #{replyFloor}</span>
            <Button type="text" size="small" onClick={handleCancelReply}>
              取消
            </Button>
          </div>
        )}
        <textarea
          placeholder="写点评论..."
          rows={2}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full px-3 py-2 bg-[#f8f8f0] border-2 border-[#e5dfd0] rounded-xl text-sm text-[#725d42] resize-none focus:outline-none focus:border-[#19c8b9] transition"
        />
        <Button type="primary" htmlType="submit" loading={loading} block>
          发表评论
        </Button>
      </form>
    </div>
  )
}
