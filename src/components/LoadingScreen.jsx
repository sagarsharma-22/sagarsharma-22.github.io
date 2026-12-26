import { useEffect, useState } from 'react'
import { BrandMark } from './Brand'

export default function LoadingScreen() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 950)
    return () => clearTimeout(t)
  }, [])

  if (done) return null

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090B12] transition-opacity duration-500">
      <div className="relative">
        <div className="absolute -inset-6 rounded-full bg-[#246BFD]/25 blur-3xl animate-pulse" />
        <BrandMark className="relative h-16 w-16 animate-float" />
      </div>
      <p className="mt-6 font-display text-lg font-semibold tracking-[0.3em] text-white">SAGAR</p>
      <div className="mt-5 h-[2px] w-36 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#246BFD] to-[#8055FF] shimmer" />
      </div>
    </div>
  )
}
