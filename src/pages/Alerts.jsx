import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, BellOff, Filter, Plus, CheckCheck, Trash2, AlertTriangle, Info, Zap, Clock } from 'lucide-react'
import { ALERTS } from '../data/mock'
import { useAuth } from '../context/AuthContext'

const SEV = {
  critical: { bg: 'rgba(239,68,68,0.08)',  border: 'rgba(239,68,68,0.2)',  dot: '#ef4444', text: '#dc2626', badge: 'bg-red-50 text-red-600',     icon: Zap,           label: 'Critical' },
  warning:  { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', dot: '#f59e0b', text: '#d97706', badge: 'bg-amber-50 text-amber-700',  icon: AlertTriangle, label: 'Warning' },
  info:     { bg: 'rgba(27,97,159,0.08)',  border: 'rgba(27,97,159,0.2)',  dot: '#1b619f', text: '#1b619f', badge: 'bg-blue-50 text-blue-700',    icon: Info,          label: 'Info' },
}

const RULES = [
  { id: 'r1', name: 'Voice Success Rate Drop', condition: 'voice_success < 90%', severity: 'critical', enabled: true,  triggered: 2 },
  { id: 'r2', name: 'SMS Delivery Failure',    condition: 'sms_success < 85%',   severity: 'critical', enabled: true,  triggered: 0 },
  { id: 'r3', name: 'Device Offline > 5 min',  condition: 'device_offline > 5m', severity: 'warning',  enabled: true,  triggered: 1 },
  { id: 'r4', name: 'Data Throughput Low',      condition: 'data_mbps < 2.0',     severity: 'warning',  enabled: false, triggered: 3 },
  { id: 'r5', name: 'Battery Critical',         condition: 'battery < 10%',       severity: 'warning',  enabled: true,  triggered: 1 },
  { id: 'r6', name: 'New Test Failure',         condition: 'test_status = failed', severity: 'info',    enabled: true,  triggered: 4 },
]

export default function Alerts() {
  const { can } = useAuth()
  const [alerts, setAlerts] = useState(
    ALERTS.map(a => ({ ...a }))
  )
  const [sevFilter, setSevFilter] = useState('all')
  const [ackFilter, setAckFilter] = useState('all')
  const [tab, setTab] = useState('feed')
  const [rules, setRules] = useState(RULES)

  const filtered = alerts.filter(a => {
    const matchSev = sevFilter === 'all' || a.severity === sevFilter
    const matchAck = ackFilter === 'all' || (ackFilter === 'active' ? !a.ack : a.ack)
    return matchSev && matchAck
  })

  const unacked = alerts.filter(a => !a.ack).length

  const ackAlert = id => setAlerts(prev => prev.map(a => a.id === id ? { ...a, ack: true } : a))
  const ackAll  = () => setAlerts(prev => prev.map(a => ({ ...a, ack: true })))
  const dismiss = id => setAlerts(prev => prev.filter(a => a.id !== id))
  const toggleRule = id => setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r))

  const counts = { all: alerts.length, critical: alerts.filter(a => a.severity === 'critical').length, warning: alerts.filter(a => a.severity === 'warning').length, info: alerts.filter(a => a.severity === 'info').length }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-slate-900 text-xl">Alerts & Notifications</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {unacked > 0 ? <span className="text-red-500 font-semibold">{unacked} unacknowledged</span> : <span className="text-emerald-600 font-semibold">All clear</span>}
            {' · '}{alerts.length} total alerts
          </p>
        </div>
        <div className="flex gap-3">
          {unacked > 0 && (
            <button onClick={ackAll}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">
              <CheckCheck size={14} /> Acknowledge All
            </button>
          )}
          {can('manage_alerts') && (
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
              style={{ background: '#1b619f' }}>
              <Plus size={14} /> New Rule
            </button>
          )}
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Critical', count: counts.critical, color: '#ef4444', bg: 'rgba(239,68,68,0.06)' },
          { label: 'Warning',  count: counts.warning,  color: '#f59e0b', bg: 'rgba(245,158,11,0.06)' },
          { label: 'Info',     count: counts.info,     color: '#1b619f', bg: 'rgba(27,97,159,0.06)' },
          { label: 'Unacked',  count: unacked,         color: '#8b5cf6', bg: 'rgba(139,92,246,0.06)' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl p-4 border"
            style={{ background: s.bg, borderColor: `${s.color}30` }}>
            <div className="font-display font-extrabold text-2xl mb-0.5" style={{ color: s.color }}>{s.count}</div>
            <div className="text-xs font-semibold text-slate-500">{s.label} Alerts</div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit">
        {['feed', 'rules'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className="px-5 py-2 rounded-md text-sm font-semibold transition-all capitalize"
            style={{ background: tab === t ? 'white' : 'transparent', color: tab === t ? '#1b619f' : '#64748b',
                     boxShadow: tab === t ? '0 1px 3px rgba(0,0,0,0.1)' : 'none' }}>
            {t === 'feed' ? 'Alert Feed' : 'Alert Rules'}
          </button>
        ))}
      </div>

      {tab === 'feed' && (
        <>
          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <div className="flex rounded-lg border border-slate-200 overflow-hidden bg-white">
              {['all', 'critical', 'warning', 'info'].map(s => (
                <button key={s} onClick={() => setSevFilter(s)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors capitalize"
                  style={{ background: sevFilter === s ? '#1b619f' : 'transparent', color: sevFilter === s ? 'white' : '#64748b' }}>
                  {s}{s !== 'all' && counts[s] > 0 && <span className="ml-1.5 opacity-75">{counts[s]}</span>}
                </button>
              ))}
            </div>
            <div className="flex rounded-lg border border-slate-200 overflow-hidden bg-white">
              {[['all','All'],['active','Active'],['acked','Acknowledged']].map(([v,l]) => (
                <button key={v} onClick={() => setAckFilter(v)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors"
                  style={{ background: ackFilter === v ? '#1b619f' : 'transparent', color: ackFilter === v ? 'white' : '#64748b' }}>
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Alert list */}
          <div className="space-y-3">
            <AnimatePresence>
              {filtered.map(a => {
                const s = SEV[a.severity]
                const Icon = s.icon
                return (
                  <motion.div key={a.id}
                    initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 24 }}
                    className="rounded-xl p-4 flex gap-4"
                    style={{ background: s.bg, border: `1px solid ${s.border}` }}>
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: `${s.dot}20` }}>
                        <Icon size={15} style={{ color: s.dot }} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <span className="text-sm font-bold" style={{ color: s.text }}>{a.title}</span>
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${s.badge}`}>{s.label}</span>
                        {a.ack && <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-400">Acknowledged</span>}
                      </div>
                      <p className="text-xs text-slate-600 leading-snug mb-2">{a.message}</p>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1 font-mono-data text-[10px] text-slate-400">
                          <Clock size={9} /> {a.time}
                        </span>
                        {!a.ack && (
                          <button onClick={() => ackAlert(a.id)}
                            className="text-[10px] font-semibold px-2.5 py-1 rounded-md transition-colors"
                            style={{ background: `${s.dot}15`, color: s.text }}>
                            Acknowledge
                          </button>
                        )}
                        <button className="text-[10px] font-semibold text-slate-500 hover:text-slate-700 transition-colors">
                          View details →
                        </button>
                        {can('manage_alerts') && (
                          <button onClick={() => dismiss(a.id)}
                            className="text-[10px] font-semibold text-slate-400 hover:text-red-500 transition-colors ml-auto">
                            <Trash2 size={11} />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
            {filtered.length === 0 && (
              <div className="py-16 text-center bg-white rounded-xl border border-slate-100">
                <BellOff size={36} className="mx-auto mb-3 text-slate-300" />
                <p className="text-sm font-semibold text-slate-400">No alerts match your filter</p>
              </div>
            )}
          </div>
        </>
      )}

      {tab === 'rules' && (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-display font-bold text-slate-900 text-base">Alert Rules</h3>
            <span className="text-xs text-slate-400">{rules.filter(r => r.enabled).length} of {rules.length} enabled</span>
          </div>
          <div className="divide-y divide-slate-50">
            {rules.map((r, i) => {
              const s = SEV[r.severity]
              const Icon = s.icon
              return (
                <motion.div key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                  className="px-5 py-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: r.enabled ? `${s.dot}15` : '#f1f5f9' }}>
                    <Icon size={14} style={{ color: r.enabled ? s.dot : '#94a3b8' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-semibold text-slate-800">{r.name}</span>
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${s.badge}`}>{s.label}</span>
                    </div>
                    <code className="font-mono-data text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded">
                      {r.condition}
                    </code>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="text-right">
                      <div className="font-mono-data text-xs font-bold text-slate-600">{r.triggered}</div>
                      <div className="text-[9px] text-slate-400">triggered</div>
                    </div>
                    {can('manage_alerts') && (
                      <button onClick={() => toggleRule(r.id)}
                        className="relative w-9 h-5 rounded-full transition-colors flex-shrink-0"
                        style={{ background: r.enabled ? '#1b619f' : '#e2e8f0' }}>
                        <span className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all"
                          style={{ left: r.enabled ? '18px' : '2px' }} />
                      </button>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
