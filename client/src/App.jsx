import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import InventoryPage from './pages/InventoryPage.jsx'
import SalesFormPage from './pages/SalesFormPage.jsx'
import PurchasesFormPage from './pages/PurchasesFormPage.jsx'
import MainLayout from './components/layout/MainLayout.jsx'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'

const theme = createTheme({ palette: { mode: 'light' } })

function Protected({ children, roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/"
            element={
              <Protected>
                <MainLayout />
              </Protected>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="inventory" element={<InventoryPage />} />
            <Route path="sales/new" element={<SalesFormPage />} />
            <Route path="purchases/new" element={<PurchasesFormPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  )
}


