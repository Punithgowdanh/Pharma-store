import React, { useEffect, useState } from 'react'
import { Card, CardContent, Grid, Typography, CircularProgress, Paper } from '@mui/material'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

function StatCard({ title, value }) {
  return (
    <Card>
      <CardContent>
        <Typography color="text.secondary" gutterBottom>{title}</Typography>
        <Typography variant="h4">{value}</Typography>
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ totalSales: 0, lowStock: 0, expiringSoon: 0, salesSeries: [] })

  useEffect(() => {
    let ignore = false
    axios.get('/api/reports/stats').then(({ data }) => { if (!ignore) setStats(data) }).finally(() => setLoading(false))
    return () => { ignore = true }
  }, [])

  if (loading) return <CircularProgress />

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={4}><StatCard title="Total Sales (30d)" value={stats.totalSales} /></Grid>
      <Grid item xs={12} md={4}><StatCard title="Low Stock Items" value={stats.lowStock} /></Grid>
      <Grid item xs={12} md={4}><StatCard title="Expiring Soon" value={stats.expiringSoon} /></Grid>
      <Grid item xs={12}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Sales (last 30 days)</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.salesSeries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" stroke="#1976d2" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
    </Grid>
  )
}


