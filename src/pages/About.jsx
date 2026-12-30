const TEAM = [['Ifty', 'Backend (Supabase)'], ['Sumi', 'Design and authentication'], ['Anik', 'Frontend and functionality'], ['Shahriar', 'Provider dashboard']]

export default function About() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-tea-700 p-8 text-white">
        <h1 className="text-3xl font-extrabold">About us</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/90">GoSylhet helps people plan a trip around Sylhet. You can rent a vehicle, find a place to stay and discover where to go, all in one website.</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 ring-1 ring-tea-100"><h2 className="text-xl font-extrabold">Our goal</h2><p className="mt-2 text-sm">To make travel in Sylhet simple, with clear prices and useful information.</p></div>
        <div className="rounded-2xl bg-white p-6 ring-1 ring-tea-100"><h2 className="text-xl font-extrabold">For providers</h2><p className="mt-2 text-sm">Vehicle owners can list their vehicles and manage booking requests from one dashboard.</p></div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-extrabold">Our team</h2>
        {/* <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map(([name, role]) => (
            <div key={name} className="rounded-2xl bg-white p-5 text-center ring-1 ring-tea-100">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-tea-700 text-2xl font-extrabold text-white">{name[0]}</div>
              <h3 className="mt-3 font-bold">{name}</h3>
              <p className="text-sm text-tea-700">{role}</p>
            </div>
          ))}
        </div> */}
      </section>
    </div>
  )
}
