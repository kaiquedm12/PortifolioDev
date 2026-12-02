import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { Reveal, SectionLabel, Title } from './ui'

const Languages = () => {
  const { c } = useTheme()
  const list = c.languagesList
  const [active, setActive] = useState(0)
  const current = list[active]

  return (
    <section id="languages" className="border-t border-line py-28 sm:py-36">
      <div className="container-x">
        <Reveal>
          <SectionLabel index={5}>{c.languages.label}</SectionLabel>
        </Reveal>
        <Reveal>
          <Title parts={c.languages.title} className="mb-16" />
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr),minmax(0,1.1fr)] [&>*]:min-w-0">
          <Reveal>
            <ol role="tablist" aria-orientation="vertical">
              {list.map((lang, i) => (
                <li key={lang.name} className="border-t border-line last:border-b">
                  <button
                    role="tab"
                    aria-selected={active === i}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className="group flex w-full items-baseline gap-6 py-5 text-left"
                  >
                    <span className={`font-mono text-xs ${active === i ? 'text-accent-text' : 'text-muted'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-display text-3xl font-semibold tracking-tight transition-all duration-300 sm:text-4xl ${
                        active === i ? 'translate-x-2 text-fg' : 'text-muted/70 group-hover:text-fg'
                      }`}
                    >
                      {lang.name}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs text-muted">
                <span>{current.file}</span>
                <span>
                  {String(active + 1).padStart(2, '0')}/{String(list.length).padStart(2, '0')}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <pre className="min-h-[220px] overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
                    <code>
                      {current.code.split('\n').map((line, i) => (
                        <div key={i} className="flex">
                          <span className="mr-5 w-5 shrink-0 select-none text-right text-muted/50">{i + 1}</span>
                          <span>{line || ' '}</span>
                        </div>
                      ))}
                    </code>
                  </pre>
                  <div className="border-t border-line px-5 py-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent-text">{c.languages.where}</p>
                    <p className="mt-1 text-sm text-muted">{current.where}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="border-t border-line px-5 py-2 text-right font-mono text-[10px] uppercase tracking-wider text-muted">
                {c.languages.note}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Languages
