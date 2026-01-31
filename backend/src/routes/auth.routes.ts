import { Router } from 'express'
import { getGoogleAuthUrl, googleCallback } from '../controllers/auth.controller.js'

const router = Router()

router.get('/google/url', getGoogleAuthUrl)
router.get('/google/callback', googleCallback)

// 🔐 Check auth session
router.get('/status', (req, res) => {
  if (!req.session?.userId) {
    return res.json({ user: null })
  }
  res.json({ user: { _id: req.session.userId } })
})

// 🚪 Logout
router.post('/logout', (req, res) => {
  req.session = null
  res.json({ success: true })
})

export default router
