'use client'
import { useState } from 'react'
import { useRegistration } from '@/lib/registrationStore'
import { COURSES, STUDENT, RECOMMENDED_COURSES, MAX_UNITS } from '@/lib/mockData'
import { useAuth } from '@/lib/auth'

export default function RegisterPage() {
  const { user } = useAuth()
  const { selectedCourses, totalUnits, regStatus, addCourse, removeCourse, clearAll, submitRegistration } = useRegistration()
  const student = user?.data as typeof STUDENT

  const [toast, setToast] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [done, setDone] = useState(false)

  const flash = (type: 'ok' | 'err', msg: string) => {
    setToast({ type, msg })
    setTimeout(() => setToast(null), 3500)
  }

  const handleAdd = (code: string) => {
    const r = addCourse(code)
    if (r.success) flash('ok', r.message)
    else flash('err', r.message)
  }

  const handleSubmit = async () => {
    setConfirmOpen(false)
    setSubmitting(true)
    await submitRegistration()
    setSubmitting(false)
    setDone(true)
  }

  if (done || regStatus === 'pending' || regStatus === 'approved') {
    return (
      <div style={{ maxWidth: '560px', margin: '0 auto', paddingTop: '40px' }}>
        <div style={{
          background: 'white', border: '1px solid var(--gray-150)',
          borderRadius: '16px', padding: '40px', textAlign: 'center'
        }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: '#DCFCE7', display: 'flex', alignItems: 'center',
            justifyContent: 'center', margin: '0 auto 20px'
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--gray-900)', marginBottom: '8px' }}>
            Registration submitted
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--gray-500)', lineHeight: 1.6, marginBottom: '24px' }}>
            Your course registration for <strong>2024/2025 Second Semester</strong> has been submitted and is awaiting HOD approval.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '24px' }}>
            {selectedCourses.map(code => {
              const c = COURSES.find(x => x.code === code)
              return c ? (
                <span key={code} style={{
                  padding: '6px 12px', borderRadius: '8px',
                  background: 'var(--gray-50)', border: '1px solid var(--gray-150)',
                  fontSize: '12.5px', color: 'var(--gray-700)', fontWeight: 500
                }}>{c.code} — {c.title}</span>
              ) : null
            })}
          </div>
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: '10px',
            padding: '12px 16px', background: '#FEFCE8',
            border: '1px solid #FEF08A', borderRadius: '10px', textAlign: 'left'
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0, marginTop: '1px' }}>
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            <p style={{ fontSize: '12.5px', color: '#92400E', lineHeight: 1.5 }}>
              <strong>Pending review.</strong> You will be notified once the HOD approves or rejects your registration.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '20px' }} className="reg-header">
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '3px' }}>Course Registration</h1>
          <p style={{ fontSize: '13px', color: 'var(--gray-400)' }}>2024/2025 Second Semester · Deadline: Feb 15, 2025</p>
        </div>
        {/* Units tracker */}
        <div style={{
          background: 'white', border: '1px solid var(--gray-150)',
          borderRadius: '12px', padding: '12px 20px', textAlign: 'center', flexShrink: 0
        }}>
          <p style={{ fontSize: '10px', fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '4px' }}>
            Credit units
          </p>
          <p style={{ fontSize: '22px', fontWeight: 700, lineHeight: 1 }}>
            <span style={{ color: totalUnits >= MAX_UNITS ? 'var(--red)' : 'var(--gray-900)' }}>{totalUnits}</span>
            <span style={{ fontSize: '14px', color: 'var(--gray-300)', margin: '0 3px' }}>/</span>
            <span style={{ fontSize: '14px', color: 'var(--gray-400)' }}>{MAX_UNITS}</span>
          </p>
          <div style={{ width: '80px', height: '3px', background: 'var(--gray-100)', borderRadius: '2px', marginTop: '6px', overflow: 'hidden' }}>
            <div style={{ height: '100%', background: totalUnits >= MAX_UNITS ? 'var(--red)' : '#16A34A', borderRadius: '2px', width: `${Math.min(totalUnits / MAX_UNITS * 100, 100)}%`, transition: 'width 0.3s' }} />
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '11px 14px', borderRadius: '10px', marginBottom: '14px',
          background: toast.type === 'ok' ? '#F0FDF4' : 'var(--red-light)',
          border: `1px solid ${toast.type === 'ok' ? '#BBF7D0' : '#FECACA'}`,
          color: toast.type === 'ok' ? '#166534' : '#991B1B',
          fontSize: '13px', animation: 'fadeIn 0.2s ease'
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {toast.type === 'ok'
              ? <><polyline points="20 6 9 17 4 12"/></>
              : <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>}
          </svg>
          {toast.msg}
          <button onClick={() => setToast(null)} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.6 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      )}

      {/* Info bar */}
      <div style={{
        display: 'flex', alignItems: 'flex-start', gap: '10px',
        padding: '11px 14px', borderRadius: '10px', marginBottom: '16px',
        background: '#EFF6FF', border: '1px solid #BFDBFE',
        fontSize: '13px', color: '#1E40AF'
      }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0, marginTop: '1px' }}>
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <span>Compulsory courses are required. <strong>Locked</strong> courses require a prerequisite you haven&apos;t completed yet.</span>
      </div>

      {/* Course list */}
      <div style={{ background: 'white', border: '1px solid var(--gray-150)', borderRadius: '14px', overflow: 'hidden' }}>
        {/* Card header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 20px', borderBottom: '1px solid var(--gray-100)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gray-900)' }}>Available courses — 300L, 2nd Semester</span>
          </div>
          {selectedCourses.length > 0 && (
            <button onClick={clearAll} style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              padding: '5px 10px', borderRadius: '7px',
              border: '1px solid var(--gray-200)', background: 'transparent',
              fontSize: '12px', color: 'var(--gray-500)', cursor: 'pointer'
            }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>
              Clear all
            </button>
          )}
        </div>

        {/* Courses */}
        <div style={{ padding: '12px' }}>
          {COURSES.map((course, idx) => {
            const locked = !!(course.prerequisite && !student?.completedCourses.includes(course.prerequisite))
            const selected = selectedCourses.includes(course.code)
            const rec = RECOMMENDED_COURSES.includes(course.code)
            const pct = Math.round(course.enrolled / course.capacity * 100)

            return (
              <div key={course.code} style={{
                display: 'flex', alignItems: 'flex-start', gap: '12px',
                padding: '14px', borderRadius: '10px', marginBottom: idx < COURSES.length - 1 ? '6px' : '0',
                border: selected ? '1.5px solid #FECACA' : '1.5px solid var(--gray-150)',
                background: locked ? 'var(--gray-50)' : selected ? 'var(--red-subtle)' : 'white',
                opacity: locked ? 0.6 : 1,
                transition: 'all 0.15s'
              }}>
                {/* Checkbox */}
                <div style={{
                  width: '18px', height: '18px', borderRadius: '5px', flexShrink: 0, marginTop: '2px',
                  border: selected ? '2px solid var(--red)' : '2px solid var(--gray-200)',
                  background: selected ? 'var(--red)' : 'white',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.15s'
                }}>
                  {selected && <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--red)' }}>{course.code}</span>
                    <span style={{
                      padding: '1.5px 7px', borderRadius: '4px', fontSize: '10px', fontWeight: 600,
                      background: course.type === 'compulsory' ? 'var(--red-light)' : '#EFF6FF',
                      color: course.type === 'compulsory' ? 'var(--red-dark)' : '#1D4ED8'
                    }}>{course.type}</span>
                    {rec && (
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '3px',
                        padding: '1.5px 7px', borderRadius: '4px', fontSize: '10px', fontWeight: 600,
                        background: '#FFFBEB', color: '#92400E'
                      }}>
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                        AI rec
                      </span>
                    )}
                    {locked && (
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '3px',
                        padding: '1.5px 7px', borderRadius: '4px', fontSize: '10px', fontWeight: 600,
                        background: 'var(--gray-100)', color: 'var(--gray-500)'
                      }}>
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                        Requires {course.prerequisite}
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--gray-900)', lineHeight: 1.3 }}>{course.title}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginTop: '5px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>{course.units} credit units</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <div style={{ width: '48px', height: '3px', background: 'var(--gray-100)', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', background: pct > 85 ? 'var(--red)' : '#16A34A', width: `${pct}%`, borderRadius: '2px' }} />
                      </div>
                      <span style={{ fontSize: '11px', color: 'var(--gray-400)' }}>{course.enrolled}/{course.capacity}</span>
                    </div>
                  </div>
                </div>

                {/* Action */}
                <div style={{ flexShrink: 0, marginTop: '1px' }}>
                  {locked ? (
                    <button disabled style={{
                      display: 'flex', alignItems: 'center', gap: '5px',
                      padding: '6px 12px', borderRadius: '7px',
                      border: '1px solid var(--gray-200)', background: 'var(--gray-100)',
                      fontSize: '12px', fontWeight: 500, color: 'var(--gray-400)', cursor: 'not-allowed'
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                      Locked
                    </button>
                  ) : selected ? (
                    <button onClick={() => removeCourse(course.code)} style={{
                      display: 'flex', alignItems: 'center', gap: '5px',
                      padding: '6px 12px', borderRadius: '7px',
                      border: '1px solid #FECACA', background: 'var(--red-light)',
                      fontSize: '12px', fontWeight: 600, color: 'var(--red)', cursor: 'pointer',
                      transition: 'all 0.12s'
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      Remove
                    </button>
                  ) : (
                    <button onClick={() => handleAdd(course.code)} style={{
                      display: 'flex', alignItems: 'center', gap: '5px',
                      padding: '6px 12px', borderRadius: '7px',
                      border: '1px solid var(--gray-200)', background: 'white',
                      fontSize: '12px', fontWeight: 500, color: 'var(--gray-700)', cursor: 'pointer',
                      transition: 'all 0.12s'
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                      Add
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Sticky submit bar */}
      {selectedCourses.length > 0 && (
        <div style={{
          position: 'sticky', bottom: '16px',
          margin: '16px 0 0',
          background: 'white', border: '1px solid var(--gray-200)',
          borderRadius: '14px', padding: '14px 20px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '12px'
        }}>
          <div>
            <p style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--gray-900)' }}>
              {selectedCourses.length} course{selectedCourses.length !== 1 ? 's' : ''} selected
            </p>
            <p style={{ fontSize: '12px', color: 'var(--gray-400)' }}>{totalUnits} of {MAX_UNITS} credit units</p>
          </div>
          <button
            onClick={() => setConfirmOpen(true)}
            disabled={submitting}
            style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '11px 22px', borderRadius: '9px',
              background: submitting ? 'var(--gray-300)' : 'var(--red)',
              border: 'none', color: 'white',
              fontSize: '13.5px', fontWeight: 700, cursor: submitting ? 'not-allowed' : 'pointer',
              transition: 'background 0.15s'
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
            Submit registration
          </button>
        </div>
      )}

      {/* Confirm modal */}
      {confirmOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 50,
          background: 'rgba(0,0,0,0.4)', display: 'flex',
          alignItems: 'flex-end', justifyContent: 'center',
          padding: '0', backdropFilter: 'blur(3px)'
        }} onClick={() => setConfirmOpen(false)}>
          <div style={{
            background: 'white', borderRadius: '20px 20px 0 0',
            width: '100%', maxWidth: '520px', maxHeight: '90vh',
            overflow: 'hidden', display: 'flex', flexDirection: 'column'
          }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--gray-900)' }}>Confirm registration</h3>
              <button onClick={() => setConfirmOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--gray-400)', cursor: 'pointer' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div style={{ padding: '20px 24px', overflowY: 'auto', flex: 1 }}>
              <p style={{ fontSize: '13.5px', color: 'var(--gray-500)', marginBottom: '16px', lineHeight: 1.6 }}>
                You are submitting your course registration for <strong style={{ color: 'var(--gray-900)' }}>2024/2025 Second Semester</strong>. Please confirm your selected courses.
              </p>
              <div style={{ border: '1px solid var(--gray-150)', borderRadius: '10px', overflow: 'hidden', marginBottom: '16px' }}>
                {selectedCourses.map((code, i) => {
                  const c = COURSES.find(x => x.code === code)
                  return c ? (
                    <div key={code} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '10px 14px',
                      borderBottom: i < selectedCourses.length - 1 ? '1px solid var(--gray-100)' : 'none'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--red)' }}>{c.code}</span>
                        <span style={{ fontSize: '13px', color: 'var(--gray-800)' }}>{c.title}</span>
                      </div>
                      <span style={{ fontSize: '12px', color: 'var(--gray-400)', flexShrink: 0, marginLeft: '8px' }}>{c.units} units</span>
                    </div>
                  ) : null
                })}
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 14px', background: 'var(--gray-50)', borderRadius: '9px', marginBottom: '14px'
              }}>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--gray-700)' }}>Total credit units</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--gray-900)' }}>{totalUnits} / {MAX_UNITS}</span>
              </div>
              <div style={{
                display: 'flex', alignItems: 'flex-start', gap: '9px',
                padding: '11px 14px', background: '#FFFBEB',
                border: '1px solid #FEF08A', borderRadius: '9px',
                fontSize: '12.5px', color: '#92400E'
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0, marginTop: '1px' }}>
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                Once submitted, you cannot edit your registration without contacting your department office.
              </div>
            </div>
            <div style={{ padding: '16px 24px', borderTop: '1px solid var(--gray-100)', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button onClick={() => setConfirmOpen(false)} style={{
                padding: '10px 20px', borderRadius: '9px',
                border: '1px solid var(--gray-200)', background: 'white',
                fontSize: '13.5px', fontWeight: 500, color: 'var(--gray-700)', cursor: 'pointer'
              }}>Cancel</button>
              <button onClick={handleSubmit} disabled={submitting} style={{
                padding: '10px 24px', borderRadius: '9px',
                border: 'none', background: submitting ? 'var(--gray-300)' : 'var(--red)',
                fontSize: '13.5px', fontWeight: 700, color: 'white', cursor: submitting ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', gap: '7px'
              }}>
                {submitting ? 'Submitting...' : <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Confirm & submit
                </>}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 600px) {
          .reg-header { flex-direction: column !important; }
        }
        @media (min-width: 600px) {
          .confirm-modal { align-items: center !important; padding: 20px !important; }
          .confirm-modal > div { border-radius: 16px !important; }
        }
      `}</style>
    </div>
  )
}
