import { Horizon } from './components/Horizon'
import { ThemeSwitch } from './components/ThemeSwitch'
import { SectionTitle } from './components/SectionTitle'
import { ShortcutIcon } from './components/ShortcutIcon'
import { LanguageSelector, useLanguage } from './language'
import { Properties, ConsoleWindow } from './components/Desktop'
import { Orbit } from './components/Orbit'
import { SectionEdge } from './components/SectionEdge'
import { assetUrl } from './assets'
import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { ArrowDown, Check, CodeXml, BriefcaseBusiness } from 'lucide-react'
import { Copy, Save, Menu, X } from './components/PixelIcons'
import { personal } from './data/personal'
import { Projects, type OpenProject } from './components/Projects'
import { Resume } from './components/Resume'
import { usePointerEffects, usePortfolioMotion } from './components/Motion'

const navigation = [
  ['Proyectos', '#proyectos'], ['Sobre mí', '#sobre-mi'], ['Trayectoria', '#trayectoria'], ['Contacto', '#contacto'],
]

const sectionIds = navigation.map(([, href]) => href.slice(1))

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      let current = ''
      for (const id of ids) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= innerHeight * .4) current = id
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1]
      setActive(current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    schedule()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [ids])
  return active
}

function Header() {
  const { t } = useLanguage()
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      opener.current?.focus()
    }
  }}>
    <div className="shell header-inner">
      <a className="brand" href="#inicio" aria-label={`Rafael Osuna Ventura · ${t("Inicio")}`}>
        <img src={assetUrl('/mark.svg')} width="100" height="40" alt="RO"/>
      </a>
      <div className="header-controls">
        <button className="menu-toggle os-control" aria-label={t(open ? "Cerrar" : "Menú")} ref={opener} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="navigation">
          {open ? <X size={20}/> : <Menu size={20}/>}<span>{t(open ? 'Cerrar' : 'Menú')}</span>
        </button>
        <nav id="navigation" className={`main-nav ${open ? 'is-open' : ''}`} aria-label={t('Navegación principal')}>
          {navigation.map(([label, href], index) => (
            <a key={href} href={href} className="os-control" aria-current={active === href.slice(1) ? 'location' : undefined} onClick={() => setOpen(false)}>
              <ShortcutIcon index={index}/>
              <span className="nav-label">{t(label)}</span>
            </a>
          ))}
        </nav>
        <ConsoleWindow/>
        <ThemeSwitch/>
        <LanguageSelector/>
      </div>
    </div>
  </header>
}

function Hero() {
  const { t } = useLanguage()
  function releaseKey(event: PointerEvent<HTMLDivElement>) {
    if (event.isPrimary) event.currentTarget.querySelector('[data-key-pressed]')?.removeAttribute('data-key-pressed')
  }

  return <section className="hero" id="inicio" aria-labelledby="hero-title">
    <div className="shell">
      <div className="hero-title">
        <p className="eyebrow hero-kicker"><span className="section-mark"/>{t(personal.disciplines)}</p>
        <h1 id="hero-title" aria-label={personal.name}>
          {['base', 'fill'].map(layer => (
            <span key={layer} className={`hero-name hero-name--${layer}`} aria-hidden="true">
              {personal.headline.map(line => <span className="hero-line" key={line}><span>{line}</span></span>)}
            </span>
          ))}
        </h1>
      </div>
      <div className="hero-main">
        <div className="hero-copy">
          <p className="hero-role">{t(personal.role)}</p>
          <p className="hero-tagline">{t(personal.tagline)}</p>
          <div
            className="hero-actions"
            onPointerDown={event => {
              if (!event.isPrimary || event.pointerType === 'mouse' || !(event.target instanceof Element)) return
              event.target.closest('.os-control:not(:disabled)')?.setAttribute('data-key-pressed', '')
            }}
            onPointerUp={releaseKey}
            onPointerCancel={releaseKey}
            onPointerLeave={releaseKey}
          >
            <a className="scroll-link os-control" href="#proyectos">
              {t('Explorar proyectos')}
              <ArrowDown className="scroll-icon" size={16} aria-hidden="true"/>
            </a>
            <DownloadCV/>
          </div>
        </div>
        <Orbit location={t(personal.location)}/>
      </div>
      <nav className="hero-index" aria-label={t('Índice de secciones')}>
        {navigation.map(([label, href], index) => (
          <a key={href} href={href}><ShortcutIcon index={index}/>{t(label)}<i className="idx" aria-hidden="true">{String(index + 1).padStart(2, '0')}</i></a>
        ))}
      </nav>
    </div>
  </section>
}

function DownloadCV() {
  const { t } = useLanguage()
  return <button type="button" className="pill os-control" disabled><Save className="disk" size={18} aria-hidden="true"/> {t('Descargar CV')}</button>
}

function About() {
  const { t } = useLanguage()
  return <section id="sobre-mi" className="about" aria-labelledby="about-title">
    <SectionEdge/>
    <div className="shell">
      <p className="eyebrow"><span className="section-mark"/> {t('Sobre mí')}</p>
      <div className="about-grid">
        <div>
          <SectionTitle as="h2" id="about-title" effect="selection">{t(personal.aboutHeadline)}</SectionTitle>
          <div className="about-copy" data-reveal>
            {personal.photo && <img className="portrait" src={assetUrl(personal.photo)} alt={personal.name} loading="lazy" />}
            <p>{t(personal.bio)}</p>
            <div className="link-row"><DownloadCV/></div>
          </div>
        </div>
        <Properties/>
      </div>
    </div>
  </section>
}

function Contact() {
  const { t } = useLanguage()
  const [copyStatus, setCopyStatus] = useState('')
  const copyTimer = useRef<number | undefined>(undefined)
  const copied = copyStatus === 'Correo copiado.'
  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  async function copyEmail() {
    if (!personal.email) return
    try {
      await navigator.clipboard.writeText(personal.email)
      window.clearTimeout(copyTimer.current)
      setCopyStatus('Correo copiado.')
      copyTimer.current = window.setTimeout(() => setCopyStatus(''), 2400)
    } catch {
      window.clearTimeout(copyTimer.current)
      setCopyStatus('Puedes seleccionar y copiar la dirección de correo.')
    }
  }
  return <footer id="contacto" className="contact">
    <div className="shell">
      <div className="contact-layout">
        <div className="contact-heading">
          <p className="eyebrow"><span className="section-mark"/> {t(personal.location)}</p>
          <SectionTitle as="h2" effect="terminal" dot>{t('Contacto')}</SectionTitle>
        </div>
        <div className="contact-details">
          {personal.email && <p className="email">{personal.email}</p>}
          <div className="link-row">
            {personal.email && (
              <button type="button" className="pill copy-button os-control" onClick={copyEmail}>
                {copied ? <Check size={19} aria-hidden="true"/> : <Copy size={19}/>}
                <span className="copy-label">
                  <span style={{ visibility: copied ? 'hidden' : 'visible' }}>{t('Copiar correo')}</span>
                  {copied && <span className="copy-confirmation">{t('Copiado')}</span>}
                </span>
              </button>
            )}
            {personal.github && <a className="pill os-control" href={personal.github}><CodeXml size={17}/> GitHub</a>}
            {personal.linkedin && <a className="pill os-control" href={personal.linkedin}><BriefcaseBusiness size={17}/> LinkedIn</a>}
            <DownloadCV/>
          </div>
          <p className="copy-status" role="status">{copied ? <span className="sr-only">{t(copyStatus)}</span> : t(copyStatus)}</p>
        </div>
      </div>
      <div className="footer-bar">
        <span>© {new Date().getFullYear()} {personal.name}</span>
        {import.meta.env.VITE_SOURCE_ARCHIVE && <a href={import.meta.env.VITE_SOURCE_ARCHIVE} download>{t('Descargar código fuente')}</a>}
        <a href="/privacidad.html">{t('Privacidad')}</a>
        <a href="#inicio">{t('Volver arriba')}</a>
      </div>
    </div>
    <Horizon/>
  </footer>
}

export default function App() {
  const { t } = useLanguage()
  const openProject = useRef<OpenProject>(null)
  const scope = useRef<HTMLDivElement>(null)
  usePortfolioMotion(scope)
  usePointerEffects(scope)
  return <div ref={scope}>
    <a className="skip-link" href="#contenido">{t('Saltar al contenido')}</a>
    <Header/>
    <main id="contenido" tabIndex={-1}>
      <Hero/>
      <Projects ref={openProject}/>
      <About/>
      <Resume openProject={(project,button)=>openProject.current?.(project,button)}/>
    </main>
    <Contact/>
  </div>
}
