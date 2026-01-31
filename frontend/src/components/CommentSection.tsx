import { useEffect, useState } from 'react'

type Comment = {
  id?: string
  videoId: string
  content: string
}

interface Props {
  videoId: string
}

export default function CommentSection({ videoId }: Props) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')

  const fetchComments = async () => {
    try {
      const res = await fetch(`http://localhost:5000/notes/${videoId}`)
      const data = await res.json()
      setComments(data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleAddComment = async () => {
    if (!newComment) return
    try {
      await fetch('http://localhost:5000/notes/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId, content: newComment, tags: [] })
      })
      setNewComment('')
      fetchComments()
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchComments()
  }, [videoId])

  return (
    <div className="border p-4">
      <h2 className="text-xl font-bold">Comments</h2>

      <textarea
        className="w-full mt-2 p-2 bg-black border"
        placeholder="Add comment"
        value={newComment}
        onChange={e => setNewComment(e.target.value)}
      />

      <button className="mt-2 border px-3 py-1" onClick={handleAddComment}>
        Add Comment
      </button>

      <div className="mt-4 space-y-2">
        {comments.map((c, idx) => (
          <div key={idx} className="border p-2">
            {c.content}
          </div>
        ))}
      </div>
    </div>
  )
}
