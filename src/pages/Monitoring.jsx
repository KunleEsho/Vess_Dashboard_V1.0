import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wifi, WifiOff, Activity, AlertTriangle, Radio } from 'lucide-react'
import { RUNNING_TESTS, DEVICES, ALERTS, KPI_SUMMARY } from '../data/mock'

function PulseRing({ color }) {
  return (
    <span className="relative flex h-3 w-3">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
        style={{ background: color }} />
      <span className="relative inline-flex rounded-full h-3 w-3" style={{ background: color }} />
    </span>
  )
}

function LiveKPI({ label, value, sub, color }) {
  return (
    <div className="rounded-xl p-4" style={{ background: 'rgba(27,97,159,0.12)', border: '1px solid rgba(27,97,159,0.25)' }}>
      <div className="font-display font-extrabold text-white text-2xl mb-0.5">{value}</div>
      <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</div>
      <div className="text-[10px]" style={{ color }}>{sub}</div>
    </div>
  )
}

export default function Monitoring() {
  const [tick, setTick] = useState(0)
  const [wsConnected, setWsConnected] = useState(true)
  const [liveAlerts, setLiveAlerts] = useState(ALERTS.filter(a => !a.ack))

  // Simulate live updates
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 3000)
    return () => clearInterval(iv)
  }, [])

  const onlineCount = DEVICES.filter(d => d.status === 'online').length

  return (
    <div className="space-y-6 min-h-full" style={{ color: 'white' }}>

      {/* Dark hero strip */}
      <div className="rounded-2xl p-6" style={{ background: '#071e3d', border: '1px solid rgba(27,97,159,0.3)' }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Radio size={18} style={{ color: '#c88d5e' }} />
            <h2 className="font-display font-bold text-white text-lg">Live Monitor</h2>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(34,197,94,0.15)', color: '#4ade80' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            WebSocket Connected
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <LiveKPI label="Active Tests"   value={KPI_SUMMARY.activeTests}   sub="↑ 4 from baseline"   color="#4ade80" />
          <LiveKPI label="Devices Online" value={`${onlineCount}/${DEVICES.length}`} sub="2 offline, 1 warning" color="#f59e0b" />
          <LiveKPI label="Success Rate"   value={`${KPI_SUMMARY.successRate}%`}  sub="▲ 0.3% last hour"    color="#4ade80" />
          <LiveKPI label="Open Alerts"    value={liveAlerts.length}           sub="4 need attention"    color="#f87171" />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Running tests feed */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-slate-900 text-base">Active Test Execution</h3>
            <span className="text-xs font-semibold text-emerald-600">{RUNNING_TESTS.length} running</span>
          </div>
          <div className="space-y-5">
            {RUNNING_TESTS.map(t => {
              // Simulate progress updating
              const liveProgress = Math.min(100, t.progress + (tick * 3) % (100 - t.progress + 1))
              return (
                <div key={t.id} className="p-4 rounded-lg" style={{ background: '#f8fafc', border: '1px solid #f1f5f9' }}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <PulseRing color={t.status === 'ok' ? '#22c55e' : '#f59e0b'} />
                      <span className="text-sm font-semibold text-slate-800">{t.name}</span>
                    </div>
                    <span className="font-mono-data text-xs text-slate-500">{t.id}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden mb-2">
                    <motion.div
                      animate={{ width: `${liveProgress}%` }}
                      transition={{ duration: 2.5, ease: 'linear' }}
                      className="h-full rounded-full"
                      style={{ background: t.status === 'ok' ? 'linear-gradient(90deg, #1b619f, #4da6e0)' : 'linear-gradient(90deg, #f59e0b, #fcd34d)' }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span className="font-mono-data">{Math.round(t.elapsed + tick * 3)}s elapsed / {t.total}s</span>
                    <span className="font-mono-data" style={{ color: t.signal < -80 ? '#ef4444' : '#64748b' }}>
                      {t.signal} dBm · {t.network}
                    </span>
                  </div>
                  {t.status === 'warn' && (
                    <div className="mt-2 flex items-center gap-1.5 text-[10px] font-medium text-amber-600">
                      <AlertTriangle size={10} /> Low signal strength — test may fail
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Live alert feed */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-slate-900 text-base">Live Alert Feed</h3>
            <button className="text-xs font-semibold px-3 py-1 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
              Clear all
            </button>
          </div>
          <div className="space-y-3">
            <AnimatePresence>
              {liveAlerts.map(a => {
                const colors = {
                  critical: { bg: 'rgba(239,68,68,0.07)', border: 'rgba(239,68,68,0.2)', dot: '#ef4444', text: '#dc2626' },
                  warning:  { bg: 'rgba(245,158,11,0.07)', border: 'rgba(245,158,11,0.2)', dot: '#f59e0b', text: '#d97706' },
                  info:     { bg: 'rgba(27,97,159,0.07)',  border: 'rgba(27,97,159,0.2)',  dot: '#1b619f', text: '#1b619f' },
                }[a.severity]
                return (
                  <motion.div key={a.id}
                    initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    className="p-3 rounded-lg flex gap-3"
                    style={{ background: colors.bg, border: `1px solid ${colors.border}` }}>
                    <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: colors.dot }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-bold" style={{ color: colors.text }}>{a.title}</span>
                        <span className="font-mono-data text-[9px] text-slate-400">{a.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug">{a.message}</p>
                      <div className="flex gap-2 mt-2">
                        <button className="text-[10px] font-semibold px-2 py-0.5 rounded"
                          style={{ background: colors.bg, color: colors.text }}
                          onClick={() => setLiveAlerts(l => l.filter(x => x.id !== a.id))}>
                          Acknowledge
                        </button>
                        <button className="text-[10px] font-semibold text-slate-500 hover:text-slate-700">
                          View details →
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
            {liveAlerts.length === 0 && (
              <div className="py-10 text-center">
                <Activity size={32} className="mx-auto mb-2 text-emerald-400 opacity-50" />
                <p className="text-sm text-slate-400">All clear — no active alerts</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Device grid */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
        <h3 className="font-display font-bold text-slate-900 text-base mb-4">Device Status Grid</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {DEVICES.map(d => (
            <motion.div key={d.id} whileHover={{ scale: 1.02 }}
              className="p-3 rounded-lg cursor-pointer transition-colors text-center"
              style={{ background: d.status === 'offline' ? 'rgba(239,68,68,0.05)' : d.status === 'warning' ? 'rgba(245,158,11,0.05)' : '#f8fafc',
                       border: `1px solid ${d.status === 'offline' ? 'rgba(239,68,68,0.15)' : d.status === 'warning' ? 'rgba(245,158,11,0.15)' : '#f1f5f9'}` }}>
              <div className={`w-2.5 h-2.5 rounded-full mx-auto mb-2 ${
                d.status === 'online' ? 'bg-emerald-400' : d.status === 'warning' ? 'bg-amber-400 animate-pulse' : 'bg-red-400'
              }`} />
              <div className="text-[10px] font-bold text-slate-700 truncate">{d.name.split('-').slice(0,2).join('-')}</div>
              <div className="font-mono-data text-[9px] text-slate-400 mt-0.5">{d.battery}% · {d.network}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
