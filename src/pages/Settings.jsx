import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Bell, Shield, Sliders, Mail, MessageSquare, Smartphone, Save, Plus, Trash2, Eye, EyeOff, Key } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const MOCK_USERS = [
  { id: 'u1', name: 'Adebayo Okafor',   email: 'admin@vess.io',    role: 'admin',    status: 'active', lastLogin: '2 min ago' },
  { id: 'u2', name: 'Emeka Nwosu',      email: 'eng1@vess.io',     role: 'operator', status: 'active', lastLogin: '1h ago' },
  { id: 'u3', name: 'Fatima Al-Hassan', email: 'eng2@vess.io',     role: 'operator', status: 'active', lastLogin: '3h ago' },
  { id: 'u4', name: 'Oluwaseun Adeola', email: 'regulator@vess.io',role: 'viewer',   status: 'active', lastLogin: 'Yesterday' },
  { id: 'u5', name: 'Kwame Mensah',     email: 'viewer2@vess.io',  role: 'viewer',   status: 'inactive', lastLogin: '5d ago' },
]

const ROLE_BADGE = {
  admin:    'bg-purple-50 text-purple-700',
  operator: 'bg-blue-50 text-blue-700',
  viewer:   'bg-slate-100 text-slate-600',
}

const THRESHOLD_DEFAULTS = {
  voiceMin:    90,
  smsMin:      88,
  dataMin:     80,
  batteryWarn: 20,
  batteryCrit: 10,
  offlineMin:  5,
}

function Section({ title, children }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-50">
        <h3 className="font-display font-bold text-slate-900 text-base">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function SecurityToggles() {
  const [twoFA,   setTwoFA]   = useState(false)
  const [timeout, setTimeout] = useState(true)
  const [api,     setApi]     = useState(true)
  const items = [
    { label: 'Two-factor authentication', desc: 'Require 2FA for all logins',                       checked: twoFA,   onChange: setTwoFA },
    { label: 'Session timeout',           desc: 'Auto-logout after 30 minutes of inactivity',       checked: timeout, onChange: setTimeout },
    { label: 'API access',                desc: 'Allow API token generation for this account',      checked: api,     onChange: setApi },
  ]
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
          <div>
            <div className="text-sm font-semibold text-slate-800">{item.label}</div>
            <div className="text-[11px] text-slate-400">{item.desc}</div>
          </div>
          <Toggle checked={item.checked} onChange={item.onChange} />
        </div>
      ))}
    </div>
  )
}

function Toggle({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)}
      className="relative w-9 h-5 rounded-full transition-colors flex-shrink-0"
      style={{ background: checked ? '#1b619f' : '#e2e8f0' }}>
      <span className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all"
        style={{ left: checked ? '18px' : '2px' }} />
    </button>
  )
}

function SliderField({ label, value, min, max, unit, onChange }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-xs font-semibold text-slate-700">{label}</span>
        <span className="font-mono-data text-xs font-bold" style={{ color: '#1b619f' }}>{value}{unit}</span>
      </div>
      <input type="range" min={min} max={max} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{ accentColor: '#1b619f', background: `linear-gradient(to right, #1b619f ${(value-min)/(max-min)*100}%, #e2e8f0 ${(value-min)/(max-min)*100}%)` }}
      />
      <div className="flex justify-between text-[9px] text-slate-400 mt-1">
        <span>{min}{unit}</span><span>{max}{unit}</span>
      </div>
    </div>
  )
}

export default function Settings() {
  const { user, can } = useAuth()
  const [activeSection, setActiveSection] = useState('notifications')
  const [users, setUsers] = useState(MOCK_USERS)
  const [thresholds, setThresholds] = useState(THRESHOLD_DEFAULTS)
  const [saved, setSaved] = useState(false)

  const [notif, setNotif] = useState({
    email: true, sms: false, push: true,
    criticalOnly: false, digest: true, digestFreq: 'hourly',
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const sections = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'thresholds',    label: 'Alert Thresholds', icon: Sliders },
    ...(can('manage_users') ? [{ id: 'users', label: 'User Management', icon: User }] : []),
    { id: 'security',      label: 'Security', icon: Shield },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-slate-900 text-xl">Settings</h2>
          <p className="text-sm text-slate-500 mt-0.5">Configure notifications, thresholds, and system preferences</p>
        </div>
        <motion.button onClick={handleSave}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
          style={{ background: saved ? '#16a34a' : '#1b619f' }}>
          <Save size={14} />
          {saved ? 'Saved!' : 'Save Changes'}
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Sidebar nav */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-2 space-y-1">
            {sections.map(s => {
              const Icon = s.icon
              const active = activeSection === s.id
              return (
                <button key={s.id} onClick={() => setActiveSection(s.id)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all text-left"
                  style={{ background: active ? 'rgba(27,97,159,0.08)' : 'transparent', color: active ? '#1b619f' : '#64748b' }}>
                  <Icon size={15} />
                  {s.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-5">

          {activeSection === 'notifications' && (
            <motion.div key="notifications" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <Section title="Notification Channels">
                <div className="space-y-4">
                  {[
                    { key: 'email', icon: Mail, label: 'Email Notifications', desc: 'Send alerts to your registered email address' },
                    { key: 'sms',   icon: MessageSquare, label: 'SMS Notifications', desc: 'Receive critical alerts via SMS' },
                    { key: 'push',  icon: Smartphone, label: 'Push Notifications', desc: 'Browser and mobile push notifications' },
                  ].map(ch => {
                    const Icon = ch.icon
                    return (
                      <div key={ch.key} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">
                            <Icon size={14} className="text-slate-500" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-800">{ch.label}</div>
                            <div className="text-[11px] text-slate-400">{ch.desc}</div>
                          </div>
                        </div>
                        <Toggle checked={notif[ch.key]} onChange={v => setNotif(n => ({ ...n, [ch.key]: v }))} />
                      </div>
                    )
                  })}
                </div>
              </Section>

              <Section title="Notification Preferences">
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <div className="text-sm font-semibold text-slate-800">Critical alerts only</div>
                      <div className="text-[11px] text-slate-400">Only notify for critical severity alerts</div>
                    </div>
                    <Toggle checked={notif.criticalOnly} onChange={v => setNotif(n => ({ ...n, criticalOnly: v }))} />
                  </div>
                  <div className="flex items-center justify-between py-2 border-t border-slate-50">
                    <div>
                      <div className="text-sm font-semibold text-slate-800">Digest emails</div>
                      <div className="text-[11px] text-slate-400">Batch non-critical alerts into a summary email</div>
                    </div>
                    <Toggle checked={notif.digest} onChange={v => setNotif(n => ({ ...n, digest: v }))} />
                  </div>
                  {notif.digest && (
                    <div className="pt-1 pl-2">
                      <label className="text-xs font-semibold text-slate-600 mb-2 block">Digest frequency</label>
                      <div className="flex gap-2">
                        {['hourly','daily','weekly'].map(f => (
                          <button key={f} onClick={() => setNotif(n => ({ ...n, digestFreq: f }))}
                            className="px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all"
                            style={{ background: notif.digestFreq === f ? '#1b619f' : '#f1f5f9', color: notif.digestFreq === f ? 'white' : '#64748b' }}>
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Section>
            </motion.div>
          )}

          {activeSection === 'thresholds' && (
            <motion.div key="thresholds" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <Section title="KPI Thresholds">
                <p className="text-xs text-slate-400 mb-5">Alerts are triggered when KPIs fall below these thresholds.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <SliderField label="Voice Success Rate Min" value={thresholds.voiceMin} min={70} max={99} unit="%" onChange={v => setThresholds(t => ({ ...t, voiceMin: v }))} />
                  <SliderField label="SMS Success Rate Min"   value={thresholds.smsMin}   min={70} max={99} unit="%" onChange={v => setThresholds(t => ({ ...t, smsMin: v }))} />
                  <SliderField label="Data Success Rate Min"  value={thresholds.dataMin}  min={60} max={99} unit="%" onChange={v => setThresholds(t => ({ ...t, dataMin: v }))} />
                  <SliderField label="Device Offline After"   value={thresholds.offlineMin} min={1} max={30} unit=" min" onChange={v => setThresholds(t => ({ ...t, offlineMin: v }))} />
                </div>
              </Section>

              <Section title="Battery Thresholds">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <SliderField label="Warning Level"  value={thresholds.batteryWarn} min={10} max={50} unit="%" onChange={v => setThresholds(t => ({ ...t, batteryWarn: v }))} />
                  <SliderField label="Critical Level" value={thresholds.batteryCrit} min={5}  max={20} unit="%" onChange={v => setThresholds(t => ({ ...t, batteryCrit: v }))} />
                </div>
              </Section>
            </motion.div>
          )}

          {activeSection === 'users' && can('manage_users') && (
            <motion.div key="users" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-display font-bold text-slate-900 text-base">User Management</h3>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                    style={{ background: '#1b619f' }}>
                    <Plus size={12} /> Invite User
                  </button>
                </div>
                <table className="w-full text-sm">
                  <thead style={{ background: '#f8fafc' }}>
                    <tr>
                      {['User','Role','Status','Last Login',''].map(h => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-400">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {users.map((u, i) => (
                      <motion.tr key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                        className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                              style={{ background: '#1b619f' }}>
                              {u.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-semibold text-slate-800 text-xs">{u.name}</div>
                              <div className="text-[10px] text-slate-400">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${ROLE_BADGE[u.role]}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full ${u.status === 'active' ? 'bg-emerald-400' : 'bg-slate-300'}`} />
                            <span className="text-xs text-slate-500 capitalize">{u.status}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-xs text-slate-400">{u.lastLogin}</td>
                        <td className="px-5 py-3">
                          {u.id !== 'u1' && (
                            <button onClick={() => setUsers(prev => prev.filter(x => x.id !== u.id))}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
                              <Trash2 size={12} />
                            </button>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeSection === 'security' && (
            <motion.div key="security" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <Section title="Password">
                <div className="space-y-4 max-w-sm">
                  {['Current password','New password','Confirm new password'].map((label, i) => (
                    <div key={i}>
                      <label className="text-xs font-semibold text-slate-600 block mb-1.5">{label}</label>
                      <div className="relative">
                        <input type="password" placeholder="••••••••"
                          className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 outline-none focus:border-[#1b619f] transition-colors bg-white" />
                      </div>
                    </div>
                  ))}
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white mt-2"
                    style={{ background: '#1b619f' }}>
                    <Key size={13} /> Update Password
                  </button>
                </div>
              </Section>

              <Section title="Session & Access">
                <SecurityToggles />
              </Section>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  )
}
