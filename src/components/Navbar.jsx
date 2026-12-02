import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile, sections } from '../data/content'

// Relógio ao vivo no horário de Brasília
function useBrasiliaClock() {
  const [time, setTime] = useState('--:--')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Sao_Paulo',
    })
    const update = () => setTime(fmt.format(new Date()))
    update()
    const id = setInterval(update, 15000)
    return () => clearInterval(id)
  }, [])
  return time
}

// Descobre qual seção está visível (scroll-spy)
function useActiveSection() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.findIndex((s) => s.id === entry.target.id)
            if (idx >= 0) setActive(idx)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return active
}

const Navbar = () => {
  const { c, isDarkMode, toggleDarkMode, language, toggleLanguage } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const time = useBrasiliaClock()
  const active = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: c.nav.about, idx: 1 },
    { href: '#projects', label: c.nav.projects, idx: 3 },
    { href: '#stack', label: c.nav.stack, idx: 4 },
    { href: '#languages', label: c.nav.languages, idx: 5 },
    { href: '#contact', label: c.nav.contact, idx: 6 },
  ]

  const iconBtn =
    'grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg hover:text-fg'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-6">
        <a href="#home" className="font-display text-base font-semibold tracking-tight">
          {profile.name}
          <span className="text-accent-text">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                  active === l.idx ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {active === l.idx && <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="mr-2 hidden items-center gap-4 font-mono text-xs text-muted md:flex">
            <span suppressHydrationWarning>{time} BRT</span>
            <span className="h-3 w-px bg-line" />
            <span>
              <span className="text-fg">{String(active + 1).padStart(2, '0')}</span>/
              {String(sections.length).padStart(2, '0')}
              <span className="ml-2 hidden xl:inline">{c.nav.sectionNames[active]}</span>
            </span>
          </div>
          <button
            onClick={toggleLanguage}
            className={`${iconBtn} font-mono text-[11px] font-medium`}
            aria-label={c.nav.lang}
            title={c.nav.lang}
          >
            {language === 'pt' ? 'EN' : 'PT'}
          </button>
          <button
            onClick={toggleDarkMode}
            className={iconBtn}
            aria-label={isDarkMode ? c.nav.themeLight : c.nav.themeDark}
            title={isDarkMode ? c.nav.themeLight : c.nav.themeDark}
          >
            {isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className={`${iconBtn} lg:hidden`}
            aria-label={c.nav.menu}
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="container-x overflow-hidden lg:hidden"
          >
            {links.map((l, i) => (
              <li key={l.href} className="border-t border-line first:border-t-0">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4 font-display text-2xl"
                >
                  <span className="font-mono text-xs text-accent-text">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
