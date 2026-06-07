'use client'
import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'

export default function LoginPage() {
  const [tab, setTab] = useState<'student' | 'admin'>('student')
  const [matric, setMatric] = useState('CS/2022/1310')
  const [staffId, setStaffId] = useState('HOD/CS/001')
  const [password, setPassword] = useState('password')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { loginStudent, loginAdmin } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const ok = tab === 'student'
        ? await loginStudent(matric, password)
        : await loginAdmin(staffId, password)
      if (ok) router.push(tab === 'student' ? '/student' : '/admin')
      else setError('Invalid credentials. Please check and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: 'var(--font-sans)', background: '#fff' }}>

      {/* ── Left panel ── */}
      <div style={{
        width: '480px', flexShrink: 0,
        background: 'var(--red)',
        display: 'flex', flexDirection: 'column',
        padding: '0',
        position: 'relative', overflow: 'hidden'
      }} className="hidden lg:flex">

        {/* Subtle noise/texture overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.5
        }} />

        {/* Large faint circle decoration */}
        <div style={{
          position: 'absolute', bottom: '-120px', right: '-120px',
          width: '480px', height: '480px',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '50%', pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', bottom: '-60px', right: '-60px',
          width: '320px', height: '320px',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '50%', pointerEvents: 'none'
        }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1, padding: '48px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '72px' }}>
            <div style={{
              width: '40px', height: '40px', background: 'white', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <p style={{ color: 'white', fontWeight: 600, fontSize: '15px', lineHeight: 1.2 }}>Caritas University</p>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', fontStyle: 'italic', marginTop: '2px' }}>...Love for Education and Morals</p>
            </div>
          </div>

          {/* Headline */}
          <div style={{ flex: 1 }}>
            <h1 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '42px', lineHeight: '1.1',
              color: 'white', marginBottom: '20px',
              letterSpacing: '-0.5px'
            }}>
              Intelligent<br />Course<br />Registration
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '15px', lineHeight: '1.7', maxWidth: '320px' }}>
              Register your courses, get AI-powered recommendations, and track your academic journey — all in one place.
            </p>
          </div>

          {/* Features */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              'AI recommendations based on your CGPA and course history',
              'Automatic prerequisite and credit unit validation',
              'Real-time approval tracking from your department',
            ].map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{
                  width: '20px', height: '20px', borderRadius: '50%',
                  background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px'
                }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', lineHeight: '1.5' }}>{f}</p>
              </div>
            ))}
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', marginTop: '8px' }}>
              Amorji-Nike, Enugu State, Nigeria
            </p>
          </div>
        </div>
      </div>

      {/* ── Right panel ── */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px', background: '#FAFAFA'
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>

          {/* Mobile logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }} className="lg:hidden">
            <div style={{ width: '36px', height: '36px', background: 'var(--red)', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: '14px', color: 'var(--gray-900)' }}>Caritas University</p>
              <p style={{ fontSize: '11px', color: 'var(--gray-400)', fontStyle: 'italic' }}>...Love for Education and Morals</p>
            </div>
          </div>

          {/* Card */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            border: '1px solid var(--gray-150)',
            padding: '36px',
            boxShadow: '0 2px 16px rgba(0,0,0,0.06)'
          }}>
            <h2 style={{ fontSize: '22px', fontWeight: 600, color: 'var(--gray-900)', marginBottom: '4px', letterSpacing: '-0.3px' }}>
              Sign in
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--gray-400)', marginBottom: '28px' }}>
              Academic session 2024/2025
            </p>

            {/* Tabs */}
            <div style={{
              display: 'flex', gap: '4px', padding: '4px',
              background: 'var(--gray-100)', borderRadius: '10px', marginBottom: '28px'
            }}>
              {(['student', 'admin'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => { setTab(t); setError('') }}
                  style={{
                    flex: 1, padding: '8px 12px',
                    borderRadius: '7px', border: 'none',
                    fontSize: '13px', fontWeight: 500,
                    cursor: 'pointer', transition: 'all 0.15s',
                    background: tab === t ? 'white' : 'transparent',
                    color: tab === t ? 'var(--gray-900)' : 'var(--gray-400)',
                    boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.1)' : 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                  }}
                >
                  {t === 'student' ? (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
                    </svg>
                  ) : (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  )}
                  {t === 'student' ? 'Student' : 'Admin / Staff'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {/* ID field */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block', fontSize: '12px', fontWeight: 600,
                  color: 'var(--gray-500)', marginBottom: '6px', letterSpacing: '0.04em', textTransform: 'uppercase'
                }}>
                  {tab === 'student' ? 'Matric number' : 'Staff ID'}
                </label>
                <input
                  type="text"
                  value={tab === 'student' ? matric : staffId}
                  onChange={e => tab === 'student' ? setMatric(e.target.value) : setStaffId(e.target.value)}
                  placeholder={tab === 'student' ? 'e.g. CS/2022/1310' : 'e.g. HOD/CS/001'}
                  required
                  style={{
                    width: '100%', padding: '11px 14px',
                    border: '1.5px solid var(--gray-200)', borderRadius: '9px',
                    fontSize: '14px', color: 'var(--gray-900)',
                    background: 'white', outline: 'none', transition: 'border-color 0.15s',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--red)'}
                  onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
                />
              </div>

              {/* Password field */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gray-500)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Password
                  </label>
                  <a href="#" style={{ fontSize: '12px', color: 'var(--red)', fontWeight: 500 }}>Forgot password?</a>
                </div>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    style={{
                      width: '100%', padding: '11px 40px 11px 14px',
                      border: '1.5px solid var(--gray-200)', borderRadius: '9px',
                      fontSize: '14px', color: 'var(--gray-900)',
                      background: 'white', outline: 'none', transition: 'border-color 0.15s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--red)'}
                    onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    style={{
                      position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', color: 'var(--gray-400)', padding: '2px',
                      display: 'flex', alignItems: 'center', cursor: 'pointer'
                    }}
                  >
                    {showPw ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '10px 12px', marginBottom: '16px',
                  background: 'var(--red-light)', border: '1px solid #FECACA',
                  borderRadius: '8px', fontSize: '13px', color: '#991B1B'
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%', padding: '13px',
                  background: loading ? 'var(--gray-300)' : 'var(--red)',
                  border: 'none', borderRadius: '10px',
                  color: 'white', fontSize: '14px', fontWeight: 600,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  transition: 'background 0.15s, transform 0.1s',
                  transform: 'translateY(0)',
                  letterSpacing: '0.01em'
                }}
                onMouseEnter={e => { if (!loading) (e.target as HTMLButtonElement).style.background = 'var(--red-dark)' }}
                onMouseLeave={e => { if (!loading) (e.target as HTMLButtonElement).style.background = 'var(--red)' }}
              >
                {loading ? (
                  <>
                    <svg style={{ animation: 'spin 0.8s linear infinite' }} width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/>
                      <path d="M12 2a10 10 0 0110 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                    Signing in...
                  </>
                ) : `Sign in as ${tab === 'student' ? 'student' : 'staff'}`}
              </button>
            </form>
          </div>

          <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--gray-400)', marginTop: '20px' }}>
            Need help?{' '}
            <a href="mailto:ict@caritas.edu.ng" style={{ color: 'var(--red)', fontWeight: 500 }}>ict@caritas.edu.ng</a>
            <span style={{ margin: '0 8px', color: 'var(--gray-200)' }}>·</span>
            © 2025 Caritas University
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 1023px) {
          .hidden { display: none !important; }
        }
      `}</style>
    </div>
  )
}
