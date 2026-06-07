'use client'
import { useState } from 'react'
import { useRegistration } from '@/lib/registrationStore'

export default function StudentsPage() {
  const { adminStudents } = useRegistration()
  const [q, setQ] = useState('')
  const filtered = adminStudents.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) || s.matric.toLowerCase().includes(q.toLowerCase()))
  const levels = [...new Set(adminStudents.map(s => s.level))].sort()

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '3px' }}>Student Records</h1>
        <p style={{ fontSize: '13px', color: 'var(--gray-400)' }}>Computer Science department — all registered students</p>
      </div>

      {/* Level breakdown */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {levels.map(l => {
          const count = adminStudents.filter(s => s.level === l).length
          return (
            <div key={l} style={{ padding: '10px 16px', background: 'white', border: '1px solid var(--gray-150)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--gray-900)' }}>{count}</span>
              <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>{l}L students</span>
            </div>
          )
        })}
      </div>

      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid var(--gray-100)', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>All students ({filtered.length})</span>
          </div>
          <div style={{ position: 'relative' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" strokeWidth="2" strokeLinecap="round" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="Search name or matric..." value={q} onChange={e => setQ(e.target.value)}
              style={{ paddingLeft: '32px', paddingRight: '12px', paddingTop: '8px', paddingBottom: '8px', border: '1px solid var(--gray-200)', borderRadius: '8px', fontSize: '13px', color: 'var(--gray-900)', outline: 'none', width: '220px', transition: 'border-color 0.15s' }}
              onFocus={e => e.target.style.borderColor = 'var(--red)'}
              onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
            />
          </div>
        </div>

        {/* Desktop table */}
        <div className="table-view" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--gray-100)' }}>
                {['Name', 'Matric no.', 'Level', 'CGPA', 'Reg. status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '10.5px', fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => {
                const cgpa = Number(s.cgpa)
                const cgpaColor = cgpa >= 3.5 ? '#16A34A' : cgpa >= 2.5 ? '#CA8A04' : 'var(--red)'
                const statusMap: Record<string, { bg: string; color: string; border: string }> = {
                  pending: { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A' },
                  approved: { bg: '#F0FDF4', color: '#166534', border: '#BBF7D0' },
                  rejected: { bg: '#FEF2F2', color: '#991B1B', border: '#FECACA' },
                }
                const sm = statusMap[s.status] || statusMap.pending
                return (
                  <tr key={s.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--gray-50)' : 'none', transition: 'background 0.12s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = 'var(--gray-50)'}
                    onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'}
                  >
                    <td style={{ padding: '11px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: 'var(--gray-600)', flexShrink: 0 }}>
                          {s.name.split(' ').map((n: string) => n[0]).slice(0, 2).join('')}
                        </div>
                        <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{s.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '11px 16px', color: 'var(--gray-400)', fontSize: '12px', fontFamily: 'monospace' }}>{s.matric}</td>
                    <td style={{ padding: '11px 16px', color: 'var(--gray-600)', fontWeight: 500 }}>{s.level}L</td>
                    <td style={{ padding: '11px 16px', fontWeight: 700, color: cgpaColor }}>{s.cgpa.toFixed(2)}</td>
                    <td style={{ padding: '11px 16px' }}>
                      <span style={{ padding: '3px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: sm.bg, color: sm.color, border: `1px solid ${sm.border}` }}>{s.status.charAt(0).toUpperCase() + s.status.slice(1)}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <div style={{ padding: '40px', textAlign: 'center', color: 'var(--gray-400)', fontSize: '13.5px' }}>No students found.</div>}
        </div>

        {/* Mobile cards */}
        <div className="card-view" style={{ display: 'none', padding: '10px' }}>
          {filtered.map(s => {
            const cgpa = Number(s.cgpa)
            const cgpaColor = cgpa >= 3.5 ? '#16A34A' : cgpa >= 2.5 ? '#CA8A04' : 'var(--red)'
            const statusMap: Record<string, { bg: string; color: string; border: string }> = { pending: { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A' }, approved: { bg: '#F0FDF4', color: '#166534', border: '#BBF7D0' }, rejected: { bg: '#FEF2F2', color: '#991B1B', border: '#FECACA' } }
            const sm = statusMap[s.status] || statusMap.pending
            return (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid var(--gray-150)', borderRadius: '10px', marginBottom: '8px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: 'var(--gray-600)', flexShrink: 0 }}>
                  {s.name.split(' ').map((n: string) => n[0]).slice(0, 2).join('')}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--gray-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</p>
                  <p style={{ fontSize: '11.5px', color: 'var(--gray-400)', marginTop: '2px' }}>{s.matric} · {s.level}L · <span style={{ color: cgpaColor, fontWeight: 700 }}>{s.cgpa}</span></p>
                </div>
                <span style={{ padding: '3px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: sm.bg, color: sm.color, border: `1px solid ${sm.border}`, flexShrink: 0 }}>{s.status.charAt(0).toUpperCase() + s.status.slice(1)}</span>
              </div>
            )
          })}
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .table-view { display: none !important; }
          .card-view { display: block !important; }
        }
      `}</style>
    </div>
  )
}
