import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Smartphone, RefreshCw, Power, Download, Terminal,
  CheckCircle2, Clock, AlertCircle, Play
} from 'lucide-react'

const DEVICES = [
  { id: 'DEV-001', name: 'Lagos Node Alpha',    model: 'Samsung Galaxy A54',  status: 'Online',  operator: 'MTN Nigeria',    firmware: 'v2.4.1', uptime: '14d 3h' },
  { id: 'DEV-002', name: 'Abuja Node Beta',     model: 'Google Pixel 7',      status: 'Online',  operator: 'Airtel Nigeria', firmware: 'v2.4.1', uptime: '8d 12h' },
  { id: 'DEV-003', name: 'PH Node Gamma',       model: 'Infinix Note 30',     status: 'Online',  operator: 'Glo Mobile',     firmware: 'v2.4.0', uptime: '3d 7h'  },
  { id: 'DEV-005', name: 'Ibadan Node Epsilon', model: 'Xiaomi Redmi 12',     status: 'Online',  operator: 'MTN Nigeria',    firmware: 'v2.4.1', uptime: '20d 1h' },
  { id: 'DEV-007', name: 'Kaduna Node Eta',     model: 'Samsung Galaxy A34',  status: 'Online',  operator: 'Glo Mobile',     firmware: 'v2.4.1', uptime: '6d 9h'  },
  { id: 'DEV-004', name: 'Kano Node Delta',     model: 'Tecno Spark 10',      status: 'Offline', operator: '9mobile',        firmware: 'v2.3.9', uptime: '—'      },
  { id: 'DEV-006', name: 'Enugu Node Zeta',     model: 'Nokia G60',           status: 'Maintenance', operator: 'Airtel Nigeria', firmware: 'v2.4.0', uptime: '—'  },
]

const STATUS_STYLE = {
  Online:      { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-400', pulse: true  },
  Offline:     { bg: 'bg-red-50',     text: 'text-red-600',     dot: 'bg-red-400',     pulse: false },
  Maintenance: { bg: 'bg-amber-50',   text: 'text-amber-700',   dot: 'bg-amber-400',   pulse: false },
}

const ACTIONS = [
  { id: 'restart',  label: 'Restart App',      icon: RefreshCw, desc: 'Restart the VeSS agent on device',     danger: false },
  { id: 'reboot',   label: 'Reboot Device',    icon: Power,     desc: 'Fully reboot the physical device',      danger: true  },
  { id: 'update',   label: 'Push Firmware',    icon: Download,  desc: 'Install latest firmware over the air',  danger: false },
  { id: 'diagnose', label: 'Run Diagnostics',  icon: Terminal,  desc: 'Run built-in connectivity diagnostics', danger: false },
  { id: 'test_now', label: 'Trigger Test Now', icon: Play,      desc: 'Execute an immediate test run',         danger: false },
]

const LOG = [
  { ts: '14:31:02', device: 'DEV-001', action: 'Trigger Test Now', user: 'admin@vess.io', result: 'Success' },
  { ts: '13:55:44', device: 'DEV-005', action: 'Restart App',      user: 'admin@vess.io', result: 'Success' },
  { ts: '13:20:11', device: 'DEV-003', action: 'Push Firmware',    user: 'admin@vess.io', result: 'Success' },
  { ts: '12:05:33', device: 'DEV-007', action: 'Run Diagnostics',  user: 'admin@vess.io', result: 'Success' },
  { ts: '11:48:59', device: 'DEV-004', action: 'Reboot Device',    user: 'admin@vess.io', result: 'Failed'  },
  { ts: 'Yesterday', device: 'DEV-002', action: 'Push Firmware',   user: 'admin@vess.io', result: 'Success' },
]

function StatusBadge({ status }) {
  const s = STATUS_STYLE[status]
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${s.bg} ${s.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${s.pulse ? 'animate-pulse' : ''}`} />
      {status}
    </span>
  )
}

export default function Remote() {
  const [selected, setSelected] = useState(new Set())
  const [pending,  setPending]  = useState({}) // { devId: actionId }
  const [done,     setDone]     = useState({}) // { devId_actionId: true }

  function toggle(id) {
    setSelected(prev => {
      const n = new Set(prev)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }

  function selectAll() {
    const online = DEVICES.filter(d => d.status === 'Online').map(d => d.id)
    setSelected(prev => prev.size === online.length ? new Set() : new Set(online))
  }

  function execute(devId, actionId) {
    setPending(p => ({ ...p, [devId]: actionId }))
    setTimeout(() => {
      setPending(p => { const n = { ...p }; delete n[devId]; return n })
      setDone(p => ({ ...p, [`${devId}_${actionId}`]: true }))
      setTimeout(() => setDone(p => { const n = { ...p }; delete n[`${devId}_${actionId}`]; return n }), 3000)
    }, 2000)
  }

  function executeAll(actionId) {
    selected.forEach(id => execute(id, actionId))
  }

  const onlineDevices = DEVICES.filter(d => d.status === 'Online')

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Remote Device Control</h1>
          <p className="text-sm text-slate-500 mt-0.5">Send commands and manage devices remotely</p>
        </div>
        {selected.size > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">{selected.size} selected</span>
            <div className="flex items-center gap-1">
              {ACTIONS.filter(a => !a.danger).map(a => (
                <button key={a.id}
                  onClick={() => executeAll(a.id)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors">
                  <a.icon size={12} /> {a.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Device control grid */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <input type="checkbox"
              checked={selected.size === onlineDevices.length && onlineDevices.length > 0}
              onChange={selectAll}
              className="w-4 h-4 rounded border-slate-300 accent-[#1b619f] cursor-pointer" />
            <span className="text-sm font-semibold text-slate-700">All Devices</span>
          </div>
          <span className="text-xs text-slate-400">{DEVICES.length} devices</span>
        </div>

        <div className="divide-y divide-slate-50">
          {DEVICES.map((dev, i) => {
            const isOnline = dev.status === 'Online'
            const isSel    = selected.has(dev.id)
            const pendAct  = pending[dev.id]

            return (
              <motion.div key={dev.id}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: i * 0.04 }}
                className={`flex items-center gap-4 px-5 py-4 transition-colors ${isSel ? 'bg-blue-50/30' : 'hover:bg-slate-50/60'}`}>
                <input type="checkbox" disabled={!isOnline}
                  checked={isSel}
                  onChange={() => toggle(dev.id)}
                  className="w-4 h-4 rounded border-slate-300 accent-[#1b619f] cursor-pointer disabled:opacity-40" />

                <div className="w-9 h-9 rounded-xl bg-[#1b619f]/10 flex items-center justify-center flex-shrink-0">
                  <Smartphone size={15} className="text-[#1b619f]" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-slate-800">{dev.name}</span>
                    <StatusBadge status={dev.status} />
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{dev.id} · {dev.model} · {dev.operator} · {dev.firmware}</div>
                </div>

                {isOnline && (
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {ACTIONS.map(action => {
                      const isRunning = pendAct === action.id
                      const isDone    = done[`${dev.id}_${action.id}`]
                      return (
                        <button key={action.id}
                          disabled={!!pendAct}
                          onClick={() => execute(dev.id, action.id)}
                          title={action.desc}
                          className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all disabled:opacity-50 ${
                            isDone        ? 'bg-emerald-50 text-emerald-600'
                            : isRunning   ? 'bg-blue-50 text-[#1b619f] animate-pulse'
                            : action.danger ? 'bg-red-50 text-red-500 hover:bg-red-100'
                            : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                          }`}>
                          {isDone ? <CheckCircle2 size={13}/> : isRunning ? <Clock size={13}/> : <action.icon size={13}/>}
                        </button>
                      )
                    })}
                  </div>
                )}

                {!isOnline && (
                  <span className="text-xs text-slate-400 flex-shrink-0">Not reachable</span>
                )}
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Action legend */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-wrap gap-4">
        {ACTIONS.map(a => (
          <div key={a.id} className="flex items-center gap-2 text-xs text-slate-500">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${a.danger ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-500'}`}>
              <a.icon size={12}/>
            </div>
            <div>
              <div className="font-semibold text-slate-700">{a.label}</div>
              <div className="text-slate-400">{a.desc}</div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Command log */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-50">
          <div className="font-semibold text-slate-900">Command Log</div>
          <div className="text-xs text-slate-400 mt-0.5">Recent remote actions</div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
              {['Time','Device','Action','Issued By','Result'].map(h => (
                <th key={h} className="text-left px-5 py-2.5 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LOG.map((r, i) => (
              <tr key={i} className="border-t border-slate-50 hover:bg-slate-50/60 transition-colors">
                <td className="px-5 py-3 text-xs font-mono text-slate-400">{r.ts}</td>
                <td className="px-5 py-3 text-xs font-mono font-medium text-slate-700">{r.device}</td>
                <td className="px-5 py-3 text-xs text-slate-600">{r.action}</td>
                <td className="px-5 py-3 text-xs text-slate-500">{r.user}</td>
                <td className="px-5 py-3">
                  <span className={`flex items-center gap-1 text-xs font-semibold w-fit ${r.result === 'Success' ? 'text-emerald-600' : 'text-red-500'}`}>
                    {r.result === 'Success' ? <CheckCircle2 size={11}/> : <AlertCircle size={11}/>}
                    {r.result}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
