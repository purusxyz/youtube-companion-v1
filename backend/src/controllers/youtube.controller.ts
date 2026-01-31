import { Request, Response } from 'express'
import { fetchVideoDetails } from '../utils/youtubeClient.js'

export const getVideoDetails = async (req: Request, res: Response) => {
  const { videoId } = req.params
  try {
    const details = await fetchVideoDetails(videoId)
    res.json(details)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch video' })
  }
}
