import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { personal } from '../data/personal'
import { useLanguage } from '../language'
import orbital from './orbital.svg?raw'

const artwork = { __html: orbital }

export function Orbit({ location }: { location: string }) {
  const { t } = useLanguage()
  const [runs, setRuns] = useState(0)

  return (
    <div className="orbit-panel">
      <div className="orbit-visual">
        <div className="orbits-float">
          <div className="orbit-scene">
            <div className="orbital" data-running={runs > 0 ? '' : undefined}>
              <div aria-hidden="true" dangerouslySetInnerHTML={artwork}/>
              <button type="button" className="terminal-button" aria-label={t('Ejecutar whoami en el terminal')} onClick={() => setRuns(value => value + 1)}>
                <span className="terminal-hint" aria-hidden="true">↵</span>
                {runs > 0 && <span className="terminal-lines" key={runs} aria-hidden="true">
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
      <span className="sr-only" role="status">{runs > 0 && <span key={runs}>{personal.name}</span>}</span>
      <div className="orbit-location">
        <span className="location"><MapPin size={15} aria-hidden="true"/>{location}</span>
      </div>
    </div>
  )
}
