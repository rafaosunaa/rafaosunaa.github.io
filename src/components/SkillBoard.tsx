import { useState } from 'react'
import { skills } from '../data/skills'
import { useLanguage } from '../language'

const chips = [
  ['CPU', 'Lenguajes de programación'],
  ['RAM', 'Sistemas operativos'],
  ['SSD', 'Bases de datos'],
  ['LAN', 'Redes'],
  ['TPM', 'Ciberseguridad'],
  ['GPIO', 'Domótica'],
] as const

const traces = [
  'M210 155H275L325 105H405',
  'M210 185H300L332 217H405',
  'M145 205V237L180 272V304',
  'M55 150H95',
  'M210 170H271V276H400',
  'M149 135V84H235L271 48H400',
  'M260 320V302L326 236H400',
  'M48 75H72L95 98H114V144',
  'M55 228H99L126 255V311',
]

export function SkillBoard() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const [chip, group] = chips[active]
  const items = skills.find((skill) => skill.title === group)?.items ?? ['Arduino', 'Raspberry Pi', 'Sensores', 'Alarmas']
  return (
    <div className="board-layout">
      <div className="board" role="group" aria-label={t('Placa base')}>
        <svg viewBox="0 0 480 340" aria-hidden="true">
          <defs>
            <pattern id="pcb-grid" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="6" cy="6" r=".85" fill="#9ac4ff" opacity=".32" />
            </pattern>
            <pattern id="pcb-pins" width="8" height="12" patternUnits="userSpaceOnUse">
              <path d="M1 1h5v10H1Z" fill="#f3b876" />
            </pattern>
          </defs>
          <rect width="480" height="340" fill="url(#pcb-grid)" />
          <g fill="none" stroke="#90b2d3" strokeWidth="1.25">
            {traces.map((d) => (
              <g key={d}>
                {[0, 4, 8].map((n) => (
                  <path key={n} d={d} transform={'translate(' + n + ' ' + n + ')'} />
                ))}
                <path className="live-track" pathLength="1" d={d} strokeWidth="2" stroke="#ffbf83" />
              </g>
            ))}
            <rect x="10" y="10" width="460" height="320" rx="8" />
            <rect x="97" y="113" width="128" height="113" rx="4" />
            <rect x="105" y="122" width="112" height="95" rx="3" />
            {[20, 460].map((x) => [20, 320].map((y) => <circle key={x + '-' + y} cx={x} cy={y} r={5} fill="#f7ecd9" />))}
            {[48, 72, 96, 120].map((y) => (
              <rect key={y} x="12" y={y} width="28" height="17" fill="#bcd1dd" />
            ))}
            {[58, 82, 106, 130, 154, 178, 202].map((y) => (
              <circle key={y} cx="445" cy={y} r="9" fill="#102e54" strokeWidth="3" />
            ))}
            {[42, 62, 82, 102].map((x) => (
              <rect key={x} x={x} y="265" width="13" height="38" fill="#102e54" />
            ))}
          </g>
          <path d="M128 324h89v12h-89zM224 324h130v12H224zM274 12h126v12H274z" fill="url(#pcb-pins)" />
        </svg>
        {chips.map(([code, title], i) => (
          <button
            type="button"
            key={code}
            aria-pressed={i === active}
            aria-label={code + ' · ' + t(title)}
            className={'chip chip-' + code}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setActive(i)
            }}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            {code}
          </button>
        ))}
      </div>
      <div className="chip-info" aria-live="polite">
        <small>{chip}</small>
        <h4>{t(group)}</h4>
        <ul className="tags" key={chip}>
          {items.map((item) => (
            <li key={item}>{t(item)}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
