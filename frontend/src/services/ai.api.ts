export const generateTitles = async (prompt: string) => {
  const res = await fetch('http://localhost:5000/ai/titles', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  })
  const data = await res.json()
  return data.titles
}
