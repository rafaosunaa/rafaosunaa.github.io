import { useState } from 'react'
import { useLanguage } from '../language'
import { Sun, Moon } from './PixelIcons'

export function useTheme() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')

  function toggle() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#f4f7fc' : '#091512')
    setDark(!dark)
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      /* Session only */
    }
  }

  return { dark, toggle }
}

export type Theme = ReturnType<typeof useTheme>

export function ThemeSwitch({ dark, toggle, className = 'theme-switch os-key' }: Theme & { className?: string }) {
  const { t } = useLanguage()
  const label = t(dark ? 'Activar modo claro' : 'Activar modo oscuro')
  return (
    <button type="button" className={className} onClick={toggle} aria-label={label} data-tip={label}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
