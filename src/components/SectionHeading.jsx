import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  action,
}) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${action ? 'flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:max-w-none' : ''}`}>
      <div className={action ? 'max-w-2xl' : ''}>
        {eyebrow && (
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#246BFD]/30 bg-[#246BFD]/10 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7FA8FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#246BFD]" />
            {eyebrow}
          </div>
        )}
        <h2 className={`font-display text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[3.1rem] ${light ? 'text-[#090B12]' : 'text-white'}`}>
          {title}
        </h2>
        {description && (
          <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-[#4A5264]' : 'text-white/60'}`}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}
