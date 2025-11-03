import Analytics from './Analytics'
import Tracker from './Tracker'
import MoodTracker from './MoodTracker'
import { supabase } from './supabaseClient'
export default function Dashboard({ user }) {
  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h1 style={{ color: '#ff6f91' }}>🌸 Your Wellness Dashboard</h1>
      <p style={{ color: '#777' }}>Track your cycle, moods, and health in one place 💫</p>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
          marginTop: '30px',
          alignItems: 'center',
        }}
      >
        {/* Menstrual Tracker Section */}
        <div
          style={{
            background: 'white',
            borderRadius: '20px',
            padding: '30px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            width: '90%',
            maxWidth: '800px',
          }}
        >
          <h2>🌺 Cycle Tracker</h2>
          <Tracker user={user} />
        </div>

        {/* Mood Tracker Section */}
        <div
          style={{
            background: 'white',
            borderRadius: '20px',
            padding: '30px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            width: '90%',
            maxWidth: '800px',
          }}
        >
          <MoodTracker user={user} />
        </div>
        <Analytics user={user} />

        {/* Logout button */}
        <button
          onClick={() => supabase.auth.signOut()}
          style={{
            backgroundColor: '#f8b4c0',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 20px',
            cursor: 'pointer',
            marginTop: '20px',
            fontSize: '16px',
          }}
        >
          Log out
        </button>
      </div>
    </div>
  )
}
