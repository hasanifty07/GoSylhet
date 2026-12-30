import { Link } from 'react-router-dom'
import Slider from '../components/Slider'
import Photo from '../components/Photo'
import { PLACES } from '../data/places'

const SERVICES = [
  ['Vehicles', 'Cars, microbuses, bikes and more, with the price shown before you book.', '/vehicles'],
  ['Hotels', 'Compare places to stay and call them directly.', '/hotels'],
  ['Explore Sylhet', 'Learn about the city and pick where to go next.', '/sylhet'],
]

export default function Home() {
  return (
    <div className="space-y-12">
      <Slider slides={PLACES.slice(0, 5)} />

      <section className="grid gap-4 sm:grid-cols-3">
        {SERVICES.map(([title, text, to]) => (
          <Link key={to} to={to} className="rounded-2xl bg-white p-6 ring-1 ring-tea-100 hover:ring-tea-500">
            <h2 className="text-xl font-extrabold">{title}</h2>
            <p className="mt-2 text-sm text-tea-700">{text}</p>
          </Link>
        ))}
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className="text-2xl font-extrabold">Popular places</h2>
          <Link to="/sylhet" className="text-sm font-semibold text-surma">See all places</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {PLACES.slice(0, 3).map((p) => (
            <Link key={p.name} to="/sylhet" className="overflow-hidden rounded-2xl bg-white ring-1 ring-tea-100">
              <Photo src={p.image} alt={p.name} className="aspect-[4/3]" />
              <p className="p-4 font-bold">{p.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-tea-700 p-8 text-white">
        <h2 className="text-2xl font-extrabold">About GoSylhet</h2>
        <p className="mt-2 max-w-2xl text-white/85">We are a student team making it easier to travel around Sylhet.</p>
        <Link to="/about" className="mt-4 inline-block rounded-lg bg-sun px-4 py-2 font-bold text-tea-900">About us</Link>
      </section>
    </div>
  )
}
