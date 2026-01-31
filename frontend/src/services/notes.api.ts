import { Note } from '../types'

export const getNotes = async (videoId: string) => {
  const res = await fetch(`http://localhost:5000/notes/${videoId}`)
  return res.json() as Promise<Note[]>
}

export const createNote = async (note: Note) => {
  const res = await fetch(`http://localhost:5000/notes/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note)
  })
  return res.json() as Promise<Note>
}
