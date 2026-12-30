import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { VEHICLE_TYPES } from '../lib/utils'
import VehicleCard from '../components/VehicleCard'

export default function Catalog() {
  const [f, setF] = useState({ q: '', type: '', seats: '', maxPrice: '', transmission: '', sort: 'new' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const { data = [], isLoading, error } = useQuery({
    queryKey: ['vehicles', f],
    queryFn: async () => {
      let q = supabase.from('vehicles').select('*').eq('available', true)
      // Commas and brackets would break the filter syntax, so remove them
      const s = f.q.replace(/[,()"\\]/g, ' ').trim()
      if (s) q = q.or(`name.ilike.%${s}%,brand.ilike.%${s}%,location.ilike.%${s}%`)
      if (f.type) q = q.eq('type', f.type)
      if (f.seats) q = q.gte('seats', Number(f.seats))
      if (f.maxPrice) q = q.lte('price_per_day', Number(f.maxPrice))
      if (f.transmission) q = q.eq('transmission', f.transmission)
      q = f.sort === 'low' ? q.order('price_per_day') : f.sort === 'high' ? q.order('price_per_day', { ascending: false }) : q.order('created_at', { ascending: false })
      const { data, error } = await q
      if (error) throw error
      return data
    },
  })

  return (
    <>
      <section className="mb-8 rounded-3xl bg-tea-700 p-8 text-white">
        <h1 className="max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">Cars, microbuses and bikes for the road to Jaflong, Ratargul and the tea gardens.</h1>
        <input className="input mt-5 max-w-lg text-tea-900" placeholder="Search by name, brand or area" value={f.q} onChange={set('q')} aria-label="Search vehicles" />
      </section>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        <select className="input" value={f.type} onChange={set('type')} aria-label="Type"><option value="">All types</option>{VEHICLE_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        <select className="input" value={f.seats} onChange={set('seats')} aria-label="Seats"><option value="">Any seats</option>{[2, 4, 7, 12].map((s) => <option key={s} value={s}>{s}+ seats</option>)}</select>
        <select className="input" value={f.transmission} onChange={set('transmission')} aria-label="Transmission"><option value="">Any gearbox</option><option>Manual</option><option>Auto</option></select>
        <input className="input" type="number" min="0" placeholder="Max ৳/day" value={f.maxPrice} onChange={set('maxPrice')} />
        <select className="input" value={f.sort} onChange={set('sort')} aria-label="Sort"><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
      </div>

      {isLoading && <p>Loading vehicles…</p>}
      {error && <p className="text-red-700">Could not load vehicles: {error.message}</p>}
      {!isLoading && !error && data.length === 0 && <p className="rounded-xl bg-white p-6 text-center">No vehicles match these filters. Try removing one.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.map((v) => <VehicleCard key={v.id} v={v} />)}</div>
    </>
  )
}
