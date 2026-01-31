import { useEffect, useState } from 'react'
import { getVideoDetails } from '../services/youtube.api'

interface Props {
  videoId: string
}

export default function EditVideo({ videoId }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const data = await getVideoDetails(videoId)
        setTitle(data.snippet.title)
        setDescription(data.snippet.description)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchVideo()
  }, [videoId])

  const handleSave = async () => {
    try {
      // TODO: wire to backend endpoint for updating title/description
      alert('Save functionality not implemented in backend yet.')
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <p>Loading video details...</p>

  return (
    <div className="border p-4">
      <h2 className="text-xl font-bold">Edit Title & Description</h2>

      <input
        className="w-full mt-2 p-2 bg-black border"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
      />

      <textarea
        className="w-full mt-2 p-2 bg-black border"
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Description"
      />

      <button className="mt-2 border px-3 py-1" onClick={handleSave}>
        Save
      </button>
    </div>
  )
}
