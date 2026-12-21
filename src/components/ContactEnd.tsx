import { memo, useEffect, useState } from 'react'
import { useLanguage } from '../language'
import { personal } from '../data/personal'
import { ThemeSwitch, type Theme } from './ThemeSwitch'
import './circuit.css'

// Draw one half of the board and mirror it around the processor.
type Track = { d: string; start?: [number, number]; end?: [number, number]; pulse?: boolean }
const tracks: Track[] = [
  { d: 'M661 75H543L518 50H422L388 16H302', end: [302, 16], pulse: true },
  { d: 'M661 85H535L510 60H394L368 34H216L187 5H-5' },
  { d: 'M661 95H526L501 70H384L358 44H138L94 0H-5', pulse: true },
  { d: 'M661 105H479L438 146H293L249 102H144L101 59H-5' },
  { d: 'M661 115H485L444 156H285L241 112H136L93 69H-5', pulse: true },
  { d: 'M661 125H493L452 166H277L233 122H119L63 178H-5', pulse: true },
  { d: 'M661 135H501L460 176H327L292 211H-5' },
  { d: 'M675 48V32L657 14H562', end: [562, 14], pulse: true },
  { d: 'M675 162V176L650 201H493', end: [493, 201], pulse: true },
  { d: 'M183 79H318L349 110H419', start: [183, 79], end: [419, 110], pulse: true },
  { d: 'M-5 132H66L82 116H103', start: [-5, 132], end: [103, 116] },
  { d: 'M-5 158H48L70 136', start: [-5, 158], end: [70, 136] },
  { d: 'M225 149H148L114 183H92', start: [225, 149], end: [92, 183], pulse: true },
  { d: 'M292 16H245', start: [292, 16], end: [245, 16] },
  { d: 'M243 191H139', start: [243, 191], end: [139, 191] },
  { d: 'M463 35H529L551 57H609', start: [463, 35], end: [609, 57] },
  { d: 'M586 153H531L496 188H364', start: [586, 153], end: [364, 188] },
  { d: 'M191 60H97L73 36H-5', start: [191, 60] },
  { d: 'M-5 93H57L76 112', start: [-5, 93], end: [76, 112] },
  { d: 'M103 190H-5', start: [103, 190] },
  { d: 'M282 91H205', start: [282, 91], end: [205, 91] },
  { d: 'M262 58H309', start: [262, 58], end: [309, 58] },
  { d: 'M304 129H369', start: [304, 129], end: [369, 129] },
  { d: 'M622 185H555', start: [622, 185], end: [555, 185] },
  { d: 'M618 43H660', start: [618, 43], end: [660, 43] },
  { d: 'M96 83H127', start: [96, 83], end: [127, 83] },
]

const Circuit = memo(function Circuit() {
  return (
    <div className="bus" aria-hidden="true">
      <svg viewBox="0 0 1440 210" fill="none" preserveAspectRatio="xMidYMid slice">
        {[0, 1].map((side) => (
          <g key={side} transform={side ? 'translate(1440) scale(-1 1)' : undefined}>
            {tracks.map(({ d, start, end, pulse }, i) => (
              <g key={d}>
                <path d={d} className="trace" opacity={start ? 0.4 : 0.76} />
                {pulse && (
                  <path
                    d={d}
                    pathLength="100"
                    className="signal"
                    style={{ animationDelay: '-' + (i * 0.77 + side * 2.7) + 's' }}
                  />
                )}
                {start && <circle cx={start[0]} cy={start[1]} r="2.8" className="via" />}
                {end && <circle cx={end[0]} cy={end[1]} r="3.5" className="via" />}
              </g>
            ))}
          </g>
        ))}
      </svg>
      <div className="cpu">
        {[0, 90, 180, 270].map((angle) => (
          <div key={angle} className="pins" style={{ transform: 'rotate(' + angle + 'deg)' }} />
        ))}
        <div className="cpu-core">
          <span />
        </div>
      </div>
    </div>
  )
})

const clock = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' })

function CordobaClock() {
  const { t } = useLanguage()
  const [time, setTime] = useState(() => clock.format(new Date()))
  useEffect(() => {
    let timer: number
    function update() {
      setTime(clock.format(new Date()))
      timer = window.setTimeout(update, 60000 - (Date.now() % 60000))
    }
    update()
    return () => window.clearTimeout(timer)
  }, [])
  return (
    <span className="tray">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path d="M1 16V13H4V16ZM6 16V10H9V16ZM11 16V7H14V16ZM16 16V4H19V16Z" />
      </svg>
      {t('Córdoba')} <time dateTime={time}>{time}</time>
    </span>
  )
}

export function ContactEnd({ theme }: { theme: Theme }) {
  const { t } = useLanguage()
  return (
    <div className="closing">
      <Circuit />
      <nav className="footer-bar" aria-label={t('Pie de página')}>
        <div>
          <a href="#inicio">{t('Inicio')}</a>
          <a href="#proyectos">{t('Proyectos')}</a>
          <a href="/privacidad.html">{t('Privacidad')}</a>
        </div>
        <small>
          © {new Date().getFullYear()} {personal.name}
        </small>
        <div>
          <ThemeSwitch {...theme} className="footer-theme" />
          <CordobaClock />
        </div>
        {import.meta.env.VITE_SOURCE_ARCHIVE && (
          <a href={import.meta.env.VITE_SOURCE_ARCHIVE} download>
            {t('Descargar código fuente')}
          </a>
        )}
      </nav>
    </div>
  )
}
