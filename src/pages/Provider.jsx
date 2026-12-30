import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { taka, today } from '../lib/utils'
import BookingInbox from '../components/provider/BookingInbox'
import Fleet from '../components/provider/Fleet'

const run = async (query) => {
  const { data, error } = await query
  if (error) throw error
  return data
}

export default function Provider() {
  const { user, profile } = useAuth()
  const [tab, setTab] = useState('bookings')

  const vehicles = useQuery({
    queryKey: ['my-vehicles', user.id],
    queryFn: () => run(supabase.from('vehicles').select('*').eq('provider_id', user.id).order('created_at', { ascending: false })),
  })
  const bookings = useQuery({
    queryKey: ['provider-bookings', user.id],
    queryFn: () => run(supabase.from('bookings').select('*, vehicles!inner(name,provider_id), profiles(full_name,phone)').eq('vehicles.provider_id', user.id).order('created_at', { ascending: false })),
    refetchInterval: 15000, 
  })

  const list = bookings.data ?? []
  const pending = list.filter((b) => b.status === 'pending').length
  const now = today()
  const stats = [
    ['New requests', pending],
    ['On rent today', list.filter((b) => b.status === 'confirmed' && b.start_date <= now && b.end_date >= now).length],
    ['My vehicles', vehicles.data?.length ?? 0],
    ['Completed value', taka(list.filter((b) => b.status === 'completed').reduce((sum, b) => sum + Number(b.total_cost), 0))],
  ]
  const error = bookings.error || vehicles.error

  return (
    <div className="grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)]">
      <aside className="h-fit rounded-2xl bg-tea-900 p-4 text-white">
        <p className="text-xs text-white/60">Provider panel</p>
        <p className="mb-4 font-extrabold">{profile?.full_name || 'Provider'}</p>
        <nav className="flex gap-2 md:flex-col">
          {[['bookings', 'Bookings'], ['vehicles', 'My vehicles']].map(([k, label]) => (
            <button key={k} onClick={() => setTab(k)} className={`flex flex-1 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${tab === k ? 'bg-sun text-tea-900' : 'bg-white/10'}`}>
              {label}{k === 'bookings' && pending > 0 && <span className="rounded-full bg-red-600 px-2 text-xs text-white">{pending}</span>}
            </button>
          ))}
        </nav>
      </aside>

      <section>
        <dl className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(([k, v]) => <div key={k} className="rounded-2xl border-t-4 border-sun bg-white p-3"><dt className="text-xs text-tea-700">{k}</dt><dd className="text-2xl font-extrabold">{v}</dd></div>)}
        </dl>
        {error && <p role="alert" className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load data: {error.message}</p>}
        {vehicles.isLoading || bookings.isLoading ? <p>Loading…</p>
          : tab === 'bookings' ? <BookingInbox bookings={list} />
          : <Fleet vehicles={vehicles.data ?? []} userId={user.id} />}
      </section>
    </div>
  )
}
