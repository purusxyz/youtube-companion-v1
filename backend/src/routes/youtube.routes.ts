import { Router } from 'express'
import { getVideoDetails } from '../controllers/youtube.controller.js'

const router = Router()
router.get('/:videoId', getVideoDetails)

export default router
