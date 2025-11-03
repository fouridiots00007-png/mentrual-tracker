import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

export default function Analytics({ user }) {
  const [moodData, setMoodData] = useState([])
  const [cycleData, setCycleData] = useState([])

  useEffect(() => {
    fetchMoodData()
    fetchCycleData()
  }, [])

  async function fetchMoodData() {
    const { data, error } = await supabase
      .from('moods')
      .select('date, mood')
      .eq('user_id', user.id)
      .order('date', { ascending: true })

    if (!error && data) {
      const formatted = data.map((d) => ({
        date: d.date,
        value:
          d.mood === '😊' ? 5 :
          d.mood === '🥰' ? 4 :
          d.mood === '😴' ? 3 :
          d.mood === '🤕' ? 2 :
          d.mood === '😢' ? 1 :
          d.mood === '😡' ? 0 : 3,
      }))
      setMoodData(formatted)
    }
  }

  async function fetchCycleData() {
    const { data, error } = await supabase
      .from('cycles')
      .select('start_date, cycle_length')
      .eq('user_id', user.id)
      .order('start_date', { ascending: true })

    if (!error && data) {
      const formatted = data.map((c, i) => ({
        cycle: `Cycle ${i + 1}`,
        length: Number(c.cycle_length) || 0,
      }))
      setCycleData(formatted)
    }
  }

  return (
    <div className="container" style={{ marginTop: '40px', maxWidth: 900 }}>
      <h2>📈 Wellness Analytics</h2>

      <div style={{ marginTop: '30px' }}>
        <h3>Mood Trends Over Time</h3>
        {moodData.length === 0 ? (
          <p>No mood data yet. Add a few moods to see the trend.</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={moodData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#ff7f9c" name="Mood Level" />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div style={{ marginTop: '50px' }}>
        <h3>Cycle Length Overview</h3>
        {cycleData.length === 0 ? (
          <p>No cycles yet. Log at least one cycle to see this chart.</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={cycleData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="cycle" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="length" fill="#f8b4c0" name="Cycle Days" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}
