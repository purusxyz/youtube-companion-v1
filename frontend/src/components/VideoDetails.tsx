import { useEffect, useState } from 'react'
import { getVideoDetails } from '../services/youtube.api'

type VideoDetailsType = {
  snippet: { title: string; description: string; channelTitle: string }
  statistics: { viewCount: string; likeCount?: string }
}

export default function VideoDetails({ videoId }: { videoId: string }) {
  const [video, setVideo] = useState<VideoDetailsType | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const data = await getVideoDetails(videoId)
        setVideo(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchVideo()
  }, [videoId])

  if (loading) return <p>Loading video...</p>
  if (!video) return <p>Video not found</p>

  return (
    <div className="border p-4">
      <h2 className="text-xl font-bold">{video.snippet.title}</h2>
      <p className="text-gray-400">Channel: {video.snippet.channelTitle}</p>
      <p className="mt-2">{video.snippet.description}</p>
      <p className="mt-2 text-gray-400">
        Views: {video.statistics.viewCount} | Likes: {video.statistics.likeCount || 'N/A'}
      </p>
    </div>
  )
}
