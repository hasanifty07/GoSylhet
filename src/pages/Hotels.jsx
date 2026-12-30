import { useState } from 'react'
import { HOTELS } from '../data/hotels'

const TYPES = ['All', ...new Set(HOTELS.map((h) => h.type))]

export default function Hotels() {
  const [type, setType] = useState('All')
  const shown = HOTELS.filter((h) => type === 'All' || h.type === type)

  return (
    <>
      <section className="mb-6 rounded-3xl bg-tea-700 p-8 text-white">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Hotels and resorts in Sylhet</h1>
        <p className="mt-2 text-white/80">Call the hotel directly to book a room. Photos are samples only.</p>
      </section>

      <div className="mb-6 flex flex-wrap gap-2">
        {TYPES.map((t) => (
          <button key={t} onClick={() => setType(t)} aria-pressed={type === t} className={type === t ? 'btn' : 'btn-ghost'}>{t}</button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {shown.map((h) => (
          <article key={h.id} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-tea-100">
            <img src={h.image} alt="Sample hotel" onError={(e) => { e.target.onerror = null; e.target.src = h.fallback }} className="aspect-[16/9] w-full object-cover" />
            <div className="space-y-2 p-4">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-bold leading-tight">{h.name}</h2>
                <span className="shrink-0 rounded-full bg-tea-50 px-2 py-0.5 text-xs font-semibold text-tea-700">{h.type}</span>
              </div>
              <p className="text-sm text-tea-700">{h.address}</p>
              <p className="text-sm">{h.details}</p>
              <p className="text-sm font-semibold">
                Booking: <a className="text-surma hover:underline" href={`tel:${h.phone.replace(/[^+\d]/g, '')}`}>{h.phone}</a>
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
