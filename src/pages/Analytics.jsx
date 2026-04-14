import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Calendar, TrendingUp, BarChart3 } from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from 'recharts'
import { PERFORMANCE_TREND, DEVICES, TESTS } from '../data/mock'
import { useAuth } from '../context/AuthContext'

const OPERATOR_DATA = [
  { name: 'MTN Nigeria',   voice: 98.2, sms: 97.5, data: 94.1, tests: 420 },
  { name: 'Airtel Nigeria',voice: 96.8, sms: 98.1, data: 92.7, tests: 318 },
  { name: 'Glo Mobile',   voice: 88.4, sms: 91.2, data: 85.6, tests: 215 },
  { name: 'MTN Ghana',    voice: 97.1, sms: 96.4, data: 93.8, tests: 187 },
  { name: 'Safaricom',    voice: 99.0, sms: 98.7, data: 96.2, tests: 245 },
]

const PASS_RATE_WEEKLY = [
  { day: 'Mon', rate: 97.2 }, { day: 'Tue', rate: 98.1 },
  { day: 'Wed', rate: 95.8 }, { day: 'Thu', rate: 98.6 },
  { day: 'Fri', rate: 96.4 }, { day: 'Sat', rate: 94.2 },
  { day: 'Sun', rate: 99.0 },
]

const PIE_DATA = [
  { name: 'Voice', value: 42, color: '#1b619f' },
  { name: 'SMS',   value: 33, color: '#c88d5e' },
  { name: 'Data',  value: 25, color: '#22c55e' },
]

export default function Analytics() {
  const { can } = useAuth()
  const [period, setPeriod] = useState('24h')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-slate-900 text-xl">Analytics & Reports</h2>
          <p className="text-sm text-slate-500 mt-0.5">Network KPI trends, operator comparison, test distribution</p>
        </div>
        <div className="flex gap-3">
          <div className="flex rounded-lg border border-slate-200 overflow-hidden bg-white">
            {['24h','7d','30d'].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className="px-4 py-2 text-sm font-semibold transition-colors"
                style={{ background: period === p ? '#1b619f' : 'transparent', color: period === p ? 'white' : '#64748b' }}>
                {p}
              </button>
            ))}
          </div>
          {can('export') && (
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">
              <Download size={14} /> Export PDF
            </button>
          )}
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Avg Voice Success', value: '96.8%', color: '#1b619f', change: '+0.4%' },
          { label: 'Avg SMS Success',   value: '97.1%', color: '#c88d5e', change: '+0.2%' },
          { label: 'Avg Data Success',  value: '92.5%', color: '#22c55e', change: '-0.8%' },
          { label: 'Total Tests Run',   value: '1,385', color: '#8b5cf6', change: '+12%'  },
        ].map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, ease: [0.22,1,0.36,1] }}
            className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <div className="font-display font-extrabold text-2xl mb-1" style={{ color: k.color }}>{k.value}</div>
            <div className="text-xs font-semibold text-slate-500 mb-1">{k.label}</div>
            <div className="text-[11px] font-semibold" style={{ color: k.change.startsWith('+') ? '#16a34a' : '#dc2626' }}>
              {k.change} vs last period
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trend chart */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
        <h3 className="font-display font-bold text-slate-900 text-base mb-5">24h Performance Trend</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={PERFORMANCE_TREND} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} interval={5} />
            <YAxis domain={[80, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} unit="%" />
            <Tooltip
              contentStyle={{ background: '#020818', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: 'rgba(255,255,255,0.6)' }} itemStyle={{ color: '#fff' }}
              formatter={v => [`${v.toFixed(1)}%`]}
            />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="voice" stroke="#1b619f" strokeWidth={2} dot={false} name="Voice" />
            <Line type="monotone" dataKey="sms"   stroke="#c88d5e" strokeWidth={2} dot={false} name="SMS" />
            <Line type="monotone" dataKey="data"  stroke="#22c55e" strokeWidth={2} dot={false} name="Data" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Weekly pass rate */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <h3 className="font-display font-bold text-slate-900 text-base mb-5">Weekly Pass Rate</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={PASS_RATE_WEEKLY} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis domain={[85, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} unit="%" />
              <Tooltip formatter={v => [`${v.toFixed(1)}%`]}
                contentStyle={{ background: '#020818', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                itemStyle={{ color: '#fff' }} />
              <Bar dataKey="rate" name="Pass Rate" radius={[4, 4, 0, 0]}>
                {PASS_RATE_WEEKLY.map((e, i) => (
                  <Cell key={i} fill={e.rate >= 97 ? '#1b619f' : e.rate >= 95 ? '#4da6e0' : '#c88d5e'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Test distribution */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <h3 className="font-display font-bold text-slate-900 text-base mb-5">Test Distribution</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={48} outerRadius={72}
                paddingAngle={3} dataKey="value">
                {PIE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={v => [`${v}%`]}
                contentStyle={{ background: '#020818', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                itemStyle={{ color: '#fff' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {PIE_DATA.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                  <span className="font-semibold text-slate-700">{d.name}</span>
                </div>
                <span className="font-mono-data font-bold text-slate-500">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Operator comparison */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-display font-bold text-slate-900 text-base">Operator KPI Comparison</h3>
        </div>
        <table className="w-full text-sm">
          <thead style={{ background: '#f8fafc' }}>
            <tr>
              {['Operator','Voice Success','SMS Success','Data Success','Tests Run'].map(h => (
                <th key={h} className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {OPERATOR_DATA.map((op, i) => (
              <motion.tr key={op.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3 font-semibold text-slate-800 text-sm">{op.name}</td>
                {[['voice', '#1b619f'], ['sms', '#c88d5e'], ['data', '#22c55e']].map(([k, col]) => (
                  <td key={k} className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-data text-sm font-bold"
                        style={{ color: op[k] >= 95 ? '#16a34a' : op[k] >= 88 ? '#d97706' : '#dc2626' }}>
                        {op[k]}%
                      </span>
                      <div className="flex-1 h-1.5 rounded-full bg-slate-100 max-w-16 overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${op[k]}%`, background: col }} />
                      </div>
                    </div>
                  </td>
                ))}
                <td className="px-5 py-3 font-mono-data text-xs text-slate-500">{op.tests.toLocaleString()}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
