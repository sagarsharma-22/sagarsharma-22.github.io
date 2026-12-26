import { Star } from 'lucide-react'

export default function Stars({ rating = 5, size = 14, showValue = false, count, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`} aria-label={`${rating} out of 5 stars`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            size={size}
            className={n <= Math.round(rating) ? 'fill-[#FFB547] text-[#FFB547]' : 'text-white/20'}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {showValue && <span className="text-xs font-semibold">{rating.toFixed(1)}</span>}
      {count != null && <span className="text-xs opacity-55">({count.toLocaleString('en-IN')})</span>}
    </div>
  )
}
