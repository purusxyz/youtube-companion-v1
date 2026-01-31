import { useParams } from 'react-router-dom'
import VideoDetails from '../components/VideoDetails'
import EditVideo from '../components/EditVideo'
import CommentSection from '../components/CommentSection'
import NotesSection from '../components/NotesSection'
import AITitleSuggestions from '../components/AITitleSuggestions'

export default function VideoDashboardPage() {
  const { videoId } = useParams<{ videoId: string }>()

  if (!videoId) {
    return <p className="p-6">Invalid video</p>
  }

  return (
    <div className="p-6 space-y-6">
      <VideoDetails videoId={videoId} />
      <EditVideo videoId={videoId} />
      <AITitleSuggestions />
      <CommentSection videoId={videoId} />
      <NotesSection videoId={videoId} />
    </div>
  )
}
