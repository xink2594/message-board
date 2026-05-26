import { useEffect, useState } from 'react'
import { supabase, type Post } from '../lib/supabase'
import PostCard from './PostCard'

const PAGE_SIZE = 9

export default function PostGrid() {
  const [posts, setPosts] = useState<Post[]>([])
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(false)

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))

  useEffect(() => {
    fetchPage(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function fetchPage(p: number) {
    setLoading(true)
    const from = (p - 1) * PAGE_SIZE
    const to = from + PAGE_SIZE - 1

    const { data, count } = await supabase
      .from('posts')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to)

    if (data) setPosts(data)
    if (count !== null) setTotalCount(count)
    setPage(p)
    setLoading(false)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {posts.length === 0 && !loading && (
        <p className="text-center text-gray-400 py-20">还没有需求，点击右上角提交吧</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button
            onClick={() => fetchPage(page - 1)}
            disabled={page <= 1 || loading}
            className="px-4 py-1.5 text-sm border-2 border-gray-300 rounded-lg hover:bg-gray-100 active:bg-gray-200 disabled:opacity-30 transition font-medium"
          >
            上一页
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => fetchPage(p)}
              disabled={loading}
              className={`w-8 h-8 text-sm rounded-lg transition ${
                p === page
                  ? 'bg-blue-500 text-white'
                  : 'border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => fetchPage(page + 1)}
            disabled={page >= totalPages || loading}
            className="px-4 py-1.5 text-sm border-2 border-gray-300 rounded-lg hover:bg-gray-100 active:bg-gray-200 disabled:opacity-30 transition font-medium"
          >
            下一页
          </button>
        </div>
      )}
    </div>
  )
}
