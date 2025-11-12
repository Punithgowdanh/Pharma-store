import React, { useState } from 'react'
import { Avatar, Box, Button, Container, TextField, Typography, Paper, CircularProgress, MenuItem } from '@mui/material'
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function SignupPage() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', contact_info: '', password: '', role: 'sales' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Signup failed')
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      await login(form.contact_info, form.password) // ensure axios header set
      nav('/')
    } catch (err) {
      setError(err.message || 'Network error - is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container component="main" maxWidth="xs" sx={{ display: 'flex', minHeight: '100vh', alignItems: 'center' }}>
      <Paper elevation={3} sx={{ p: 4, width: '100%' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
            <PersonAddAltIcon />
          </Avatar>
          <Typography component="h1" variant="h5">Create account</Typography>
          <Box component="form" onSubmit={onSubmit} sx={{ mt: 1, width: '100%' }}>
            <TextField margin="normal" required fullWidth label="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} autoFocus />
            <TextField margin="normal" required fullWidth label="Email / Contact" value={form.contact_info} onChange={e => setForm({ ...form, contact_info: e.target.value })} />
            <TextField margin="normal" required fullWidth label="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            <TextField select margin="normal" fullWidth label="Role" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
              <MenuItem value="sales">Sales</MenuItem>
              <MenuItem value="manager">Manager</MenuItem>
              <MenuItem value="distribution">Distribution</MenuItem>
            </TextField>
            {error && <Typography color="error" variant="body2">{error}</Typography>}
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }} disabled={loading}>
              {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Sign Up'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  )
}


