import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import Reveal from '../components/Reveal'
import { api } from '../services/api'
import { useStore } from '../context/StoreContext'

const channels = [
  { Icon: Phone, title: 'Sales & Support', value: '1800 103 7247', detail: 'Toll-free · 9 AM – 9 PM IST, all days' },
  { Icon: Mail, title: 'Email Us', value: 'care@sagar.in', detail: 'Replies within 24 hours' },
  { Icon: MapPin, title: 'SAGAR Experience Studio', value: 'Bengaluru, Karnataka', detail: 'Indiranagar · Walk-ins welcome' },
  { Icon: Clock, title: 'Service Network', value: '420+ Centres', detail: 'Pan-India walk-in & pickup service' },
]

const faqs = [
  { q: 'Does SAGAR offer EMI options?', a: 'Yes. No-cost EMI plans from 3 to 12 months are available with major Indian banks and leading NBFCs at checkout.' },
  { q: 'How long does delivery take?', a: 'Free insured delivery typically arrives in 2–4 business days in metro cities and 3–6 business days elsewhere in India.' },
  { q: 'What is the warranty policy?', a: 'Every SAGAR device includes a 1-year manufacturer warranty, plus a 7-year software security update commitment on SAGAR S and Ultra series.' },
  { q: 'Can I return or exchange my device?', a: 'Unopened devices can be returned within 7 days of delivery. Opened devices are covered under our replacement policy for manufacturing defects.' },
]

export default function Contact() {
  const { toast } = useStore()
  const [form, setForm] = useState({ name: '', email: '', subject: 'Product enquiry', message: '' })
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const submit = async (e) => {
    e.preventDefault()
    await api.sendMessage(form)
    setSent(true)
    toast('Message received — our team will reply soon')
    setForm({ name: '', email: '', subject: 'Product enquiry', message: '' })
  }

  return (
    <div className="page-enter bg-[#F4F5F8] pb-24 pt-[74px] text-[#090B12]">
      <div className="relative overflow-hidden bg-[#090B12] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#246BFD]/20 blur-[100px]" />
        <div className="relative mx-auto max-w-[1320px]">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7FA8FF]">SAGAR / Support</div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            We're here to <span className="gradient-text">help.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/60">
            Questions about a device, an order or service? Reach the SAGAR team directly.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pt-12 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ Icon, title, value, detail }, i) => (
            <Reveal key={title} delay={i * 60}>
              <div className="h-full rounded-[24px] border border-[#E2E5EC] bg-white p-6">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#246BFD]/10 text-[#246BFD]">
                  <Icon size={20} strokeWidth={1.7} />
                </div>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A91A0]">{title}</p>
                <p className="mt-1 font-display text-lg font-semibold">{value}</p>
                <p className="mt-1 text-xs text-[#6A7183]">{detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="rounded-[28px] border border-[#E2E5EC] bg-white p-7 sm:p-10">
            <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
            <p className="mt-2 text-sm text-[#6A7183]">We usually respond within one business day.</p>
            {sent && (
              <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-[#63E0A8]/40 bg-[#63E0A8]/10 px-4 py-3 text-sm font-medium text-[#12885A]">
                <CheckCircle2 size={18} /> Thanks! Your message has been recorded.
              </div>
            )}
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="text-xs font-semibold text-[#4A5264]">Full name</label>
                  <input id="c-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 w-full rounded-xl border border-[#E2E5EC] px-4 py-3 text-sm focus:border-[#246BFD] focus:outline-none" placeholder="Aarav Mehta" />
                </div>
                <div>
                  <label htmlFor="c-email" className="text-xs font-semibold text-[#4A5264]">Email address</label>
                  <input id="c-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 w-full rounded-xl border border-[#E2E5EC] px-4 py-3 text-sm focus:border-[#246BFD] focus:outline-none" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="c-subject" className="text-xs font-semibold text-[#4A5264]">Topic</label>
                <select id="c-subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-1.5 w-full rounded-xl border border-[#E2E5EC] bg-white px-4 py-3 text-sm focus:border-[#246BFD] focus:outline-none">
                  <option>Product enquiry</option>
                  <option>Order & delivery</option>
                  <option>Warranty & service</option>
                  <option>Partnership</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-message" className="text-xs font-semibold text-[#4A5264]">Message</label>
                <textarea id="c-message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5 w-full rounded-xl border border-[#E2E5EC] px-4 py-3 text-sm focus:border-[#246BFD] focus:outline-none" placeholder="Tell us how we can help..." />
              </div>
              <button type="submit" className="btn-dark !rounded-full !px-7 !py-3.5">
                <Send size={16} /> Send Message
              </button>
            </form>
          </Reveal>

          <Reveal delay={100} className="rounded-[28px] border border-[#E2E5EC] bg-white p-7 sm:p-10">
            <h2 className="font-display text-2xl font-semibold">Frequently asked</h2>
            <div className="mt-6 divide-y divide-[#E8EBF1]">
              {faqs.map((f, i) => (
                <div key={f.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    aria-expanded={openFaq === i}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold"
                  >
                    {f.q}
                    <span className="font-mono text-lg font-normal text-[#246BFD]">{openFaq === i ? '−' : '+'}</span>
                  </button>
                  {openFaq === i && <p className="mt-3 text-sm leading-relaxed text-[#6A7183]">{f.a}</p>}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
