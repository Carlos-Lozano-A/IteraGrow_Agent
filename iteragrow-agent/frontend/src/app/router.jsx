import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/layout/ProtectedRoute'
import ClientDetail from '../pages/ClientDetail'
import Dashboard from '../pages/Dashboard'
import Login from '../pages/Login'
import Operacion from '../pages/Operacion'
import PhaseA from '../pages/PhaseA'
import PhaseB from '../pages/PhaseB'
import Seguimiento from '../pages/Seguimiento'

function Private({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>
}

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<PhaseA />} />
        <Route path="/fase-a" element={<PhaseA />} />

        <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
        <Route path="/seguimiento" element={<Private><Seguimiento /></Private>} />
        <Route path="/clientes" element={<Private><Seguimiento /></Private>} />
        <Route path="/clientes/:clientId" element={<Private><ClientDetail /></Private>} />
        <Route path="/operacion" element={<Private><Operacion /></Private>} />
        <Route path="/fase-b" element={<Private><PhaseB /></Private>} />
      </Routes>
    </BrowserRouter>
  )
}
