import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpDown, Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { products } from '../data/products'

const sorts = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

const priceRanges = [
  { value: 'all', label: 'All Prices', test: () => true },
  { value: 'under-30', label: 'Under ₹30,000', test: (p) => p.basePrice < 30000 },
  { value: '30-55', label: '₹30,000 – ₹55,000', test: (p) => p.basePrice >= 30000 && p.basePrice <= 55000 },
  { value: 'above-55', label: 'Above ₹55,000', test: (p) => p.basePrice > 55000 },
]

export default function Smartphones() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [sort, setSort] = useState('featured')
  const [price, setPrice] = useState('all')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [ram, setRam] = useState('all')

  const filtered = useMemo(() => {
    const range = priceRanges.find((r) => r.value === price) || priceRanges[0]
    let list = products.filter((p) => range.test(p))
    if (ram !== 'all') list = list.filter((p) => p.variants.some((v) => v.ram === ram))
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter((p) => [p.name, p.tagline, p.description, p.shortDescription, ...p.highlights].join(' ').toLowerCase().includes(q))
    }
    if (sort === 'price-low') list = [...list].sort((a, b) => a.basePrice - b.basePrice)
    if (sort === 'price-high') list = [...list].sort((a, b) => b.basePrice - a.basePrice)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [query, sort, price, ram])

  const clear = () => { setQuery(''); setSort('featured'); setPrice('all'); setRam('all'); setParams({}) }

  return (
    <div className="page-enter bg-[#F4F5F8] pb-24 pt-[74px] text-[#090B12]">
      {/* Header */}
      <div className="relative overflow-hidden bg-[#090B12] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#246BFD]/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#8055FF]/15 blur-[100px]" />
        <div className="relative mx-auto max-w-[1320px]">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7FA8FF]">SAGAR / Smartphones</div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            The SAGAR <span className="gradient-text">Lineup.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/60">
            From the accessible Neo to the uncompromising Ultra — find the phone engineered around your ambitions.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pt-8 sm:px-8">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E5EC] bg-white p-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-xl bg-[#F4F5F8] px-3.5">
            <Search size={17} className="text-[#8A91A0]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by model, camera, display..."
              aria-label="Filter smartphones"
              className="w-full bg-transparent py-3 text-sm text-[#090B12] placeholder:text-[#8A91A0] focus:outline-none"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="text-[#8A91A0] hover:text-[#090B12]">
                <X size={15} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                filtersOpen || price !== 'all' || ram !== 'all'
                  ? 'border-[#246BFD] bg-[#246BFD]/8 text-[#246BFD]'
                  : 'border-[#E2E5EC] text-[#4A5264] hover:border-[#090B12]'
              }`}
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <div className="flex items-center gap-2 rounded-xl border border-[#E2E5EC] px-3.5">
              <ArrowUpDown size={15} className="text-[#8A91A0]" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="bg-transparent py-3 text-sm font-medium text-[#090B12] focus:outline-none"
              >
                {sorts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Expandable filters */}
        {filtersOpen && (
          <div className="mt-3 grid gap-6 rounded-2xl border border-[#E2E5EC] bg-white p-6 sm:grid-cols-2 animate-hero-enter">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A91A0]">Price Range</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {priceRanges.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setPrice(r.value)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      price === r.value ? 'border-[#090B12] bg-[#090B12] text-white' : 'border-[#E2E5EC] text-[#4A5264] hover:border-[#090B12]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A91A0]">RAM Configuration</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['all', '6 GB', '8 GB', '12 GB', '16 GB'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRam(r)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      ram === r ? 'border-[#246BFD] bg-[#246BFD] text-white' : 'border-[#E2E5EC] text-[#4A5264] hover:border-[#246BFD]'
                    }`}
                  >
                    {r === 'all' ? 'Any RAM' : r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-[#6A7183]">
            Showing <span className="font-semibold text-[#090B12]">{filtered.length}</span> smartphone{filtered.length === 1 ? '' : 's'}
          </p>
          {(query || price !== 'all' || ram !== 'all' || sort !== 'featured') && (
            <button type="button" onClick={clear} className="text-xs font-semibold text-[#246BFD] hover:underline">
              Reset filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#E2E5EC] bg-white py-20 text-center">
            <h2 className="font-display text-2xl font-semibold">No smartphones found</h2>
            <p className="mt-2 text-sm text-[#6A7183]">Try adjusting your filters or search term.</p>
            <button type="button" onClick={clear} className="btn-dark mt-6">Show all models</button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {filtered.map((product, i) => (
              <Reveal key={product.id} delay={i * 60} className="h-full">
                <ProductCard product={product} index={i} />
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-16 rounded-[28px] border border-[#E2E5EC] bg-white p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-semibold">Not sure which SAGAR is right for you?</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[#6A7183]">
            Compare displays, processors, cameras and battery life side by side to make the confident choice.
          </p>
          <Link to="/compare" className="btn-dark mt-6">Compare Smartphones</Link>
        </div>
      </div>
    </div>
  )
}
