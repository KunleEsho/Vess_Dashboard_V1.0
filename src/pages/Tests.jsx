import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Play, Pause, Trash2, FlaskConical, Phone, MessageSquare, Activity } from 'lucide-react'
import { TESTS } from '../data/mock'
import { useAuth } from '../context/AuthContext'

const STATUS_STYLE = {
  running:   { bg: 'bg-blue-50',   text: 'text-blue-700',   dot: '#1b619f', label: 'Running' },
  scheduled: { bg: 'bg-slate-50',  text: 'text-slate-600',  dot: '#94a3b8', label: 'Scheduled' },
  completed: { bg: 'bg-emerald-50',text: 'text-emerald-700',dot: '#22c55e', label: 'Completed' },
  failed:    { bg: 'bg-red-50',    text: 'text-red-600',    dot: '#ef4444', label: 'Failed' },
}
const TYPE_ICON = { Voice: Phone, SMS: MessageSquare, Data: Activity }
const TYPE_COLOR = { Voice: '#1b619f', SMS: '#c88d5e', Data: '#22c55e' }

export default function Tests() {
  const { can } = useAuth()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selected, setSelected] = useState([])

  const filtered = TESTS.filter(t => {
    const matchS = t.name.toLowerCase().includes(search.toLowerCase()) || t.source.toLowerCase().includes(search.toLowerCase())
    const matchT = typeFilter === 'all' || t.type === typeFilter
    const matchSt = statusFilter === 'all' || t.status === statusFilter
    return matchS && matchT && matchSt
  })

  const toggleSelect = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-slate-900 text-xl">Test Management</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {TESTS.filter(t => t.status === 'running').length} running · {TESTS.filter(t => t.status === 'scheduled').length} scheduled · {TESTS.filter(t => t.status === 'failed').length} failed
          </p>
        </div>
        {can('create_tests') && (
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white"
            style={{ background: '#1b619f' }}>
            <Plus size={14} /> New Test
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search tests…"
            className="w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-white border border-slate-200 outline-none focus:border-[#1b619f] transition-colors" />
        </div>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm bg-white border border-slate-200 outline-none text-slate-700">
          <option value="all">All Types</option>
          <option value="Voice">Voice</option>
          <option value="SMS">SMS</option>
          <option value="Data">Data</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm bg-white border border-slate-200 outline-none text-slate-700">
          <option value="all">All Status</option>
          <option value="running">Running</option>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {/* Bulk actions */}
      {selected.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 px-4 py-3 rounded-lg text-sm"
          style={{ background: '#1b619f', color: 'white' }}>
          <span className="font-semibold">{selected.length} selected</span>
          <button className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/20 hover:bg-white/30 transition-colors">
            <Pause size={12} /> Pause
          </button>
          {can('delete_tests') && (
            <button className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/20 hover:bg-white/30 transition-colors">
              <Trash2 size={12} /> Delete
            </button>
          )}
          <button onClick={() => setSelected([])} className="ml-auto opacity-70 hover:opacity-100">✕</button>
        </motion.div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
              {can('delete_tests') && (
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" onChange={e => setSelected(e.target.checked ? filtered.map(t => t.id) : [])}
                    checked={selected.length === filtered.length && filtered.length > 0}
                    className="rounded" />
                </th>
              )}
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Test</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Type</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Source</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Schedule</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Success</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Last Run</th>
              <th className="px-4 py-3 w-16" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((t, i) => {
              const s = STATUS_STYLE[t.status]
              const Icon = TYPE_ICON[t.type] || FlaskConical
              const col = TYPE_COLOR[t.type]
              const sel = selected.includes(t.id)
              return (
                <motion.tr key={t.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="hover:bg-slate-50 transition-colors"
                  style={{ background: sel ? 'rgba(27,97,159,0.04)' : undefined }}>
                  {can('delete_tests') && (
                    <td className="px-4 py-3">
                      <input type="checkbox" checked={sel} onChange={() => toggleSelect(t.id)} className="rounded" />
                    </td>
                  )}
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-800 text-sm">{t.name}</div>
                    <div className="font-mono-data text-[10px] text-slate-400">{t.id}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Icon size={13} style={{ color: col }} />
                      <span className="text-xs font-semibold" style={{ color: col }}>{t.type}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 font-mono-data">{t.source}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{t.schedule}</td>
                  <td className="px-4 py-3">
                    <span className="font-mono-data text-xs font-bold"
                      style={{ color: t.successRate >= 95 ? '#16a34a' : t.successRate >= 85 ? '#d97706' : '#dc2626' }}>
                      {t.successRate}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${s.bg} ${s.text}`}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
                      {s.label}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{t.lastRun}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {t.status !== 'running' && can('create_tests') && (
                        <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-500">
                          <Play size={12} />
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              )
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-16 text-center text-slate-400">
            <FlaskConical size={36} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm font-medium">No tests found</p>
          </div>
        )}
      </div>
    </div>
  )
}
