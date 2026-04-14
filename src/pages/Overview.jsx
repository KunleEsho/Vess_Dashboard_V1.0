import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Activity, Smartphone, CheckCircle2, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { KPI_SUMMARY, PERFORMANCE_TREND, ALERTS, RUNNING_TESTS, DEVICES } from '../data/mock'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>
      {children}
    </motion.div>
  )
}

const SEV_STYLES = {
  critical: { bg: 'rgba(239,68,68,0.08)',  dot: '#ef4444', text: '#dc2626', label: 'Critical' },
  warning:  { bg: 'rgba(245,158,11,0.08)', dot: '#f59e0b', text: '#d97706', label: 'Warning' },
  info:     { bg: 'rgba(27,97,159,0.08)',  dot: '#1b619f', text: '#1b619f', label: 'Info' },
}

export default function Overview() {
  const kpis = [
    { label: 'Active Tests',    value: KPI_SUMMARY.activeTests,   icon: Activity,      color: '#1b619f', sub: '+4 since yesterday',   trend: 'up' },
    { label: 'Devices Online',  value: `${KPI_SUMMARY.onlineDevices}/${KPI_SUMMARY.totalDevices}`, icon: Smartphone, color: '#22c55e', sub: '2 offline, 1 warning', trend: null },
    { label: 'Success Rate',    value: `${KPI_SUMMARY.successRate}%`, icon: CheckCircle2, color: '#22c55e', sub: '▲ 0.3% from yesterday', trend: 'up' },
    { label: 'Open Alerts',     value: KPI_SUMMARY.alertsOpen,    icon: AlertTriangle,  color: '#ef4444', sub: `${KPI_SUMMARY.failedToday} tests failed`,  trend: 'down' },
  ]

  return (
    <div className="space-y-6">

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <FadeIn key={k.label} delay={i * 0.07}>
            <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg" style={{ background: `${k.color}15` }}>
                  <k.icon size={18} style={{ color: k.color }} />
                </div>
                {k.trend === 'up' && <TrendingUp size={14} className="text-emerald-500" />}
                {k.trend === 'down' && <TrendingDown size={14} className="text-red-400" />}
              </div>
              <div className="font-display font-extrabold text-slate-900 text-2xl mb-0.5">{k.value}</div>
              <div className="text-xs font-semibold text-slate-500 mb-1">{k.label}</div>
              <div className="text-[11px] text-slate-400">{k.sub}</div>
            </div>
          </FadeIn>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Performance chart */}
        <FadeIn delay={0.15} className="xl:col-span-2">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-bold text-slate-900 text-base">Performance Trends</h3>
                <p className="text-xs text-slate-500 mt-0.5">Last 24 hours — Voice, SMS, Data success rates</p>
              </div>
              <div className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: 'rgba(27,97,159,0.1)', color: '#1b619f' }}>
                24h
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={PERFORMANCE_TREND} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} interval={5} />
                <YAxis domain={[80, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} unit="%" />
                <Tooltip
                  contentStyle={{ background: '#020818', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: 'rgba(255,255,255,0.6)' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={v => [`${v.toFixed(1)}%`]}
                />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="voice" stroke="#1b619f" strokeWidth={2} dot={false} name="Voice" />
                <Line type="monotone" dataKey="sms"   stroke="#c88d5e" strokeWidth={2} dot={false} name="SMS" />
                <Line type="monotone" dataKey="data"  stroke="#22c55e" strokeWidth={2} dot={false} name="Data" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </FadeIn>

        {/* Running tests */}
        <FadeIn delay={0.2}>
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-slate-900 text-base">Running Tests</h3>
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-50 text-emerald-700">
                {RUNNING_TESTS.length} active
              </span>
            </div>
            <div className="space-y-4">
              {RUNNING_TESTS.map(t => (
                <div key={t.id}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${t.status === 'ok' ? 'bg-emerald-400' : 'bg-amber-400'} animate-pulse`} />
                      <span className="text-xs font-semibold text-slate-700 truncate max-w-[140px]">{t.name}</span>
                    </div>
                    <span className="font-mono-data text-[10px] text-slate-400">{t.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${t.progress}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: t.status === 'ok' ? '#1b619f' : '#f59e0b' }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-mono-data text-[9px] text-slate-400">{t.elapsed}s / {t.total}s</span>
                    <span className="font-mono-data text-[9px]" style={{ color: t.signal < -80 ? '#ef4444' : '#64748b' }}>
                      {t.signal} dBm · {t.network}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Device status */}
        <FadeIn delay={0.25}>
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-display font-bold text-slate-900 text-base mb-4">Device Status</h3>
            <div className="space-y-2">
              {DEVICES.slice(0, 6).map(d => (
                <div key={d.id} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    d.status === 'online' ? 'bg-emerald-400' : d.status === 'warning' ? 'bg-amber-400 animate-pulse' : 'bg-red-400'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-slate-800 truncate">{d.name}</div>
                    <div className="text-[10px] text-slate-400">{d.location}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-mono-data text-[10px] font-medium" style={{ color: d.battery < 15 ? '#ef4444' : '#64748b' }}>
                      {d.battery}%
                    </div>
                    <div className="font-mono-data text-[9px] text-slate-400">{d.network}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Recent alerts */}
        <FadeIn delay={0.3}>
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-slate-900 text-base">Recent Alerts</h3>
              <span className="text-xs font-semibold" style={{ color: '#1b619f' }}>View all →</span>
            </div>
            <div className="space-y-3">
              {ALERTS.slice(0, 5).map(a => {
                const s = SEV_STYLES[a.severity]
                return (
                  <div key={a.id} className="flex gap-3 items-start p-3 rounded-lg" style={{ background: s.bg }}>
                    <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: s.dot }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-bold" style={{ color: s.text }}>{a.title}</span>
                        {a.ack && <span className="text-[9px] uppercase tracking-wide text-slate-400 font-semibold">Ack</span>}
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug">{a.message}</p>
                    </div>
                    <span className="font-mono-data text-[9px] text-slate-400 flex-shrink-0">{a.time}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  )
}
