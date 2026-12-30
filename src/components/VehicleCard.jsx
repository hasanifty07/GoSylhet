import { Link } from 'react-router-dom'
import { taka } from '../lib/utils'

export default function VehicleCard({ v }) {
  return (
    <Link to={`/vehicles/${v.id}`} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-tea-100 transition hover:ring-tea-500">
      <div className="aspect-[16/10] bg-tea-100">
        {v.image_url
          ? <img src={v.image_url} alt={v.name} className="h-full w-full object-cover" loading="lazy" />
          : <div className="flex h-full items-center justify-center text-tea-500">No photo</div>}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold leading-tight">{v.name}</h3>
          <span className="rounded-full bg-tea-50 px-2 py-0.5 text-xs font-semibold text-tea-700">{v.type}</span>
        </div>
        <p className="mt-1 text-sm text-tea-700">{v.seats} seats · {v.transmission} · {v.fuel}</p>
        <p className="mt-3 text-lg font-extrabold">{taka(v.price_per_day)}<span className="text-sm font-normal text-tea-700"> / day</span></p>
      </div>
    </Link>
  )
}
