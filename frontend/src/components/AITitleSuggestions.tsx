import { useState } from 'react'
import { generateTitles } from '../services/ai.api'

export default function AITitleSuggestions() {
  const [prompt, setPrompt] = useState('')
  const [titles, setTitles] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!prompt) return
    setLoading(true)
    try {
      const result = await generateTitles(prompt)
      setTitles(result.split('\n').filter(Boolean))
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="border p-4">
      <h2 className="text-xl font-bold">AI Title Suggestions</h2>
      <textarea
        className="w-full mt-2 p-2 bg-black border"
        placeholder="Enter a description or idea..."
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
      />
      <button
        className="mt-2 border px-3 py-1"
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? 'Generating...' : 'Generate'}
      </button>

      <ul className="mt-4 space-y-1">
        {titles.map((t, idx) => (
          <li key={idx} className="border p-2">{t}</li>
        ))}
      </ul>
    </div>
  )
}
