import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart, ShoppingBag } from 'lucide-react'
import PhoneRender from './PhoneRender'
import AccessoryVisual from './AccessoryVisual'
import Stars from './Stars'
import { formatINR } from '../data/products'
import { useStore } from '../context/StoreContext'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const wishlisted = isWishlisted(product.id)
  const isPhone = product.category === 'smartphone'

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[#E2E5EC] bg-white text-[#090B12] shadow-[0_10px_34px_-22px_rgba(9,11,18,.35)] transition-all duration-500 hover:-translate-y-2 hover:border-[#246BFD]/35 hover:shadow-[0_28px_60px_-26px_rgba(36,107,253,.3)]"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {/* Top visual area */}
      <div className="relative flex h-[310px] items-center justify-center overflow-hidden bg-[#F4F5F8] sm:h-[340px]">
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle at 50% 55%, ${product.render?.accent || '#246BFD'}22, transparent 65%)` }}
        />
        <span className="absolute left-5 top-5 z-20 rounded-full bg-[#090B12] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-white">
          {product.badge}
        </span>

        <button
          type="button"
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id) }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute right-5 top-5 z-20 grid h-10 w-10 place-items-center rounded-full border transition-all duration-300 ${
            wishlisted
              ? 'border-[#246BFD]/30 bg-[#246BFD] text-white'
              : 'border-black/10 bg-white/80 text-[#090B12] hover:bg-white'
          }`}
        >
          <Heart size={17} className={wishlisted ? 'fill-current' : ''} />
        </button>

        <div className="relative z-10 transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.05]">
          {isPhone ? (
            <PhoneRender render={product.render} view="duo" size="md" />
          ) : (
            <AccessoryVisual accessory={product} className="h-[220px] w-[220px]" />
          )}
        </div>

        <Link
          to={`/smartphones/${product.id}`}
          className="absolute inset-0 z-10"
          aria-label={`View ${product.name} details`}
        />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight">{product.name}</h3>
            <p className="mt-0.5 text-sm text-[#6A7183]">{product.tagline}</p>
          </div>
          <Stars rating={product.rating} size={13} />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#4A5264]">{product.shortDescription}</p>

        {isPhone && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.highlights.slice(0, 3).map((h) => (
              <span key={h} className="rounded-lg bg-[#F4F5F8] px-2.5 py-1 text-[11px] font-medium text-[#4A5264]">
                {h}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="mb-4 flex items-baseline gap-2.5">
            <span className="font-display text-2xl font-bold tracking-tight">{formatINR(product.basePrice)}</span>
            <span className="text-sm text-[#9AA1B1] line-through">{formatINR(product.mrp)}</span>
            <span className="ml-auto text-xs font-semibold text-[#246BFD]">
              Save {formatINR(product.mrp - product.basePrice)}
            </span>
          </div>
          {isPhone && (
            <div className="mb-4 font-mono text-[11px] text-[#6A7183]">
              {product.variants.map((v) => `${v.ram}/${v.storage}`).join('  ·  ')}
            </div>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to={`/smartphones/${product.id}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D8DCE6] px-4 py-2.5 text-sm font-semibold transition-colors hover:border-[#090B12] hover:bg-[#090B12] hover:text-white"
            >
              View Details <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              onClick={() => addToCart(product.id, 0, 0)}
              className="btn-dark !rounded-full !px-3 !py-2.5 !text-sm"
            >
              <ShoppingBag size={15} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
