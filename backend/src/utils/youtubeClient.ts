import axios from 'axios'

export const fetchVideoDetails = async (videoId: string) => {
  const API_KEY = process.env.YOUTUBE_API_KEY
  const url = `https://www.googleapis.com/youtube/v3/videos?id=${videoId}&key=${API_KEY}&part=snippet,contentDetails,statistics`
  const res = await axios.get(url)
  return res.data.items[0]
}
