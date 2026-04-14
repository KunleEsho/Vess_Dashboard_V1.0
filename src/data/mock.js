// ── Mock data for all dashboard pages ──────────────────────────────

export const DEVICES = [
  { id: 'DEV-001', name: 'Lagos-Central-01',   location: 'Lagos, Nigeria',        status: 'online',  battery: 87, network: '4G', operator: 'MTN Nigeria',   signal: -68, lastSeen: 'Just now',   tests24h: 42 },
  { id: 'DEV-002', name: 'Abuja-Central-01',   location: 'Abuja, Nigeria',        status: 'online',  battery: 92, network: '5G', operator: 'Airtel Nigeria', signal: -55, lastSeen: 'Just now',   tests24h: 38 },
  { id: 'DEV-003', name: 'Port-Harcourt-02',   location: 'Port Harcourt, Nigeria',status: 'offline', battery: 45, network: '--', operator: 'Glo Mobile',     signal: null,lastSeen: '12h ago',    tests24h: 0  },
  { id: 'DEV-004', name: 'Kano-01',            location: 'Kano, Nigeria',         status: 'warning', battery: 12, network: '3G', operator: 'MTN Nigeria',   signal: -89, lastSeen: '4m ago',     tests24h: 18 },
  { id: 'DEV-005', name: 'Ibadan-01',          location: 'Ibadan, Nigeria',       status: 'online',  battery: 78, network: '4G', operator: 'Airtel Nigeria', signal: -72, lastSeen: '1m ago',     tests24h: 31 },
  { id: 'DEV-006', name: 'Enugu-01',           location: 'Enugu, Nigeria',        status: 'online',  battery: 65, network: '4G', operator: 'Glo Mobile',     signal: -74, lastSeen: '2m ago',     tests24h: 27 },
  { id: 'DEV-007', name: 'Accra-Central-01',   location: 'Accra, Ghana',          status: 'online',  battery: 91, network: '5G', operator: 'MTN Ghana',      signal: -61, lastSeen: 'Just now',   tests24h: 45 },
  { id: 'DEV-008', name: 'Nairobi-CBD-01',     location: 'Nairobi, Kenya',        status: 'online',  battery: 84, network: '4G', operator: 'Safaricom',      signal: -66, lastSeen: 'Just now',   tests24h: 40 },
]

export const TESTS = [
  { id: 'TST-0847', name: 'Lagos→Abuja Voice',      type: 'Voice', source: 'Lagos-Central-01', dest: '+234-801-234-5678', status: 'running',   schedule: 'Every 1h',  lastRun: '2m ago',    successRate: 98.5 },
  { id: 'TST-0312', name: 'Port SMS Delivery',      type: 'SMS',   source: 'Port-Harcourt-02', dest: '+234-803-456-7890', status: 'scheduled', schedule: 'Every 30m', lastRun: '14m ago',   successRate: 95.2 },
  { id: 'TST-0194', name: 'Kano Data Speed',        type: 'Data',  source: 'Kano-01',          dest: 'speedtest.net',     status: 'running',   schedule: 'Every 2h',  lastRun: '5m ago',    successRate: 88.4 },
  { id: 'TST-0846', name: 'Abuja SMS Latency',      type: 'SMS',   source: 'Abuja-Central-01', dest: '+234-802-345-6789', status: 'completed', schedule: 'Every 1h',  lastRun: '1h ago',    successRate: 99.1 },
  { id: 'TST-0311', name: 'Ibadan→Lagos Voice',     type: 'Voice', source: 'Ibadan-01',        dest: '+234-801-987-6543', status: 'failed',    schedule: 'Every 2h',  lastRun: '22m ago',   successRate: 76.3 },
  { id: 'TST-0215', name: 'Accra Data Throughput',  type: 'Data',  source: 'Accra-Central-01', dest: 'api.vess.network',  status: 'running',   schedule: 'Every 30m', lastRun: '3m ago',    successRate: 97.8 },
  { id: 'TST-0190', name: 'Nairobi Voice Quality',  type: 'Voice', source: 'Nairobi-CBD-01',   dest: '+254-720-123-456',  status: 'completed', schedule: 'Every 4h',  lastRun: '45m ago',   successRate: 94.6 },
]

export const ALERTS = [
  { id: 'ALT-001', severity: 'critical', title: 'Device Offline',       message: 'DEV-003 Port-Harcourt-02 has been offline for 12 hours.',    time: '2m ago',  device: 'DEV-003', ack: false },
  { id: 'ALT-002', severity: 'warning',  title: 'Low Battery',          message: 'DEV-004 Kano-01 battery at 12%. Device may go offline soon.',  time: '15m ago', device: 'DEV-004', ack: false },
  { id: 'ALT-003', severity: 'warning',  title: 'High Failure Rate',    message: 'TST-0311 Ibadan→Lagos Voice success rate dropped to 76.3%.',   time: '22m ago', device: 'DEV-005', ack: false },
  { id: 'ALT-004', severity: 'info',     title: 'Test Completed',       message: 'TST-0846 Abuja SMS Latency completed with 99.1% success rate.', time: '1h ago',  device: 'DEV-002', ack: true  },
  { id: 'ALT-005', severity: 'info',     title: 'Firmware Update',      message: 'Firmware v2.4.1 available for 3 devices.',                      time: '2h ago',  device: null,      ack: true  },
  { id: 'ALT-006', severity: 'critical', title: 'Signal Degradation',   message: 'DEV-004 Kano-01 signal strength critically low at -89 dBm.',    time: '4m ago',  device: 'DEV-004', ack: false },
]

export const PERFORMANCE_TREND = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  voice: 94 + Math.sin(i * 0.4) * 4 + (Math.random() - 0.5) * 2,
  sms:   96 + Math.sin(i * 0.3) * 3 + (Math.random() - 0.5) * 1.5,
  data:  91 + Math.sin(i * 0.5) * 5 + (Math.random() - 0.5) * 3,
}))

export const KPI_SUMMARY = {
  activeTests:   42,
  onlineDevices: 6,
  totalDevices:  8,
  successRate:   96.4,
  failedToday:   3,
  alertsOpen:    4,
}

export const RUNNING_TESTS = [
  { id: 'TST-0847', name: 'Lagos→Abuja Voice', progress: 80, elapsed: 48, total: 60, signal: -68, network: '4G', status: 'ok' },
  { id: 'TST-0194', name: 'Kano Data Speed',   progress: 30, elapsed: 15, total: 50, signal: -89, network: '3G', status: 'warn' },
  { id: 'TST-0215', name: 'Accra Throughput',  progress: 95, elapsed: 28, total: 30, signal: -61, network: '5G', status: 'ok' },
]
