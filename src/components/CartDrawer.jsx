import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatINR } from '../data/products'
import { useStore } from '../context/StoreContext'
import PhoneRender from './PhoneRender'
import AccessoryVisual from './AccessoryVisual'
import { getProduct } from '../data/products'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, cartTotal, cartSavings, updateQty, removeFromCart } = useStore()

  return (
    <div
      className={`fixed inset-0 z-[70] transition-all duration-300 ${
        cartOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!cartOpen}
    >
      <div className="absolute inset-0 bg-[#05070d]/75 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-white/10 bg-[#0E1320] shadow-2xl transition-transform duration-400 ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-[#7FA8FF]" />
            <h2 className="font-display text-lg font-semibold">Your Bag</h2>
            <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px]">{cart.length}</span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-5 grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/5">
                <ShoppingBag size={32} className="text-white/35" strokeWidth={1.4} />
              </div>
              <h3 className="font-display text-xl font-semibold">Your bag is empty</h3>
              <p className="mt-2 max-w-[260px] text-sm text-white/50">
                Explore the SAGAR collection and find the device that moves you forward.
              </p>
              <Link to="/smartphones" onClick={() => setCartOpen(false)} className="btn-primary mt-6">
                Explore Smartphones <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const product = getProduct(item.productId)
                return (
                  <div key={item.key} className="flex gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                    <div className="flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F4F5F8]">
                      {product?.category === 'smartphone' ? (
                        <PhoneRender render={product.render} view="front" size="xs" />
                      ) : product ? (
                        <AccessoryVisual accessory={product} className="h-16 w-16" />
                      ) : null}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="truncate font-display text-sm font-semibold text-white">{item.title}</p>
                          <p className="mt-0.5 text-xs text-white/50">{item.variantLabel}</p>
                          <p className="text-[11px] text-white/35">{item.colorName}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.title}`}
                          className="text-white/35 hover:text-[#FF8A8A]"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2 rounded-full border border-white/12 px-2 py-1">
                          <button type="button" onClick={() => updateQty(item.key, item.qty - 1)} aria-label="Decrease quantity" className="text-white/60 hover:text-white">
                            <Minus size={12} />
                          </button>
                          <span className="min-w-[14px] text-center font-mono text-xs">{item.qty}</span>
                          <button type="button" onClick={() => updateQty(item.key, item.qty + 1)} aria-label="Increase quantity" className="text-white/60 hover:text-white">
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="font-display text-sm font-semibold text-white">{formatINR(item.price * item.qty)}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-white/10 bg-[#151B2B]/70 px-6 py-5">
            {cartSavings > 0 && (
              <p className="mb-2 text-xs font-medium text-[#63E0A8]">You save {formatINR(cartSavings)} on this order</p>
            )}
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-white/60">Subtotal</span>
              <span className="font-display text-2xl font-bold">{formatINR(cartTotal)}</span>
            </div>
            <p className="mb-4 text-[11px] text-white/40">Taxes and shipping calculated at checkout · Free insured delivery across India</p>
            <Link to="/checkout" onClick={() => setCartOpen(false)} className="btn-primary w-full">
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="mt-3 w-full text-center text-xs font-medium text-white/50 hover:text-white"
            >
              Continue shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
