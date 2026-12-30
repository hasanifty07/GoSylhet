import { Routes, Route, Navigate, Outlet, Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Catalog from './pages/Catalog'
import VehicleDetails from './pages/VehicleDetails'
import Auth from './pages/Auth'
import MyBookings from './pages/MyBookings'
import Provider from './pages/Provider'
import Hotels from './pages/Hotels'
import Home from './pages/Home'
import Sylhet from './pages/Sylhet'
import About from './pages/About'

function Guard({ roles }) {
  const { user, profile, loading } = useAuth()
  const loc = useLocation()
  if (loading) return <p className="p-10 text-center">Loading…</p>
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />
  if (roles && profile?.id !== user.id) return <p className="p-10 text-center">Loading…</p>
  if (roles && !roles.includes(profile.role)) return <Navigate to="/" replace />
  return <Outlet />
}

function Layout() {
  const { user, profile, signOut } = useAuth()
  const nav = useNavigate()
  const link = ({ isActive }) => `text-sm font-semibold ${isActive ? 'text-sun' : 'text-white/90 hover:text-white'}`
  return (
    <>
      <header className="bg-tea-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="text-xl font-extrabold tracking-tight text-white">Go<span className="text-sun">Sylhet</span></Link>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <NavLink to="/" end className={link}>Home</NavLink>
            <NavLink to="/vehicles" className={link}>Vehicles</NavLink>
            <NavLink to="/hotels" className={link}>Hotels</NavLink>
            <NavLink to="/sylhet" className={link}>Explore Sylhet</NavLink>
            <NavLink to="/about" className={link}>About us</NavLink>
            {user && <NavLink to="/bookings" className={link}>My bookings</NavLink>}
            {profile?.role === 'provider' && <NavLink to="/provider" className={link}>Provider</NavLink>}
            {user ? (
              <button className="text-sm font-semibold text-white/90 hover:text-white" onClick={async () => { await signOut(); nav('/') }}>Log out</button>
            ) : (
              <>
                <NavLink to="/login" className={link}>Log in</NavLink>
                <Link to="/register" className="rounded-lg bg-sun px-3 py-1.5 text-sm font-bold text-tea-900">Sign up</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8"><Outlet /></main>
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="vehicles" element={<Catalog />} />
        <Route path="sylhet" element={<Sylhet />} />
        <Route path="about" element={<About />} />
        <Route path="vehicles/:id" element={<VehicleDetails />} />
        <Route path="hotels" element={<Hotels />} />
        <Route path="login" element={<Auth mode="login" />} />
        <Route path="register" element={<Auth mode="register" />} />
        <Route element={<Guard />}><Route path="bookings" element={<MyBookings />} /></Route>
        <Route element={<Guard roles={['provider', 'admin']} />}><Route path="provider" element={<Provider />} /></Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    </Routes>
  )
}
