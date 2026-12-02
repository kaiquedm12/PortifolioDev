import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/content'
import { Reveal, SectionLabel, Title } from './ui'

const Contact = () => {
  const { c } = useTheme()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="border-t border-line py-28 sm:py-36">
      <div className="container-x">
        <Reveal>
          <SectionLabel index={6}>{c.contact.label}</SectionLabel>
        </Reveal>
        <Reveal>
          <Title parts={c.contact.title} className="max-w-4xl lg:text-7xl" />
          <p className="mt-6 max-w-lg text-lg text-muted">{c.contact.sub}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-col gap-4 rounded-2xl border border-line p-3 sm:flex-row sm:items-center sm:pl-6">
            <a
              href={`mailto:${profile.email}`}
              className="min-w-0 flex-1 truncate font-display text-xl font-medium transition-colors hover:text-accent-text sm:text-3xl"
            >
              {profile.email}
            </a>
            <div className="flex gap-2">
              <button onClick={copy} className="btn-ghost" aria-live="polite">
                {copied ? <Check size={16} className="text-accent-text" /> : <Copy size={16} />}
                {copied ? c.contact.copied : c.contact.copy}
              </button>
              <a href={`mailto:${profile.email}`} className="btn-primary">
                {c.contact.send} <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-3">
          {profile.socials.map((s, i) => (
            <Reveal key={s.name} delay={0.1 + i * 0.05}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-line py-6 sm:mr-6"
              >
                <span className="font-display text-2xl font-medium">{s.name}</span>
                <ArrowUpRight
                  size={22}
                  className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-text"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
