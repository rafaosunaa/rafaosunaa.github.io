import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CircuitBoard } from './PixelIcons'
import { skills } from '../data/skills'
import { entries } from '../data/projects'
import { useLanguage } from '../language'
import type { OpenProject } from './Projects'

// Feed the selected chip from above, then route its output to the inspector.
function Circuit({ active }: { active: number }) {
  const x = [96, 250, 404][active % 3]
  const y = [73, 180, 287][Math.floor(active / 3)]
  const trace = `M0 ${y - 32}h30l16 -16H${x - 12}l12 12v72l12 12H454l16 -16h30`
  return (
    <svg viewBox="0 0 500 360" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="pcb-grid" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r=".9" fill="#aed4ef" opacity=".36" />
        </pattern>
        <pattern id="pcb-pins" width="8" height="14" patternUnits="userSpaceOnUse">
          <path d="M1 1h5v12H1Z" fill="#f3bf80" />
        </pattern>
      </defs>
      <rect width="500" height="360" fill="url(#pcb-grid)" />
      <rect x="10" y="10" width="480" height="340" rx="4" fill="none" stroke="#90b2d3" />
      {[22, 478].map((x) =>
        [22, 338].map((y) => (
          <circle key={x + '-' + y} cx={x} cy={y} r={5} fill="#f7ecd9" stroke="#0f3050" strokeWidth="2" />
        )),
      )}
      <path d="M65 346h124v14H65zM200 346h49v14h-49zM268 346h158v14H268zM300 0h110v14H300z" fill="url(#pcb-pins)" />
      <g fill="none" stroke="#7097bd" strokeWidth="1.25">
        {[67, 176, 285].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M0 0h46m100 0h50m105 0h50m100 0h49M0 6h46m100 0h50m105 0h50m100 0h49" />
            <path d="M0 15h15l14 14h436l14-14h21" />
          </g>
        ))}
        {[92, 250, 408].map((x) => (
          <path key={x} d={`M${x} 12v308l14 14v20m-7 0v-17l-13-13V12`} />
        ))}
        {[0, 1, 2].map((row) => {
          const y = 123 + row * 104
          return (
            <g key={row}>
              <path d={`M0 ${y - 10}h48l10 10h401l21 -21h20`} />
              <path d={`M0 ${y - 4}h46l10 10h405l21 -21h18`} />
              <circle cx="19" cy={y + 3} r="3" />
            </g>
          )
        })}
      </g>
      <g className="traffic" fill="none">
        {[67, 176, 285].map((row, i) => (
          <path
            key={row}
            pathLength="1"
            style={{ animationDelay: -1.6 * i + 's' }}
            d={`M0 ${row + 15}h15l14 14h436l14-14h21`}
          />
        ))}
      </g>
      <g key={active} fill="none">
        <path className="live-track" pathLength="1" d={trace} strokeWidth="2.5" />
        <path className="board-pulse" pathLength="1" d={trace} strokeWidth="4" />
        {[7, 493].map((cx) => (
          <circle key={cx} className="signal-port" cx={cx} cy={cx === 7 ? y - 32 : y + 32} r="4" />
        ))}
      </g>
    </svg>
  )
}

export function SkillBoard({ openProject }: { openProject: OpenProject }) {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const current = skills[active]
  const project = entries.find((item) => item.id === current.project)!
  return (
    <>
      <p className="board-hint">{t('Selecciona un componente para ver las tecnologías y un proyecto donde las utilicé.')}</p>
      <div className="board-layout">
        <div className="board" role="group" aria-label={t('Placa base')}>
          <Circuit active={active} />
          {skills.map(({ code, label, title, icon: Icon }, i) => (
            <button
              type="button"
              key={code}
              aria-description={t(title)}
              aria-pressed={i === active}
              aria-controls="chip-details"
              className={'chip chip-' + code}
              onClick={() => setActive(i)}
            >
              <span>
                <Icon size={18} />
                {code}
                <i />
              </span>
              <strong>{t(label)}</strong>
            </button>
          ))}
        </div>
        <div id="chip-details" className="chip-info os-frame" aria-live="polite" aria-atomic="true">
          <div className="title-strip">
            <CircuitBoard size={18} />
            {current.code}
          </div>
          <div className="chip-summary" key={current.code}>
            <h4>{t(current.title)}</h4>
            <ul className="tags">
              {current.items.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
            <p>{t(current.example)}</p>
            <button type="button" aria-haspopup="dialog" onClick={(event) => openProject(project, event.currentTarget)}>
              <span>
                <small>{t('Ver proyecto')}</small>
                {t(project.title)}
              </span>
              <ArrowUpRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
