import { useState, useEffect } from 'react'
import { getNotes, createNote } from '../services/notes.api'
import { Note } from '../types'

export default function NotesSection({ videoId }: { videoId: string }) {
  const [notes, setNotes] = useState<Note[]>([])
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState('')
  const [content, setContent] = useState('')

  const fetchNotes = async () => {
    try {
      const data = await getNotes(videoId)
      setNotes(data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchNotes()
  }, [videoId])

  const handleAddNote = async () => {
    if (!content) return
    const newNote: Note = { videoId, content, tags: tag.split(',').map(t => t.trim()) }
    try {
      await createNote(newNote)
      setContent('')
      setTag('')
      fetchNotes()
    } catch (err) {
      console.error(err)
    }
  }

  const filteredNotes = notes.filter(
    n =>
      n.content.toLowerCase().includes(search.toLowerCase()) ||
      n.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="border p-4">
      <h2 className="text-xl font-bold">Notes</h2>

      <input
        placeholder="Search notes..."
        className="w-full mt-2 p-2 bg-black border"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <input
        placeholder="Tags (comma separated)"
        className="w-full mt-2 p-2 bg-black border"
        value={tag}
        onChange={e => setTag(e.target.value)}
      />

      <textarea
        placeholder="Write note..."
        className="w-full mt-2 p-2 bg-black border"
        value={content}
        onChange={e => setContent(e.target.value)}
      />

      <button
        className="mt-2 border px-3 py-1"
        onClick={handleAddNote}
      >
        Add Note
      </button>

      <div className="mt-4 space-y-2">
        {filteredNotes.map((note, idx) => (
          <div key={idx} className="border p-2">
            <p>{note.content}</p>
            <p className="text-gray-400 text-sm">Tags: {note.tags.join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
