import React, { useEffect, useMemo, useState } from 'react'
import { Autocomplete, Box, Button, Grid, Paper, TextField, Typography } from '@mui/material'
import axios from 'axios'

export default function PurchasesFormPage() {
  const [companies, setCompanies] = useState([])
  const [meds, setMeds] = useState([])
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10))
  const [company, setCompany] = useState(null)
  const [items, setItems] = useState([{ medicine: null, quantity: 1, price_per_unit: 0 }])
  const [saving, setSaving] = useState(false)

  useEffect(() => { axios.get('/api/companies').then(({ data }) => setCompanies(data)) }, [])
  useEffect(() => { axios.get('/api/medicines').then(({ data }) => setMeds(data)) }, [])

  const total = useMemo(() => items.reduce((s, it) => s + (Number(it.quantity)||0) * (Number(it.price_per_unit)||0), 0), [items])

  const submit = async () => {
    setSaving(true)
    try {
      const payload = {
        company_id: company?.company_id,
        date,
        items: items.filter(i => i.medicine).map(i => ({ medicine_id: i.medicine.medicine_id, quantity: Number(i.quantity), price_per_unit: Number(i.price_per_unit) }))
      }
      await axios.post('/api/purchases', payload)
      setItems([{ medicine: null, quantity: 1, price_per_unit: 0 }])
    } finally { setSaving(false) }
  }

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" gutterBottom>New Purchase</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}><TextField fullWidth type="date" label="Date" InputLabelProps={{ shrink: true }} value={date} onChange={e=>setDate(e.target.value)} /></Grid>
        <Grid item xs={12} md={8}>
          <Autocomplete options={companies} getOptionLabel={(o)=>o.name} value={company} onChange={(e,v)=>setCompany(v)} renderInput={(p)=><TextField {...p} label="Company" />} />
        </Grid>
        <Grid item xs={12}>
          {items.map((it, idx)=> (
            <Box key={idx} sx={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr auto', gap:1, mb:1 }}>
              <Autocomplete options={meds} getOptionLabel={(o)=>o.name} value={it.medicine} onChange={(e,v)=> setItems(items.map((x,i)=> i===idx?{...x, medicine:v, price_per_unit:v?.unit_price||0}:x))} renderInput={(p)=><TextField {...p} label="Medicine" />} />
              <TextField type="number" label="Qty" value={it.quantity} onChange={e=> setItems(items.map((x,i)=> i===idx?{...x, quantity:e.target.value}:x))} />
              <TextField type="number" label="Unit Price" value={it.price_per_unit} onChange={e=> setItems(items.map((x,i)=> i===idx?{...x, price_per_unit:e.target.value}:x))} />
              <Button color="error" onClick={()=> setItems(items.filter((_,i)=> i!==idx))}>Remove</Button>
            </Box>
          ))}
          <Button onClick={()=> setItems([...items, { medicine:null, quantity:1, price_per_unit:0 }])}>Add Item</Button>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h6">Total: {total.toFixed(2)}</Typography>
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" onClick={submit} disabled={saving || !company || items.length===0}>Create Purchase</Button>
        </Grid>
      </Grid>
    </Paper>
  )
}


