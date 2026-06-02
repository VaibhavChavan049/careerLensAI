'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { Zap, LayoutDashboard, FileText, Brain, Mail, LogOut, Menu, X, ChevronRight } from 'lucide-react'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/resume', icon: FileText, label: 'Resume Analyzer' },
  { href: '/dashboard/interview', icon: Brain, label: 'Mock Interview' },
  { href: '/dashboard/cold-email', icon: Mail, label: 'Cold Email' },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/login')
      else setUser(data.user)
    })
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-[#080d1a] flex">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 min-h-screen fixed left-0 top-0 bottom-0" style={{ background: '#0a0f1e', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        {/* Logo */}
        <div className="p-6 mb-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0ba5ec, #8b5cf6)' }}>
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg text-white" style={{ fontFamily: 'Clash Display, sans-serif' }}>
              Career<span className="gradient-text">Lens</span>
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group"
                style={{
                  background: active ? 'rgba(11,165,236,0.1)' : 'transparent',
                  color: active ? '#0ba5ec' : '#64748b',
                  border: active ? '1px solid rgba(11,165,236,0.2)' : '1px solid transparent',
                }}
              >
                <Icon size={18} />
                {item.label}
                {active && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            )
          })}
        </nav>

        {/* User */}
        <div className="p-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: 'linear-gradient(135deg, #0ba5ec, #8b5cf6)' }}>
              {user?.user_metadata?.full_name?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">{user?.user_metadata?.full_name || 'User'}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
            <button onClick={handleSignOut} className="text-slate-500 hover:text-red-400 transition-colors" title="Sign out">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3" style={{ background: 'rgba(10,15,30,0.95)', borderBottom: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)' }}>
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0ba5ec, #8b5cf6)' }}>
            <Zap size={14} className="text-white" />
          </div>
          <span className="font-bold text-white" style={{ fontFamily: 'Clash Display, sans-serif' }}>CareerLens</span>
        </Link>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-slate-300">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile nav overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 pt-14" style={{ background: 'rgba(10,15,30,0.98)' }}>
          <nav className="p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-4 py-4 rounded-xl text-white text-base font-medium" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <Icon size={20} /> {item.label}
                </Link>
              )
            })}
            <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-4 rounded-xl text-red-400 text-base font-medium" style={{ background: 'rgba(244,63,94,0.05)' }}>
              <LogOut size={20} /> Sign Out
            </button>
          </nav>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 md:ml-64 min-h-screen pt-14 md:pt-0">
        {children}
      </main>
    </div>
  )
}
