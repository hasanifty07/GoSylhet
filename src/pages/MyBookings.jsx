import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { taka } from '../lib/utils'
import StatusBadge from '../components/StatusBadge'

export default function MyBookings() {
  const { user } = useAuth()
  const qc = useQueryClient()
  const { data = [], isLoading, error } = useQuery({
    queryKey: ['my-bookings', user.id],
    queryFn: async () => {
      const { data, error } = await supabase.from('bookings').select('*, vehicles(id,name,image_url)').eq('customer_id', user.id).order('created_at', { ascending: false })
      if (error) throw error
      return data
    },
    refetchInterval: 15000, // show the provider's answer without reloading
  })
  const cancel = useMutation({
    mutationFn: async (id) => { const { error } = await supabase.from('bookings').update({ status: 'cancelled' }).eq('id', id); if (error) throw error },
    onSuccess: () => ['my-bookings', 'busy'].forEach((k) => qc.invalidateQueries({ queryKey: [k] })),
  })

  return (
    <>
      <h1 className="mb-5 text-2xl font-extrabold">My bookings</h1>
      {isLoading && <p>Loading…</p>}
      {(error || cancel.error) && <p role="alert" className="mb-3 text-red-700">{(error || cancel.error).message}</p>}
      {!isLoading && !error && data.length === 0 && <p className="rounded-xl bg-white p-6 text-center">No bookings yet. <Link to="/vehicles" className="font-semibold text-surma">Browse vehicles</Link></p>}
      <ul className="space-y-3">
        {data.map((b) => (
          <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 ring-1 ring-tea-100">
            <div>
              <Link to={`/vehicles/${b.vehicles?.id}`} className="font-bold hover:underline">{b.vehicles?.name}</Link>
              <p className="text-sm text-tea-700">{b.start_date} to {b.end_date} · Pickup: {b.pickup_location}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-extrabold">{taka(b.total_cost)}</span>
              <StatusBadge s={b.status} />
              {['pending', 'confirmed'].includes(b.status) && <button className="btn-ghost" onClick={() => cancel.mutate(b.id)}>Cancel</button>}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
