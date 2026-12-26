import { Link } from 'react-router-dom'
import { ArrowRight, Compass, HeartHandshake, LockKeyhole, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import PhoneRender from '../components/PhoneRender'
import { products } from '../data/products'

const values = [
  { Icon: Sparkles, title: 'Design with purpose', text: 'Every curve, chamfer and gram serves a reason. We remove anything that does not improve the experience.' },
  { Icon: Compass, title: 'Original engineering', text: 'From SAGAR silicon to SagarOS, we build core technology in-house so hardware and software work as one.' },
  { Icon: LockKeyhole, title: 'Privacy by default', text: 'On-device processing, a hardware Secure Vault and transparent controls mean your data stays yours.' },
  { Icon: HeartHandshake, title: 'Built for everyone', text: 'Premium craftsmanship should be accessible — across price tiers, regions and generations of users.' },
]

const milestones = [
  { year: '2022', title: 'The first sketch', text: 'SAGAR is founded by a team of engineers and designers determined to build an independent Indian smartphone brand.' },
  { year: '2023', title: 'SAGAR S1 & SagarOS', text: 'Our debut smartphone and clean, privacy-first operating system launch to critical acclaim.' },
  { year: '2025', title: 'SAGAR X1 Silicon', text: 'In-house 3 nm silicon and computational optics arrive with the S1 Pro.' },
  { year: '2026', title: 'The Ultra era', text: 'SAGAR Ultra launches with quad 50 MP optics, satellite SOS and a seven-year software commitment.' },
]

export default function About() {
  return (
    <div className="page-enter bg-[#090B12] pt-[74px] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_50%_30%,#000,transparent_75%)]" />
        <div className="animate-aurora pointer-events-none absolute left-[-10%] top-[10%] h-[520px] w-[520px] rounded-full bg-[#246BFD]/18 blur-[130px]" />
        <div className="animate-aurora pointer-events-none absolute right-[-10%] bottom-[-10%] h-[520px] w-[520px] rounded-full bg-[#8055FF]/18 blur-[130px] [animation-delay:-6s]" />
        <div className="relative mx-auto max-w-[1320px] text-center">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#7FA8FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#246BFD]" /> Our Story
          </div>
          <h1 className="mx-auto mt-6 max-w-5xl font-display text-4xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
            Technology That <span className="gradient-text">Moves You Forward.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
            SAGAR exists to make innovative, powerful and beautifully designed smartphones accessible to everyone — without asking you to compromise on craft, privacy or longevity.
          </p>
        </div>
      </section>

      {/* Philosophy split */}
      <section className="relative border-y border-white/8 bg-[#0E1320] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-2">
          <Reveal className="flex justify-center">
            <div className="relative flex items-center justify-center">
              <div className="absolute h-[360px] w-[360px] rounded-full border border-[#246BFD]/20" />
              <div className="absolute h-[280px] w-[280px] rounded-full bg-[#246BFD]/15 blur-[90px]" />
              <PhoneRender render={products[1].render} view="duo" size="xl" interactive />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7FA8FF]">Our Philosophy</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Less noise. <span className="gradient-text">More meaning.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/60">
              The mobile industry learned to sell specifications. We chose to design feelings — the balance in your palm, the calm of a clean interface, the confidence of a battery that never quits before your day does.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              Every SAGAR device is built around seven years of software support, repairable components and a service network that reaches over 420 Indian cities. Because a premium phone should stay premium long after unboxing.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-7">
              {[
                ['2.4M+', 'Devices delivered'],
                ['420+', 'Service centres'],
                ['7 yrs', 'Software updates'],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="font-display text-2xl font-semibold text-white sm:text-3xl">{v}</div>
                  <div className="mt-1 text-xs text-white/45">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[1320px]">
          <SectionHeading eyebrow="What We Believe" title="Principles, not compromises." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 70}>
                <div className="h-full rounded-[26px] border border-white/8 bg-[#111726] p-7 transition-colors hover:border-[#246BFD]/40">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#246BFD]/25 bg-[#246BFD]/10 text-[#7FA8FF]">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/55">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-white/8 bg-[#0E1320] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[1000px]">
          <SectionHeading eyebrow="The Journey" title="Built step by step." />
          <div className="mt-14 space-y-0">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 70}>
                <div className="grid gap-3 border-l border-white/12 py-7 pl-8 sm:grid-cols-[130px_1fr] sm:gap-8">
                  <div className="font-display text-2xl font-semibold gradient-text">{m.year}</div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{m.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/55">{m.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/smartphones" className="btn-primary">Explore the Collection <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}
