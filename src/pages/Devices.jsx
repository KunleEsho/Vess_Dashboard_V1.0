import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Plus, Smartphone, Battery, Wifi, MapPin, RefreshCw } from 'lucide-react'
import { DEVICES } from '../data/mock'
import { useAuth } from '../context/AuthContext'

const STATUS_STYLE = {
  online:  { dot: 'bg-emerald-400', badge: 'bg-emerald-50 text-emerald-700',  label: 'Online' },
  offline: { dot: 'bg-red-400',     badge: 'bg-red-50 text-red-600',           label: 'Offline' },
  warning: { dot: 'bg-amber-400 animate-pulse', badge: 'bg-amber-50 text-amber-700', label: 'Warning' },
}

function DeviceCard({ d, delay }) {
  const s = STATUS_STYLE[d.status]
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${s.dot}`} />
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${s.badge}`}>
            {s.label}
          </span>
        </div>
        <div className="font-mono-data text-[10px] text-slate-400">{d.id}</div>
      </div>
      <h4 className="font-display font-bold text-slate-900 text-sm mb-1 truncate">{d.name}</h4>
      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-4">
        <MapPin size={10} /> {d.location}
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <div className="font-mono-data text-xs font-semibold mb-0.5"
            style={{ color: d.battery < 15 ? '#ef4444' : d.battery < 30 ? '#f59e0b' : '#1b619f' }}>
            {d.battery}%
          </div>
          <div className="text-[9px] text-slate-400 uppercase tracking-wide">Battery</div>
        </div>
        <div>
          <div className="font-mono-data text-xs font-semibold text-slate-700 mb-0.5">{d.network}</div>
          <div className="text-[9px] text-slate-400 uppercase tracking-wide">Network</div>
        </div>
        <div>
          <div className="font-mono-data text-xs font-semibold mb-0.5"
            style={{ color: d.signal && d.signal < -80 ? '#ef4444' : '#64748b' }}>
            {d.signal ? `${d.signal}dBm` : '--'}
          </div>
          <div className="text-[9px] text-slate-400 uppercase tracking-wide">Signal</div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
        <span className="text-[10px] text-slate-400">{d.operator}</span>
        <span className="text-[10px] text-slate-400">Last seen {d.lastSeen}</span>
      </div>
    </motion.div>
  )
}

export default function Devices() {
  const { can } = useAuth()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = DEVICES.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
                        d.location.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || d.status === filter
    return matchSearch && matchFilter
  })

  const counts = {
    all:     DEVICES.length,
    online:  DEVICES.filter(d => d.status === 'online').length,
    offline: DEVICES.filter(d => d.status === 'offline').length,
    warning: DEVICES.filter(d => d.status === 'warning').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-slate-900 text-xl">Device Fleet</h2>
          <p className="text-sm text-slate-500 mt-0.5">{DEVICES.length} devices registered</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors">
            <RefreshCw size={14} /> Refresh
          </button>
          {can('manage_devices') && (
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
              style={{ background: '#1b619f' }}>
              <Plus size={14} /> Register Device
            </button>
          )}
        </div>
      </div>

      {/* Stats pills */}
      <div className="flex gap-2 flex-wrap">
        {Object.entries(counts).map(([k, v]) => (
          <button key={k} onClick={() => setFilter(k)}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all"
            style={{
              background: filter === k ? '#1b619f' : 'white',
              color: filter === k ? 'white' : '#64748b',
              border: `1px solid ${filter === k ? '#1b619f' : '#e2e8f0'}`,
            }}>
            {k !== 'all' && (
              <div className={`w-2 h-2 rounded-full ${
                k === 'online' ? 'bg-emerald-400' : k === 'offline' ? 'bg-red-400' : 'bg-amber-400'
              }`} />
            )}
            <span className="capitalize">{k}</span>
            <span className="font-mono-data text-xs opacity-75">{v}</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by device name or location…"
          className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-white border border-slate-200 text-slate-800 placeholder-slate-400 outline-none focus:border-[#1b619f] transition-colors"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((d, i) => <DeviceCard key={d.id} d={d} delay={i * 0.05} />)}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-slate-400">
            <Smartphone size={40} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm font-medium">No devices match your filter</p>
          </div>
        )}
      </div>
    </div>
  )
}
