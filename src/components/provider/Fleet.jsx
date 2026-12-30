import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../../lib/supabase'
import { taka, VEHICLE_TYPES } from '../../lib/utils'

const EMPTY = { name: '', brand: '', type: 'Car', seats: 4, transmission: 'Manual', fuel: 'Octane', price_per_day: '', location: 'Sylhet', description: '', image_url: '', available: true }

// Sensible starting values for each type; the provider can change them
const TYPE_DEFAULTS = {
  Car: { seats: 4, fuel: 'Octane' },
  Microbus: { seats: 11, fuel: 'Diesel' },
  SUV: { seats: 7, fuel: 'Octane' },
  Bike: { seats: 2, fuel: 'Petrol' },
  Bus: { seats: 30, fuel: 'Diesel' },
  CNG: { seats: 3, fuel: 'CNG' },
}

export default function Fleet({ vehicles, userId }) {
  const qc = useQueryClient()
  const [form, setForm] = useState(null) // null = closed
  const [err, setErr] = useState('')
  const refresh = () => ['my-vehicles', 'vehicles', 'vehicle', 'provider-bookings'].forEach((k) => qc.invalidateQueries({ queryKey: [k] }))

  const save = useMutation({
    mutationFn: async (f) => {
      const row = { ...f, seats: Number(f.seats), price_per_day: Number(f.price_per_day) }
      const { error } = f.id ? await supabase.from('vehicles').update(row).eq('id', f.id) : await supabase.from('vehicles').insert({ ...row, provider_id: userId })
      if (error) throw error
    },
    onSuccess: () => { refresh(); setForm(null) },
    onError: (e) => setErr(e.message),
  })
  const del = useMutation({
    mutationFn: async (id) => { const { error } = await supabase.from('vehicles').delete().eq('id', id); if (error) throw error },
    onSuccess: refresh,
    onError: (e) => setErr(e.message),
  })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  // New vehicles pick up the type's defaults; edits keep their saved values
  const setType = (e) => setForm({ ...form, type: e.target.value, ...(form.id ? {} : TYPE_DEFAULTS[e.target.value]) })

  return (
    <>
      <button className="btn mb-4" onClick={() => { setErr(''); setForm(EMPTY) }}>Add vehicle</button>
      {err && !form && <p role="alert" className="mb-3 text-sm text-red-700">{err}</p>}
          {form && (
            <form onSubmit={(e) => { e.preventDefault(); setErr(''); save.mutate(form) }} className="mb-6 grid gap-3 rounded-2xl bg-white p-5 ring-1 ring-tea-100 sm:grid-cols-2">
              <div><label className="label">Name</label><input className="input" required value={form.name} onChange={set('name')} placeholder="Toyota Noah 2018" /></div>
              <div><label className="label">Brand</label><input className="input" value={form.brand || ''} onChange={set('brand')} /></div>
              <div><label className="label">Type</label><select className="input" value={form.type} onChange={setType}>{VEHICLE_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
              <div><label className="label">Seats</label><input className="input" type="number" min="1" required value={form.seats} onChange={set('seats')} /></div>
              <div><label className="label">Gearbox</label><select className="input" value={form.transmission} onChange={set('transmission')}><option>Manual</option><option>Auto</option></select></div>
              <div><label className="label">Fuel</label><select className="input" value={form.fuel} onChange={set('fuel')}><option>Octane</option><option>Petrol</option><option>Diesel</option><option>CNG</option><option>Hybrid</option></select></div>
              <div><label className="label">Price per day (৳)</label><input className="input" type="number" min="1" required value={form.price_per_day} onChange={set('price_per_day')} /></div>
              <div><label className="label">Location</label><input className="input" value={form.location || ''} onChange={set('location')} /></div>
              <div className="sm:col-span-2"><label className="label">Image URL</label><input className="input" type="url" value={form.image_url || ''} onChange={set('image_url')} placeholder="https://…" /></div>
              <div className="sm:col-span-2"><label className="label">Description</label><textarea className="input" rows="3" value={form.description || ''} onChange={set('description')} /></div>
              <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={form.available} onChange={set('available')} /> Available for rent</label>
              {err && <p className="text-sm text-red-700 sm:col-span-2">{err}</p>}
              <div className="flex gap-2 sm:col-span-2"><button className="btn" disabled={save.isPending}>Save vehicle</button><button type="button" className="btn-ghost" onClick={() => setForm(null)}>Cancel</button></div>
            </form>
          )}
      {vehicles.length === 0 && <p className="rounded-2xl bg-white p-8 text-center">You haven’t listed a vehicle yet.</p>}
      {vehicles.length > 0 && (
        <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-tea-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-tea-50"><tr>{['Vehicle', 'Type', 'Seats', 'Price/day', 'Status', ''].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.id} className="border-t border-tea-100">
                  <td className="p-3 font-bold">{v.name}</td><td className="p-3">{v.type}</td><td className="p-3">{v.seats}</td>
                  <td className="p-3">{taka(v.price_per_day)}</td><td className="p-3">{v.available ? 'Listed' : 'Hidden'}</td>
                  <td className="whitespace-nowrap p-3 text-right">
                    <button className="font-semibold text-surma" onClick={() => { setErr(''); setForm(v); window.scrollTo(0, 0) }}>Edit</button>
                    <button className="ml-4 font-semibold text-red-700" onClick={() => window.confirm(`Delete ${v.name}? Its bookings will be deleted too.`) && del.mutate(v.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
