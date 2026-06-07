'use client'
import { useState } from 'react'
import { COURSES } from '@/lib/mockData'

export default function CoursesPage() {
  const [addOpen, setAddOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({ code: '', title: '', units: '3', level: '300', type: 'compulsory', prereq: '', capacity: '120' })

  const handleSave = () => {
    setAddOpen(false)
    setSaved(true)
    setForm({ code: '', title: '', units: '3', level: '300', type: 'compulsory', prereq: '', capacity: '120' })
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '3px' }}>Course Management</h1>
          <p style={{ fontSize: '13px', color: 'var(--gray-400)' }}>Manage all courses, prerequisites, and credit units</p>
        </div>
        <button onClick={() => setAddOpen(true)} style={{
          display: 'flex', alignItems: 'center', gap: '7px',
          padding: '9px 18px', borderRadius: '9px',
          background: 'var(--red)', border: 'none',
          color: 'white', fontSize: '13.5px', fontWeight: 700, cursor: 'pointer',
          transition: 'background 0.15s'
        }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = 'var(--red-dark)'}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'var(--red)'}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add course
        </button>
      </div>

      {saved && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 14px', marginBottom: '14px', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '10px', fontSize: '13px', color: '#166534', animation: 'fadeIn 0.2s' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
          Course added successfully.
          <button onClick={() => setSaved(false)} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.6 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      )}

      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--gray-100)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
          </svg>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>All courses — 300 Level, 2nd Semester ({COURSES.length})</span>
        </div>

        {/* Desktop table */}
        <div className="table-view" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--gray-100)' }}>
                {['Code', 'Title', 'Units', 'Level', 'Type', 'Prerequisite', 'Capacity'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '10.5px', fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COURSES.map((c, i) => {
                const pct = Math.round(c.enrolled / c.capacity * 100)
                return (
                  <tr key={c.code}
                    style={{ borderBottom: i < COURSES.length - 1 ? '1px solid var(--gray-50)' : 'none', transition: 'background 0.12s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = 'var(--gray-50)'}
                    onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--red)', fontFamily: 'monospace', letterSpacing: '0.02em' }}>{c.code}</span>
                    </td>
                    <td style={{ padding: '12px 16px', fontWeight: 500, color: 'var(--gray-900)', maxWidth: '260px' }}>{c.title}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--gray-600)', fontWeight: 600, textAlign: 'center' }}>{c.units}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--gray-600)' }}>{c.level}L</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{
                        padding: '2.5px 8px', borderRadius: '5px', fontSize: '11px', fontWeight: 600,
                        background: c.type === 'compulsory' ? 'var(--red-light)' : '#EFF6FF',
                        color: c.type === 'compulsory' ? 'var(--red-dark)' : '#1D4ED8'
                      }}>{c.type}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      {c.prerequisite
                        ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--gray-500)' }}>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                          {c.prerequisite}
                        </span>
                        : <span style={{ color: 'var(--gray-200)', fontSize: '13px' }}>—</span>
                      }
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '56px', height: '4px', background: 'var(--gray-100)', borderRadius: '2px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', background: pct > 85 ? 'var(--red)' : pct > 60 ? '#CA8A04' : '#16A34A', width: `${pct}%`, borderRadius: '2px' }} />
                        </div>
                        <span style={{ fontSize: '11.5px', color: 'var(--gray-400)', whiteSpace: 'nowrap' }}>{c.enrolled}/{c.capacity}</span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="card-view" style={{ display: 'none', padding: '10px' }}>
          {COURSES.map(c => {
            const pct = Math.round(c.enrolled / c.capacity * 100)
            return (
              <div key={c.code} style={{ padding: '14px', border: '1px solid var(--gray-150)', borderRadius: '10px', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--red)', fontFamily: 'monospace' }}>{c.code}</span>
                    <span style={{ padding: '2px 7px', borderRadius: '5px', fontSize: '10.5px', fontWeight: 600, background: c.type === 'compulsory' ? 'var(--red-light)' : '#EFF6FF', color: c.type === 'compulsory' ? 'var(--red-dark)' : '#1D4ED8' }}>{c.type}</span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--gray-700)', flexShrink: 0 }}>{c.units} units</span>
                </div>
                <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)', marginBottom: '8px', lineHeight: 1.3 }}>{c.title}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>{c.prerequisite ? `Prereq: ${c.prerequisite}` : 'No prerequisite'}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '50px', height: '3px', background: 'var(--gray-100)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: pct > 85 ? 'var(--red)' : '#16A34A', width: `${pct}%` }} />
                    </div>
                    <span style={{ fontSize: '11px', color: 'var(--gray-400)' }}>{c.enrolled}/{c.capacity}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Add Course Modal */}
      {addOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', backdropFilter: 'blur(3px)' }} onClick={() => setAddOpen(false)}>
          <div style={{ background: 'white', borderRadius: '20px 20px 0 0', width: '100%', maxWidth: '520px', maxHeight: '92vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--gray-900)' }}>Add new course</h3>
                <p style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '2px' }}>Fill in the course details below</p>
              </div>
              <button onClick={() => setAddOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--gray-400)', cursor: 'pointer', padding: '4px', borderRadius: '6px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div style={{ padding: '20px 24px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[
                  { label: 'Course code', key: 'code', placeholder: 'e.g. CS308', type: 'text' },
                  { label: 'Credit units', key: 'units', placeholder: 'e.g. 3', type: 'number' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} value={(form as any)[f.key]}
                      onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      style={{ width: '100%', padding: '10px 12px', border: '1.5px solid var(--gray-200)', borderRadius: '8px', fontSize: '13.5px', color: 'var(--gray-900)', outline: 'none', transition: 'border-color 0.15s' }}
                      onFocus={e => e.target.style.borderColor = 'var(--red)'}
                      onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
                    />
                  </div>
                ))}
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>Course title</label>
                <input type="text" placeholder="Full course name" value={form.title}
                  onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                  style={{ width: '100%', padding: '10px 12px', border: '1.5px solid var(--gray-200)', borderRadius: '8px', fontSize: '13.5px', color: 'var(--gray-900)', outline: 'none', transition: 'border-color 0.15s' }}
                  onFocus={e => e.target.style.borderColor = 'var(--red)'}
                  onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[
                  { label: 'Level', key: 'level', opts: ['100', '200', '300', '400', '500'] },
                  { label: 'Type', key: 'type', opts: ['compulsory', 'elective'] },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>{f.label}</label>
                    <select value={(form as any)[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      style={{ width: '100%', padding: '10px 12px', border: '1.5px solid var(--gray-200)', borderRadius: '8px', fontSize: '13.5px', color: 'var(--gray-900)', outline: 'none', background: 'white', appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', paddingRight: '32px' }}>
                      {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[
                  { label: 'Prerequisite (optional)', key: 'prereq', placeholder: 'e.g. CS201' },
                  { label: 'Capacity', key: 'capacity', placeholder: 'e.g. 120' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>{f.label}</label>
                    <input type="text" placeholder={f.placeholder} value={(form as any)[f.key]}
                      onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      style={{ width: '100%', padding: '10px 12px', border: '1.5px solid var(--gray-200)', borderRadius: '8px', fontSize: '13.5px', color: 'var(--gray-900)', outline: 'none', transition: 'border-color 0.15s' }}
                      onFocus={e => e.target.style.borderColor = 'var(--red)'}
                      onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div style={{ padding: '14px 24px', borderTop: '1px solid var(--gray-100)', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button onClick={() => setAddOpen(false)} style={{ padding: '9px 18px', borderRadius: '9px', border: '1px solid var(--gray-200)', background: 'white', fontSize: '13px', fontWeight: 500, color: 'var(--gray-700)', cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleSave} style={{ padding: '9px 22px', borderRadius: '9px', border: 'none', background: 'var(--red)', fontSize: '13.5px', fontWeight: 700, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                Save course
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 640px) {
          .table-view { display: none !important; }
          .card-view { display: block !important; }
        }
        @media (min-width: 600px) {
          [data-modal] { align-items: center !important; padding: 20px !important; }
          [data-modal] > div { border-radius: 16px !important; }
        }
      `}</style>
    </div>
  )
}
