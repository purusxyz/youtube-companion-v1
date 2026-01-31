import { Router } from 'express'
import { getNotes, createNote } from '../controllers/notes.controller.js'

const router = Router()
router.get('/:videoId', getNotes)
router.post('/', createNote)

export default router
