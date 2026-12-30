import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from './Photo'

export default function Slider({ slides }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (n) => setI((n + slides.length) % slides.length)

  // Move to the next photo every 5 seconds; the timer restarts after each change
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setI((n) => (n + 1) % slides.length), 5000)
    return () => clearTimeout(timer)
  }, [i, paused, slides.length])

  const arrow = 'absolute top-3 grid h-10 w-10 place-items-center rounded-full bg-black/40 text-2xl text-white hover:bg-black/70'

  return (
    <section aria-label="Photos of Sylhet" className="relative h-[28rem] overflow-hidden rounded-3xl bg-tea-900 sm:h-[32rem]"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((s, n) => (
        <div key={s.name} aria-hidden={n !== i} className={`absolute inset-0 transition-opacity duration-700 ${n === i ? 'opacity-100' : 'opacity-0'}`}>
          <Photo src={s.image} alt={s.name} className="h-full w-full" />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 pb-12 text-white sm:p-10 sm:pb-14">
        <p className="text-sm font-semibold text-sun">{slides[i].name}</p>
        <h1 className="mt-1 max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">Discover Sylhet, your way</h1>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/vehicles" className="rounded-lg bg-sun px-5 py-2.5 font-bold text-tea-900">Rent a vehicle</Link>
          <Link to="/hotels" className="rounded-lg bg-white px-5 py-2.5 font-bold text-tea-900">Find a hotel</Link>
        </div>
      </div>
      <button className={`${arrow} left-3`} onClick={() => go(i - 1)} aria-label="Previous photo">‹</button>
      <button className={`${arrow} right-3`} onClick={() => go(i + 1)} aria-label="Next photo">›</button>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {slides.map((s, n) => <button key={s.name} onClick={() => go(n)} aria-label={`Show ${s.name}`} className={`h-2 rounded-full transition-all ${n === i ? 'w-7 bg-sun' : 'w-2 bg-white/70'}`} />)}
      </div>
    </section>
  )
}
