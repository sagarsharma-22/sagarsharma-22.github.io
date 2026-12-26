import { useRef, useState } from 'react'

const sizeMap = {
  xs: 'w-[74px]',
  sm: 'w-[112px]',
  md: 'w-[158px]',
  lg: 'w-[215px]',
  xl: 'w-[268px]',
  hero: 'w-[230px] sm:w-[290px] lg:w-[340px]',
}

function CameraLens() {
  return (
    <div className="phone-camera-ring relative aspect-square w-full rounded-full bg-[#0a0d16]">
      <div className="phone-lens absolute inset-[13%] rounded-full" />
      <div className="absolute left-[26%] top-[22%] h-[18%] w-[18%] rounded-full bg-white/60 blur-[1px]" />
    </div>
  )
}

function CameraModule({ layout }) {
  if (layout === 'quad-circle') {
    return (
      <div className="absolute left-[7%] top-[5%] flex aspect-square w-[54%] items-center justify-center rounded-full border border-white/20 bg-[#0d1019]/85 p-[9%] shadow-[0_12px_28px_rgba(0,0,0,.55),inset_0_1px_1px_rgba(255,255,255,.25)]">
        <div className="relative grid h-full w-full grid-cols-2 grid-rows-2 place-items-center gap-[7%] rounded-full border border-white/10">
          <div className="aspect-square w-full"><CameraLens /></div>
          <div className="aspect-square w-full"><CameraLens /></div>
          <div className="aspect-square w-full"><CameraLens /></div>
          <div className="aspect-square w-full"><CameraLens /></div>
          <span className="absolute right-[-2%] top-[-2%] h-[9%] w-[9%] rounded-full bg-[#fff4d6] shadow-[0_0_8px_rgba(255,240,200,.7)]" />
        </div>
      </div>
    )
  }

  if (layout === 'triple-square') {
    return (
      <div className="absolute left-[7%] top-[5%] flex aspect-square w-[48%] items-center justify-center rounded-[22%] border border-white/20 bg-[#0e121c]/85 p-[9%] shadow-[0_10px_24px_rgba(0,0,0,.5),inset_0_1px_1px_rgba(255,255,255,.22)]">
        <div className="grid h-full w-full grid-cols-2 grid-rows-2 place-items-center gap-[6%]">
          <div className="aspect-square w-full"><CameraLens /></div>
          <div className="aspect-square w-full"><CameraLens /></div>
          <div className="aspect-square w-full"><CameraLens /></div>
          <span className="h-[28%] w-[28%] rounded-full bg-[#fff4d6] shadow-[0_0_6px_rgba(255,240,200,.6)]" />
        </div>
      </div>
    )
  }

  if (layout === 'dual-island') {
    return (
      <div className="absolute left-[7%] top-[5%] flex w-[40%] items-center justify-around rounded-[28%] border border-white/25 bg-[#0e121c]/80 p-[7%] shadow-[0_8px_18px_rgba(0,0,0,.45)]">
        <div className="aspect-square w-[43%]"><CameraLens /></div>
        <div className="flex flex-col items-center gap-[6px]">
          <div className="aspect-square w-[43%]"><CameraLens /></div>
          <span className="h-[5px] w-[5px] rounded-full bg-[#fff4d6]" />
        </div>
      </div>
    )
  }

  return (
    <div className="absolute left-[7%] top-[5%] flex w-[32%] flex-col items-center gap-[9%] rounded-[32%] border border-white/20 bg-[#0e121c]/85 p-[8%] shadow-[0_8px_20px_rgba(0,0,0,.45),inset_0_1px_1px_rgba(255,255,255,.2)]">
      <div className="aspect-square w-full"><CameraLens /></div>
      <div className="aspect-square w-full"><CameraLens /></div>
      <span className="h-[6px] w-[6px] rounded-full bg-[#fff4d6]" />
    </div>
  )
}

function PhoneShell({ render, view = 'front', colorBody, className = '' }) {
  const bodyBg = colorBody || render.body
  const isFront = view === 'front'

  return (
    <div
      className={`phone-body relative aspect-[9/18.6] ${className}`}
      style={{ background: render.frame }}
    >
      {/* Side hardware buttons */}
      <span className="absolute -left-[1.4%] top-[20%] h-[5.5%] w-[1.4%] rounded-l-sm bg-white/35" />
      <span className="absolute -left-[1.4%] top-[29%] h-[8%] w-[1.4%] rounded-l-sm bg-white/35" />
      <span className="absolute -right-[1.4%] top-[24%] h-[10%] w-[1.4%] rounded-r-sm bg-white/35" />

      <div
        className="phone-screen relative"
        style={{ background: isFront ? render.screen : bodyBg }}
      >
        {isFront ? (
          <>
            {/* Wallpaper light blooms */}
            <div
              className="absolute -left-[35%] top-[12%] h-[62%] w-[130%] rounded-full opacity-50 blur-2xl"
              style={{ background: `radial-gradient(circle, ${render.screenAccent}, transparent 68%)` }}
            />
            <div
              className="absolute -right-[30%] top-[48%] h-[45%] w-[110%] rounded-full opacity-40 blur-2xl"
              style={{ background: 'radial-gradient(circle, #8055FF, transparent 70%)' }}
            />
            <div className="absolute inset-x-[8%] top-[30%] aspect-square rounded-full border border-white/20" />
            <div className="absolute inset-x-[18%] top-[36%] aspect-square rounded-full border border-white/10" />

            {/* Dynamic island */}
            <div className="absolute left-1/2 top-[2.6%] h-[3.1%] w-[27%] -translate-x-1/2 rounded-full bg-[#05070c] shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
              <span className="absolute right-[13%] top-1/2 h-[45%] w-[12%] -translate-y-1/2 rounded-full bg-[#16233d]" />
            </div>

            {/* Lock screen */}
            <div className="absolute inset-x-0 top-[9%] text-center text-white">
              <div className="font-mono text-[clamp(6px,0.72em,11px)] tracking-[0.16em] text-white/70">SAT, 26 DEC</div>
              <div className="mt-[2%] font-display text-[clamp(22px,3.1em,44px)] font-light leading-none tracking-tight">09:41</div>
            </div>

            {/* Bottom UI hints */}
            <div className="absolute inset-x-[12%] bottom-[4%] flex items-center justify-between text-white/55">
              <span className="h-[5px] w-[5px] rounded-full bg-white/70" />
              <span className="h-[3px] w-[26%] rounded-full bg-white/75" />
              <span className="h-[5px] w-[5px] rounded-full bg-white/70" />
            </div>
            <div className="absolute right-[9%] top-[3.2%] flex items-center gap-[3px] text-white/80">
              <span className="h-[5px] w-[8px] rounded-[1px] bg-white/75" />
              <span className="h-[5px] w-[5px] rounded-full bg-white/75" />
            </div>
          </>
        ) : (
          <>
            {/* Back glass texture & brand mark */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_22%,rgba(255,255,255,.22),transparent_48%)]" />
            <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(135deg,rgba(255,255,255,.07)_0px,rgba(255,255,255,.07)_1px,transparent_1px,transparent_5px)]" />
            <CameraModule layout={render.cameraLayout} />
            <div className="absolute inset-x-0 bottom-[11%] text-center font-display text-[clamp(7px,0.85em,13px)] font-semibold tracking-[0.42em] text-white/45">
              SAGAR
            </div>
          </>
        )}
        <div className="phone-glass-sheen" />
      </div>
    </div>
  )
}

/**
 * Bespoke CSS/SVG 3D smartphone renderer.
 * Renders crisp, colour-accurate device visuals in four studio angles.
 */
export default function PhoneRender({
  render,
  view = 'duo',
  size = 'md',
  colorBody,
  interactive = false,
  className = '',
}) {
  const stageRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const width = sizeMap[size] || sizeMap.md

  const onMove = (e) => {
    if (!interactive) return
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -py * 12, y: px * 14 })
  }

  const onLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <div
      ref={stageRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`phone-stage relative flex items-center justify-center ${width} ${className}`}
    >
      <div
        className="phone-tilt relative flex items-center justify-center"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        {(view === 'duo' || view === 'hero') && (
          <PhoneShell
            render={render}
            view="back"
            colorBody={colorBody}
            className="absolute -left-[34%] top-[3%] w-[78%] -rotate-[13deg] scale-[.92] opacity-95"
          />
        )}
        {view === 'front' || view === 'duo' || view === 'hero' ? (
          <PhoneShell
            render={render}
            view="front"
            className={`relative z-10 w-full ${view === 'hero' ? 'rotate-[6deg]' : 'translate-x-[18%] rotate-[5deg]'}`}
          />
        ) : (
          <PhoneShell render={render} view="back" colorBody={colorBody} className="relative z-10 w-full" />
        )}
        {view === 'hero' && (
          <div
            className="pointer-events-none absolute -left-[38%] top-[3%] h-[70%] w-[70%] rounded-full opacity-45 blur-3xl"
            style={{ background: render.accent }}
          />
        )}
      </div>
    </div>
  )
}
