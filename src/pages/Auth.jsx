import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'

export default function Auth({ mode }) {
  const isReg = mode === 'register'
  const { signIn, signUp } = useAuth()
  const nav = useNavigate()
  const from = useLocation().state?.from || '/'
  const [f, setF] = useState({ full_name: '', phone: '', email: '', password: '', role: 'customer' })
  const [err, setErr] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)
  const [goal, setGoal] = useState('rent') // login only: 'rent' or 'manage'
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setErr(''); setInfo(''); setBusy(true)
    const { data, error } = isReg
      ? await signUp(f.email, f.password, { full_name: f.full_name, phone: f.phone, role: f.role })
      : await signIn(f.email, f.password)
    setBusy(false)
    if (error) return setErr(error.message)
    if (isReg && !data.session) return setInfo('Account created. Check your email to confirm, then log in.')
    // Choosing "manage" opens the dashboard; only provider accounts have one
    let to = from
    if (!isReg && goal === 'manage') {
      const { data: p } = await supabase.from('profiles').select('role').eq('id', data.user.id).single()
      if (p?.role === 'provider' || p?.role === 'admin') to = '/provider'
    }
    nav(to, { replace: true })
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-extrabold">{isReg ? 'Create your account' : 'Welcome back'}</h1>
      {isReg && (
        <>
          <div><label className="label">Full name</label><input className="input" required value={f.full_name} onChange={set('full_name')} /></div>
          <div><label className="label">Phone</label><input className="input" required type="tel" placeholder="01XXXXXXXXX" value={f.phone} onChange={set('phone')} /></div>
          <div>
            <label className="label">I want to</label>
            <select className="input" value={f.role} onChange={set('role')}>
              <option value="customer">Rent vehicles</option>
              <option value="provider">List my vehicles</option>
            </select>
          </div>
        </>
      )}
      {!isReg && (
        <div>
          <label className="label" htmlFor="goal">I want to</label>
          <select id="goal" className="input" value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option value="rent">Rent a vehicle</option>
            <option value="manage">Manage my vehicles (providers)</option>
          </select>
        </div>
      )}
      <div><label className="label">Email</label><input className="input" required type="email" value={f.email} onChange={set('email')} /></div>
      <div><label className="label">Password</label><input className="input" required minLength={6} type="password" value={f.password} onChange={set('password')} /></div>
      {err && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700" role="alert">{err}</p>}
      {info && <p className="rounded-lg bg-tea-50 p-2 text-sm text-tea-700">{info}</p>}
      <button className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : isReg ? 'Create account' : 'Log in'}</button>
      <p className="text-center text-sm">
        {isReg ? <>Already registered? <Link className="font-semibold text-surma" to="/login">Log in</Link></>
               : <>New here? <Link className="font-semibold text-surma" to="/register">Create an account</Link></>}
      </p>
    </form>
  )
}
