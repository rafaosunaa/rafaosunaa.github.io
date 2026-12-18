import { useState } from 'react'
import { useLanguage } from '../language'
import { Sun, Moon } from './PixelIcons'

export function ThemeSwitch() {
  const { t } = useLanguage()
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const label = t(dark ? 'Activar modo claro' : 'Activar modo oscuro')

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

  return (
    <button type="button" className="theme-switch os-key" onClick={toggle} aria-label={label} data-tip={label}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
