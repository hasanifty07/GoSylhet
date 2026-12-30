import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../../lib/supabase'
import { taka, rentalDays } from '../../lib/utils'
import StatusBadge from '../StatusBadge'

const FILTERS = ['all', 'pending', 'confirmed', 'completed', 'cancelled', 'rejected']

// Exact pin if the customer dropped one, otherwise the typed address
const place = (b) => b.pickup_lat != null && b.pickup_lng != null
  ? `${b.pickup_lat},${b.pickup_lng}`
  : `${b.pickup_location || ''}, Sylhet, Bangladesh`

export default function BookingInbox({ bookings }) {
  const qc = useQueryClient()
  const [filter, setFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(null)
  const [err, setErr] = useState('')

  const shown = bookings.filter((b) => filter === 'all' || b.status === filter)
  const b = shown.find((x) => x.id === selectedId) || shown[0]

  const change = useMutation({
    mutationFn: async ({ id, status }) => {
      const table = supabase.from('bookings')
      // status "delete" removes the row; .select() tells us whether anything really changed
      const { data, error } = await (status === 'delete' ? table.delete() : table.update({ status })).eq('id', id).select('id')
      if (error) throw error
      if (!data.length) throw new Error('Nothing changed. Check that supabase/fix.sql has been run.')
    },
    onMutate: () => setErr(''),
    onSuccess: () => ['provider-bookings', 'my-bookings', 'busy'].forEach((k) => qc.invalidateQueries({ queryKey: [k] })),
    onError: (e) => setErr(e.message),
  })

  const remove = () => window.confirm('Delete this booking permanently? The customer will no longer see it.') && change.mutate({ id: b.id, status: 'delete' })

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => { setFilter(f); setErr('') }} aria-pressed={filter === f}
            className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${filter === f ? 'bg-tea-900 text-white' : 'bg-white ring-1 ring-tea-100'}`}>
            {f} ({bookings.filter((x) => f === 'all' || x.status === f).length})
          </button>
        ))}
      </div>
      {err && <p role="alert" className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}

      {!b ? <p className="rounded-2xl bg-white p-8 text-center">No bookings here yet.</p> : (
        <div className="grid gap-4 lg:grid-cols-5">
          <ul className="max-h-[38rem] space-y-2 overflow-y-auto lg:col-span-2">
            {shown.map((x) => (
              <li key={x.id}>
                <button onClick={() => { setSelectedId(x.id); setErr('') }}
                  className={`w-full rounded-xl border-l-4 bg-white p-3 text-left ${x.id === b.id ? 'border-sun ring-2 ring-sun' : 'border-tea-500 ring-1 ring-tea-100'}`}>
                  <span className="flex items-center justify-between gap-2"><b>{x.profiles?.full_name || 'Customer'}</b><StatusBadge s={x.status} /></span>
                  <span className="block text-sm">{x.vehicles?.name} · {x.start_date}</span>
                  <span className="block truncate text-sm text-tea-700">From: {x.pickup_location || 'Not given'}</span>
                </button>
              </li>
            ))}
          </ul>

          <article className="overflow-hidden rounded-2xl bg-white ring-1 ring-tea-100 lg:col-span-3">
            <iframe key={b.id} title="Pickup location map" className="h-64 w-full border-0" loading="lazy"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(place(b))}&z=15&output=embed`} />
            <div className="space-y-4 p-5">
              <div>
                <p className="text-sm text-tea-700">Booking from {b.pickup_lat == null && '(typed address, no map pin)'}</p>
                <p className="text-xl font-extrabold">{b.pickup_location || 'Not given'}</p>
                <a className="text-sm font-semibold text-surma hover:underline" target="_blank" rel="noreferrer"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place(b))}`}>Open in Google Maps</a>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                {[['Customer', b.profiles?.full_name || 'Unknown'],
                  ['Phone', b.profiles?.phone ? <a className="text-surma" href={`tel:${b.profiles.phone}`}>{b.profiles.phone}</a> : 'Not given'],
                  ['Vehicle', b.vehicles?.name],
                  ['Dates', `${b.start_date} to ${b.end_date} (${rentalDays(b.start_date, b.end_date)} days)`],
                  ['Total', taka(b.total_cost)],
                  ['Requested on', new Date(b.created_at).toLocaleDateString('en-GB')],
                ].map(([k, v]) => <div key={k} className="rounded-lg bg-mist p-3"><dt className="text-tea-700">{k}</dt><dd className="font-bold">{v}</dd></div>)}
              </dl>
              <div className="flex flex-wrap gap-2">
                {b.status === 'pending' && <>
                  <button className="btn" disabled={change.isPending} onClick={() => change.mutate({ id: b.id, status: 'confirmed' })}>Confirm booking</button>
                  <button className="btn-ghost" disabled={change.isPending} onClick={() => change.mutate({ id: b.id, status: 'rejected' })}>Reject</button>
                </>}
                {b.status === 'confirmed' && <button className="btn" disabled={change.isPending} onClick={() => change.mutate({ id: b.id, status: 'completed' })}>Mark completed</button>}
                <button className="btn-ghost text-red-700" disabled={change.isPending} onClick={remove}>Delete</button>
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  )
}
