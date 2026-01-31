import { Request, Response } from 'express'
import { Note } from '../models/note.model.js'

export const getNotes = async (req: Request, res: Response) => {
  const { videoId } = req.params
  const notes = await Note.find({ videoId })
  res.json(notes)
}

export const createNote = async (req: Request, res: Response) => {
  const { videoId, content, tags } = req.body
  const note = await Note.create({ videoId, content, tags })
  res.json(note)
}
