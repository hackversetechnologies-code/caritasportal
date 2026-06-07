'use client'
import { useAuth } from '@/lib/auth'
import { STUDENT } from '@/lib/mockData'

export default function ProfilePage() {
  const { user } = useAuth()
  const student = user?.data as typeof STUDENT
  if (!student) return null

  const gradeClass = (cgpa: number) => {
    if (cgpa >= 4.5) return 'First Class Honours'
    if (cgpa >= 3.5) return 'Second Class Upper'
    if (cgpa >= 2.5) return 'Second Class Lower'
    if (cgpa >= 1.5) return 'Third Class'
    return 'Pass'
  }

  const cgpaPct = (student.cgpa / 5) * 100
  const cgpaColor = student.cgpa >= 3.5 ? '#16A34A' : student.cgpa >= 2.5 ? '#CA8A04' : 'var(--red)'

  const infoRows = [
    { label: 'Matric number', value: student.matric },
    { label: 'Email address', value: student.email },
    { label: 'Phone number', value: student.phone },
    { label: 'Faculty', value: student.faculty },
    { label: 'Department', value: student.department },
    { label: 'Entry year', value: student.entryYear },
    { label: 'Programme', value: `B.Sc. ${student.department}` },
    { label: 'Current level', value: `${student.level} Level` },
  ]

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '3px' }}>My Profile</h1>
        <p style={{ fontSize: '13px', color: 'var(--gray-400)' }}>Your academic profile and personal information</p>
      </div>

      {/* Profile card */}
      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', overflow: 'hidden', marginBottom: '16px' }}>
        {/* Banner */}
        <div style={{ height: '72px', background: 'var(--red)', position: 'relative' }}>
          <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '140px', height: '140px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)' }} />
          <div style={{ position: 'absolute', right: '30px', top: '10px', width: '80px', height: '80px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)' }} />
        </div>

        <div style={{ padding: '0 24px 24px' }}>
          {/* Avatar overlapping banner */}
          <div style={{ position: 'relative', marginTop: '-30px', marginBottom: '14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '50%',
              background: 'var(--red-dark)', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '20px', fontWeight: 700,
              border: '3px solid white', flexShrink: 0,
              boxShadow: '0 2px 8px rgba(0,0,0,0.12)'
            }}>{student.avatar}</div>
            <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600, background: '#F0FDF4', color: '#166534', border: '1px solid #BBF7D0' }}>
              Active student
            </span>
          </div>

          <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '3px' }}>{student.name}</h2>
          <p style={{ fontSize: '13px', color: 'var(--gray-400)', marginBottom: '20px' }}>
            {student.matric} · {student.department} · {student.level} Level
          </p>

          {/* Info grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px 32px' }} className="info-grid">
            {infoRows.map(({ label, value }) => (
              <div key={label}>
                <p style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '3px' }}>{label}</p>
                <p style={{ fontSize: '13.5px', fontWeight: 500, color: 'var(--gray-900)', wordBreak: 'break-word' }}>{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Academic performance */}
      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', padding: '20px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
          </svg>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>Academic performance</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }} className="perf-grid">
          {[
            { label: 'CGPA', value: student.cgpa.toFixed(2), sub: gradeClass(student.cgpa), color: cgpaColor },
            { label: 'Courses passed', value: student.completedCourses.length, sub: 'No failures', color: 'var(--gray-900)' },
            { label: 'Total units', value: 71, sub: 'Completed', color: 'var(--gray-900)' },
          ].map((s, i) => (
            <div key={i} style={{ padding: '14px', background: 'var(--gray-50)', border: '1px solid var(--gray-150)', borderRadius: '10px', textAlign: 'center' }}>
              <p style={{ fontSize: '26px', fontWeight: 700, color: s.color, lineHeight: 1.1 }}>{s.value}</p>
              <p style={{ fontSize: '11px', color: 'var(--gray-400)', marginTop: '3px', lineHeight: 1.3 }}>{s.label}</p>
              <p style={{ fontSize: '10.5px', color: 'var(--gray-300)', marginTop: '1px' }}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* CGPA bar */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <p style={{ fontSize: '12px', color: 'var(--gray-500)', fontWeight: 500 }}>CGPA progress</p>
            <p style={{ fontSize: '12px', fontWeight: 700, color: cgpaColor }}>{gradeClass(student.cgpa)}</p>
          </div>
          <div style={{ height: '10px', background: 'var(--gray-100)', borderRadius: '5px', overflow: 'hidden', marginBottom: '4px' }}>
            <div style={{ height: '100%', background: cgpaColor, width: `${cgpaPct}%`, borderRadius: '5px', transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--gray-300)' }}>
            {['0.00', '1.50', '2.50', '3.50', '4.50', '5.00'].map(v => <span key={v}>{v}</span>)}
          </div>
        </div>
      </div>

      {/* Completed courses */}
      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
          </svg>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>
            Completed courses <span style={{ fontSize: '12px', fontWeight: 400, color: 'var(--gray-400)' }}>({student.completedCourses.length})</span>
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {student.completedCourses.map(code => (
            <span key={code} style={{
              padding: '5px 12px', borderRadius: '7px',
              background: '#F0FDF4', color: '#166534',
              border: '1px solid #BBF7D0',
              fontSize: '12.5px', fontWeight: 700, fontFamily: 'monospace'
            }}>{code}</span>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 560px) {
          .info-grid { grid-template-columns: 1fr !important; }
          .perf-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
