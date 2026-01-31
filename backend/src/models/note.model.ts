import mongoose from 'mongoose'

const noteSchema = new mongoose.Schema({
  videoId: { type: String, required: true },
  content: { type: String, required: true },
  tags: { type: [String], default: [] }
}, { timestamps: true })

export const Note = mongoose.model('Note', noteSchema)
