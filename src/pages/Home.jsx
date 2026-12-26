import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BatteryCharging,
  Camera,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Fingerprint,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import PhoneRender from '../components/PhoneRender'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Stars from '../components/Stars'
import { formatINR, products } from '../data/products'
import { technology, testimonials } from '../data/content'
import { useStore } from '../context/StoreContext'

const techIcons = { cpu: Cpu, camera: Camera, battery: BatteryCharging, display: MonitorSmartphone, zap: Zap, shield: Fingerprint }

function Hero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const heroRender = products[2].render // SAGAR Ultra

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setOffset({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 24,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 18,
    })
  }

  return (
    <section
      onMouseMove={onMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#090B12] pt-[74px]"
    >
      {/* Ambient background */}
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_50%_40%,#000_10%,transparent_75%)]" />
      <div className="animate-aurora pointer-events-none absolute left-[-15%] top-[8%] h-[620px] w-[620px] rounded-full bg-[#246BFD]/18 blur-[130px]" />
      <div className="animate-aurora pointer-events-none absolute bottom-[-20%] right-[-8%] h-[680px] w-[680px] rounded-full bg-[#8055FF]/18 blur-[140px] [animation-delay:-6s]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#090B12] to-transparent" />

      <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:py-20">
        {/* Copy */}
        <div className="relative z-10 text-center lg:text-left">
          <div className="animate-hero-enter inline-flex items-center gap-2.5 rounded-full border border-[#246BFD]/30 bg-[#246BFD]/10 px-4 py-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#9DC0FF] [animation-delay:60ms]" style={{ transform: `translate3d(${offset.x * -0.12}px, ${offset.y * -0.12}px, 0)` }}>
            <Sparkles size={13} className="text-[#8055FF]" />
            Introducing the 2026 SAGAR Collection
          </div>

          <h1 className="animate-hero-enter mt-7 font-display text-[clamp(2.9rem,7.2vw,6.4rem)] font-bold leading-[0.98] tracking-[-0.045em] text-white [animation-delay:140ms]">
            INNOVATION
            <br />
            <span className="gradient-text">BEYOND LIMITS.</span>
          </h1>

          <p className="animate-hero-enter mx-auto mt-7 max-w-xl text-base leading-relaxed text-white/62 sm:text-lg lg:mx-0 [animation-delay:220ms]">
            Discover the next generation of smartphones. Designed for performance, powered by innovation, created for you.
          </p>

          <div className="animate-hero-enter mt-9 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start [animation-delay:300ms]">
            <Link to="/smartphones" className="btn-primary">
              Explore Smartphones <ArrowRight size={17} />
            </Link>
            <Link to="/about" className="btn-outline">
              Discover SAGAR
            </Link>
          </div>

          <div className="animate-hero-enter mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-white/10 pt-7 text-left lg:justify-start [animation-delay:380ms]">
            {[
              { value: '2K', label: 'LTPO Display' },
              { value: '3 nm', label: 'SAGAR Silicon' },
              { value: '7 yrs', label: 'OS Updates' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-xl font-semibold text-white">{stat.value}</div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative flex min-h-[430px] items-center justify-center sm:min-h-[540px] lg:min-h-[620px]">
          <div
            className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-[#246BFD]/20 sm:h-[420px] sm:w-[420px]"
            style={{ transform: `translate3d(${offset.x * -0.35}px, ${offset.y * -0.35}px, 0)` }}
          />
          <div
            className="pointer-events-none absolute h-[220px] w-[220px] rounded-full border border-[#8055FF]/20 sm:h-[320px] sm:w-[320px]"
            style={{ transform: `translate3d(${offset.x * 0.25}px, ${offset.y * 0.25}px, 0)` }}
          />
          <div
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-gradient-to-tr from-[#246BFD]/25 to-[#8055FF]/25 blur-[90px] sm:h-[460px] sm:w-[460px]"
            style={{ transform: `translate3d(${offset.x * 0.4}px, ${offset.y * 0.4}px, 0)` }}
          />

          <div
            className="animate-float relative z-10"
            style={{ transform: `translate3d(${offset.x * 0.3}px, ${offset.y * 0.3}px, 0)` }}
          >
            <PhoneRender render={heroRender} view="hero" size="hero" interactive />
          </div>

          {/* Floating spec chips */}
          <div
            className="glass absolute left-0 top-[18%] hidden rounded-2xl px-4 py-3 text-left shadow-xl sm:block lg:left-[-2%]"
            style={{ transform: `translate3d(${offset.x * -0.6}px, ${offset.y * -0.6}px, 0)` }}
          >
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7FA8FF]">Flagship Silicon</div>
            <div className="mt-0.5 font-display text-sm font-semibold">SAGAR X1 Ultra</div>
          </div>
          <div
            className="glass absolute bottom-[16%] right-0 rounded-2xl px-4 py-3 text-left shadow-xl sm:right-[2%]"
            style={{ transform: `translate3d(${offset.x * 0.55}px, ${offset.y * 0.55}px, 0)` }}
          >
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#B79BFF]">Precision Optics</div>
            <div className="mt-0.5 font-display text-sm font-semibold">Quad 50 MP OIS</div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#featured"
        aria-label="Scroll to featured smartphones"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[9px] uppercase tracking-[0.25em] text-white/40 transition-colors hover:text-white lg:flex"
      >
        Scroll to explore
        <span className="relative h-9 w-[1px] bg-white/20">
          <span className="absolute left-0 top-0 h-3 w-full bg-gradient-to-b from-[#246BFD] to-transparent animate-pulse" />
        </span>
      </a>
    </section>
  )
}

function TrustStrip() {
  const items = ['5G Ready Across India', '7 Years of Secure Updates', 'Free Insured Delivery', 'Pan-India Service Network', 'SagarOS · Privacy First']
  return (
    <div className="border-y border-white/8 bg-[#0D111C]">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-5 sm:px-8">
        {items.map((item) => (
          <span key={item} className="inline-flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/45">
            <span className="h-1 w-1 rounded-full bg-[#246BFD]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function Featured() {
  return (
    <section id="featured" className="bg-[#F4F5F8] py-20 text-[#090B12] sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="The Collection"
          title="Find your SAGAR."
          description="Four distinct expressions of the same obsession: remarkable hardware, thoughtful software, and a experience that lasts."
          action={
            <Link to="/smartphones" className="btn-dark">
              View All Smartphones <ArrowRight size={16} />
            </Link>
          }
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 80} className="h-full">
              <ProductCard product={product} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Technology() {
  return (
    <section className="relative overflow-hidden bg-[#090B12] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#246BFD]/10 blur-[130px]" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Engineered Inside"
          title="Technology that feels invisible."
          description="Every component is tuned to work in harmony — so you notice the result, not the specification."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {technology.map((item, i) => {
            const Icon = techIcons[item.icon]
            return (
              <Reveal key={item.title} delay={i * 65}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/8 bg-[#111726]/75 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#246BFD]/40 hover:bg-[#151B2B]">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#246BFD]/12 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="flex items-start justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#246BFD]/25 bg-[#246BFD]/12 text-[#7FA8FF] transition-transform duration-500 group-hover:scale-110 group-hover:bg-[#246BFD] group-hover:text-white">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">{item.label}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/55">{item.description}</p>
                  <div className="mt-6 flex items-baseline gap-2 border-t border-white/8 pt-4">
                    <span className="font-display text-2xl font-semibold gradient-text">{item.stat}</span>
                    <span className="text-xs text-white/40">{item.statLabel}</span>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FlagshipSpotlight() {
  const ultra = products[2]
  const { addToCart } = useStore()

  return (
    <section className="relative overflow-hidden border-y border-white/8 bg-[#101626] py-20 sm:py-28">
      <div className="dot-pattern pointer-events-none absolute inset-0 opacity-35" />
      <div className="pointer-events-none absolute right-[-10%] top-[-20%] h-[620px] w-[620px] rounded-full bg-[#8055FF]/18 blur-[130px]" />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="order-2 flex justify-center lg:order-1">
          <div className="relative flex items-center justify-center">
            <div className="absolute h-[360px] w-[360px] rounded-full border border-white/8 sm:h-[440px] sm:w-[440px]" />
            <div className="absolute h-[280px] w-[280px] rounded-full border border-[#8055FF]/25 sm:h-[340px] sm:w-[340px]" />
            <PhoneRender render={ultra.render} view="duo" size="xl" interactive />
          </div>
        </Reveal>

        <Reveal delay={100} className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8055FF]/35 bg-[#8055FF]/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C4AEFF]">
            The Flagship · SAGAR Ultra
          </span>
          <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Built for those who <span className="gradient-text">refuse limits.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/60">
            A circular quad-camera observatory, aerospace titanium and a 2K LTPO canvas. SAGAR Ultra is our most complete expression of what a smartphone can be.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:max-w-md">
            {[
              ['2K · 144 Hz', 'Adaptive LTPO AMOLED'],
              ['Quad 50 MP', '5× Periscope OIS'],
              ['5500 mAh', 'Silicon-Carbon Cell'],
              ['100W', 'GaN SuperCharge'],
            ].map(([value, label]) => (
              <div key={value} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <div className="font-display text-lg font-semibold text-white">{value}</div>
                <div className="mt-1 text-xs text-white/45">{label}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/smartphones/sagar-ultra" className="btn-primary">
              Explore SAGAR Ultra <ArrowRight size={16} />
            </Link>
            <button type="button" onClick={() => addToCart(ultra.id, 0, 0)} className="btn-outline">
              Add to Bag · {formatINR(ultra.basePrice)}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ComparePreview() {
  const picks = [products[0], products[1], products[2]]
  const rows = [
    { label: 'Display', get: (p) => p.specs.display.split('·')[0].trim() },
    { label: 'Processor', get: (p) => p.specs.processor },
    { label: 'Camera', get: (p) => p.specs.camera.split('·')[0].trim() },
    { label: 'Battery', get: (p) => p.specs.battery },
    { label: 'Charging', get: (p) => p.specs.charging.split('·')[0].trim() },
  ]

  return (
    <section className="bg-[#F4F5F8] py-20 text-[#090B12] sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Side by Side"
          title="Compare the difference."
          description="Every SAGAR phone is built with intention. See which one fits the way you live."
          action={
            <Link to="/compare" className="btn-dark">
              Full Comparison <ArrowRight size={16} />
            </Link>
          }
        />
        <Reveal delay={100} className="mt-12 overflow-x-auto rounded-[26px] border border-[#E2E5EC] bg-white shadow-[0_16px_40px_-26px_rgba(9,11,18,.25)]">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E8EBF1]">
                <th className="w-[22%] p-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A91A0]">Specification</th>
                {picks.map((p) => (
                  <th key={p.id} className="p-5">
                    <Link to={`/smartphones/${p.id}`} className="group flex items-center gap-3">
                      <div className="flex h-14 w-11 items-center justify-center rounded-lg bg-[#F4F5F8]">
                        <PhoneRender render={p.render} view="front" size="xs" />
                      </div>
                      <div>
                        <div className="font-display text-base font-semibold group-hover:text-[#246BFD]">{p.name}</div>
                        <div className="font-mono text-xs text-[#6A7183]">{formatINR(p.basePrice)}</div>
                      </div>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-[#F0F2F6] last:border-0">
                  <td className="p-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8A91A0]">{row.label}</td>
                  {picks.map((p) => (
                    <td key={p.id} className="p-5 text-sm text-[#2E3648]">{row.get(p)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}

function AboutStory() {
  return (
    <section className="relative overflow-hidden bg-[#090B12] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-[-10%] top-[20%] h-[420px] w-[420px] rounded-full bg-[#246BFD]/12 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7FA8FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#246BFD]" /> About SAGAR
          </div>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Technology That <span className="gradient-text">Moves You Forward.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
            SAGAR was founded on a simple belief: extraordinary technology should not be reserved for a few. We bring together original silicon engineering, considered industrial design and a clean, private software experience to make powerful, beautifully crafted smartphones accessible to everyone.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/60">
            From the first sketch to the seven-year software commitment, every decision is made with one question in mind — will this make someone's day better?
          </p>
          <Link to="/about" className="btn-outline mt-8">
            Our Story <ArrowRight size={16} />
          </Link>
        </Reveal>

        <Reveal delay={120} className="grid grid-cols-2 gap-4">
          {[
            { value: '2.4M+', label: 'Devices in India', accent: '#246BFD' },
            { value: '420+', label: 'Service Centres', accent: '#8055FF' },
            { value: '7 yrs', label: 'Software Support', accent: '#246BFD' },
            { value: '98%', label: 'Customer Satisfaction', accent: '#8055FF' },
          ].map((stat) => (
            <div key={stat.label} className="glass relative overflow-hidden rounded-[24px] p-6 sm:p-8">
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-20 blur-2xl" style={{ background: stat.accent }} />
              <div className="font-display text-3xl font-semibold sm:text-4xl" style={{ color: stat.accent === '#246BFD' ? '#8CB4FF' : '#C4AEFF' }}>
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-white/55">{stat.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Testimonials() {
  const [active, setActive] = useState(0)
  const [visibleCount, setVisibleCount] = useState(1)

  useEffect(() => {
    const update = () => setVisibleCount(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxIndex = Math.max(0, testimonials.length - visibleCount)
  const shown = testimonials.slice(active, active + visibleCount)

  const move = (dir) => setActive((prev) => Math.min(maxIndex, Math.max(0, prev + dir)))

  return (
    <section className="border-t border-white/8 bg-[#0D111C] py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Voices"
          title="What people are saying."
          description="Sample testimonials shown for preview until verified customer reviews are published."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                disabled={active === 0}
                aria-label="Previous testimonials"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-[#246BFD] hover:bg-[#246BFD]/15 disabled:opacity-30"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                disabled={active >= maxIndex}
                aria-label="Next testimonials"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-[#246BFD] hover:bg-[#246BFD]/15 disabled:opacity-30"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          }
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((t) => (
            <article
              key={t.name}
              className="flex flex-col rounded-[26px] border border-white/8 bg-[#141B2C] p-7 transition-all duration-500"
            >
              <div className="flex items-center justify-between">
                <Stars rating={t.rating} size={14} showValue />
                <span className="rounded-full border border-[#8055FF]/30 bg-[#8055FF]/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#C4AEFF]">
                  Sample Review
                </span>
              </div>
              <p className="mt-5 flex-1 text-[15px] leading-relaxed text-white/75">“{t.quote}”</p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
                <div
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white"
                  style={{ background: t.avatarGradient }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-white">{t.name}</p>
                  <p className="truncate text-xs text-white/45">{t.location} · {t.device}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-1.5">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to testimonial group ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-7 bg-[#246BFD]' : 'w-1.5 bg-white/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-[#090B12] py-20 sm:py-24">
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-[34px] border border-white/10 bg-gradient-to-br from-[#151B2B] via-[#101729] to-[#1B1740] px-7 py-14 text-center sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#246BFD]/25 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-[#8055FF]/25 blur-[100px]" />
          <div className="dot-pattern pointer-events-none absolute inset-0 opacity-25" />
          <div className="relative">
            <ShieldCheck size={28} className="mx-auto text-[#7FA8FF]" strokeWidth={1.5} />
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              Ready for what's <span className="gradient-text">next?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/60">
              Free insured delivery across India, 7-year software support and a pan-India service network come standard with every SAGAR.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/smartphones" className="btn-primary">
                Shop Smartphones <ArrowRight size={16} />
              </Link>
              <Link to="/compare" className="btn-outline">
                Compare Models
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="page-enter">
      <Hero />
      <TrustStrip />
      <Featured />
      <Technology />
      <FlagshipSpotlight />
      <ComparePreview />
      <AboutStory />
      <Testimonials />
      <ClosingCTA />
    </div>
  )
}
