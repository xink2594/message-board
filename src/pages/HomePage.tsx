import { useState } from 'react'
import { Footer } from 'animal-island-ui'
import TopBar from '../components/TopBar'
import PostGrid from '../components/PostGrid'
import SubmitModal from '../components/SubmitModal'

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar onSubmitClick={() => setModalOpen(true)} />
      <div className="flex-1">
        <PostGrid key={refreshKey} />
      </div>
      <Footer type="tree" />
      <SubmitModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmitted={() => setRefreshKey((k) => k + 1)}
      />
    </div>
  )
}
