import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ChevronRight,
  Heart,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Zap,
} from 'lucide-react'
import PhoneRender from '../components/PhoneRender'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import Stars from '../components/Stars'
import { formatINR, getProduct, products } from '../data/products'
import { sampleReviewsByProduct } from '../data/content'
import { useStore } from '../context/StoreContext'
import NotFound from './NotFound'

const views = [
  { key: 'duo', label: 'Studio Duo' },
  { key: 'front', label: 'Front' },
  { key: 'back', label: 'Back' },
]

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProduct(id)
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, compareIds } = useStore()
  const [view, setView] = useState('duo')
  const [colorIdx, setColorIdx] = useState(0)
  const [variantIdx, setVariantIdx] = useState(0)
  const [pincode, setPincode] = useState('')
  const [deliveryMsg, setDeliveryMsg] = useState('')

  const variant = product?.variants[variantIdx] || product?.variants[0]
  const color = product?.colors?.[colorIdx]
  const discount = variant ? Math.round(((variant.mrp - variant.price) / variant.mrp) * 100) : 0
  const discountAmount = variant ? variant.mrp - variant.price : 0
  const reviews = sampleReviewsByProduct[id] || sampleReviewsByProduct['sagar-s1']

  const related = useMemo(
    () => products.filter((p) => p.id !== id).slice(0, 3),
    [id],
  )

  if (!product) return <NotFound />

  const renderWithColor = { ...product.render, body: color?.body || product.render.body }

  const buyNow = () => {
    addToCart(product.id, variantIdx, colorIdx, 1, false)
    navigate('/checkout')
  }

  const checkPincode = (e) => {
    e.preventDefault()
    if (/^\d{6}$/.test(pincode)) {
      setDeliveryMsg(`Delivering to ${pincode} · Free insured delivery in 2–4 business days`)
    } else {
      setDeliveryMsg('Please enter a valid 6-digit Indian pincode')
    }
  }

  return (
    <div className="page-enter bg-[#F4F5F8] pb-24 pt-[74px] text-[#090B12]">
      {/* Breadcrumb */}
      <div className="border-b border-[#E2E5EC] bg-white">
        <div className="mx-auto flex max-w-[1320px] items-center gap-2 px-5 py-4 text-xs text-[#8A91A0] sm:px-8">
          <Link to="/" className="hover:text-[#246BFD]">Home</Link>
          <ChevronRight size={13} />
          <Link to="/smartphones" className="hover:text-[#246BFD]">Smartphones</Link>
          <ChevronRight size={13} />
          <span className="font-medium text-[#090B12]">{product.name}</span>
        </div>
      </div>

      {/* Main product area */}
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 pt-10 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pt-14">
        {/* Gallery */}
        <div>
          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[32px] border border-[#E2E5EC] bg-white sm:min-h-[560px]">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{ background: `radial-gradient(circle at 50% 52%, ${product.render.accent}16, transparent 65%)` }}
            />
            <span className="absolute left-6 top-6 rounded-full bg-[#090B12] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
              {product.badge}
            </span>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full border transition-colors ${
                isWishlisted(product.id)
                  ? 'border-[#246BFD] bg-[#246BFD] text-white'
                  : 'border-[#E2E5EC] bg-white text-[#090B12] hover:border-[#090B12]'
              }`}
            >
              <Heart size={19} className={isWishlisted(product.id) ? 'fill-current' : ''} />
            </button>

            <div key={view} className="animate-hero-enter">
              <PhoneRender render={renderWithColor} view={view} size="xl" interactive />
            </div>
          </div>

          {/* Angle thumbnails */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {views.map((v) => (
              <button
                key={v.key}
                type="button"
                onClick={() => setView(v.key)}
                className={`flex h-28 items-center justify-center overflow-hidden rounded-2xl border-2 bg-white transition-all ${
                  view === v.key ? 'border-[#246BFD] shadow-[0_8px_24px_-12px_rgba(36,107,253,.5)]' : 'border-[#E2E5EC] hover:border-[#B7C1D6]'
                }`}
              >
                <PhoneRender render={renderWithColor} view={v.key} size="xs" />
                <span className="absolute bottom-2 font-mono text-[9px] uppercase tracking-wider text-[#8A91A0] sm:static sm:ml-2 sm:text-[10px]">
                  {v.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:sticky lg:top-[100px] lg:self-start">
          <div className="flex items-center gap-3">
            <Stars rating={product.rating} size={15} showValue count={product.reviewCount} />
            <span className="text-xs text-[#8A91A0]">Sample rating</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-2 text-lg text-[#6A7183]">{product.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#4A5264]">{product.description}</p>

          {/* Price */}
          <div className="mt-7 rounded-2xl border border-[#E2E5EC] bg-white p-5">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-bold tracking-tight">{formatINR(variant.price)}</span>
              <span className="text-base text-[#9AA1B1] line-through">{formatINR(variant.mrp)}</span>
              <span className="rounded-full bg-[#63E0A8]/15 px-3 py-1 text-xs font-bold text-[#12885A]">
                {discount}% OFF · Save {formatINR(discountAmount)}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#6A7183]">Inclusive of all taxes · EMI from {formatINR(Math.round(variant.price / 12))}/month</p>
          </div>

          {/* Color */}
          <div className="mt-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6A7183]">Finish</span>
              <span className="text-sm font-semibold">{color?.name}</span>
            </div>
            <div className="mt-3 flex gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColorIdx(i)}
                  title={c.name}
                  aria-label={`Select ${c.name}`}
                  aria-pressed={colorIdx === i}
                  className={`grid h-11 w-11 place-items-center rounded-full border-2 transition-all ${
                    colorIdx === i ? 'border-[#246BFD] scale-110' : 'border-transparent hover:border-[#B7C1D6]'
                  }`}
                >
                  <span className="h-8 w-8 rounded-full border border-black/10 shadow-inner" style={{ background: c.body || c.hex }} />
                </button>
              ))}
            </div>
          </div>

          {/* RAM / Storage */}
          <div className="mt-7">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6A7183]">RAM &amp; Storage</span>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {product.variants.map((v, i) => (
                <button
                  key={`${v.ram}-${v.storage}`}
                  type="button"
                  onClick={() => setVariantIdx(i)}
                  className={`flex items-center justify-between rounded-2xl border-2 px-4 py-3.5 text-left transition-all ${
                    variantIdx === i
                      ? 'border-[#246BFD] bg-[#246BFD]/5'
                      : 'border-[#E2E5EC] bg-white hover:border-[#B7C1D6]'
                  }`}
                >
                  <div>
                    <div className="font-display text-sm font-semibold">{v.ram ? `${v.ram} + ${v.storage}` : 'Standard Edition'}</div>
                    <div className="text-xs text-[#8A91A0]">{formatINR(v.price)}</div>
                  </div>
                  {variantIdx === i && <Check size={17} className="text-[#246BFD]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => addToCart(product.id, variantIdx, colorIdx)} className="btn-primary flex-1 !py-4">
              <ShoppingBag size={18} /> Add to Cart
            </button>
            <button type="button" onClick={buyNow} className="btn-dark flex-1 !py-4">
              Buy Now <ArrowRight size={17} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#246BFD] hover:underline"
          >
            <Scale size={15} />
            {compareIds.includes(product.id) ? 'Added to comparison' : 'Add to comparison'}
          </button>

          {/* Assurance */}
          <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-[#E2E5EC] bg-white p-5 sm:grid-cols-3">
            {[
              { Icon: Truck, title: 'Free Delivery', sub: 'Insured, pan-India' },
              { Icon: ShieldCheck, title: '1-Year Warranty', sub: '7 yrs software care' },
              { Icon: Zap, title: 'SAGAR Care', sub: '420+ service centres' },
            ].map(({ Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-2.5">
                <Icon size={18} className="shrink-0 text-[#246BFD]" strokeWidth={1.8} />
                <div>
                  <div className="text-xs font-semibold">{title}</div>
                  <div className="text-[11px] text-[#8A91A0]">{sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Pincode */}
          <form onSubmit={checkPincode} className="mt-4">
            <label htmlFor="pincode" className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A91A0]">Check delivery availability</label>
            <div className="mt-2 flex gap-2">
              <input
                id="pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter 6-digit pincode"
                inputMode="numeric"
                className="flex-1 rounded-xl border border-[#E2E5EC] bg-white px-4 py-2.5 text-sm focus:border-[#246BFD] focus:outline-none"
              />
              <button type="submit" className="rounded-xl border border-[#090B12] px-4 py-2.5 text-xs font-semibold hover:bg-[#090B12] hover:text-white">
                Check
              </button>
            </div>
            {deliveryMsg && <p className="mt-2 text-xs font-medium text-[#12885A]">{deliveryMsg}</p>}
          </form>
        </div>
      </div>

      {/* Specifications */}
      <div className="mx-auto mt-20 max-w-[1320px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[30px] border border-[#E2E5EC] bg-white p-7 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E8EBF1] pb-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#246BFD]">Technical Details</p>
                <h2 className="mt-2 font-display text-3xl font-semibold">Full Specifications</h2>
              </div>
              <span className="text-xs text-[#8A91A0]">{product.name} · {color?.name}</span>
            </div>
            <div className="mt-4 grid gap-x-12 md:grid-cols-2">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex flex-col gap-1 border-b border-[#F0F2F6] py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A91A0]">{key}</span>
                  <span className="text-sm font-medium text-[#1C2231] sm:text-right">{value}</span>
                </div>
              ))}
            </div>
            {product.boxContents && (
              <div className="mt-8 rounded-2xl bg-[#F4F5F8] p-6">
                <h3 className="font-display text-base font-semibold">In the Box</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.boxContents.map((item) => (
                    <span key={item} className="rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#4A5264] shadow-xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {/* Customer reviews */}
      <div className="mx-auto mt-12 max-w-[1320px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[30px] border border-[#E2E5EC] bg-white p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#246BFD]">Feedback</p>
                <h2 className="mt-2 font-display text-3xl font-semibold">Customer Reviews</h2>
              </div>
              <span className="rounded-full border border-[#8055FF]/30 bg-[#8055FF]/8 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7048E8]">
                Sample Reviews · Preview
              </span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {reviews.map((r) => (
                <div key={r.author} className="rounded-2xl border border-[#E8EBF1] p-6">
                  <div className="flex items-center justify-between">
                    <Stars rating={r.rating} size={13} />
                    <span className="font-mono text-[10px] text-[#9AA1B1]">{r.date}</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6A7183]">{r.body}</p>
                  <p className="mt-4 text-xs font-semibold text-[#4A5264]">{r.author} <span className="font-normal text-[#9AA1B1]">· Unverified sample</span></p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Related */}
      <div className="mx-auto mt-20 max-w-[1320px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">You might also like</h2>
          <Link to="/smartphones" className="text-sm font-semibold text-[#246BFD] hover:underline">View all</Link>
        </div>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </div>
  )
}
