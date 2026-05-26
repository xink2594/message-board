import { useState } from 'react'
import { supabase } from '../lib/supabase'

interface SubmitModalProps {
  open: boolean
  onClose: () => void
  onSubmitted: () => void
}

export default function SubmitModal({ open, onClose, onSubmitted }: SubmitModalProps) {
  const [software, setSoftware] = useState('')
  const [problem, setProblem] = useState('')
  const [improvement, setImprovement] = useState('')
  const [author, setAuthor] = useState('')
  const [loading, setLoading] = useState(false)

  if (!open) return null

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!software.trim() || !problem.trim() || !improvement.trim() || !author.trim()) return

    setLoading(true)
    await supabase.from('posts').insert({
      software: software.trim(),
      problem: problem.trim(),
      improvement: improvement.trim(),
      author: author.trim(),
    })
    setSoftware('')
    setProblem('')
    setImprovement('')
    setAuthor('')
    setLoading(false)
    onSubmitted()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-gray-800 mb-5">提交需求</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">软件 / 网页名称</label>
            <input
              type="text"
              placeholder="例如：某某 App、某某网站"
              value={software}
              onChange={(e) => setSoftware(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">遇到的问题</label>
            <textarea
              placeholder="广告太多、功能难用、有 bug..."
              rows={3}
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">希望优化和改进的方面</label>
            <textarea
              placeholder="你希望它变成什么样？"
              rows={3}
              value={improvement}
              onChange={(e) => setImprovement(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">留下大名</label>
            <input
              type="text"
              placeholder="你的昵称"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 border-2 border-gray-300 text-gray-600 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition text-sm font-semibold"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 shadow-md transition text-sm font-semibold"
            >
              {loading ? '提交中...' : '确认提交'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
