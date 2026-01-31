import { Router } from 'express'
import { generateAITitles } from '../controllers/ai.controller.js'

const router = Router()
router.post('/titles', generateAITitles)

export default router
