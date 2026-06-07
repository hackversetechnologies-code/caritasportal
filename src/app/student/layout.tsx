'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth'
import { useRegistration } from '@/lib/registrationStore'
import { STUDENT } from '@/lib/mockData'

const NAV = [
  {
    href: '/student', label: 'Dashboard', exact: true,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
  },
  {
    href: '/student/register', label: 'Course Registration', exact: false,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
  },
  {
    href: '/student/history', label: 'My Registrations', exact: false,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  },
  {
    href: '/student/profile', label: 'My Profile', exact: false,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  },
]

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalUnits } = useRegistration()

  useEffect(() => {
    if (!user) router.replace('/login')
    else if (user.type !== 'student') router.replace('/admin')
  }, [user, router])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  if (!user) return null
  const student = user.data as typeof STUDENT

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-sans)', background: 'var(--gray-50)' }}>

      {/* ── Topbar ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 40,
        background: 'white',
        borderBottom: '1px solid var(--gray-150)',
        height: '56px', display: 'flex', alignItems: 'center',
        padding: '0 20px', gap: '12px',
        boxShadow: '0 1px 0 var(--gray-100)'
      }}>
        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none', alignItems: 'center', justifyContent: 'center',
            width: '36px', height: '36px', borderRadius: '8px',
            border: '1px solid var(--gray-150)', background: 'transparent',
            color: 'var(--gray-600)'
          }}
          className="mob-menu-btn"
        >
          {menuOpen
            ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          }
        </button>

        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginRight: 'auto' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div className="brand-text-hide">
            <p style={{ fontWeight: 600, fontSize: '13.5px', color: 'var(--gray-900)', lineHeight: 1.2 }}>Caritas University</p>
            <p style={{ fontSize: '10px', color: 'var(--gray-400)', fontStyle: 'italic' }}>...Love for Education and Morals</p>
          </div>
        </div>

        {/* Session badge */}
        <div style={{
          padding: '4px 10px', background: 'var(--gray-100)', borderRadius: '6px',
          fontSize: '11px', fontWeight: 500, color: 'var(--gray-500)'
        }} className="session-badge-hide">
          2024/2025 Semester 2
        </div>

        {/* Notification */}
        <button style={{
          position: 'relative', width: '36px', height: '36px', borderRadius: '8px',
          border: '1px solid var(--gray-150)', background: 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--gray-500)', cursor: 'pointer'
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
          <span style={{
            position: 'absolute', top: '7px', right: '7px', width: '7px', height: '7px',
            background: 'var(--red)', borderRadius: '50%', border: '1.5px solid white'
          }} />
        </button>

        {/* User chip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '12px', borderLeft: '1px solid var(--gray-150)' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%',
            background: 'var(--red)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '11px', fontWeight: 700, flexShrink: 0
          }}>
            {student.avatar}
          </div>
          <div className="user-chip-text">
            <p style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--gray-900)', lineHeight: 1.2, whiteSpace: 'nowrap' }}>
              {student.name.split(' ').slice(0, 2).join(' ')}
            </p>
            <p style={{ fontSize: '10.5px', color: 'var(--gray-400)', lineHeight: 1 }}>{student.matric}</p>
          </div>
          <button
            onClick={() => { logout(); router.replace('/login') }}
            title="Sign out"
            style={{
              width: '30px', height: '30px', borderRadius: '7px', border: 'none',
              background: 'transparent', color: 'var(--gray-400)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: '2px',
              transition: 'color 0.15s, background 0.15s'
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--red)'; (e.currentTarget as HTMLButtonElement).style.background = 'var(--red-light)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--gray-400)'; (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1 }}>
        {/* ── Sidebar backdrop (mobile) ── */}
        {menuOpen && (
          <div
            onClick={() => setMenuOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 30, backdropFilter: 'blur(2px)' }}
          />
        )}

        {/* ── Sidebar ── */}
        <aside
          className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}
          style={{
            width: '220px', flexShrink: 0,
            background: 'white',
            borderRight: '1px solid var(--gray-150)',
            display: 'flex', flexDirection: 'column',
            position: 'sticky', top: '56px',
            height: 'calc(100vh - 56px)',
            overflowY: 'auto'
          }}
        >
          {/* Nav */}
          <nav style={{ padding: '12px 10px', flex: 1 }}>
            <p style={{
              fontSize: '10px', fontWeight: 700, color: 'var(--gray-300)',
              textTransform: 'uppercase', letterSpacing: '0.08em',
              padding: '8px 10px 6px'
            }}>Navigation</p>
            {NAV.map(({ href, label, icon, exact }) => {
              const active = isActive(href, exact)
              return (
                <Link key={href} href={href} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '9px 10px', borderRadius: '8px', marginBottom: '2px',
                  fontSize: '13.5px', fontWeight: active ? 600 : 400,
                  color: active ? 'var(--red)' : 'var(--gray-600)',
                  background: active ? 'var(--red-light)' : 'transparent',
                  transition: 'all 0.12s', textDecoration: 'none',
                  border: active ? '1px solid #FECACA' : '1px solid transparent'
                }}
                  onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLAnchorElement).style.background = 'var(--gray-50)'; (e.currentTarget as HTMLAnchorElement).style.color = 'var(--gray-900)' } }}
                  onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; (e.currentTarget as HTMLAnchorElement).style.color = 'var(--gray-600)' } }}
                >
                  <span style={{ color: active ? 'var(--red)' : 'var(--gray-400)', flexShrink: 0 }}>{icon}</span>
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Bottom student card */}
          <div style={{ padding: '12px 10px', borderTop: '1px solid var(--gray-100)' }}>
            <div style={{
              padding: '12px', borderRadius: '10px',
              background: 'var(--gray-50)', border: '1px solid var(--gray-150)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: 'var(--red)', color: 'white',
                  fontSize: '10px', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>{student.avatar}</div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gray-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {student.name.split(' ')[0]}
                  </p>
                  <p style={{ fontSize: '10.5px', color: 'var(--gray-400)' }}>{student.level}L · CS</p>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '10px', color: 'var(--gray-400)' }}>CGPA</p>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--success)' }}>{student.cgpa}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '10px', color: 'var(--gray-400)' }}>Units</p>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--gray-900)' }}>{totalUnits}/18</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* ── Page content ── */}
        <main style={{ flex: 1, minWidth: 0, padding: '24px', paddingBottom: '80px' }} className="main-content">
          {children}
        </main>
      </div>

      {/* ── Mobile bottom nav ── */}
      <nav className="mobile-bottom-nav" style={{
        display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 40,
        background: 'white', borderTop: '1px solid var(--gray-150)',
        boxShadow: '0 -4px 12px rgba(0,0,0,0.06)'
      }}>
        <div style={{ display: 'flex' }}>
          {NAV.map(({ href, label, icon, exact }) => {
            const active = isActive(href, exact)
            return (
              <Link key={href} href={href} style={{
                flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: '3px', padding: '10px 4px 8px',
                fontSize: '10px', fontWeight: active ? 600 : 400,
                color: active ? 'var(--red)' : 'var(--gray-400)',
                textDecoration: 'none', transition: 'color 0.12s'
              }}>
                <span style={{ color: active ? 'var(--red)' : 'var(--gray-300)' }}>{icon}</span>
                {label.split(' ')[0]}
              </Link>
            )
          })}
        </div>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .mob-menu-btn { display: flex !important; }
          .brand-text-hide { display: none !important; }
          .session-badge-hide { display: none !important; }
          .user-chip-text { display: none !important; }
          .sidebar {
            position: fixed !important;
            top: 56px !important;
            left: 0 !important;
            height: calc(100vh - 56px) !important;
            z-index: 31 !important;
            transform: translateX(-100%);
            transition: transform 0.22s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .sidebar-open { transform: translateX(0) !important; }
          .mobile-bottom-nav { display: block !important; }
          .main-content { padding: 16px !important; padding-bottom: 80px !important; }
        }
        @media (min-width: 769px) {
          .mob-menu-btn { display: none !important; }
          .sidebar { transform: translateX(0) !important; }
        }
        @media (max-width: 480px) {
          .main-content { padding: 12px !important; padding-bottom: 80px !important; }
        }
      `}</style>
    </div>
  )
}
