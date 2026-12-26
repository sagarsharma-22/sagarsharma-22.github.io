import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PhoneRender from '../components/PhoneRender'
import { products } from '../data/products'

export default function NotFound() {
  return (
    <div className="page-enter flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#090B12] px-5 pt-[74px] text-center text-white">
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#246BFD]/15 blur-[120px]" />
      <div className="relative">
        <PhoneRender render={products[2].render} view="front" size="sm" />
      </div>
      <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.28em] text-[#7FA8FF]">Error 404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Page not found.</h1>
      <p className="mt-3 max-w-md text-sm text-white/55">
        The page you're looking for has drifted beyond limits. Let's get you back to the SAGAR collection.
      </p>
      <Link to="/" className="btn-primary mt-8">Back to Home <ArrowRight size={16} /></Link>
    </div>
  )
}
