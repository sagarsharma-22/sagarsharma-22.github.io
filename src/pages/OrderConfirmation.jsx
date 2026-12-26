import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Package } from 'lucide-react'
import { api } from '../services/api'
import { formatINR } from '../data/products'

export default function OrderConfirmation() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getOrder(id).then((o) => { setOrder(o); setLoading(false) })
  }, [id])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-[#090B12] text-white/60">Loading your order...</div>
  }

  if (!order) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#090B12] px-5 text-center text-white">
        <h1 className="font-display text-3xl font-semibold">Order not found</h1>
        <p className="mt-2 text-sm text-white/55">We couldn't find an order with ID {id} on this device.</p>
        <Link to="/orders" className="btn-primary mt-6">View My Orders</Link>
      </div>
    )
  }

  return (
    <div className="page-enter bg-[#090B12] pb-24 pt-[110px] text-white">
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111726] p-8 text-center sm:p-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#63E0A8]/15 blur-[90px]" />
          <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full border border-[#63E0A8]/40 bg-[#63E0A8]/10 text-[#63E0A8]">
            <CheckCircle2 size={40} strokeWidth={1.5} />
          </div>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-[#7FA8FF]">Order Confirmed</p>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Thank you, {order.customer.name.split(' ')[0]}.</h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/60">
            Your SAGAR order is confirmed. We'll send dispatch and tracking updates to {order.customer.email}.
          </p>

          <div className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left sm:grid-cols-2">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">Order ID</div>
              <div className="mt-1 font-display text-lg font-semibold">{order.id}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">Amount Paid</div>
              <div className="mt-1 font-display text-lg font-semibold">{formatINR(order.total)}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">Payment</div>
              <div className="mt-1 text-sm">{order.paymentStatus}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">Deliver To</div>
              <div className="mt-1 truncate text-sm">{order.customer.city}, {order.customer.state} {order.customer.pincode}</div>
            </div>
          </div>

          <div className="mt-8 text-left">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Items</h2>
            <div className="mt-3 divide-y divide-white/8 rounded-2xl border border-white/10">
              {order.items.map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-4 p-4 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{item.title}</p>
                    <p className="text-xs text-white/45">{item.variantLabel} · Qty {item.qty}</p>
                  </div>
                  <span className="shrink-0 font-mono font-semibold">{formatINR(item.price * item.qty)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to={`/orders?order=${order.id}`} className="btn-primary">
              <Package size={16} /> Track Order <ArrowRight size={16} />
            </Link>
            <Link to="/smartphones" className="btn-outline">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
