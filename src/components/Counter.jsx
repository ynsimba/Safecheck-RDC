import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function Counter({ value, suffix = '', label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (latest) => setCount(Math.round(latest)),
    })

    return () => controls.stop()
  }, [inView, value])

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-brand/25 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <span className="absolute left-0 top-0 h-full w-1 bg-brand/70 transition group-hover:bg-brand" />

      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-navy/55">Indicateur cle</p>

      <div className="mt-4 flex items-end gap-2">
        <p className="text-4xl font-semibold leading-none text-navy sm:text-5xl">
          {new Intl.NumberFormat('fr-FR').format(count)}
          {suffix}
        </p>
      </div>

      <p className="mt-4 text-sm font-medium leading-relaxed text-navy/75">{label}</p>

      <div className="mt-5 h-px w-full bg-gradient-to-r from-brand/60 via-brand/30 to-transparent" />
    </div>
  )
}
