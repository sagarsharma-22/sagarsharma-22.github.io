import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { allProducts } from '../data/products'
import { useStore } from '../context/StoreContext'

export default function Wishlist() {
  const { wishlist } = useStore()
  const saved = allProducts.filter((p) => wishlist.includes(p.id))

  return (
    <div className="page-enter bg-[#F4F5F8] pb-24 pt-[74px] text-[#090B12]">
      <div className="bg-[#090B12] px-5 py-14 text-white sm:px-8">
        <div className="mx-auto max-w-[1320px]">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7FA8FF]">SAGAR / Saved</div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Your Wishlist</h1>
          <p className="mt-3 text-sm text-white/60">{saved.length} saved item{saved.length === 1 ? '' : 's'}</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pt-10 sm:px-8">
        {saved.length === 0 ? (
          <div className="rounded-[28px] border border-[#E2E5EC] bg-white py-20 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#8055FF]/10 text-[#8055FF]">
              <Heart size={28} />
            </div>
            <h2 className="mt-5 font-display text-xl font-semibold">Nothing saved yet</h2>
            <p className="mt-2 text-sm text-[#6A7183]">Tap the heart on any device to keep it close.</p>
            <Link to="/smartphones" className="btn-dark mt-6">Explore Smartphones</Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {saved.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  )
}
