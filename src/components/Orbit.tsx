import { MapPin, MousePointer } from 'lucide-react'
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
              <div aria-hidden="true" dangerouslySetInnerHTML={artwork}/>
              <button type="button" className="terminal-button" aria-label={t('Ejecutar whoami en el terminal')} onClick={() => setRun(value => (value ?? 0) + 1)}>
                {run === null && <span className="terminal-hint" aria-hidden="true"><MousePointer size={16} strokeWidth={1.8}/></span>}
                {run !== null && <span className="terminal-lines" key={run} aria-hidden="true">
                  <span className="terminal-command">&gt; whoami</span>
                  <span className="terminal-name">{personal.name}</span>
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
