import { useEffect, useMemo, useState } from 'react'
import { supabase } from './supabaseClient'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'

export default function Tracker({ user }) {
  const [startDate, setStartDate] = useState('')
  const [cycleLength, setCycleLength] = useState(28)
  const [history, setHistory] = useState([])
  const [nextPeriod, setNextPeriod] = useState(null)
  const [fertileDays, setFertileDays] = useState(new Set())
  const [insights, setInsights] = useState({
    avgLength: null,
    totalCycles: 0,
    daysLeft: null,
  })

  useEffect(() => {
    fetchCycles()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function fetchCycles() {
    const { data, error } = await supabase
      .from('cycles')
      .select('*')
      .eq('user_id', user.id)
      .order('start_date', { ascending: false })

    if (error) {
      console.error('Error fetching cycles:', error)
      return
    }

    setHistory(data || [])

    if (data && data.length > 0) {
      const latest = new Date(data[0].start_date)
      const len = Number(data[0].cycle_length) || 28

      const next = new Date(latest)
      next.setDate(latest.getDate() + len)
      const nextStr = next.toISOString().split('T')[0]
      setNextPeriod(nextStr)

      computeFertileWindow(nextStr)

      const avgLen =
        data.reduce((sum, c) => sum + (Number(c.cycle_length) || 0), 0) /
        data.length

      const today = new Date()
      const daysLeft = Math.max(
        0,
        Math.ceil((next - today) / (1000 * 60 * 60 * 24))
      )

      setInsights({
        avgLength: Number.isFinite(avgLen) ? avgLen.toFixed(1) : null,
        totalCycles: data.length,
        daysLeft,
      })
    } else {
      setNextPeriod(null)
      setFertileDays(new Set())
      setInsights({ avgLength: null, totalCycles: 0, daysLeft: null })
    }
  }

  function computeFertileWindow(nextDateStr) {
    if (!nextDateStr) {
      setFertileDays(new Set())
      return
    }
    const next = new Date(nextDateStr)
    const ovulation = new Date(next)
    ovulation.setDate(next.getDate() - 14)
    const start = new Date(ovulation)
    start.setDate(ovulation.getDate() - 5)

    const days = new Set()
    const cur = new Date(start)
    while (cur <= ovulation) {
      days.add(cur.toISOString().split('T')[0])
      cur.setDate(cur.getDate() + 1)
    }
    setFertileDays(days)
  }

  async function saveCycle(e) {
    e.preventDefault()
    if (!startDate) return alert('Please select a start date.')
    const lengthNum = Number(cycleLength)
    if (!Number.isFinite(lengthNum) || lengthNum < 15 || lengthNum > 40) {
      return alert('Cycle length must be a number between 15 and 40.')
    }

    const { error } = await supabase.from('cycles').insert([
      {
        user_id: user.id,
        start_date: startDate,
        cycle_length: lengthNum,
      },
    ])

    if (error) {
      console.error('Error saving cycle:', error)
      alert('Could not save cycle. Try again.')
    } else {
      setStartDate('')
      await fetchCycles()
    }
  }

  async function deleteCycle(id) {
    const { error } = await supabase.from('cycles').delete().eq('id', id)
    if (error) {
      console.error('Delete error:', error)
      alert('Could not delete this cycle.')
    } else {
      await fetchCycles()
    }
  }

  const tileClassName = useMemo(
    () =>
      ({ date, view }) => {
        if (view !== 'month') return null
        const dateStr = date.toISOString().split('T')[0]
        const isLogged = history.some((c) => c.start_date === dateStr)
        const isNext = nextPeriod === dateStr
        const isFertile = fertileDays.has(dateStr)
        const todayStr = new Date().toISOString().split('T')[0]

        if (isLogged) return 'logged-day'
        if (isFertile) return 'fertile-day'
        if (isNext) return 'next-day'
        if (dateStr === todayStr) return 'today'
        return null
      },
    [history, nextPeriod, fertileDays]
  )

  return (
    <div>
      <h2 style={{ color: '#ff6f91', marginBottom: 10 }}>🌸 Menstrual Tracker</h2>

      <form onSubmit={saveCycle} style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', marginBottom: 6 }}>Start Date</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
          style={{ width: '80%', maxWidth: 320 }}
        />
        <div style={{ height: 10 }} />
        <label style={{ display: 'block', marginBottom: 6 }}>
          Cycle Length (days)
        </label>
        <input
          type="number"
          min="15"
          max="40"
          value={cycleLength}
          onChange={(e) =>
            setCycleLength(parseInt(e.target.value || '0', 10))
          }
          style={{ width: '80%', maxWidth: 320 }}
          required
        />
        <div style={{ height: 12 }} />
        <button type="submit">Save Cycle</button>
      </form>

      {nextPeriod && (
        <p style={{ marginTop: 10, color: '#ff6f91' }}>
          🌷 Next period expected on: <b>{nextPeriod}</b>
        </p>
      )}

      {insights.totalCycles > 0 && (
        <div
          style={{
            marginTop: 20,
            backgroundColor: '#fff0f5',
            padding: 20,
            borderRadius: 15,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            maxWidth: 600,
            marginInline: 'auto',
          }}
        >
          <h3 style={{ color: '#ff6f91', marginTop: 0 }}>📊 Cycle Insights</h3>
          <p>Average Cycle Length: <b>{insights.avgLength} days</b></p>
          <p>Total Cycles Logged: <b>{insights.totalCycles}</b></p>
          <p>Days Left Until Next Period: <b>{insights.daysLeft}</b></p>
        </div>
      )}

      <div style={{ marginTop: 24 }}>
        <h3 style={{ marginBottom: 10 }}>📅 Calendar</h3>
        <Calendar tileClassName={tileClassName} />
      </div>

      {history.length > 0 && (
        <div style={{ marginTop: 24, maxWidth: 600, marginInline: 'auto' }}>
          <h3>Past Cycles</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {history.map((c) => (
              <li
                key={c.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  background: 'linear-gradient(135deg, #ffe6eb, #fff6f9)',
                  padding: '10px 14px',
                  borderRadius: 12,
                  boxShadow: '0 3px 8px rgba(0,0,0,0.05)',
                  marginBottom: 10,
                }}
              >
                <span>
                  {c.start_date} — {Number(c.cycle_length) || 0} days
                </span>
                <button
                  type="button"
                  onClick={() => deleteCycle(c.id)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: 8,
                    border: 'none',
                    background: '#ffe0e8',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
