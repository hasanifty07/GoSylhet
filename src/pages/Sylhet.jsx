import Photo from '../components/Photo'
import { PLACES } from '../data/places'

const FACTS = [['Location', 'North-east Bangladesh'], ['River', 'Surma'], ['Known for', 'Tea, hills and haors'], ['Best time', 'Winter for travel, monsoon for waterfalls and swamp']]

export default function Sylhet() {
  return (
    <>
      <h1 className="text-3xl font-extrabold">About Sylhet</h1>
      <p className="mt-3 max-w-3xl leading-relaxed">Sylhet is a city in north-eastern Bangladesh on the banks of the Surma river. It is known for its tea gardens, green hills, wetlands and the shrine of Hazrat Shah Jalal, which draws many visitors every year.</p>
      <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {FACTS.map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-white p-4 ring-1 ring-tea-100"><dt className="text-sm text-tea-700">{k}</dt><dd className="mt-1 font-bold">{v}</dd></div>
        ))}
      </dl>

      <h2 className="mb-4 mt-10 text-2xl font-extrabold">Tourist places</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PLACES.map((p) => (
          <article key={p.name} className="overflow-hidden rounded-2xl bg-white ring-1 ring-tea-100">
            <Photo src={p.image} alt={p.name} className="aspect-[4/3]" />
            <div className="space-y-2 p-4">
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className="text-sm font-semibold text-tea-700">{p.area}</p>
              <p className="text-sm">{p.text}</p>
              <a href={p.credit} target="_blank" rel="noreferrer" className="text-xs text-surma hover:underline">Photo credit: Wikimedia Commons</a>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
