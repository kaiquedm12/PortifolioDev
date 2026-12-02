import Image from 'next/image'
import { useTheme } from '../context/ThemeContext'
import { profile, marqueeTech } from '../data/content'
import { CountUp, Marquee, Reveal, SectionLabel, Title } from './ui'

const About = () => {
  const { c } = useTheme()
  const a = c.about

  return (
    <section id="about" className="pt-28 sm:pt-36">
      <div className="container-x">
        <Reveal>
          <SectionLabel index={1}>{a.label}</SectionLabel>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-[1fr,380px]">
          <div>
            <Reveal>
              <Title parts={a.title} className="max-w-3xl" />
            </Reveal>
            <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
              {a.body.map((p, i) => (
                <Reveal key={i} delay={0.1 + i * 0.05}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15} className="lg:pt-2">
            <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                sizes="(min-width: 1024px) 380px, 100vw"
                className="object-cover transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale"
              />
              <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full border border-white/10 bg-black/60 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white/80 backdrop-blur">
                <span>{profile.name}</span>
                <span>{c.hero.location}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Serviços numerados */}
        <div className="mt-20 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {a.services.map(([title, desc], i) => (
            <Reveal
              key={title}
              delay={i * 0.06}
              className="group border-b border-line py-8 sm:px-6 sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:[&:first-child]:pl-0"
            >
              <span className="font-mono text-xs text-accent-text">0{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-semibold transition-transform duration-300 group-hover:translate-x-1">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
            </Reveal>
          ))}
        </div>

        {/* Números */}
        <div className="grid gap-10 py-20 sm:grid-cols-3">
          {a.stats.map(([n, suffix, label], i) => (
            <Reveal key={label} delay={i * 0.08}>
              <div className="font-display text-7xl font-semibold tracking-tight lg:text-8xl">
                <CountUp to={n} suffix={suffix} />
              </div>
              <p className="mt-2 max-w-[14rem] text-sm text-muted">{label}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="border-y border-line py-6">
        <Marquee items={marqueeTech} itemClassName="font-display text-3xl font-medium text-muted sm:text-4xl" />
      </div>
    </section>
  )
}

export default About
