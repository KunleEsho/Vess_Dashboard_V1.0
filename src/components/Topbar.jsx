import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Bell, Menu, Wifi, WifiOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { ALERTS } from '../data/mock'

const PAGE_TITLES = {
  '/':           { title: 'Overview',      sub: 'Real-time network health' },
  '/monitoring': { title: 'Live Monitor',  sub: 'Active test execution' },
  '/devices':    { title: 'Devices',       sub: 'Device fleet management' },
  '/tests':      { title: 'Tests',         sub: 'Test configuration & results' },
  '/analytics':  { title: 'Analytics',     sub: 'Reports & KPI trends' },
  '/alerts':     { title: 'Alerts',        sub: 'Notifications & alert rules' },
  '/settings':   { title: 'Settings',      sub: 'System configuration' },
}

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const page = PAGE_TITLES[pathname] || { title: 'Dashboard', sub: '' }
  const unread = ALERTS.filter(a => !a.ack).length
  const [wsStatus] = useState('live') // 'live' | 'reconnecting' | 'offline'

  return (
    <header className="flex-shrink-0 flex items-center gap-4 px-6 py-3 bg-white"
      style={{ borderBottom: '1px solid #e2e8f0', minHeight: 60 }}>
      <button onClick={onMenuClick} className="text-slate-400 hover:text-slate-700 transition-colors lg:hidden">
        <Menu size={20} />
      </button>

      <div className="flex-1 min-w-0">
        <h1 className="font-display font-bold text-slate-900 text-lg leading-tight">{page.title}</h1>
        {page.sub && <p className="text-xs text-slate-500">{page.sub}</p>}
      </div>

      {/* Live indicator */}
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
        style={{ background: wsStatus === 'live' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                 color: wsStatus === 'live' ? '#16a34a' : '#dc2626' }}>
        {wsStatus === 'live'
          ? <><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />LIVE</>
          : <><WifiOff size={12} />OFFLINE</>}
      </div>

      {/* Alerts bell */}
      <button className="relative p-2 rounded-lg transition-colors hover:bg-slate-100">
        <Bell size={18} className="text-slate-600" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-bold text-white flex items-center justify-center"
            style={{ background: '#ef4444' }}>{unread}</span>
        )}
      </button>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
        style={{ background: user?.role === 'admin' ? '#8b5cf6' : user?.role === 'operator' ? '#1b619f' : '#22c55e' }}>
        {user?.avatar}
      </div>
    </header>
  )
}
