import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { taka, rentalDays, today } from '../lib/utils'
import MapPicker from '../components/MapPicker'

export default function VehicleDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const nav = useNavigate()
  const qc = useQueryClient()
  const [b, setB] = useState({ start: '', end: '', pickup: '' })
  const [pin, setPin] = useState(null)
  const [msg, setMsg] = useState({ type: '', text: '' })

  const { data: v, isLoading } = useQuery({
    queryKey: ['vehicle', id],
    queryFn: async () => (await supabase.from('vehicles').select('*').eq('id', id).single()).data,
  })
  const { data: busy = [] } = useQuery({
    queryKey: ['busy', id],
    queryFn: async () => (await supabase.from('vehicle_busy_dates').select('start_date,end_date').eq('vehicle_id', id)).data ?? [],
  })

  const days = rentalDays(b.start, b.end)
  const total = days * (v?.price_per_day || 0)
  const clash = busy.some((r) => r.start_date <= b.end && r.end_date >= b.start && b.start && b.end)

  const book = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('bookings').insert({
        vehicle_id: id, customer_id: user.id, start_date: b.start, end_date: b.end,
        pickup_location: b.pickup, pickup_lat: pin?.lat, pickup_lng: pin?.lng, total_cost: total,
      })
      if (error) throw error
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['busy', id] }); qc.invalidateQueries({ queryKey: ['my-bookings'] }); nav('/bookings') },
    onError: (e) => setMsg({ type: 'err', text: e.message }),
  })

  if (isLoading) return <p>Loading…</p>
  if (!v) return <p>Vehicle not found.</p>
  const isOwn = user?.id === v.provider_id

  const submit = (e) => {
    e.preventDefault(); setMsg({ type: '', text: '' })
    if (!user) return nav('/login', { state: { from: `/vehicles/${id}` } })
    if (days < 1) return setMsg({ type: 'err', text: 'Return date must be on or after pickup date.' })
    if (clash) return setMsg({ type: 'err', text: 'These dates overlap an existing booking.' })
    book.mutate()
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-tea-100">
          {v.image_url && <img src={v.image_url} alt={v.name} className="h-full w-full object-cover" />}
        </div>
        <h1 className="mt-5 text-3xl font-extrabold">{v.name}</h1>
        <p className="text-tea-700">{v.brand} · {v.type} · {v.location}</p>
        <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
          {[['Seats', v.seats], ['Gearbox', v.transmission], ['Fuel', v.fuel]].map(([k, val]) => (
            <div key={k} className="rounded-xl bg-white p-3 ring-1 ring-tea-100"><dt className="text-tea-700">{k}</dt><dd className="font-bold">{val}</dd></div>
          ))}
        </dl>
        {v.description && <p className="mt-5 leading-relaxed">{v.description}</p>}
        {busy.length > 0 && (
          <div className="mt-5">
            <h2 className="font-bold">Already booked</h2>
            <ul className="mt-1 text-sm text-tea-700">{busy.map((r, i) => <li key={i}>{r.start_date} to {r.end_date}</li>)}</ul>
          </div>
        )}
      </div>

      <form onSubmit={submit} className="h-fit space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-tea-100 lg:col-span-2">
        <p className="text-2xl font-extrabold">{taka(v.price_per_day)}<span className="text-sm font-normal text-tea-700"> / day</span></p>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Pickup date</label><input className="input" type="date" min={today()} required value={b.start} onChange={(e) => setB({ ...b, start: e.target.value })} /></div>
          <div><label className="label">Return date</label><input className="input" type="date" min={b.start || today()} required value={b.end} onChange={(e) => setB({ ...b, end: e.target.value })} /></div>
        </div>
        <div><label className="label">Pickup location</label><input className="input" required placeholder="e.g. Zindabazar, Sylhet" value={b.pickup} onChange={(e) => setB({ ...b, pickup: e.target.value })} /></div>
        <div><p className="label">Drop a pin on the map (optional)</p><MapPicker value={pin} onChange={setPin} /></div>
        <div className="rounded-xl bg-tea-50 p-3 text-sm">
          <div className="flex justify-between"><span>{taka(v.price_per_day)} × {days} {days === 1 ? 'day' : 'days'}</span><span>{taka(total)}</span></div>
          <div className="mt-1 flex justify-between text-base font-extrabold"><span>Total</span><span>{taka(total)}</span></div>
        </div>
        {clash && <p className="text-sm text-red-700">These dates overlap an existing booking.</p>}
        {msg.text && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700" role="alert">{msg.text}</p>}
        <button className="btn w-full" disabled={book.isPending || !v.available || isOwn}>
          {!v.available ? 'Not available' : isOwn ? 'This is your own vehicle' : book.isPending ? 'Booking…' : 'Request booking'}
        </button>
        <p className="text-xs text-tea-700">Payment is arranged with the provider for now. Online payment comes later.</p>
      </form>
    </div>
  )
}
