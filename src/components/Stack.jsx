import { useTheme } from '../context/ThemeContext'
import { Reveal, SectionLabel, Title } from './ui'

const Stack = () => {
  const { c } = useTheme()

  return (
    <section id="stack" className="border-t border-line py-28 sm:py-36">
      <div className="container-x">
        <Reveal>
          <SectionLabel index={4}>{c.stack.label}</SectionLabel>
        </Reveal>
        <Reveal>
          <Title parts={c.stack.title} className="mb-16" />
        </Reveal>

        <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {c.stackList.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.06} className="border-t border-line py-8">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl font-semibold">{group.title}</h3>
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{group.tagline}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1 text-sm transition-colors hover:border-accent hover:text-accent-text"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stack
