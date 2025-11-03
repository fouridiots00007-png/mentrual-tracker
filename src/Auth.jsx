import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

export default function Auth({ onAuth }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [petals, setPetals] = useState([])

  useEffect(() => {
    const arr = [...Array(12)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${12 + Math.random() * 10}px`,
      delay: `${Math.random() * 3}s`,
      duration: `${10 + Math.random() * 6}s`,
    }))
    setPetals(arr)
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const { data, error } = isLogin
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password })

    if (error) setError(error.message)
    else onAuth(data.session)
  }

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        display: 'grid',
        gridTemplateRows: 'auto 1fr auto',
        background:
          'radial-gradient(1200px 600px at 10% 0%, #fff2f6 0%, #ffd9e6 40%, #ffc6d7 65%, #ffb6cc 100%)',
        fontFamily: 'Poppins, system-ui, -apple-system, Segoe UI, Roboto, Arial',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Decorative gradient blobs for depth */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            width: 420,
            height: 420,
            top: -80,
            right: -60,
            borderRadius: '50%',
            filter: 'blur(70px)',
            background: 'linear-gradient(180deg, #ff9ec0, #ffd2e0)',
            opacity: 0.45,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 380,
            height: 380,
            bottom: -60,
            left: -60,
            borderRadius: '50%',
            filter: 'blur(70px)',
            background: 'linear-gradient(180deg, #ffc2d6, #ffe6ee)',
            opacity: 0.5,
          }}
        />
      </div>

      {/* Petals (stable, low-motion) */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        {petals.map((p) => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              top: p.top,
              left: p.left,
              animation: `float ${p.duration} linear infinite`,
              animationDelay: p.delay,
              opacity: 0.22,
            }}
          >
            <span style={{ fontSize: p.size }}>🌸</span>
          </div>
        ))}
      </div>

      {/* Header */}
      <header
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '28px 16px',
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontSize: '80px',
            fontWeight: 900,
            color: '#6d0f35',
            letterSpacing: '1.2px',
            fontFamily: 'Playfair Display, Georgia, serif',
            textShadow: '2px 3px 6px rgba(0,0,0,0.25)',
            lineHeight: 1.1,
          }}
        >
          HerHealth
        </span>
        <span
          style={{
            fontSize: '20px',
            color: '#5f3b44',
            fontStyle: 'italic',
            marginTop: '8px',
          }}
        >
          Because self-care starts with self-awareness
        </span>
      </header>

      {/* Main layout: hero left, auth right */}
      <main
        style={{
          display: 'grid',
          alignContent: 'center',
          justifyItems: 'center',
          zIndex: 1,
          padding: '24px',
        }}
      >
        <div
          style={{
            width: 'min(1100px, 94vw)',
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: 28,
          }}
        >
          {/* Left hero */}
          <section
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,245,249,0.95))',
              borderRadius: 28,
              padding: 32,
              boxShadow: '0 24px 70px rgba(190, 60, 100, 0.16)',
              border: '1px solid #f2c9d6',
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 44,
                lineHeight: 1.1,
                fontWeight: 800,
                color: '#7f153b',
                fontFamily: 'Playfair Display, Georgia, serif',
              }}
            >
              Track your cycle. Understand your mood. Own your wellness.
            </h1>
            <p style={{ marginTop: 10, color: '#5a3a40', fontSize: 16 }}>
              Private, intuitive, and designed to feel good to use.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
                marginTop: 16,
              }}
            >
              {[
                { icon: '📅', text: 'Clever period & fertile-window predictions' },
                { icon: '💖', text: 'Emoji-based mood & symptom logging' },
                { icon: '🔒', text: 'Secure auth powered by Supabase' },
                { icon: '📈', text: 'Beautiful charts to spot patterns' },
              ].map((f, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start',
                    background: 'rgba(255,255,255,0.6)',
                    border: '1px solid #f3d2db',
                    padding: 12,
                    borderRadius: 16,
                  }}
                >
                  <span style={{ fontSize: 20 }}>{f.icon}</span>
                  <span style={{ color: '#6a424a', fontSize: 14 }}>{f.text}</span>
                </div>
              ))}
            </div>

            <div style={{ height: 16 }} />
            <div
              style={{
                height: 1,
                background: 'linear-gradient(90deg, transparent, #f0c3d2, transparent)',
              }}
            />
            <div style={{ height: 16 }} />

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ color: '#7f153b', fontWeight: 700 }}>Privacy-first</span>
              <span style={{ color: '#9a6b75' }}>•</span>
              <span style={{ color: '#7f153b', fontWeight: 700 }}>No ads</span>
              <span style={{ color: '#9a6b75' }}>•</span>
              <span style={{ color: '#7f153b', fontWeight: 700 }}>Free to get started</span>
            </div>
          </section>

          {/* Right auth card */}
          <section
            style={{
              position: 'relative',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,240,246,0.98))',
              borderRadius: 28,
              padding: 28,
              boxShadow: '0 22px 60px rgba(190, 60, 100, 0.18)',
              border: '1px solid #f2c9d6',
              overflow: 'hidden', // prevents any internal overflow
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 28,
                padding: 1,
                background:
                  'linear-gradient(135deg, rgba(255,180,200,0.25), rgba(255,120,160,0.25))',
                mask: 'linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)',
                WebkitMask: 'linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                pointerEvents: 'none',
              }}
            />
            <h2 style={{ marginTop: 0, color: '#7f153b', fontWeight: 800 }}>
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h2>

            <form onSubmit={handleSubmit}>
              <label style={{ display: 'block', color: '#6b424a', fontSize: 14 }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: '1px solid #e8c6d1',
                  background: '#fffafc',
                  marginTop: 6,
                  marginBottom: 14,
                  outlineColor: '#ff8fb2',
                  boxSizing: 'border-box', // fix: prevents overflow with padding
                }}
                placeholder="you@example.com"
              />

              <label style={{ display: 'block', color: '#6b424a', fontSize: 14 }}>Password</label>
              <div style={{ position: 'relative', marginBottom: 10 }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 44px 12px 14px',
                    borderRadius: 12,
                    border: '1px solid #e8c6d1',
                    background: '#fffafc',
                    marginTop: 6,
                    outlineColor: '#ff8fb2',
                    boxSizing: 'border-box', // fix: prevents overflow with padding + icon
                  }}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    color: '#8f1b43',
                    fontSize: 18,
                  }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>

              {error && (
                <p style={{ color: '#c62828', fontSize: 13, marginTop: 6 }}>{error}</p>
              )}

              <button
                type="submit"
                style={{
                  width: '100%',
                  marginTop: 8,
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: 'none',
                  background: 'linear-gradient(90deg, #e65086, #f178a0, #ff9fbb)',
                  color: 'white',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 10px 20px rgba(230,80,134,0.28)',
                }}
              >
                {isLogin ? 'Log in' : 'Sign up'}
              </button>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                <button
                  type="button"
                  onClick={async () => {
                    if (!email) return alert('Enter your email first')
                    const { error } = await supabase.auth.resetPasswordForEmail(email, {
                      redirectTo: window.location.origin,
                    })
                    if (error) alert(error.message)
                    else alert('Password reset link sent to your email.')
                  }}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#a04a64',
                    cursor: 'pointer',
                  }}
                >
                  Forgot password?
                </button>

                <button
                  type="button"
                  onClick={() => setIsLogin((v) => !v)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#a04a64',
                    cursor: 'pointer',
                  }}
                >
                  {isLogin ? 'Create account' : 'Back to login'}
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>

      <footer style={{ textAlign: 'center', padding: '12px 16px', color: '#6d4850' }}>
        <small>© {new Date().getFullYear()} HerHealth • Private by design</small>
      </footer>

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: -1,
          height: 120,
          background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.6))',
        }}
      />

      <style>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); opacity: .3 }
          50% { opacity: .7 }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0 }
        }
        @media (max-width: 1000px) {
          main > div { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
