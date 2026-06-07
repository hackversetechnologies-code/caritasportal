'use client'
import { useState } from 'react'
import { useRegistration } from '@/lib/registrationStore'
import { COURSES } from '@/lib/mockData'

type Filter = 'all' | 'pending' | 'approved' | 'rejected'

const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, { bg: string; color: string; border: string }> = {
    pending: { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A' },
    approved: { bg: '#F0FDF4', color: '#166534', border: '#BBF7D0' },
    rejected: { bg: '#FEF2F2', color: '#991B1B', border: '#FECACA' },
  }
  const s = map[status] || map.pending
  return <span style={{ padding: '3px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
}

export default function ApprovalsPage() {
  const { adminStudents, approveStudent, rejectStudent } = useRegistration()
  const [filter, setFilter] = useState<Filter>('all')
  const [selected, setSelected] = useState<typeof adminStudents[0] | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const counts = { all: adminStudents.length, pending: adminStudents.filter(s => s.status === 'pending').length, approved: adminStudents.filter(s => s.status === 'approved').length, rejected: adminStudents.filter(s => s.status === 'rejected').length }
  const filtered = filter === 'all' ? adminStudents : adminStudents.filter(s => s.status === filter)

  const flash = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }
  const handleApprove = (id: string) => { approveStudent(id); setSelected(null); flash('Registration approved successfully.') }
  const handleReject = (id: string) => { rejectStudent(id); setSelected(null); flash('Registration rejected.') }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '3px' }}>Registration Approvals</h1>
        <p style={{ fontSize: '13px', color: 'var(--gray-400)' }}>Review and approve student course registrations</p>
      </div>

      {toast && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 14px', marginBottom: '14px', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '10px', fontSize: '13px', color: '#166534', animation: 'fadeIn 0.2s' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
          {toast}
          <button onClick={() => setToast(null)} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.6 }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        </div>
      )}

      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', overflow: 'hidden' }}>
        {/* Filter bar */}
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--gray-100)', display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {(['all', 'pending', 'approved', 'rejected'] as Filter[]).map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: '6px 12px', borderRadius: '8px', fontSize: '12.5px', fontWeight: 500,
                cursor: 'pointer', transition: 'all 0.12s',
                background: filter === f ? 'var(--red)' : 'var(--gray-100)',
                color: filter === f ? 'white' : 'var(--gray-600)',
                border: '1.5px solid transparent',
                borderColor: filter === f ? 'var(--red)' : 'transparent',
                display: 'flex', alignItems: 'center', gap: '5px'
              }}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
                <span style={{ padding: '0 5px', borderRadius: '10px', fontSize: '10px', fontWeight: 700, background: filter === f ? 'rgba(255,255,255,0.25)' : 'var(--gray-200)', color: filter === f ? 'white' : 'var(--gray-500)' }}>
                  {counts[f]}
                </span>
              </button>
            ))}
          </div>
          <p style={{ fontSize: '12px', color: 'var(--gray-400)' }}>2024/2025 — 2nd Semester</p>
        </div>

        {/* Desktop table */}
        <div className="table-view" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--gray-100)' }}>
                {['Student', 'Matric no.', 'Level', 'Courses', 'Units', 'Status', 'Action'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '10.5px', fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr key={s.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--gray-50)' : 'none', transition: 'background 0.12s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = 'var(--gray-50)'}
                  onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: 'var(--gray-600)', flexShrink: 0 }}>
                        {s.name.split(' ').map((n: string) => n[0]).slice(0, 2).join('')}
                      </div>
                      <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{s.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', color: 'var(--gray-400)', fontSize: '12px', fontFamily: 'monospace' }}>{s.matric}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--gray-600)' }}>{s.level}L</td>
                  <td style={{ padding: '12px 16px', color: 'var(--gray-600)' }}>{s.courses.length}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--gray-600)', fontWeight: 600 }}>{s.units}</td>
                  <td style={{ padding: '12px 16px' }}><StatusBadge status={s.status} /></td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button onClick={() => setSelected(s)} style={{ padding: '5px 10px', borderRadius: '7px', border: '1px solid var(--gray-200)', background: 'white', fontSize: '12px', fontWeight: 500, color: 'var(--gray-700)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        View
                      </button>
                      {s.status === 'pending' && (
                        <>
                          <button onClick={() => handleApprove(s.id)} style={{ width: '30px', height: '30px', borderRadius: '7px', border: '1px solid #BBF7D0', background: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#166534' }}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                          </button>
                          <button onClick={() => handleReject(s.id)} style={{ width: '30px', height: '30px', borderRadius: '7px', border: '1px solid #FECACA', background: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#991B1B' }}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div style={{ padding: '40px', textAlign: 'center', color: 'var(--gray-400)', fontSize: '13.5px' }}>No registrations found.</div>}
        </div>

        {/* Mobile cards */}
        <div className="card-view" style={{ display: 'none', padding: '10px' }}>
          {filtered.map(s => (
            <div key={s.id} style={{ padding: '14px', border: '1px solid var(--gray-150)', borderRadius: '10px', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--gray-900)' }}>{s.name}</p>
                  <p style={{ fontSize: '11.5px', color: 'var(--gray-400)', marginTop: '2px' }}>{s.matric} · {s.level}L</p>
                </div>
                <StatusBadge status={s.status} />
              </div>
              <p style={{ fontSize: '12px', color: 'var(--gray-500)', marginBottom: '10px' }}>{s.courses.length} courses · {s.units} units</p>
              <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
                <button onClick={() => setSelected(s)} style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid var(--gray-200)', background: 'white', fontSize: '12.5px', fontWeight: 500, color: 'var(--gray-700)', cursor: 'pointer' }}>View</button>
                {s.status === 'pending' && (
                  <>
                    <button onClick={() => handleApprove(s.id)} style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #BBF7D0', background: '#F0FDF4', fontSize: '12.5px', fontWeight: 600, color: '#166534', cursor: 'pointer' }}>✓ Approve</button>
                    <button onClick={() => handleReject(s.id)} style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #FECACA', background: '#FEF2F2', fontSize: '12.5px', fontWeight: 600, color: '#991B1B', cursor: 'pointer' }}>✕ Reject</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', backdropFilter: 'blur(3px)' }} onClick={() => setSelected(null)}>
          <div style={{ background: 'white', borderRadius: '20px 20px 0 0', width: '100%', maxWidth: '520px', maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--gray-900)' }}>{selected.name}</h3>
                <p style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '2px' }}>Registration review</p>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: 'var(--gray-400)', cursor: 'pointer', padding: '4px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div style={{ padding: '20px 24px', overflowY: 'auto', flex: 1 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                <StatusBadge status={selected.status} />
                <span style={{ padding: '3px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: 'var(--gray-100)', color: 'var(--gray-600)', border: '1px solid var(--gray-200)' }}>{selected.matric}</span>
                <span style={{ padding: '3px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: 'var(--gray-100)', color: 'var(--gray-600)', border: '1px solid var(--gray-200)' }}>{selected.level}L</span>
              </div>
              <p style={{ fontSize: '12.5px', color: 'var(--gray-400)', marginBottom: '14px' }}>{selected.courses.length} registered courses · {selected.units} total credit units</p>
              {selected.courses.length === 0
                ? <p style={{ fontSize: '13.5px', color: 'var(--gray-400)', fontStyle: 'italic', textAlign: 'center', padding: '20px' }}>No courses registered yet.</p>
                : <div style={{ border: '1px solid var(--gray-150)', borderRadius: '10px', overflow: 'hidden', marginBottom: '14px' }}>
                  {selected.courses.map((code, i) => {
                    const c = COURSES.find(x => x.code === code)
                    return c ? (
                      <div key={code} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderBottom: i < selected.courses.length - 1 ? '1px solid var(--gray-50)' : 'none' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--red)' }}>{c.code}</span>
                          <span style={{ fontSize: '13px', color: 'var(--gray-800)' }}>{c.title}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0, marginLeft: '8px' }}>
                          <span style={{ fontSize: '11.5px', color: 'var(--gray-400)' }}>{c.units}u</span>
                          <span style={{ padding: '1.5px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: 600, background: c.type === 'compulsory' ? 'var(--red-light)' : '#EFF6FF', color: c.type === 'compulsory' ? 'var(--red-dark)' : '#1D4ED8' }}>{c.type}</span>
                        </div>
                      </div>
                    ) : <div key={code} style={{ padding: '10px 14px', fontSize: '13px', color: 'var(--gray-500)' }}>{code}</div>
                  })}
                </div>
              }
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'var(--gray-50)', borderRadius: '9px' }}>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--gray-700)' }}>Total credit units</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--gray-900)' }}>{selected.units}</span>
              </div>
            </div>
            <div style={{ padding: '14px 24px', borderTop: '1px solid var(--gray-100)', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button onClick={() => setSelected(null)} style={{ padding: '9px 18px', borderRadius: '9px', border: '1px solid var(--gray-200)', background: 'white', fontSize: '13px', fontWeight: 500, color: 'var(--gray-700)', cursor: 'pointer' }}>Close</button>
              {selected.status === 'pending' && (
                <>
                  <button onClick={() => handleReject(selected.id)} style={{ padding: '9px 18px', borderRadius: '9px', border: '1px solid #FECACA', background: '#FEF2F2', fontSize: '13px', fontWeight: 600, color: '#991B1B', cursor: 'pointer' }}>Reject</button>
                  <button onClick={() => handleApprove(selected.id)} style={{ padding: '9px 20px', borderRadius: '9px', border: 'none', background: 'var(--red)', fontSize: '13px', fontWeight: 700, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                    Approve
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; } }
        @media (max-width: 680px) {
          .table-view { display: none !important; }
          .card-view { display: block !important; }
        }
      `}</style>
    </div>
  )
}
