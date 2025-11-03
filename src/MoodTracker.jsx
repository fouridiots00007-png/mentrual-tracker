import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export default function MoodTracker({ user }) {
  const [mood, setMood] = useState('')
  const [symptoms, setSymptoms] = useState('')
  const [entries, setEntries] = useState([])

  async function fetchMoods() {
    const { data, error } = await supabase
      .from('moods')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false })
    if (!error) setEntries(data)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const { error } = await supabase.from('moods').insert([
      {
        user_id: user.id,
        date: new Date().toISOString().split('T')[0],
        mood,
        symptoms,
      },
    ])
    if (!error) {
      setMood('')
      setSymptoms('')
      fetchMoods()
    }
  }

  useEffect(() => {
    fetchMoods()
  }, [])

  // 🧠 Prepare chart data — count how many times each mood appears
  const moodCounts = entries.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1
    return acc
  }, {})

  const chartData = Object.keys(moodCounts).map((mood) => ({
    mood,
    count: moodCounts[mood],
  }))

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <h2>💖 Mood & Symptoms Tracker</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '10px',
            flexWrap: 'wrap',
          }}
        >
          {['😊', '😴', '😢', '😡', '🤕', '🥰'].map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => setMood(emoji)}
              style={{
                fontSize: '24px',
                border: mood === emoji ? '2px solid #ff7f9c' : '1px solid #ddd',
                borderRadius: '10px',
                padding: '10px',
                background: 'white',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {emoji}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Add any symptoms (optional)"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          style={{ width: '80%' }}
        />
        <button type="submit" style={{ marginTop: '10px' }}>
          Save Entry
        </button>
      </form>

      <div style={{ marginTop: '20px', textAlign: 'left' }}>
        <h3>Recent Entries</h3>
        {entries.length === 0 ? (
          <p>No entries yet. Track your moods daily 💫</p>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              style={{
                background: 'linear-gradient(135deg, #ffe6eb, #fff6f9)',
                padding: '12px 16px',
                borderRadius: '15px',
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 3px 8px rgba(0,0,0,0.05)',
              }}
            >
              <div>
                <p style={{ margin: 0, fontWeight: 'bold' }}>{entry.date}</p>
                <p style={{ margin: 0 }}>
                  {entry.symptoms ? entry.symptoms : '—'}
                </p>
              </div>
              <div style={{ fontSize: '24px' }}>{entry.mood}</div>
            </div>
          ))
        )}
      </div>

      {/* 🌈 Add this new chart section right below entries */}
      {chartData.length > 0 && (
        <div
          style={{
            marginTop: '40px',
            background: 'white',
            borderRadius: '15px',
            padding: '20px',
            boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
          }}
        >
          <h3>Mood Summary</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mood" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#ff9eb5" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
