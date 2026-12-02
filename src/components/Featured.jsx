import { ArrowUpRight, Check } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { Reveal, SectionLabel, Title } from './ui'

const MOCK_ROWS = [
  [
    { id: 'tx_8f2a', amount: 'R$ 1.250,00', route: '0042 → 0187' },
    { id: 'tx_8f2b', amount: 'R$ 89,90', route: '0311 → 0042' },
  ],
  [{ id: 'tx_8f29', amount: 'R$ 420,00', route: '0187 → 0560', lock: true }],
  [
    { id: 'tx_8f27', amount: 'R$ 32,50', route: '0560 → 0311' },
    { id: 'tx_8f26', amount: 'R$ 2.000,00', route: '0042 → 0999' },
    { id: 'tx_8f25', amount: 'R$ 15,00', route: '0999 → 0187' },
  ],
]

// Painel ilustrativo (não é um print real do projeto)
function MockPanel({ mock }) {
  const dots = ['bg-muted/40', 'bg-amber-400', 'bg-accent']
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/10">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <span className="font-mono text-xs text-muted">{mock.path}</span>
      </div>
      <div className="grid grid-cols-3 gap-3 p-4">
        {mock.cols.map((col, ci) => (
          <div key={col} className="min-w-0">
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
              <span className={`h-1.5 w-1.5 rounded-full ${dots[ci]}`} />
              {col}
              <span className="ml-auto">{MOCK_ROWS[ci].length}</span>
            </div>
            <div className="space-y-2">
              {MOCK_ROWS[ci].map((r) => (
                <div
                  key={r.id}
                  className={`rounded-lg border p-2.5 ${
                    r.lock ? 'border-amber-400/50 bg-amber-400/5' : 'border-line bg-bg/60'
                  }`}
                >
                  <div className="truncate font-mono text-[10px] text-muted">{r.id}</div>
                  <div className="mt-1 truncate text-xs font-semibold sm:text-sm">{r.amount}</div>
                  <div className="mt-0.5 truncate font-mono text-[10px] text-muted">{r.route}</div>
                  {r.lock && <div className="mt-1.5 font-mono text-[9px] uppercase text-amber-500">🔒 lock</div>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-4 py-2 text-right font-mono text-[10px] uppercase tracking-wider text-muted">
        {mock.note}
      </div>
    </div>
  )
}

const Featured = () => {
  const { c } = useTheme()
  const f = c.featured

  return (
    <section id="featured" className="py-28 sm:py-36">
      <div className="container-x">
        <Reveal>
          <SectionLabel index={2}>{f.label}</SectionLabel>
        </Reveal>

        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-sm text-accent-text">PixFlow</p>
              <Title parts={f.title} />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-lg leading-relaxed text-muted">{f.desc}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-3">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent-text" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-2">
              {f.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </Reveal>
            <Reveal delay={0.25}>
              <a
                href="https://github.com/kaiquedm12/PixFlow"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-10"
              >
                {f.cta} <ArrowUpRight size={16} />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <MockPanel mock={f.mock} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Featured
