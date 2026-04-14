import { useState, lazy, Suspense, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const LoginGlobe = lazy(() => import('../components/LoginGlobe'))

export default function Login() {
  const { login, loading, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    await login(email, password)
  }

  const DEMO = [
    { role: 'Admin',    email: 'admin@vess.network',    pw: 'admin123',    color: '#8b5cf6' },
    { role: 'Operator', email: 'operator@vess.network', pw: 'operator123', color: '#1b619f' },
    { role: 'Viewer',   email: 'viewer@vess.network',   pw: 'viewer123',   color: '#22c55e' },
  ]

  return (
    <div className="min-h-screen flex" style={{ background: '#020818' }}>

      {/* Left — branding panel */}
      <div className="hidden lg:flex flex-col justify-between w-[52%] p-12 relative overflow-hidden"
        style={{ borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        {/* Globe background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: 0.55, transform: 'translateX(15%)' }}>
          <Suspense fallback={null}>
            <LoginGlobe width={680} height={680} />
          </Suspense>
        </div>
        {/* Logo */}
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 100 100" width="44" height="44">
            <circle cx="50" cy="50" r="49" fill="#1b619f"/>
            <g transform="translate(7.3, 12.9) scale(0.230)">
              <path fill="#ffffff" fillRule="evenodd" d="m284.45,301.01c-77.1,44.52-175.85,18.06-220.36-59.04C19.58,164.87,46.03,66.12,123.14,21.61c77.1-44.5,175.85-18.05,220.35,59.05.71,1.21,6.87,11.84,7.14,14.32l-59.82,34.29.03.09-144.05,83.41s-6.41-52.3,28.59-78.59c19.35-14.54,56.19-35.63,78.53-48.03-28.19-20.13-66.27-25.18-97.08-7.4-42.92,24.78-61.44,86.04-36.66,128.97,24.78,42.9,88.39,63.43,131.3,38.65,13.94-8.04,39.58-27.25,50.95-56.42,15.67-40.18,30.72-52.56,66.72-67.1,10.79,64.48-24.76,143.58-84.68,178.17"/>
              <path fill="#c88d5e" fillRule="evenodd" d="m33.84,216.04c3.51,11.83,8.44,23.44,14.88,34.58,2.81,4.86,5.83,9.52,9.06,13.97L.44,297.8s-6.27-52.08,28.73-78.35c1.47-1.1,3.02-2.24,4.67-3.4"/>
            </g>
          </svg>
          <span className="font-display text-white font-extrabold text-2xl tracking-tight">VeSS</span>
        </div>

        {/* Hero copy */}
        <div>
          <div className="text-xs font-bold tracking-widest uppercase mb-5" style={{ color: '#c88d5e' }}>
            Network Quality Monitoring
          </div>
          <h2 className="font-display font-extrabold text-white leading-tight mb-6"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', letterSpacing: '-0.03em' }}>
            Real networks.<br />Real devices.<br />Real insights.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed max-w-md">
            Monitor voice, SMS, and data service quality across your device fleet in real time. Automated testing. Instant alerts. Actionable intelligence.
          </p>

          {/* Stats row */}
          <div className="mt-10 grid grid-cols-3 gap-6">
            {[['48', 'Devices monitored'], ['98.5%', 'Avg success rate'], ['<2s', 'Alert latency']].map(([v, l]) => (
              <div key={l}>
                <div className="font-display font-extrabold text-white text-2xl">{v}</div>
                <div className="text-xs text-slate-500 mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom copper bar */}
        <div className="h-px w-48" style={{ background: 'linear-gradient(90deg, #c88d5e, transparent)' }} />
      </div>

      {/* Right — login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-sm"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <svg viewBox="0 0 100 100" width="36" height="36">
              <circle cx="50" cy="50" r="49" fill="#1b619f"/>
              <g transform="translate(7.3, 12.9) scale(0.230)">
                <path fill="#ffffff" fillRule="evenodd" d="m284.45,301.01c-77.1,44.52-175.85,18.06-220.36-59.04C19.58,164.87,46.03,66.12,123.14,21.61c77.1-44.5,175.85-18.05,220.35,59.05.71,1.21,6.87,11.84,7.14,14.32l-59.82,34.29.03.09-144.05,83.41s-6.41-52.3,28.59-78.59c19.35-14.54,56.19-35.63,78.53-48.03-28.19-20.13-66.27-25.18-97.08-7.4-42.92,24.78-61.44,86.04-36.66,128.97,24.78,42.9,88.39,63.43,131.3,38.65,13.94-8.04,39.58-27.25,50.95-56.42,15.67-40.18,30.72-52.56,66.72-67.1,10.79,64.48-24.76,143.58-84.68,178.17"/>
                <path fill="#c88d5e" fillRule="evenodd" d="m33.84,216.04c3.51,11.83,8.44,23.44,14.88,34.58,2.81,4.86,5.83,9.52,9.06,13.97L.44,297.8s-6.27-52.08,28.73-78.35c1.47-1.1,3.02-2.24,4.67-3.4"/>
              </g>
            </svg>
            <span className="font-display text-white font-extrabold text-xl">VeSS</span>
          </div>

          <h3 className="font-display font-bold text-white text-2xl mb-1">Sign in</h3>
          <p className="text-slate-400 text-sm mb-8">Access your monitoring dashboard</p>

          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="mb-5 px-4 py-3 rounded-lg text-sm font-medium"
              style={{ background: 'rgba(239,68,68,0.12)', color: '#fca5a5', border: '1px solid rgba(239,68,68,0.2)' }}>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Email address
              </label>
              <input
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-3 rounded-lg text-sm text-white placeholder-slate-600 outline-none transition-all"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                onFocus={e => e.target.style.borderColor = '#1b619f'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'} required autoComplete="current-password" value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-10 rounded-lg text-sm text-white placeholder-slate-600 outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  onFocus={e => e.target.style.borderColor = '#1b619f'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
                <button type="button" onClick={() => setShowPw(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'rgba(255,255,255,0.3)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white text-sm flex items-center justify-center gap-2 transition-all"
              style={{ background: loading ? 'rgba(27,97,159,0.5)' : '#1b619f' }}
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          {/* Demo accounts */}
          <div className="mt-8">
            <div className="text-xs text-slate-600 mb-3 uppercase tracking-wider font-semibold text-center">Demo accounts</div>
            <div className="space-y-2">
              {DEMO.map(d => (
                <button key={d.role} onClick={() => { setEmail(d.email); setPassword(d.pw) }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span className="font-semibold" style={{ color: d.color }}>{d.role}</span>
                  <span className="text-slate-500 font-mono-data text-xs ml-auto">{d.email}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
