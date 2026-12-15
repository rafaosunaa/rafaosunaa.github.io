import { useEffect, useRef, useState } from 'react'
import { ChevronRight, CircuitBoard, Mail, Send, Terminal, X } from 'lucide-react'
import { useLanguage } from '../language'
import { personal } from '../data/personal'
import { education } from '../data/education'
import { skills } from '../data/skills'
import { projects } from '../data/projects'

const tabs = ['Formación', 'Intereses', 'Habilidades']

export function Properties() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  return (
    <div className="properties os-frame">
      <h3 className="title-strip">
        <CircuitBoard size={19} />
        {t('Propiedades del sistema')}
      </h3>
      <dl>
        <dt>{t('Usuario')}</dt>
        <dd>{personal.name}</dd>
        <dt>{t('Ubicación')}</dt>
        <dd>{t(personal.location)}</dd>
      </dl>
      <div className="property-tabs">
        {tabs.map((tab, i) => (
          <button key={tab} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {t(tab)}
          </button>
        ))}
      </div>
      <div className="property-body" key={active}>
        {active === 0 &&
          education
            .filter((item) => item.organization)
            .map((item) => (
              <p key={item.title}>
                {t(item.title)}
                <small>{t(item.organization!)}</small>
              </p>
            ))}
        {active === 1 && (
          <ul className="tags">
            {personal.interests.map((interest) => (
              <li key={interest}>{t(interest)}</li>
            ))}
          </ul>
        )}
        {active === 2 && (
          <ul className="tags">
            {skills.map((group) => (
              <li key={group.title}>{t(group.title)}</li>
            ))}
          </ul>
        )}
        {active !== 1 && (
          <a href={active === 0 ? '#formacion' : '#habilidades'}>
            {t(active === 0 ? 'Ver formación' : 'Explorar placa base')} <ChevronRight size={16} />
          </a>
        )}
      </div>
    </div>
  )
}

export function MailComposer() {
  const { t } = useLanguage()
  return (
    <form
      className="composer os-frame"
      onSubmit={(event) => {
        event.preventDefault()
        const fields = new FormData(event.currentTarget)
        const encode = (name: string) => encodeURIComponent(String(fields.get(name)).trim())
        window.location.href = 'mailto:' + personal.email + '?subject=' + encode('subject') + '&body=' + encode('body')
      }}
    >
      <h3 className="title-strip">
        <Mail size={18} />
        {t('Nuevo mensaje')}
      </h3>
      <label>
        {t('Para')}
        <input readOnly value={personal.email} />
      </label>
      <label>
        {t('Asunto')}
        <input required name="subject" maxLength={120} />
      </label>
      <textarea aria-label={t('Mensaje')} placeholder={t('Escribe tu mensaje…')} name="body" maxLength={1500} required />
      <button className="os-key" type="submit">
        <Send size={16} />
        {t('Abrir en mi correo')}
      </button>
    </form>
  )
}

const destinations = { about: '#sobre-mi', projects: '#catalogo', contact: '#contacto', skills: '#habilidades' }
const commands = ['help', 'whoami', 'about', 'projects', 'skills', 'contact', 'ls', 'clear', 'exit']

export function ConsoleWindow() {
  const { t } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const [lines, setLines] = useState<string[]>([])

  function launch() {
    if (document.querySelector('dialog[open]') || document.documentElement.hasAttribute('data-preloading')) return
    setLines([])
    dialog.current?.showModal()
    dialog.current?.querySelector('input')?.focus({ preventScroll: true })
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        (event.key !== '`' && event.code !== 'Backquote') ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      )
        return
      event.preventDefault()
      launch()
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [lines])

  function execute(raw: string) {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    if (cmd === 'clear') return setLines([])
    if (cmd === 'exit') return dialog.current?.close()
    if (Object.hasOwn(destinations, cmd)) {
      dialog.current?.close()
      const hash = destinations[cmd as keyof typeof destinations]
      window.location.hash = hash
      document.querySelector(hash)?.scrollIntoView()
      return
    }
    const result =
      cmd === 'help'
        ? commands.join('  ')
        : cmd === 'whoami'
          ? personal.name + ' · ' + t(personal.role)
          : cmd === 'ls'
            ? projects.map((item) => t(item.title)).join('\n')
            : t('Comando desconocido. Prueba help.')
    setLines((previous) => [...previous.slice(-38), '$ ' + cmd, result])
  }

  return (
    <>
      <button
        type="button"
        className="console-launch"
        data-tip={t('Abrir terminal')}
        onClick={launch}
        aria-label={t('Abrir terminal')}
        aria-haspopup="dialog"
      >
        <Terminal size={19} />
      </button>
      <dialog
        className="console-window os-frame"
        ref={dialog}
        aria-label={t('Terminal')}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div>
          <div className="title-strip">
            <Terminal size={18} /> rafael@portfolio ~
            <button type="button" className="os-key" onClick={() => dialog.current?.close()} aria-label={t('Cerrar')}>
              <X size={18} />
            </button>
          </div>
          <div className="shell-output" ref={log} role="log">
            <p>$ whoami</p>
            <p>{personal.name}</p>
            <p>$ help</p>
            <p>{commands.join('  ')}</p>
            {lines.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              const input = event.currentTarget.elements.namedItem('command') as HTMLInputElement
              execute(input.value)
              input.value = ''
              input.focus({ preventScroll: true })
            }}
          >
            <label>
              ${' '}
              <input
                  aria-label={t('Comando')}
                name="command"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={100}
              />
            </label>
            <button type="submit" className="os-key" aria-label={t('Ejecutar')}>
              <ChevronRight size={18} />
            </button>
          </form>
        </div>
      </dialog>
    </>
  )
}
