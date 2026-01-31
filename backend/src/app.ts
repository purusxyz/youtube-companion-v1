import express from 'express'
import cors from 'cors'
import cookieSession from 'cookie-session'
import authRoutes from './routes/auth.routes.js'
import youtubeRoutes from './routes/youtube.routes.js'
import notesRoutes from './routes/notes.routes.js'
import aiRoutes from './routes/ai.routes.js'

const app = express()

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}))

app.use(express.json())

app.use(
  cookieSession({
    name: 'session',
    keys: [process.env.SESSION_SECRET!],
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    httpOnly: true,
    secure: false, // true in production (HTTPS)
    sameSite: 'lax',
  })
)

app.use('/auth', authRoutes)
app.use('/youtube', youtubeRoutes)
app.use('/notes', notesRoutes)
app.use('/ai', aiRoutes)

export default app
