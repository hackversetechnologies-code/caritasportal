'use client'
import Link from 'next/link'
import { useRegistration } from '@/lib/registrationStore'
import { useAuth } from '@/lib/auth'
import { STUDENT, COURSES, RECOMMENDED_COURSES, REG_DEADLINE, CURRENT_SESSION, MAX_UNITS } from '@/lib/mockData'

export default function StudentDashboard() {
  const { user } = useAuth()
  const { selectedCourses, totalUnits, regStatus } = useRegistration()
  const student = user?.data as typeof STUDENT

  const recommended = RECOMMENDED_COURSES
    .map(code => COURSES.find(c => c.code === code))
    .filter(Boolean).slice(0, 4)

  const statusColor = regStatus === 'approved' ? '#16A34A'
    : regStatus === 'rejected' ? 'var(--red)'
    : regStatus === 'pending' ? 'var(--warning)'
    : 'var(--gray-500)'

  const statusLabel = regStatus === 'draft' ? 'Not submitted'
    : regStatus.charAt(0).toUpperCase() + regStatus.slice(1)

  const activity = [
    { dot: '#F59E0B', title: 'Registration opened', body: `${CURRENT_SESSION} Second Semester is now open. Deadline: ${REG_DEADLINE}.`, time: 'Today, 9:00 AM' },
    { dot: '#16A34A', title: 'First semester approved', body: 'Your 2024/2025 First Semester registration was approved by the HOD.', time: '3 weeks ago' },
    { dot: 'var(--gray-300)', title: 'Results published', body: 'Your 200L second semester results are now available to view.', time: '2 months ago' },
  ]

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto' }}>

      {/* ── Welcome banner ── */}
      <div style={{
        background: 'var(--red)', borderRadius: '14px',
        padding: '28px 32px', marginBottom: '20px',
        position: 'relative', overflow: 'hidden'
      }}>
        {/* decorative pattern */}
        <div style={{
          position: 'absolute', right: '-30px', top: '-30px',
          width: '220px', height: '220px', borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.12)', pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', right: '20px', top: '20px',
          width: '120px', height: '120px', borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.08)', pointerEvents: 'none'
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '6px' }}>
            Good morning
          </p>
          <h1 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(22px, 4vw, 30px)',
            color: 'white', lineHeight: 1.15, marginBottom: '10px'
          }}>
            {student?.name.split(' ').slice(0, 2).join(' ')}
          </h1>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.78)', marginBottom: '20px', lineHeight: 1.5 }}>
            Course registration is open for{' '}
            <strong style={{ color: 'white' }}>{CURRENT_SESSION} Second Semester</strong>.
            {' '}Deadline: {REG_DEADLINE}.
          </p>
          <Link href="/student/register" style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '9px 18px', borderRadius: '8px',
            background: 'white', color: 'var(--red)',
            fontSize: '13px', fontWeight: 700,
            textDecoration: 'none', transition: 'opacity 0.15s'
          }}>
            Register courses
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </Link>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }} className="stats-grid">
        {[
          { label: 'Level', value: `${student?.level}L`, sub: 'Computer Science', color: 'var(--gray-900)' },
          { label: 'CGPA', value: student?.cgpa.toFixed(2), sub: '2nd class upper', color: '#16A34A' },
          {
            label: 'Registered units', sub: 'This semester', color: 'var(--gray-900)',
            custom: (
              <div>
                <p style={{ fontSize: '24px', fontWeight: 700, color: 'var(--gray-900)', lineHeight: 1.1 }}>
                  <span style={{ color: totalUnits > 0 ? 'var(--red)' : 'var(--gray-900)' }}>{totalUnits}</span>
                  <span style={{ fontSize: '16px', color: 'var(--gray-300)', margin: '0 2px' }}>/</span>
                  <span style={{ fontSize: '16px', color: 'var(--gray-400)' }}>{MAX_UNITS}</span>
                </p>
                <div style={{ height: '3px', background: 'var(--gray-100)', borderRadius: '2px', marginTop: '8px' }}>
                  <div style={{ height: '100%', background: 'var(--red)', borderRadius: '2px', width: `${Math.min((totalUnits / MAX_UNITS) * 100, 100)}%`, transition: 'width 0.4s' }} />
                </div>
              </div>
            )
          },
          { label: 'Status', value: statusLabel, sub: regStatus === 'draft' ? 'Start registration' : 'Awaiting review', color: statusColor },
        ].map((s, i) => (
          <div key={i} style={{
            background: 'white', border: '1px solid var(--gray-150)',
            borderRadius: '12px', padding: '16px 18px'
          }}>
            <p style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>
              {s.label}
            </p>
            {s.custom ? s.custom : (
              <>
                <p style={{ fontSize: '24px', fontWeight: 700, color: s.color, lineHeight: 1.1 }}>{s.value}</p>
                <p style={{ fontSize: '11.5px', color: 'var(--gray-400)', marginTop: '4px' }}>{s.sub}</p>
              </>
            )}
          </div>
        ))}
      </div>

      {/* ── Bottom two columns ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="bottom-grid">

        {/* Recommendations */}
        <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
              </svg>
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>Recommendations</span>
            </div>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '4px',
              padding: '3px 8px', borderRadius: '20px',
              background: 'var(--red-light)', color: 'var(--red)',
              fontSize: '10px', fontWeight: 700
            }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              AI-powered
            </span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--gray-400)', marginBottom: '12px', lineHeight: 1.5 }}>
            Based on your CGPA of <strong style={{ color: 'var(--gray-700)' }}>{student?.cgpa}</strong> and course history:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {recommended.map(c => c && (
              <div key={c.code} style={{
                padding: '10px 12px', borderRadius: '9px',
                border: '1px solid var(--gray-150)', background: 'var(--gray-50)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--red)' }}>{c.code}</span>
                  <span style={{
                    padding: '1px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: 600,
                    background: c.type === 'compulsory' ? 'var(--red-light)' : '#EFF6FF',
                    color: c.type === 'compulsory' ? 'var(--red-dark)' : '#1D4ED8'
                  }}>{c.type}</span>
                </div>
                <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--gray-800)', lineHeight: 1.3 }}>{c.title}</p>
                <p style={{ fontSize: '11px', color: 'var(--gray-400)', marginTop: '2px' }}>{c.units} credit units</p>
              </div>
            ))}
          </div>
          <Link href="/student/register" style={{
            display: 'inline-flex', alignItems: 'center', gap: '4px',
            fontSize: '12.5px', fontWeight: 600, color: 'var(--red)',
            textDecoration: 'none', marginTop: '12px'
          }}>
            Go to course registration
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        </div>

        {/* Recent activity */}
        <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>Recent activity</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {activity.map((a, i) => (
              <div key={i} style={{
                display: 'flex', gap: '12px',
                paddingBottom: i < activity.length - 1 ? '14px' : '0',
                marginBottom: i < activity.length - 1 ? '14px' : '0',
                borderBottom: i < activity.length - 1 ? '1px solid var(--gray-100)' : 'none'
              }}>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: a.dot, flexShrink: 0, marginTop: '5px'
                }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--gray-900)', marginBottom: '2px' }}>{a.title}</p>
                  <p style={{ fontSize: '12px', color: 'var(--gray-500)', lineHeight: 1.5 }}>{a.body}</p>
                  <p style={{ fontSize: '11px', color: 'var(--gray-300)', marginTop: '4px' }}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .bottom-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  )
}
