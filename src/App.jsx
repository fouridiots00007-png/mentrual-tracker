import Dashboard from './Dashboard'
import Auth from './Auth'
import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

function App() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    async function getInitialSession() {
      const { data } = await supabase.auth.getSession()
      setSession(data.session)
    }

    getInitialSession()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  if (!session) return <Auth onAuth={setSession} />

  return <Dashboard user={session.user} />
}

export default App
