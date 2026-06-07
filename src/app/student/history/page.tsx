'use client'
import { useRegistration } from '@/lib/registrationStore'
import { COURSES, REGISTRATION_HISTORY, CURRENT_SESSION } from '@/lib/mockData'

export default function HistoryPage() {
  const { selectedCourses, totalUnits, regStatus } = useRegistration()

  const statusMap: Record<string, { bg: string; color: string; border: string; dot: string }> = {
    pending:  { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A', dot: '#F59E0B' },
    approved: { bg: '#F0FDF4', color: '#166534', border: '#BBF7D0', dot: '#16A34A' },
    rejected: { bg: '#FEF2F2', color: '#991B1B', border: '#FECACA', dot: '#DC2626' },
  }

  const currentStatus = regStatus === 'draft' ? null : regStatus
  const histTotal = REGISTRATION_HISTORY.reduce((s, r) => s + r.units, 0)
  const histCourses = REGISTRATION_HISTORY.reduce((s, r) => s + r.courses, 0)

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '3px' }}>My Registrations</h1>
        <p style={{ fontSize: '13px', color: 'var(--gray-400)' }}>Full history of your course registrations by session and semester</p>
      </div>

      {/* Summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }} className="stats-grid">
        {[
          { label: 'Total sessions', value: REGISTRATION_HISTORY.length + (selectedCourses.length > 0 ? 1 : 0) },
          { label: 'Approved', value: REGISTRATION_HISTORY.filter(r => r.status === 'approved').length, color: '#16A34A' },
          { label: 'Total units earned', value: histTotal + totalUnits },
        ].map((s, i) => (
          <div key={i} style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '12px', padding: '16px 18px', textAlign: 'center' }}>
            <p style={{ fontSize: '26px', fontWeight: 700, color: s.color || 'var(--gray-900)', lineHeight: 1.1 }}>{s.value}</p>
            <p style={{ fontSize: '11.5px', color: 'var(--gray-400)', marginTop: '4px' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Current semester */}
      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', overflow: 'hidden', marginBottom: '16px' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>Current semester — {CURRENT_SESSION} 2nd Semester</span>
          </div>
          {currentStatus && (
            <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: statusMap[currentStatus]?.bg, color: statusMap[currentStatus]?.color, border: `1px solid ${statusMap[currentStatus]?.border}` }}>
              {currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)}
            </span>
          )}
        </div>

        {selectedCourses.length === 0 ? (
          <div style={{ padding: '36px', textAlign: 'center' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gray-200)" strokeWidth="1.5" strokeLinecap="round" style={{ margin: '0 auto 10px' }}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            <p style={{ fontSize: '13.5px', color: 'var(--gray-400)' }}>No courses registered yet for this semester.</p>
          </div>
        ) : (
          <div style={{ padding: '12px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px', padding: '4px 8px' }}>
              <span style={{ fontSize: '12.5px', color: 'var(--gray-500)' }}>{selectedCourses.length} courses selected</span>
              <span style={{ color: 'var(--gray-200)' }}>·</span>
              <span style={{ fontSize: '12.5px', color: 'var(--gray-500)' }}>{totalUnits} credit units</span>
            </div>
            {selectedCourses.map((code, i) => {
              const c = COURSES.find(x => x.code === code)
              return c ? (
                <div key={code} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 12px', borderRadius: '9px',
                  background: 'var(--gray-50)', marginBottom: i < selectedCourses.length - 1 ? '6px' : '0'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: 800, color: 'var(--red)', fontFamily: 'monospace' }}>{c.code}</span>
                    <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--gray-800)' }}>{c.title}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, marginLeft: '8px' }}>
                    <span style={{ fontSize: '11.5px', color: 'var(--gray-400)' }}>{c.units} units</span>
                    <span style={{ padding: '1.5px 7px', borderRadius: '4px', fontSize: '10px', fontWeight: 600, background: c.type === 'compulsory' ? 'var(--red-light)' : '#EFF6FF', color: c.type === 'compulsory' ? 'var(--red-dark)' : '#1D4ED8' }}>
                      {c.type}
                    </span>
                  </div>
                </div>
              ) : null
            })}
          </div>
        )}
      </div>

      {/* Past registrations */}
      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--gray-100)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>Previous registrations</span>
        </div>
        <div style={{ padding: '6px 12px' }}>
          {REGISTRATION_HISTORY.map((entry, i) => {
            const sm = statusMap[entry.status]
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 8px', borderRadius: '9px',
                borderBottom: i < REGISTRATION_HISTORY.length - 1 ? '1px solid var(--gray-50)' : 'none',
                transition: 'background 0.12s'
              }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'var(--gray-50)'}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: sm.dot, flexShrink: 0, marginTop: '6px' }} />
                  <div>
                    <p style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--gray-900)' }}>
                      {entry.session} — {entry.semester} Semester
                    </p>
                    <p style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '2px' }}>
                      {entry.courses} courses · {entry.units} credit units
                    </p>
                  </div>
                </div>
                <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: sm.bg, color: sm.color, border: `1px solid ${sm.border}`, flexShrink: 0 }}>
                  {entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 480px) { .stats-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  )
}
