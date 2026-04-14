import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Smartphone, FlaskConical, Radio,
  BarChart3, Bell, Settings, ChevronLeft, ChevronRight
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV = [
  { to: '/',           icon: LayoutDashboard, label: 'Overview',      exact: true },
  { to: '/monitoring', icon: Radio,           label: 'Live Monitor'  },
  { to: '/devices',    icon: Smartphone,      label: 'Devices'       },
  { to: '/tests',      icon: FlaskConical,    label: 'Tests'         },
  { to: '/analytics',  icon: BarChart3,       label: 'Analytics'     },
  { to: '/alerts',     icon: Bell,            label: 'Alerts'        },
  { to: '/settings',   icon: Settings,        label: 'Settings'      },
]

export default function Sidebar({ open, onToggle }) {
  const { user, logout } = useAuth()
  const location = useLocation()

  const roleColors = { admin: '#8b5cf6', operator: '#1b619f', viewer: '#22c55e' }
  const roleColor = roleColors[user?.role] || '#1b619f'

  return (
    <motion.aside
      animate={{ width: open ? 224 : 64 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex-shrink-0 flex flex-col overflow-hidden"
      style={{ background: '#071e3d', borderRight: '1px solid rgba(27,97,159,0.25)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5" style={{ borderBottom: '1px solid rgba(27,97,159,0.2)' }}>
        {/* VeSS icon */}
        <div className="flex-shrink-0 w-8 h-8">
          <svg viewBox="0 0 100 100" width="32" height="32">
            <circle cx="50" cy="50" r="49" fill="#1b619f"/>
            <g transform="translate(7.3, 12.9) scale(0.230)">
              <path fill="#ffffff" fillRule="evenodd" d="m284.45,301.01c-77.1,44.52-175.85,18.06-220.36-59.04C19.58,164.87,46.03,66.12,123.14,21.61c77.1-44.5,175.85-18.05,220.35,59.05.71,1.21,6.87,11.84,7.14,14.32l-59.82,34.29.03.09-144.05,83.41s-6.41-52.3,28.59-78.59c19.35-14.54,56.19-35.63,78.53-48.03-28.19-20.13-66.27-25.18-97.08-7.4-42.92,24.78-61.44,86.04-36.66,128.97,24.78,42.9,88.39,63.43,131.3,38.65,13.94-8.04,39.58-27.25,50.95-56.42,15.67-40.18,30.72-52.56,66.72-67.1,10.79,64.48-24.76,143.58-84.68,178.17"/>
              <path fill="#c88d5e" fillRule="evenodd" d="m33.84,216.04c3.51,11.83,8.44,23.44,14.88,34.58,2.81,4.86,5.83,9.52,9.06,13.97L.44,297.8s-6.27-52.08,28.73-78.35c1.47-1.1,3.02-2.24,4.67-3.4"/>
            </g>
          </svg>
        </div>
        <AnimatePresence>
          {open && (
            <motion.span
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}
              className="font-display text-white font-extrabold text-xl tracking-tight whitespace-nowrap"
            >
              VeSS
            </motion.span>
          )}
        </AnimatePresence>
        <button
          onClick={onToggle}
          className="ml-auto flex-shrink-0 p-1 rounded transition-colors"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          {open ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto scrollbar-hide">
        {NAV.map(({ to, icon: Icon, label, exact }) => {
          const active = exact ? location.pathname === to : location.pathname.startsWith(to)
          return (
            <NavLink key={to} to={to}>
              <motion.div
                whileHover={{ x: 2 }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all relative"
                style={{
                  background: active ? 'rgba(27,97,159,0.25)' : 'transparent',
                  color: active ? '#ffffff' : 'rgba(255,255,255,0.5)',
                }}
              >
                {active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r"
                    style={{ background: '#c88d5e' }} />
                )}
                <Icon size={18} className="flex-shrink-0" />
                <AnimatePresence>
                  {open && (
                    <motion.span
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
                      className="text-sm font-semibold whitespace-nowrap"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </NavLink>
          )
        })}
      </nav>

      {/* User */}
      <div style={{ borderTop: '1px solid rgba(27,97,159,0.2)', padding: '12px 8px' }}>
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
            style={{ background: roleColor }}>
            {user?.avatar}
          </div>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                exit={{ opacity: 0 }} className="flex-1 min-w-0"
              >
                <div className="text-xs font-semibold text-white truncate">{user?.name}</div>
                <div className="text-[10px] uppercase tracking-wider font-bold truncate"
                  style={{ color: roleColor }}>{user?.role}</div>
              </motion.div>
            )}
          </AnimatePresence>
          {open && (
            <button onClick={logout} className="text-xs transition-colors flex-shrink-0"
              style={{ color: 'rgba(255,255,255,0.3)' }}
              title="Log out">✕</button>
          )}
        </div>
      </div>
    </motion.aside>
  )
}
