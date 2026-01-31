import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function VideoSelectPage() {
  const [input, setInput] = useState('')
  const navigate = useNavigate()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login')
    }
  }, [user, loading, navigate])

  const extractId = () => {
    const match = input.match(/v=([^&]+)/)
    return match ? match[1] : input
  }

  if (loading) return <div className="p-10 text-white">Checking authentication...</div>

  return (
    <div className="p-10 text-white">
      <h1 className="text-2xl mb-4">Paste YouTube Video URL or ID</h1>

      <input
        className="w-full p-3 bg-black border border-white"
        value={input}
        onChange={e => setInput(e.target.value)}
      />

      <button
        className="mt-4 border border-white px-4 py-2 hover:bg-white hover:text-black transition"
        onClick={() => navigate(`/app/video/${extractId()}`)}
      >
        Load Video
      </button>
    </div>
  )
}
