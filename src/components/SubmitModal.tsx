import { useState } from 'react'
import { Button, Input, Modal } from 'animal-island-ui'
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

  async function handleSubmit() {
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
    <Modal
      open={open}
      title="提交需求"
      onClose={onClose}
      onOk={handleSubmit}
      typewriter={false}
      footer={null}
    >
      <div className="space-y-4 pt-2">
        <div>
          <label className="block text-sm font-medium text-[#725d42] mb-1">软件 / 网页名称</label>
          <Input
            placeholder="例如：某某 App、某某网站"
            value={software}
            onChange={(e) => setSoftware(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#725d42] mb-1">遇到的问题</label>
          <textarea
            placeholder="广告太多、功能难用、有 bug..."
            rows={3}
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className="w-full px-3 py-2 bg-[#f8f8f0] border-2 border-[#e5dfd0] rounded-xl text-sm text-[#725d42] resize-none focus:outline-none focus:border-[#19c8b9] transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#725d42] mb-1">希望优化和改进的方面</label>
          <textarea
            placeholder="你希望它变成什么样？"
            rows={3}
            value={improvement}
            onChange={(e) => setImprovement(e.target.value)}
            className="w-full px-3 py-2 bg-[#f8f8f0] border-2 border-[#e5dfd0] rounded-xl text-sm text-[#725d42] resize-none focus:outline-none focus:border-[#19c8b9] transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#725d42] mb-1">留下大名</label>
          <Input
            placeholder="你的昵称"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div className="flex gap-3 pt-2">
          <Button onClick={onClose} block>
            取消
          </Button>
          <Button type="primary" loading={loading} onClick={handleSubmit} block>
            确认提交
          </Button>
        </div>
      </div>
    </Modal>
  )
}
