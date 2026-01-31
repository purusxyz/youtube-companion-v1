import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  googleId: { type: String, required: true, unique: true },
})

export const User = mongoose.model('User', userSchema)
