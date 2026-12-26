import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, LockKeyhole, Mail, User } from 'lucide-react'
import PhoneRender from '../components/PhoneRender'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, register } = useStore()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') await login({ email: form.email, password: form.password })
      else await register(form)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-enter grid min-h-screen bg-[#090B12] text-white lg:grid-cols-2">
      {/* Visual side */}
      <div className="relative hidden overflow-hidden border-r border-white/8 bg-[#0E1320] lg:flex lg:items-center lg:justify-center">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-45" />
        <div className="animate-aurora pointer-events-none absolute h-[500px] w-[500px] rounded-full bg-[#246BFD]/20 blur-[120px]" />
        <div className="relative flex flex-col items-center">
          <PhoneRender render={products[1].render} view="duo" size="xl" interactive />
          <div className="mt-10 max-w-sm text-center">
            <p className="font-display text-2xl font-semibold">Your SAGAR world.</p>
            <p className="mt-2 text-sm text-white/55">Track orders, save favourites and check out faster with a single account.</p>
          </div>
        </div>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center px-5 py-16 sm:px-10">
        <div className="w-full max-w-md">
          <Link to="/" className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-[#7FA8FF]">← SAGAR</Link>
          <div className="mt-10 flex rounded-full border border-white/10 bg-white/[0.04] p-1">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => { setMode(m); setError('') }}
                className={`flex-1 rounded-full py-2.5 text-xs font-semibold capitalize transition-all ${
                  mode === m ? 'bg-gradient-to-r from-[#246BFD] to-[#8055FF] text-white shadow-lg' : 'text-white/55 hover:text-white'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <h1 className="mt-9 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {mode === 'login' ? 'Welcome back.' : 'Join SAGAR.'}
          </h1>
          <p className="mt-2 text-sm text-white/55">
            {mode === 'login' ? 'Sign in to continue to your account.' : 'Create an account for faster checkout and order tracking.'}
          </p>

          {error && (
            <div className="mt-6 rounded-2xl border border-[#FF8A8A]/30 bg-[#FF8A8A]/10 px-4 py-3 text-sm text-[#FFB3B3]">
              {error}
            </div>
          )}

          <form onSubmit={submit} className="mt-8 space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="auth-name" className="text-xs font-medium text-white/65">Full name</label>
                <div className="mt-1.5 flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-4 focus-within:border-[#246BFD]">
                  <User size={17} className="text-white/40" />
                  <input id="auth-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Aarav Mehta" className="w-full bg-transparent py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none" />
                </div>
              </div>
            )}
            <div>
              <label htmlFor="auth-email" className="text-xs font-medium text-white/65">Email address</label>
              <div className="mt-1.5 flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-4 focus-within:border-[#246BFD]">
                <Mail size={17} className="text-white/40" />
                <input id="auth-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="w-full bg-transparent py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none" />
              </div>
            </div>
            <div>
              <label htmlFor="auth-password" className="text-xs font-medium text-white/65">Password</label>
              <div className="mt-1.5 flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-4 focus-within:border-[#246BFD]">
                <LockKeyhole size={17} className="text-white/40" />
                <input id="auth-password" type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters" className="w-full bg-transparent py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary mt-2 w-full !py-4 disabled:opacity-60">
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={17} />
            </button>
          </form>

          <p className="mt-7 text-center text-[11px] leading-relaxed text-white/40">
            Demo authentication stores accounts locally on this device. Connect your backend via <code className="text-white/60">VITE_API_BASE_URL</code> for production.
          </p>
        </div>
      </div>
    </div>
  )
}
