import axios from 'axios'

export const generateTitles = async (prompt: string) => {
  const res = await axios.post('https://api.openai.com/v1/completions', {
    model: 'text-davinci-003',
    prompt,
    max_tokens: 50
  }, {
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }
  })
  return res.data.choices[0].text
}
