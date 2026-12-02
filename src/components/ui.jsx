import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

// Aparece suavemente ao entrar na tela
export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  )
}

// Título com trecho em destaque: ['antes ', 'ênfase', ' depois']
export function Title({ parts, className = '' }) {
  const [a, em, b] = parts
  return (
    <h2 className={`font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl ${className}`}>
      {a}
      <span className="em">{em}</span>
      {b}
    </h2>
  )
}

// Rótulo numerado de seção: (01) — Sobre mim
export function SectionLabel({ index, children }) {
  return (
    <div className="mb-8 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
      <span className="text-accent-text">({String(index).padStart(2, '0')})</span>
      <span className="h-px w-10 bg-line" />
      <span>{children}</span>
    </div>
  )
}

// Faixa rolante infinita
export function Marquee({ items, fast = false, className = '', itemClassName = '' }) {
  const loop = [...items, ...items]
  return (
    <div className={`marquee relative flex overflow-hidden ${className}`} aria-hidden="true">
      <div className={`marquee-track flex w-max shrink-0 ${fast ? 'animate-marquee-fast' : 'animate-marquee'}`}>
        {loop.map((item, i) => (
          <span key={i} className={`flex items-center whitespace-nowrap ${itemClassName}`}>
            {item}
            <span className="mx-6 text-accent-text">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

// Contador que sobe ao entrar na tela
export function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setValue(to)
      return
    }
    let frame
    const start = performance.now()
    const duration = 1400
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to, reduce])

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}
