import { Activity, ArrowUpRight, Box, CheckCheck, Droplets, Orbit, Route, Send, Thermometer } from 'lucide-react'
import type { Project } from '../data/projects'
import { useLanguage } from '../language'
import { ProjectArtwork } from './Artwork'

const programs = {
  agriculture: ['Telegram', Send],
  greenhouse: ['Arduino', Activity],
  robot: ['EV3 · BFS', Route],
  solar: ['OpenGL', Orbit],
} as const

export function AppPreview({ project }: { project: Project }) {
  const { t } = useLanguage()
  const kind = project.artwork
  const [name, Icon] = programs[kind as keyof typeof programs] ?? [project.title, Box]
  return (
    <span className={'app-preview preview-' + kind} aria-hidden="true">
      <span className="title-strip">
        <Icon size={16} />
        {name}
        <ArrowUpRight size={17} />
      </span>
      <span className="app-stage">
        {kind === 'agriculture' && (
          <span className="chat-demo">
            <span className="chat-nav">
              <b>RO</b>
              <i />
              <i />
              <i />
            </span>
            <span className="chat-feed">
              <span className="chat-head">
                <Send size={18} />
                {t('Agro Telegram')}
              </span>
              <span className="bubble">
                /start <CheckCheck size={14} />
              </span>
              <span className="bubble">{t('¿Qué quieres hacer?')}</span>
              <span className="bubble">
                {t('Registrar jornada')} <CheckCheck size={14} />
              </span>
              <span className="bubble">
                {t('Jornada registrada')} <b>✓</b>
              </span>
            </span>
          </span>
        )}
        {kind === 'greenhouse' && (
          <>
            <ProjectArtwork kind={kind} />
            <span className="meters">
              <span>
                <Thermometer />
                24 °C
              </span>
              <span>
                <Droplets />
                68 %
              </span>
            </span>
          </>
        )}
        {kind === 'robot' && (
          <svg viewBox="0 0 400 180" className="route-map">
            <path d="M58 139V42H151V92H245V44H342V139" fill="none" stroke="#738eaa" strokeDasharray="4 5" strokeWidth="3" />
            <path
              className="route-line"
              pathLength="1"
              d="M58 139V42H151V92H245V44H342V139"
              fill="none"
              stroke="#b24a25"
              strokeWidth="4"
            />
            <g fill="#174478">
              {[
                [58, 139],
                [58, 42],
                [151, 42],
                [151, 92],
                [245, 92],
                [245, 44],
                [342, 44],
                [342, 139],
              ].map(([x, y]) => (
                <circle key={x + '-' + y} cx={x} cy={y} r={5} />
              ))}
            </g>
            <g className="route-robot" fill="#fcda80" stroke="#151933" strokeWidth="2">
              <rect x="-14" y="-13" width="28" height="26" rx="4" />
              <path d="M-9-13v-6h18v6M-9 13v6h18v-6M-5-5h10v10H-5z" fill="#151933" />
            </g>
          </svg>
        )}
        {kind === 'solar' && (
          <svg viewBox="0 0 400 180" className="orbit-render">
            <g transform="translate(200 90) rotate(-13)">
              {[46, 88, 124, 165].map((r, i) => (
                <g key={r}>
                  <ellipse rx={r} ry={r * 0.37} fill="none" stroke="#afc7e0" strokeWidth=".85" />
                  <circle
                    className="planet"
                    r={5 + i}
                    fill={['#9acefb', '#fe9975', '#bce9db', '#ffdc91'][i]}
                    style={{
                      offsetPath:
                        "path('M" +
                        r +
                        ' 0 A' +
                        r +
                        ' ' +
                        r * 0.37 +
                        ' 0 1 1 ' +
                        -r +
                        ' 0 A' +
                        r +
                        ' ' +
                        r * 0.37 +
                        ' 0 1 1 ' +
                        r +
                        " 0Z')",
                      animationDuration: 7 + i * 4 + 's',
                      animationDelay: -3 - i * 6 + 's',
                    }}
                  />
                </g>
              ))}
            </g>
            <circle cx="200" cy="90" r="15" fill="#ffb860" />
          </svg>
        )}
      </span>
    </span>
  )
}
