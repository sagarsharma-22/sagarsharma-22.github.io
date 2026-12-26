import { Link } from 'react-router-dom'
import { ArrowRight, Headphones, ShieldCheck, Watch, Zap } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { accessories } from '../data/products'

const perks = [
  { Icon: Headphones, title: 'Audio, tuned for SAGAR', text: 'Seamless pairing, spatial sound and adaptive ANC across the ecosystem.' },
  { Icon: Zap, title: 'Power that keeps up', text: 'GaN and magnetic charging engineered around SagarOS power profiles.' },
  { Icon: Watch, title: 'Health in sync', text: 'Continuous insights that live securely on your device and wrist.' },
  { Icon: ShieldCheck, title: 'Made to last', text: 'Materials tested alongside our phones for a precise fit and finish.' },
]

export default function Accessories() {
  return (
    <div className="page-enter bg-[#F4F5F8] pb-24 pt-[74px] text-[#090B12]">
      <div className="relative overflow-hidden bg-[#090B12] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#8055FF]/20 blur-[100px]" />
        <div className="relative mx-auto max-w-[1320px]">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7FA8FF]">SAGAR / Ecosystem</div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Complete the <span className="gradient-text">experience.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/60">
            Thoughtfully crafted accessories designed to extend what your SAGAR can do — without adding clutter.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pt-12 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {accessories.map((p, i) => (
            <Reveal key={p.id} delay={i * 70} className="h-full">
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 60}>
              <div className="h-full rounded-3xl border border-[#E2E5EC] bg-white p-6">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#246BFD]/10 text-[#246BFD]">
                  <Icon size={20} strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 font-display text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6A7183]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 rounded-[30px] bg-[#090B12] px-7 py-12 text-center text-white sm:px-14">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Build your complete SAGAR setup</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-white/55">
            Pair any accessory with a SAGAR smartphone and enjoy complimentary insured delivery on your order.
          </p>
          <Link to="/smartphones" className="btn-primary mt-6">Explore Smartphones <ArrowRight size={16} /></Link>
        </div>
      </div>
    </div>
  )
}
