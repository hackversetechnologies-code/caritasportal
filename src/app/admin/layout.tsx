'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth'
import { useRegistration } from '@/lib/registrationStore'
import { ADMIN } from '@/lib/mockData'

const NAV = [
  {
    href: '/admin', label: 'Dashboard', exact: true,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
  },
  {
    href: '/admin/approvals', label: 'Approvals', exact: false, badge: true,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
  },
  {
    href: '/admin/students', label: 'Students', exact: false,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
  },
  {
    href: '/admin/courses', label: 'Courses', exact: false,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
  },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const { adminStudents } = useRegistration()

  useEffect(() => {
    if (!user) router.replace('/login')
    else if (user.type !== 'admin') router.replace('/student')
  }, [user, router])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  if (!user) return null
  const admin = user.data as typeof ADMIN
  const pendingCount = adminStudents.filter(s => s.status === 'pending').length
  const isActive = (href: string, exact: boolean) => exact ? pathname === href : pathname.startsWith(href)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-sans)', background: 'var(--gray-50)' }}>
      {/* ── Topbar ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 40,
        background: 'var(--red-dark)',
        height: '56px', display: 'flex', alignItems: 'center',
        padding: '0 20px', gap: '12px',
        boxShadow: '0 1px 0 rgba(0,0,0,0.15)'
      }}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none', alignItems: 'center', justifyContent: 'center',
            width: '36px', height: '36px', borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.2)', background: 'transparent',
            color: 'white'
          }}
          className="mob-menu-btn"
        >
          {menuOpen
            ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          }
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginRight: 'auto' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div className="brand-text-hide">
            <p style={{ fontWeight: 600, fontSize: '13.5px', color: 'white', lineHeight: 1.2 }}>Caritas University</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)', marginTop: '1px' }}>HOD / Admin Dashboard</p>
          </div>
        </div>
        {pendingCount > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '5px 10px', borderRadius: '8px',
            background: 'rgba(255,255,255,0.15)',
            fontSize: '12px', fontWeight: 600, color: 'white'
          }} className="session-badge-hide">
            <span style={{ width: '7px', height: '7px', background: '#FCD34D', borderRadius: '50%' }} />
            {pendingCount} pending
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '12px', borderLeft: '1px solid rgba(255,255,255,0.15)' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '11px', fontWeight: 700, flexShrink: 0,
            border: '1.5px solid rgba(255,255,255,0.3)'
          }}>{admin.avatar}</div>
          <div className="user-chip-text">
            <p style={{ fontSize: '12.5px', fontWeight: 600, color: 'white', lineHeight: 1.2, whiteSpace: 'nowrap' }}>{admin.name.split(' ').slice(0, 2).join(' ')}</p>
            <p style={{ fontSize: '10.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1 }}>{admin.role}</p>
          </div>
          <button
            onClick={() => { logout(); router.replace('/login') }}
            title="Sign out"
            style={{
              width: '30px', height: '30px', borderRadius: '7px', border: 'none',
              background: 'transparent', color: 'rgba(255,255,255,0.6)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: '2px',
              transition: 'color 0.15s, background 0.15s'
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'white'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.15)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.6)'; (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1 }}>
        {menuOpen && <div onClick={() => setMenuOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 30, backdropFilter: 'blur(2px)' }} />}
        <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`} style={{
          width: '220px', flexShrink: 0, background: 'white',
          borderRight: '1px solid var(--gray-150)', display: 'flex', flexDirection: 'column',
          position: 'sticky', top: '56px', height: 'calc(100vh - 56px)', overflowY: 'auto'
        }}>
          <nav style={{ padding: '12px 10px', flex: 1 }}>
            <p style={{ fontSize: '10px', fontWeight: 700, color: 'var(--gray-300)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '8px 10px 6px' }}>Navigation</p>
            {NAV.map(({ href, label, icon, exact, badge }) => {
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
                  <span style={{ flex: 1 }}>{label}</span>
                  {badge && pendingCount > 0 && (
                    <span style={{
                      minWidth: '20px', height: '20px', borderRadius: '10px',
                      background: 'var(--red)', color: 'white',
                      fontSize: '10px', fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 5px'
                    }}>{pendingCount}</span>
                  )}
                </Link>
              )
            })}
          </nav>
          <div style={{ padding: '12px 10px', borderTop: '1px solid var(--gray-100)' }}>
            <div style={{ padding: '12px', borderRadius: '10px', background: 'var(--gray-50)', border: '1px solid var(--gray-150)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--red-dark)', color: 'white', fontSize: '10px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{admin.avatar}</div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gray-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{admin.name.split(' ').slice(0, 2).join(' ')}</p>
                  <p style={{ fontSize: '10.5px', color: 'var(--gray-400)' }}>{admin.role}</p>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div><p style={{ fontSize: '10px', color: 'var(--gray-400)' }}>Dept</p><p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gray-700)' }}>CS</p></div>
                <div style={{ textAlign: 'right' }}><p style={{ fontSize: '10px', color: 'var(--gray-400)' }}>Pending</p><p style={{ fontSize: '12px', fontWeight: 700, color: pendingCount > 0 ? 'var(--warning)' : 'var(--gray-700)' }}>{pendingCount}</p></div>
              </div>
            </div>
          </div>
        </aside>
        <main style={{ flex: 1, minWidth: 0, padding: '24px', paddingBottom: '80px' }} className="main-content">{children}</main>
      </div>

      <nav className="mobile-bottom-nav" style={{ display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 40, background: 'white', borderTop: '1px solid var(--gray-150)', boxShadow: '0 -4px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex' }}>
          {NAV.map(({ href, label, icon, exact, badge }) => {
            const active = isActive(href, exact)
            return (
              <Link key={href} href={href} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', padding: '10px 4px 8px', fontSize: '10px', fontWeight: active ? 600 : 400, color: active ? 'var(--red)' : 'var(--gray-400)', textDecoration: 'none', position: 'relative' }}>
                <span style={{ color: active ? 'var(--red)' : 'var(--gray-300)' }}>{icon}</span>
                {label.split(' ')[0]}
                {badge && pendingCount > 0 && <span style={{ position: 'absolute', top: '8px', right: '25%', width: '14px', height: '14px', borderRadius: '7px', background: 'var(--red)', color: 'white', fontSize: '8px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{pendingCount}</span>}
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
          .sidebar { position: fixed !important; top: 56px !important; left: 0 !important; height: calc(100vh - 56px) !important; z-index: 31 !important; transform: translateX(-100%); transition: transform 0.22s cubic-bezier(0.4,0,0.2,1); }
          .sidebar-open { transform: translateX(0) !important; }
          .mobile-bottom-nav { display: block !important; }
          .main-content { padding: 16px !important; padding-bottom: 80px !important; }
        }
        @media (min-width: 769px) {
          .mob-menu-btn { display: none !important; }
          .sidebar { transform: translateX(0) !important; }
        }
      `}</style>
    </div>
  )
}
