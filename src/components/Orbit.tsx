import { MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { personal } from '../data/personal'
import { useLanguage } from '../language'
import orbital from './orbital.svg?raw'

const artwork = { __html: orbital }

export function Orbit({ location }: { location: string }) {
  const { t } = useLanguage()
  const [run, setRun] = useState<number | null>(null)

  useEffect(() => {
    if (run === null) return
    const reset = window.setTimeout(() => setRun(null), 4800)
    return () => window.clearTimeout(reset)
  }, [run])

  return (
    <div className="orbit-panel">
      <div className="orbit-visual">
        <div className="orbits-float">
          <div className="orbit-scene">
            <div className="orbital" data-running={run !== null ? '' : undefined}>
              {run !== null && <div className="mini-processes" key={run} aria-hidden="true">
                <span>&gt; pwd<b>/home/rafael</b></span>
                <span>&gt; ls<b>{t('Proyectos')}/</b></span>
              </div>}
              <div aria-hidden="true" dangerouslySetInnerHTML={artwork}/>
              <button type="button" className="terminal-button" aria-label={t('Ejecutar whoami en el terminal')} onClick={() => setRun(value => (value ?? 0) + 1)}>
                {run === null && <span className="terminal-hint" aria-hidden="true">
                  <svg viewBox="24 24 104 104" width="104" height="104" focusable="false">
                    <path d="M29 29L110 55 86 72 121 106Q127 112 121 118L117 122Q112 126 106 120L72 86 55 110Z" fill="#fff" stroke="#242222" strokeWidth="5.5" strokeLinejoin="round"/>
                  </svg>
                </span>}
                {run !== null && <span className="terminal-lines" key={run} aria-hidden="true">
                  <span className="terminal-command">&gt; whoami</span>
                  <span className="terminal-name">{personal.name}</span>
                  <span className="terminal-next">&gt; help <b>[`]</b></span>
                </span>}
              </button>
            </div>
            <span className="orbit-cross one" aria-hidden="true">+</span>
            <span className="orbit-cross two" aria-hidden="true">+</span>
          </div>
        </div>
      </div>
      <span className="sr-only" role="status">{run !== null && <span key={run}>{personal.name}</span>}</span>
      <div className="orbit-location">
        <span className="location"><MapPin size={15} aria-hidden="true"/>{location}</span>
      </div>
    </div>
  )
}
