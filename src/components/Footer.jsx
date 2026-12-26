import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'
import Brand from './Brand'
import { api } from '../services/api'
import { useStore } from '../context/StoreContext'

const YEAR = new Date().getFullYear()

const socialIcons = {
  Instagram: (
    <path d="M7.5 2.5h9a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5Zm0 2.2a2.8 2.8 0 0 0-2.8 2.8v9a2.8 2.8 0 0 0 2.8 2.8h9a2.8 2.8 0 0 0 2.8-2.8v-9a2.8 2.8 0 0 0-2.8-2.8h-9Zm4.5 3.3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2.2a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6Zm5.4-2.6a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
  ),
  'X / Twitter': (
    <path d="M17.6 3H21l-7.4 8.5L22 21h-6.8l-5.3-7-6.1 7H1l7.9-9.1L1.5 3h7l4.8 6.3L17.6 3Zm-1.2 16.1h1.9L7.3 4.8H5.3l11.1 14.3Z" />
  ),
  YouTube: (
    <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10 15.3V8.7l5.6 3.3-5.6 3.3Z" />
  ),
  LinkedIn: (
    <path d="M5.4 8.9H2.5V21h2.9V8.9ZM3.9 3.5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM21.5 14c0-3.3-1.8-5.4-4.5-5.4-2 0-3 1.1-3.5 1.9V8.9h-2.9V21h2.9v-6.6c0-1.7.8-2.8 2.3-2.8 1.4 0 2.1 1 2.1 2.8V21h2.9V14Z" />
  ),
}

const columns = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About SAGAR', to: '/about' },
      { label: 'Compare Phones', to: '/compare' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Track Order', to: '/orders' },
    ],
  },
  {
    title: 'Smartphone Collection',
    links: [
      { label: 'SAGAR S1', to: '/smartphones/sagar-s1' },
      { label: 'SAGAR S1 Pro', to: '/smartphones/sagar-s1-pro' },
      { label: 'SAGAR Ultra', to: '/smartphones/sagar-ultra' },
      { label: 'SAGAR Neo', to: '/smartphones/sagar-neo' },
      { label: 'Accessories', to: '/accessories' },
    ],
  },
  {
    title: 'Customer Support',
    links: [
      { label: 'Help Centre', to: '/contact' },
      { label: 'Order Status', to: '/orders' },
      { label: 'Shipping & Delivery', to: '/contact' },
      { label: 'Warranty & Care', to: '/about' },
      { label: 'My Account', to: '/login' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/legal/privacy' },
      { label: 'Terms and Conditions', to: '/legal/terms' },
      { label: 'Return Policy', to: '/legal/terms#returns' },
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')
  const { toast } = useStore()

  const subscribe = async (e) => {
    e.preventDefault()
    if (!email.includes('@')) return setStatus('Please enter a valid email address.')
    await api.subscribeNewsletter(email)
    setStatus('Subscribed. Welcome to the SAGAR inner circle.')
    setEmail('')
    toast('Subscribed to SAGAR updates')
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#0B0F19]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#246BFD]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-[#8055FF]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1320px] px-5 pb-10 pt-16 sm:px-8 lg:pt-20">
        <div className="grid gap-12 border-b border-white/8 pb-14 lg:grid-cols-[1.35fr_2.6fr]">
          {/* Brand + newsletter */}
          <div>
            <Brand />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              SAGAR designs technology that feels effortless — powerful devices, considered details, and an experience built around you.
            </p>
            <div className="mt-7">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
                Stay in the loop
              </p>
              <form onSubmit={subscribe} className="mt-3 flex max-w-sm items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] p-1.5 focus-within:border-[#246BFD]">
                <Mail size={16} className="ml-3 shrink-0 text-white/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setStatus('') }}
                  placeholder="Your email address"
                  aria-label="Email for newsletter"
                  className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none"
                />
                <button type="submit" className="btn-primary !rounded-full !px-4 !py-2.5 !text-xs">
                  Join <ArrowRight size={14} />
                </button>
              </form>
              {status && <p className="mt-2 text-xs text-[#7FA8FF]">{status}</p>}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="text-[13px] text-white/50 transition-colors hover:text-[#7FA8FF]">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-8 sm:flex-row">
          <div>
            <p className="font-display text-sm font-medium tracking-wide text-white/85">
              Sagar – Innovation Beyond Limits.
            </p>
            <p className="mt-1 text-xs text-white/35">© {YEAR} SAGAR Technologies. All rights reserved. Made for India.</p>
          </div>
          <div className="flex items-center gap-2.5">
            {Object.entries(socialIcons).map(([label, path]) => (
              <a
                key={label}
                href="#social"
                onClick={(e) => e.preventDefault()}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/55 transition-all hover:border-[#246BFD]/50 hover:bg-[#246BFD]/15 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">{path}</svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
