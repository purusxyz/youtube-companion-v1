import { Request, Response } from 'express'
import { getAuthUrl, createOAuthClient } from '../utils/googleOAuth.js'
import { google } from 'googleapis'
import { User } from '../models/user.model.js'

export const getGoogleAuthUrl = (req: Request, res: Response) => {
  res.json({ url: getAuthUrl() })
}

export const googleCallback = async (req: Request, res: Response) => {
  try {
    const code = req.query.code as string
    if (!code) return res.status(400).json({ error: 'Missing code' })

    const oauth2Client = createOAuthClient()
    const { tokens } = await oauth2Client.getToken(code)
    oauth2Client.setCredentials(tokens)

    const oauth2 = google.oauth2({ version: 'v2', auth: oauth2Client })
    const { data } = await oauth2.userinfo.get()

    if (!data.email || !data.id) {
      return res.status(400).json({ error: 'Failed to retrieve Google user info' })
    }

    let user = await User.findOne({ googleId: data.id })

    if (!user) {
      user = await User.create({
        googleId: data.id,   // ✅ REQUIRED FIELD
        email: data.email,
        name: data.name,
        // avatar: data.picture,
        provider: 'google',
      })
    }

    // 🔐 Store user session
    req.session = { userId: user._id.toString() }

    // 🔁 Redirect to frontend
    res.redirect('http://localhost:5173/app/select-video')
  } catch (error) {
    console.error('OAuth error:', error)
    res.status(500).json({ error: 'Authentication failed' })
  }
}
