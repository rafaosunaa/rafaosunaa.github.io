import { useState } from 'react'
import { ArrowUpRight, CircuitBoard, Cpu, Database, Network, ShieldCheck, MemoryStick, Radio } from 'lucide-react'
import { skills } from '../data/skills'
import { projects } from '../data/projects'
import { useLanguage } from '../language'
import type { OpenProject } from './Projects'

const modules = [
  {
    code: 'CPU',
    icon: Cpu,
    label: 'Programación',
    group: 'Lenguajes de programación',
    project: 'connect-4',
    example: 'El procesador evalúa las jugadas que explora el algoritmo Minimax.',
  },
  {
    code: 'RAM',
    icon: MemoryStick,
    label: 'Sistemas',
    group: 'Sistemas operativos',
    project: 'admin-sistemas',
    example: 'Al crear una máquina virtual con KVM, asigno parte de la memoria del equipo al sistema invitado.',
  },
  {
    code: 'LAN',
    icon: Network,
    label: 'Redes',
    group: 'Redes',
    project: 'packet-tracer',
    example: 'En Packet Tracer probé cómo cambia la comunicación de un equipo al mover su puerto a otra VLAN.',
  },
  {
    code: 'SSD',
    icon: Database,
    label: 'Datos',
    group: 'Bases de datos',
    project: 'admin-bbdd',
    example: 'Un disparador comprueba el importe de cada movimiento antes de guardar el cambio en la base de datos.',
  },
  {
    code: 'TPM',
    icon: ShieldCheck,
    label: 'Seguridad',
    group: 'Ciberseguridad',
    project: 'redes',
    example:
      'La protección del equipo incluye la gestión de credenciales y la recuperación de datos mediante copias de seguridad.',
  },
  {
    code: 'GPIO',
    icon: Radio,
    label: 'Domótica',
    group: 'Domótica',
    project: 'invernadero',
    example: 'El Arduino lee los sensores y activa el ventilador del invernadero cuando la temperatura alcanza el umbral.',
  },
] as const

// The six connectors meet at the central bus. Only the selected trace carries a pulse.
function Circuit({ active }: { active: number }) {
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
      {modules.map(({ code }, i) => {
        const y = 72 + Math.floor(i / 2) * 108
        const x = i % 2 ? 300 : 200
        const d = 'M' + x + ' ' + y + 'H250V314L272 336H439L454 321V300H500'
        return (
          <g fill="none" stroke="#8ab0c9" key={code}>
            {[-9, -4, 4, 9].map((n) => (
              <path key={n} d={d} transform={'translate(' + n + ' ' + n + ')'} />
            ))}
            <path d={'M0 ' + (y - 12) + 'H46L66 ' + (y + 8) + 'H430L450 ' + (y - 12) + 'H500'} opacity=".65" />
            {active === i && (
              <>
                <path className="live-track" pathLength="1" d={d} strokeWidth="3" stroke="#ffc783" />
                <path className="board-pulse" pathLength="1" d={d} strokeWidth="4" stroke="#fff9dc" />
              </>
            )}
          </g>
        )
      })}
    </svg>
  )
}

export function SkillBoard({ openProject }: { openProject: OpenProject }) {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const current = modules[active]
  const group = skills.find((skill) => skill.title === current.group)!
  const project = projects.find((item) => item.id === current.project)!
  return (
    <>
      <p className="board-hint">{t('Selecciona un componente para ver las tecnologías y un proyecto donde las utilicé.')}</p>
      <div className="board-layout">
        <div className="board" role="group" aria-label={t('Placa base')}>
          <Circuit active={active} />
          {modules.map(({ code, label, icon: Icon }, i) => (
            <button
              type="button"
              key={code}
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
            <h4>{t(group.title)}</h4>
            <ul className="tags">
              {group.items.map((item) => (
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
