import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Banknote, CreditCard, Lock, ShieldCheck, Smartphone, Truck } from 'lucide-react'
import { formatINR, getProduct } from '../data/products'
import { useStore } from '../context/StoreContext'
import PhoneRender from '../components/PhoneRender'

const methods = [
  { id: 'upi', label: 'UPI', detail: 'GPay · PhonePe · Paytm', Icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', detail: 'Visa · Mastercard · RuPay', Icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', detail: 'All major Indian banks', Icon: Banknote },
  { id: 'cod', label: 'Cash on Delivery', detail: 'Pay when your order arrives', Icon: Truck },
]

export default function Checkout() {
  const { cart, cartTotal, cartSavings, user, placeOrder, toast } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  })
  const [payment, setPayment] = useState('upi')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (cart.length === 0) {
    return (
      <div className="page-enter flex min-h-screen flex-col items-center justify-center bg-[#090B12] px-5 text-center text-white">
        <h1 className="font-display text-3xl font-semibold">Your bag is empty</h1>
        <p className="mt-3 text-sm text-white/55">Add a SAGAR device before heading to checkout.</p>
        <Link to="/smartphones" className="btn-primary mt-7">Explore Smartphones</Link>
      </div>
    )
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!/^\d{10}$/.test(form.phone)) return setError('Please enter a valid 10-digit Indian mobile number.')
    if (!/^\d{6}$/.test(form.pincode)) return setError('Please enter a valid 6-digit pincode.')
    setSubmitting(true)
    try {
      const order = await placeOrder({ customer: form, paymentMethod: payment })
      toast('Order placed successfully')
      navigate(`/order-confirmation/${order.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-enter bg-[#F4F5F8] pb-24 pt-[74px] text-[#090B12]">
      <div className="bg-[#090B12] px-5 py-12 text-white sm:px-8">
        <div className="mx-auto max-w-[1320px]">
          <Link to="/smartphones" className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-white">
            <ArrowLeft size={14} /> Continue shopping
          </Link>
          <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">Checkout</h1>
        </div>
      </div>

      <form onSubmit={submit} className="mx-auto grid max-w-[1320px] gap-8 px-5 pt-10 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          {/* Delivery details */}
          <section className="rounded-[28px] border border-[#E2E5EC] bg-white p-7 sm:p-9">
            <h2 className="font-display text-xl font-semibold">Delivery Details</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { key: 'name', label: 'Full name', placeholder: 'Aarav Mehta', span: false },
                { key: 'email', label: 'Email address', placeholder: 'you@example.com', type: 'email', span: false },
                { key: 'phone', label: 'Mobile number', placeholder: '9876543210', inputMode: 'numeric', span: false },
                { key: 'pincode', label: 'Pincode', placeholder: '560038', inputMode: 'numeric', span: false },
                { key: 'address', label: 'Street address', placeholder: 'Flat / House no., Building, Street', span: true },
                { key: 'city', label: 'City', placeholder: 'Bengaluru', span: false },
                { key: 'state', label: 'State', placeholder: 'Karnataka', span: false },
              ].map((field) => (
                <div key={field.key} className={field.span ? 'sm:col-span-2' : ''}>
                  <label htmlFor={`co-${field.key}`} className="text-xs font-semibold text-[#4A5264]">{field.label}</label>
                  <input
                    id={`co-${field.key}`}
                    required
                    type={field.type || 'text'}
                    inputMode={field.inputMode}
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    className="mt-1.5 w-full rounded-xl border border-[#E2E5EC] px-4 py-3 text-sm focus:border-[#246BFD] focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-[28px] border border-[#E2E5EC] bg-white p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold">Payment Method</h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8055FF]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7048E8]">
                <Lock size={12} /> Demo Payment
              </span>
            </div>
            <p className="mt-2 text-xs text-[#8A91A0]">
              This preview simulates a payment and creates a sample order. No real money is charged. Connect Razorpay or Stripe on your backend for live payments.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {methods.map(({ id, label, detail, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPayment(id)}
                  className={`flex items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition-all ${
                    payment === id ? 'border-[#246BFD] bg-[#246BFD]/5' : 'border-[#E2E5EC] hover:border-[#B7C1D6]'
                  }`}
                >
                  <Icon size={20} className={payment === id ? 'text-[#246BFD]' : 'text-[#8A91A0]'} />
                  <div>
                    <div className="text-sm font-semibold">{label}</div>
                    <div className="text-[11px] text-[#8A91A0]">{detail}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-[100px] lg:self-start">
          <div className="rounded-[28px] border border-[#E2E5EC] bg-white p-7 sm:p-8">
            <h2 className="font-display text-xl font-semibold">Order Summary</h2>
            <div className="mt-5 max-h-[340px] space-y-4 overflow-y-auto pr-1">
              {cart.map((item) => {
                const p = getProduct(item.productId)
                return (
                  <div key={item.key} className="flex items-center gap-3.5">
                    <div className="flex h-16 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F4F5F8]">
                      {p?.category === 'smartphone' ? <PhoneRender render={p.render} view="front" size="xs" /> : <span className="font-display text-xs font-bold text-[#246BFD]">SG</span>}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{item.title}</p>
                      <p className="truncate text-xs text-[#8A91A0]">{item.variantLabel} · Qty {item.qty}</p>
                    </div>
                    <span className="font-mono text-sm font-semibold">{formatINR(item.price * item.qty)}</span>
                  </div>
                )
              })}
            </div>
            <div className="mt-6 space-y-2.5 border-t border-[#E8EBF1] pt-5 text-sm">
              <div className="flex justify-between text-[#6A7183]"><span>Subtotal</span><span>{formatINR(cartTotal + cartSavings)}</span></div>
              <div className="flex justify-between text-[#12885A]"><span>SAGAR Savings</span><span>− {formatINR(cartSavings)}</span></div>
              <div className="flex justify-between text-[#6A7183]"><span>Insured Delivery</span><span className="font-semibold text-[#12885A]">FREE</span></div>
              <div className="flex items-baseline justify-between border-t border-[#E8EBF1] pt-4">
                <span className="font-display text-base font-semibold">Total Payable</span>
                <span className="font-display text-2xl font-bold">{formatINR(cartTotal)}</span>
              </div>
            </div>

            {error && <p className="mt-4 rounded-xl bg-[#FF8A8A]/10 px-4 py-3 text-xs font-medium text-[#C93C3C]">{error}</p>}

            <button type="submit" disabled={submitting} className="btn-primary mt-6 w-full !py-4 disabled:opacity-60">
              {submitting ? 'Processing Order...' : `Place Order · ${formatINR(cartTotal)}`}
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#8A91A0]">
              <ShieldCheck size={14} className="text-[#246BFD]" /> 100% secure · 7-day return window
            </p>
          </div>
        </aside>
      </form>
    </div>
  )
}
