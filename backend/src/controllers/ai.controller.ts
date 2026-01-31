import { Request, Response } from 'express'
import { generateTitles } from '../utils/openaiClient.js'

export const generateAITitles = async (req: Request, res: Response) => {
  const { prompt } = req.body
  try {
    const titles = await generateTitles(prompt)
    res.json({ titles })
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate AI titles' })
  }
}
