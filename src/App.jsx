import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import DashboardPage from './pages/Dashboard/DashboardPage'
import Login from './pages/Login/Login'
import ReferralDetails from './pages/ReferralDetails/ReferralDetails'
import NotFound from './pages/NotFound/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/referral/:id" element={<ProtectedRoute><ReferralDetails /></ProtectedRoute>} />
        <Route path="/dashboard/referrals" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
