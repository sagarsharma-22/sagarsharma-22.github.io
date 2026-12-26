import { Link } from 'react-router-dom'
import { ArrowRight, Check, Plus, ShoppingBag, X } from 'lucide-react'
import PhoneRender from '../components/PhoneRender'
import Reveal from '../components/Reveal'
import { compareKeys, formatINR, products } from '../data/products'
import { useStore } from '../context/StoreContext'

export default function Compare() {
  const { compareIds, toggleCompare, addToCart } = useStore()
  const selected = compareIds.map((id) => products.find((p) => p.id === id)).filter(Boolean)

  const available = products.filter((p) => !compareIds.includes(p.id))

  return (
    <div className="page-enter bg-[#F4F5F8] pb-24 pt-[74px] text-[#090B12]">
      {/* Header */}
      <div className="relative overflow-hidden bg-[#090B12] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#246BFD]/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[#8055FF]/15 blur-[100px]" />
        <div className="relative mx-auto max-w-[1320px]">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7FA8FF]">SAGAR / Compare</div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Choose with <span className="gradient-text">clarity.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/60">
            Compare up to four SAGAR smartphones across display, silicon, optics, endurance and price — side by side.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pt-10 sm:px-8">
        {/* Model selector */}
        <Reveal className="flex flex-wrap items-center gap-2.5">
          <span className="mr-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A91A0]">
            Select models ({selected.length}/4)
          </span>
          {available.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => toggleCompare(p.id)}
              disabled={selected.length >= 4}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8DCE6] bg-white px-4 py-2 text-xs font-semibold text-[#4A5264] transition-colors hover:border-[#246BFD] hover:text-[#246BFD] disabled:opacity-40"
            >
              <Plus size={13} /> {p.name}
            </button>
          ))}
        </Reveal>

        {/* Comparison table */}
        <Reveal delay={80} className="mt-8 overflow-x-auto rounded-[28px] border border-[#E2E5EC] bg-white shadow-[0_16px_44px_-28px_rgba(9,11,18,.28)]">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E8EBF1]">
                <th className="sticky left-0 z-10 w-[19%] bg-white p-5 align-bottom font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A91A0]">
                  Specifications
                </th>
                {selected.map((p) => (
                  <th key={p.id} className="min-w-[210px] p-5 align-top">
                    <div className="relative rounded-2xl border border-[#E8EBF1] bg-[#F9FAFC] p-4">
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        aria-label={`Remove ${p.name} from comparison`}
                        className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white text-[#8A91A0] shadow-xs hover:text-[#090B12]"
                      >
                        <X size={14} />
                      </button>
                      <div className="flex h-28 items-center justify-center">
                        <PhoneRender render={p.render} view="duo" size="sm" />
                      </div>
                      <Link to={`/smartphones/${p.id}`} className="mt-2 block font-display text-base font-semibold hover:text-[#246BFD]">
                        {p.name}
                      </Link>
                      <div className="mt-1 font-display text-lg font-bold">{formatINR(p.basePrice)}</div>
                      <button
                        type="button"
                        onClick={() => addToCart(p.id, 0, 0)}
                        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#090B12] py-2 text-xs font-semibold text-white hover:bg-[#246BFD]"
                      >
                        <ShoppingBag size={13} /> Add to Cart
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareKeys.map((row, i) => (
                <tr key={row.key} className={i % 2 ? 'bg-[#F9FAFC]' : ''}>
                  <td className="sticky left-0 z-10 bg-inherit px-5 py-5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#8A91A0]">
                    {row.label}
                  </td>
                  {selected.map((p) => (
                    <td key={p.id} className="px-5 py-5 text-sm leading-relaxed text-[#252D3F]">
                      {row.key === 'price' ? (
                        <span className="font-display text-base font-semibold">{formatINR(p.basePrice)}</span>
                      ) : row.key === 'ram' ? (
                        p.specs.ram
                      ) : row.key === 'storage' ? (
                        p.specs.storage
                      ) : (
                        p.specs[row.key]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="sticky left-0 z-10 bg-white px-5 py-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8A91A0]">Highlights</td>
                {selected.map((p) => (
                  <td key={p.id} className="px-5 py-5">
                    <ul className="space-y-2">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-[#4A5264]">
                          <Check size={14} className="mt-0.5 shrink-0 text-[#246BFD]" /> {h}
                        </li>
                      ))}
                    </ul>
                    <Link to={`/smartphones/${p.id}`} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#246BFD] hover:underline">
                      View Details <ArrowRight size={13} />
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </Reveal>

        {selected.length === 0 && (
          <div className="mt-8 rounded-3xl border border-[#E2E5EC] bg-white py-16 text-center">
            <h2 className="font-display text-xl font-semibold">No models selected</h2>
            <p className="mt-2 text-sm text-[#6A7183]">Add a smartphone above to start comparing.</p>
          </div>
        )}
      </div>
    </div>
  )
}
