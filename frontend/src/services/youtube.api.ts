export const getVideoDetails = async (videoId: string) => {
  const res = await fetch(`http://localhost:5000/youtube/${videoId}`)
  return res.json()
}
