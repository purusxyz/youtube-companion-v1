import mongoose from 'mongoose'

const eventLogSchema = new mongoose.Schema({
  event: String,
  payload: Object,
}, { timestamps: true })

export const EventLog = mongoose.model('EventLog', eventLogSchema)
