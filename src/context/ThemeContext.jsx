import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { content } from '../data/content'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  // Padrão: tema escuro e português. O script em _document aplica a classe
  // antes da pintura, evitando o "flash" de tema errado.
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [language, setLanguage] = useState('pt')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setIsDarkMode(localStorage.getItem('darkMode') !== 'false')
    const savedLanguage = localStorage.getItem('language')
    if (savedLanguage === 'en' || savedLanguage === 'pt') setLanguage(savedLanguage)
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    document.documentElement.classList.toggle('dark', isDarkMode)
    localStorage.setItem('darkMode', String(isDarkMode))
  }, [isDarkMode, mounted])

  useEffect(() => {
    if (!mounted) return
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem('language', language)
  }, [language, mounted])

  const toggleDarkMode = useCallback(() => setIsDarkMode((d) => !d), [])
  const toggleLanguage = useCallback(() => setLanguage((l) => (l === 'pt' ? 'en' : 'pt')), [])

  const value = {
    isDarkMode,
    toggleDarkMode,
    language,
    toggleLanguage,
    mounted,
    c: content[language],
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider')
  }
  return context
}
