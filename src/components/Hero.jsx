import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Download } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/content'
import { Marquee } from './ui'
import ParticleSphere from './ParticleSphere'

const COMMAND = 'hello_world()'

// Efeito de digitação estilo terminal
function useTyped(text) {
  const reduce = useReducedMotion()
  const [out, setOut] = useState('')
  useEffect(() => {
    if (reduce) {
      setOut(text)
      return
    }
    let i = 0
    const id = setInterval(() => {
      i += 1
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, 70)
    return () => clearInterval(id)
  }, [text, reduce])
  return out
}

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const Hero = () => {
  const { c } = useTheme()
  const typed = useTyped(COMMAND)
  const year = new Date().getFullYear()
  const [first, last] = profile.name.split(' ')

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-[38%] aspect-square w-[130vw] max-w-[860px] -translate-x-1/2 -translate-y-1/2 opacity-55 sm:w-[95vw] lg:left-auto lg:right-[-5%] lg:top-[44%] lg:w-[min(56vw,800px)] lg:translate-x-0 lg:opacity-100">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full"
        >
          <ParticleSphere className="h-full w-full" />
        </motion.div>
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-center py-16">
        {/* Linha de terminal */}
        <motion.p {...fade(0)} className="mb-8 font-mono text-sm text-muted">
          <span className="text-accent-text">~/kaique</span> <span className="text-fg">$</span> {typed}
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
        </motion.p>

        <motion.div {...fade(0.1)} className="mb-8">
          <span className="tag !normal-case !tracking-normal">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {c.hero.available} — {year}
          </span>
        </motion.div>

        <motion.h1
          {...fade(0.2)}
          className="font-display text-[17vw] font-semibold uppercase leading-[0.85] tracking-[-0.04em] sm:text-[14vw] lg:text-[11.5rem]"
        >
          {first}
          <br />
          <span className="text-muted/60">{last}</span>
          <sup className="ml-2 align-top font-mono text-[0.12em] font-normal text-accent-text">®</sup>
        </motion.h1>

        <motion.div {...fade(0.3)} className="mt-6 select-none overflow-hidden whitespace-nowrap font-mono text-sm text-line">
          {'='.repeat(160)}
        </motion.div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr,1fr] lg:items-end">
          <motion.div {...fade(0.4)}>
            <p className="font-display text-2xl font-medium sm:text-3xl">
              {c.hero.role}
              <span className="em block">{c.hero.roleTail}</span>
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{c.hero.pitch}</p>
          </motion.div>

          <motion.div {...fade(0.5)} className="space-y-6 lg:justify-self-end">
            <ul className="space-y-2 font-mono text-xs uppercase tracking-wider text-muted">
              <li>
                <span className="mr-2 text-accent-text">({c.hero.today})</span>
                <span className="text-fg">{c.hero.company}</span>
              </li>
              <li>{c.hero.study}</li>
              <li>{c.hero.location}</li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href={profile.cv} download className="btn-primary">
                <Download size={16} />
                {c.hero.cv}
              </a>
              <a href={profile.socials[0].url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Faixa "role para explorar" */}
      <a href="#about" className="relative block border-y border-line bg-accent py-3 text-accent-ink" aria-label={c.hero.scroll}>
        <Marquee
          fast
          items={Array(8).fill(c.hero.scroll)}
          itemClassName="font-mono text-xs font-medium uppercase tracking-[0.25em] [&>span]:!text-accent-ink"
        />
      </a>
    </section>
  )
}

export default Hero
