'use client'
import Link from 'next/link'
import { useRegistration } from '@/lib/registrationStore'
import { COURSES } from '@/lib/mockData'

const Badge = ({ status }: { status: string }) => {
  const map: Record<string, { bg: string; color: string; border: string }> = {
    pending:  { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A' },
    approved: { bg: '#F0FDF4', color: '#166534', border: '#BBF7D0' },
    rejected: { bg: '#FEF2F2', color: '#991B1B', border: '#FECACA' },
  }
  const s = map[status] || map.pending
  return (
    <span style={{ padding: '3px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

export default function AdminDashboard() {
  const { adminStudents, approveStudent, rejectStudent } = useRegistration()
  const pending = adminStudents.filter(s => s.status === 'pending')
  const approved = adminStudents.filter(s => s.status === 'approved')

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '3px' }}>Admin Dashboard</h1>
        <p style={{ fontSize: '13px', color: 'var(--gray-400)' }}>2024/2025 Second Semester overview</p>
      </div>

      {/* Pending alert */}
      {pending.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', marginBottom: '20px', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '10px', fontSize: '13.5px', color: '#92400E' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0 }}><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <span><strong>{pending.length} registration{pending.length !== 1 ? 's' : ''}</strong> pending your approval.</span>
          <Link href="/admin/approvals" style={{ marginLeft: 'auto', fontSize: '12.5px', fontWeight: 700, color: '#92400E', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
            Review <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }} className="stats-grid">
        {[
          { label: 'Total students', value: adminStudents.length, sub: 'CS department', color: 'var(--gray-900)' },
          { label: 'Pending approval', value: pending.length, sub: 'Awaiting review', color: pending.length > 0 ? 'var(--warning)' : 'var(--gray-900)' },
          { label: 'Approved', value: approved.length, sub: 'This semester', color: '#16A34A' },
          { label: 'Active courses', value: COURSES.length, sub: '2nd semester', color: 'var(--gray-900)' },
        ].map((s, i) => (
          <div key={i} style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '12px', padding: '16px 18px' }}>
            <p style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>{s.label}</p>
            <p style={{ fontSize: '26px', fontWeight: 700, color: s.color, lineHeight: 1.1 }}>{s.value}</p>
            <p style={{ fontSize: '11.5px', color: 'var(--gray-400)', marginTop: '4px' }}>{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick action cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }} className="quick-grid">
        {[
          { href: '/admin/approvals', bg: 'var(--red)', label: 'Review approvals', sub: `${pending.length} pending`, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg> },
          { href: '/admin/students', bg: '#1D4ED8', label: 'Student records', sub: `${adminStudents.length} students`, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg> },
          { href: '/admin/courses', bg: '#15803D', label: 'Manage courses', sub: `${COURSES.length} active`, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg> },
        ].map(item => (
          <Link key={item.href} href={item.href} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 18px', background: 'white', border: '1px solid var(--gray-150)', borderRadius: '12px', textDecoration: 'none', transition: 'box-shadow 0.15s, border-color 0.15s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'var(--shadow-md)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--gray-200)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--gray-150)' }}
          >
            <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '2px' }}>{item.label}</p>
              <p style={{ fontSize: '12px', color: 'var(--gray-400)' }}>{item.sub}</p>
            </div>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--gray-300)" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        ))}
      </div>

      {/* Recent registrations */}
      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--gray-100)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>Recent submissions</span>
          </div>
          <Link href="/admin/approvals" style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--red)', textDecoration: 'none' }}>View all</Link>
        </div>
        <div style={{ padding: '8px 12px' }}>
          {adminStudents.slice(0, 5).map((s, i) => (
            <div key={s.id} style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '10px 8px', borderRadius: '8px',
              borderBottom: i < 4 ? '1px solid var(--gray-50)' : 'none',
              transition: 'background 0.12s'
            }}
              onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'var(--gray-50)'}
              onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
            >
              <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: 'var(--gray-600)', flexShrink: 0 }}>
                {s.name.split(' ').map((n: string) => n[0]).slice(0, 2).join('')}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--gray-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</p>
                <p style={{ fontSize: '11.5px', color: 'var(--gray-400)' }}>{s.matric} · {s.level}L · {s.units} units</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                <Badge status={s.status} />
                {s.status === 'pending' && (
                  <>
                    <button onClick={() => approveStudent(s.id)} style={{ width: '28px', height: '28px', borderRadius: '7px', border: '1px solid #BBF7D0', background: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#166534' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </button>
                    <button onClick={() => rejectStudent(s.id)} style={{ width: '28px', height: '28px', borderRadius: '7px', border: '1px solid #FECACA', background: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#991B1B' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } .quick-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 480px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </div>
  )
}
