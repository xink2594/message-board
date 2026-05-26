import { useState } from 'react'
import TopBar from '../components/TopBar'
import PostGrid from '../components/PostGrid'
import SubmitModal from '../components/SubmitModal'

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar onSubmitClick={() => setModalOpen(true)} />
      <PostGrid key={refreshKey} />
      <SubmitModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmitted={() => setRefreshKey((k) => k + 1)}
      />
    </div>
  )
}
