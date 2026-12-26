import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { allProducts, formatINR } from '../data/products'
import { useStore } from '../context/StoreContext'
import PhoneRender from './PhoneRender'
import AccessoryVisual from './AccessoryVisual'

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore()
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  const close = () => {
    setQuery('')
    setSearchOpen(false)
  }

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 80)
  }, [searchOpen])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allProducts.slice(0, 4)
    return allProducts.filter((p) =>
      [p.name, p.tagline, p.shortDescription, p.description, ...(p.highlights || [])]
        .join(' ')
        .toLowerCase()
        .includes(q),
    )
  }, [query])

  return (
    <div
      className={`fixed inset-0 z-[80] transition-all duration-300 ${
        searchOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!searchOpen}
    >
      <div className="absolute inset-0 bg-[#05070d]/80 backdrop-blur-md" onClick={close} />
      <div className="relative mx-auto max-w-2xl px-4 pt-[12vh]">
        <div className="glass overflow-hidden rounded-3xl shadow-2xl">
          <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
            <Search size={21} className="text-[#7FA8FF]" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SAGAR smartphones, accessories..."
              aria-label="Search products"
              className="flex-1 bg-transparent text-base text-white placeholder:text-white/35 focus:outline-none"
            />
            <button type="button" onClick={close} aria-label="Close search" className="rounded-full p-1.5 text-white/50 hover:bg-white/10 hover:text-white">
              <X size={19} />
            </button>
          </div>

          <div className="max-h-[55vh] overflow-y-auto p-3">
            <p className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              {query ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Popular searches'}
            </p>
            {results.length === 0 ? (
              <div className="px-4 py-10 text-center text-sm text-white/50">
                No products match “{query}”. Try “Ultra”, “camera” or “battery”.
              </div>
            ) : (
              results.map((product) => (
                <Link
                  key={product.id}
                  to={`/smartphones/${product.id}`}
                  onClick={close}
                  className="flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-white/8"
                >
                  <div className="flex h-16 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F4F5F8]">
                    {product.category === 'smartphone' ? (
                      <PhoneRender render={product.render} view="front" size="xs" />
                    ) : (
                      <AccessoryVisual accessory={product} className="h-12 w-12" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-semibold text-white">{product.name}</p>
                    <p className="truncate text-xs text-white/45">{product.shortDescription}</p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-white">{formatINR(product.basePrice)}</span>
                  <ArrowUpRight size={16} className="text-white/35" />
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
