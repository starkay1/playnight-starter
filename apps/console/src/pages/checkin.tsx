import React, { useState } from 'react'

export default function Checkin() {
  const [result, setResult] = useState<string>('')
  const [loading, setLoading] = useState(false)

  async function onCheckin() {
    setLoading(true)
    try {
      const res = await fetch('http://localhost:3001/v1/checkin/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })
      const data = await res.json()
      setResult(JSON.stringify(data))
    } catch (e:any) {
      setResult('Error: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Check-in</h2>
      <button onClick={onCheckin} disabled={loading} className="px-3 py-1 bg-blue-600 text-white rounded">
        {loading ? 'Checking in...' : 'Check-in now'}
      </button>
      {result && (
        <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">{result}</pre>
      )}
    </div>
  )
}
