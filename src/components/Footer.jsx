import { ArrowUp } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/content'

const Footer = () => {
  const { c } = useTheme()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="container-x overflow-hidden pt-16">
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap font-display text-[12.5vw] font-semibold uppercase leading-none tracking-[-0.05em] text-line lg:text-[8.6rem]"
        >
          {profile.name}
        </p>
      </div>
      <div className="container-x flex flex-col gap-4 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          ©{year} {profile.name}
        </span>
        <span>{c.footer.tagline}</span>
        <a href="#home" className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
          {c.footer.top} <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  )
}

export default Footer
