import { ArrowUpRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/content'
import { Reveal, SectionLabel, Title } from './ui'

const Projects = () => {
  const { c } = useTheme()
  const p = c.projects

  return (
    <section id="projects" className="border-t border-line py-28 sm:py-36">
      <div className="container-x">
        <Reveal>
          <SectionLabel index={3}>{p.label}</SectionLabel>
        </Reveal>

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <Title parts={p.title} />
            <p className="mt-5 max-w-lg text-muted">{p.sub}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <a href={profile.socials[0].url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {p.all} <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {c.projectsList.map((proj, i) => (
            <Reveal key={proj.repo} delay={(i % 2) * 0.06} className="bg-bg">
              <a
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col p-7 transition-colors duration-300 hover:bg-surface sm:p-9"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="tag">{proj.tag}</span>
                </div>
                <h3 className="mt-8 flex items-center gap-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  {proj.title}
                  <ArrowUpRight
                    size={22}
                    className="text-accent-text opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                  />
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{proj.desc}</p>
                <p className="mt-6 font-mono text-xs text-muted">{proj.tech.join(' · ')}</p>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
