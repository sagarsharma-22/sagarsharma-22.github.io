import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, ChevronDown, Package, Search } from 'lucide-react'
import { api } from '../services/api'
import { formatINR } from '../data/products'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(null)
  const [params] = useSearchParams()

  useEffect(() => {
    api.getOrders().then((list) => {
      setOrders(list)
      if (params.get('order')) setExpanded(params.get('order'))
      else if (list.length) setExpanded(list[0].id)
    })
  }, [params])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? orders.filter((o) => o.id.toLowerCase().includes(q) || o.customer.name.toLowerCase().includes(q)) : orders
  }, [orders, query])

  return (
    <div className="page-enter bg-[#F4F5F8] pb-24 pt-[74px] text-[#090B12]">
      <div className="bg-[#090B12] px-5 py-14 text-white sm:px-8">
        <div className="mx-auto max-w-[1000px]">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7FA8FF]">SAGAR / Account</div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Order Tracking</h1>
          <p className="mt-3 text-sm text-white/60">Follow every SAGAR order from confirmation to doorstep.</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1000px] px-5 pt-10 sm:px-8">
        {orders.length > 0 && (
          <div className="mb-7 flex items-center gap-3 rounded-2xl border border-[#E2E5EC] bg-white px-4">
            <Search size={17} className="text-[#8A91A0]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by order ID or name"
              aria-label="Search orders"
              className="w-full bg-transparent py-3.5 text-sm focus:outline-none"
            />
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="rounded-[28px] border border-[#E2E5EC] bg-white py-20 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#246BFD]/10 text-[#246BFD]">
              <Package size={28} />
            </div>
            <h2 className="mt-5 font-display text-xl font-semibold">{orders.length ? 'No matching orders' : 'No orders yet'}</h2>
            <p className="mt-2 text-sm text-[#6A7183]">
              {orders.length ? 'Try a different order ID.' : 'Your SAGAR orders will appear here once you check out.'}
            </p>
            <Link to="/smartphones" className="btn-dark mt-6">Explore Smartphones</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => (
              <div key={order.id} className="overflow-hidden rounded-[26px] border border-[#E2E5EC] bg-white">
                <button
                  type="button"
                  onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                  className="flex w-full flex-wrap items-center justify-between gap-4 p-6 text-left"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-lg font-semibold">{order.id}</span>
                      <span className="rounded-full bg-[#63E0A8]/15 px-3 py-1 text-[11px] font-semibold text-[#12885A]">
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#8A91A0]">
                      Placed {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · {order.items.length} item{order.items.length === 1 ? '' : 's'}
                    </p>
                  </div>
                  <div className="flex items-center gap-5">
                    <span className="font-display text-xl font-semibold">{formatINR(order.total)}</span>
                    <ChevronDown size={18} className={`text-[#8A91A0] transition-transform ${expanded === order.id ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {expanded === order.id && (
                  <div className="border-t border-[#E8EBF1] bg-[#F9FAFC] p-6 sm:p-8">
                    <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A91A0]">Tracking Timeline</h3>
                    <div className="mt-5 grid gap-0 sm:grid-cols-5">
                      {order.timeline.map((step, i) => (
                        <div key={step.label} className="relative flex flex-col items-start pb-6 sm:pb-0 sm:pr-4">
                          {i < order.timeline.length - 1 && (
                            <span className={`absolute left-[11px] top-6 h-full w-[2px] ${step.done ? 'bg-[#246BFD]' : 'bg-[#E2E5EC]'} sm:h-[2px] sm:w-full sm:left-6 sm:top-[11px]`} />
                          )}
                          <span className={`relative z-10 grid h-6 w-6 place-items-center rounded-full ${step.done ? 'bg-[#246BFD] text-white' : 'border border-[#D8DCE6] bg-white text-[#B7C1D6]'}`}>
                            {step.done ? <Check size={13} /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                          </span>
                          <p className={`mt-3 text-xs font-semibold ${step.done ? 'text-[#090B12]' : 'text-[#8A91A0]'}`}>{step.label}</p>
                          {step.at && <p className="mt-0.5 font-mono text-[10px] text-[#8A91A0]">{new Date(step.at).toLocaleDateString('en-IN')}</p>}
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 grid gap-6 border-t border-[#E8EBF1] pt-6 md:grid-cols-2">
                      <div>
                        <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A91A0]">Items</h3>
                        <div className="mt-3 space-y-3">
                          {order.items.map((item) => (
                            <div key={item.key} className="flex justify-between gap-4 text-sm">
                              <div>
                                <p className="font-semibold">{item.title}</p>
                                <p className="text-xs text-[#8A91A0]">{item.variantLabel} · Qty {item.qty}</p>
                              </div>
                              <span className="font-mono font-semibold">{formatINR(item.price * item.qty)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A91A0]">Delivery Address</h3>
                        <p className="mt-3 text-sm font-semibold">{order.customer.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#6A7183]">
                          {order.customer.address}<br />
                          {order.customer.city}, {order.customer.state} – {order.customer.pincode}<br />
                          +91 {order.customer.phone}
                        </p>
                        <p className="mt-3 text-xs text-[#8A91A0]">Payment: {order.paymentStatus}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
