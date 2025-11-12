import React, { useEffect, useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Snackbar, Alert } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import axios from 'axios'

export default function InventoryPage() {
  const [rows, setRows] = useState([])
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [toast, setToast] = useState({ open: false, msg: '', sev: 'success' })

  const load = () => axios.get('/api/medicines').then(({ data }) => setRows(data))
  useEffect(() => { load() }, [])

  const columns = [
    { field: 'medicine_id', headerName: 'ID', width: 80 },
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'batch_no', headerName: 'Batch', width: 120 },
    { field: 'expiry_date', headerName: 'Expiry', width: 120, cellClassName: (p) => new Date(p.value) < new Date() ? 'expired' : '' },
    { field: 'quantity_in_stock', headerName: 'Qty', width: 100, cellClassName: (p) => p.value <= 10 ? 'low' : '' },
    { field: 'unit_price', headerName: 'Price', width: 120 },
  ]

  const onSave = async () => {
    const payload = editing
    if (payload.medicine_id) await axios.put(`/api/medicines/${payload.medicine_id}`, payload)
    else await axios.post('/api/medicines', payload)
    setOpen(false); setEditing(null); await load(); setToast({ open: true, msg: 'Saved', sev: 'success' })
  }

  return (
    <Box>
      <style>{`.low{background:#fff3e0}.expired{background:#ffebee}`}</style>
      <Button variant="contained" onClick={() => { setEditing({ name: '', batch_no: '', expiry_date: '', quantity_in_stock: 0, unit_price: 0 }); setOpen(true) }}>New Medicine</Button>
      <div style={{ height: 520, width: '100%', marginTop: 12 }}>
        <DataGrid rows={rows} getRowId={(r) => r.medicine_id} columns={columns} pageSizeOptions={[10, 25]} pagination disableRowSelectionOnClick onRowDoubleClick={({ row }) => { setEditing(row); setOpen(true) }} />
      </div>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>{editing?.medicine_id ? 'Edit Medicine' : 'New Medicine'}</DialogTitle>
        <DialogContent>
          <div className="form-grid">
            <input placeholder="Name" value={editing?.name || ''} onChange={e => setEditing({ ...editing, name: e.target.value })} />
            <input placeholder="Batch" value={editing?.batch_no || ''} onChange={e => setEditing({ ...editing, batch_no: e.target.value })} />
            <input type="date" placeholder="Expiry" value={editing?.expiry_date?.slice(0,10) || ''} onChange={e => setEditing({ ...editing, expiry_date: e.target.value })} />
            <input type="number" placeholder="Qty" value={editing?.quantity_in_stock || 0} onChange={e => setEditing({ ...editing, quantity_in_stock: Number(e.target.value) })} />
            <input type="number" placeholder="Price" value={editing?.unit_price || 0} onChange={e => setEditing({ ...editing, unit_price: Number(e.target.value) })} />
          </div>
          <style>{`.form-grid{display:grid;gap:12px;margin-top:12px}`}</style>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={onSave}>Save</Button>
        </DialogActions>
      </Dialog>

      <Snackbar autoHideDuration={3000} open={toast.open} onClose={() => setToast({ ...toast, open: false })}>
        <Alert severity={toast.sev}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  )
}


