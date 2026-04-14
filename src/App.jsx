import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import DashboardLayout from './layouts/DashboardLayout'

const Login    = lazy(() => import('./pages/Login'))
const Overview = lazy(() => import('./pages/Overview'))
const Devices  = lazy(() => import('./pages/Devices'))
const Tests    = lazy(() => import('./pages/Tests'))
const Monitoring = lazy(() => import('./pages/Monitoring'))
const Analytics  = lazy(() => import('./pages/Analytics'))
const Alerts     = lazy(() => import('./pages/Alerts'))
const Settings   = lazy(() => import('./pages/Settings'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#020818]">
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        border: '3px solid rgba(27,97,159,0.2)',
        borderTopColor: '#1b619f',
        animation: 'spin 0.7s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

function AppRoutes() {
  const { user } = useAuth()
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<Overview />} />
          <Route path="devices" element={<Devices />} />
          <Route path="tests" element={<Tests />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  )
}
