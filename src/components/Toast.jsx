import { CheckCircle2, Info } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function Toast() {
  const { toasts } = useStore()
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[90] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="glass flex items-center gap-3 rounded-2xl border border-white/15 px-4 py-3 text-sm text-white shadow-2xl animate-hero-enter"
        >
          {t.type === 'success' ? (
            <CheckCircle2 size={18} className="shrink-0 text-[#63E0A8]" />
          ) : (
            <Info size={18} className="shrink-0 text-[#7FA8FF]" />
          )}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  )
}
