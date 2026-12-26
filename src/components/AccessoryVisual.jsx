import { Headphones, ShieldCheck, Watch, Zap } from 'lucide-react'

const icons = {
  headphones: Headphones,
  zap: Zap,
  watch: Watch,
  shield: ShieldCheck,
}

export default function AccessoryVisual({ accessory, className = '' }) {
  const Icon = icons[accessory.icon] || Zap
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div
        className="absolute h-[62%] w-[62%] rounded-full opacity-25 blur-3xl"
        style={{ background: accessory.accent }}
      />
      <div className="relative flex h-[62%] aspect-square items-center justify-center rounded-[28%] border border-white/15 bg-gradient-to-br from-[#232b40] via-[#151b2b] to-[#090b12] shadow-[0_28px_50px_-18px_rgba(9,11,18,.65),inset_0_1px_1px_rgba(255,255,255,.22)]">
        <div className="absolute inset-[7%] rounded-[24%] border border-white/5" />
        <Icon
          size={64}
          strokeWidth={1.3}
          className="relative transition-transform duration-500 group-hover:scale-110"
          style={{ color: accessory.accent }}
        />
        <div className="absolute right-[12%] top-[12%] h-[5%] w-[5%] rounded-full bg-white/50 blur-[1px]" />
      </div>
    </div>
  )
}
