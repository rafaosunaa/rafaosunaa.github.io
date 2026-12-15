import { useLanguage } from '../language'
import { assetUrl } from '../assets'
import { useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { CirclePlus, CodeXml, FileText, GitFork, LayoutGrid, List, Play, X } from 'lucide-react'
import { categories, projects } from '../data/projects'
import type { Category, Project } from '../data/projects'
import { ProjectFolder, folderName } from './ProjectFolder'
import { ProjectArtwork } from './Artwork'
import { SectionEdge } from './SectionEdge'

const filters = ['Todos', ...categories] as const
const featured = projects.filter(project => project.featured)

function searchable(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

function navigateExplorer(event: KeyboardEvent<HTMLUListElement>) {
  if (!event.key.startsWith('Arrow') || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const grid = event.currentTarget
  const entries = Array.from(grid.querySelectorAll<HTMLButtonElement>('.catalog-entry'))
  const index = entries.findIndex(entry => entry === event.target)
  if (index < 0) return

  // Use the rendered grid so vertical moves follow the current viewport and view.
  const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length
  const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }
  const next = entries[index + offsets[event.key]]
  if (next) {
    event.preventDefault()
    next.focus()
  }
}

function ProjectMeta({ project }: { project: Project }) {
  const { t } = useLanguage()
  return <span className="project-meta">{t(project.category)}{project.context && ` · ${t(project.context)}`}</span>
}

function Media({ project }: { project: Project }) {
  const { t } = useLanguage()
  if (project.image) {
    return <img className="project-image" loading="lazy" decoding="async" src={assetUrl(project.image.src)} alt={t(project.image.alt)} />
  }
  return <ProjectArtwork kind={project.artwork} />
}

export function Projects() {
  const { t } = useLanguage()
  const [category, setCategory] = useState<Category | 'Todos'>('Todos')
  const [folders, setFolders] = useState(true)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const terms = searchable(query.trim()).split(/\s+/).filter(Boolean)
  const visible = projects.filter(project => {
    if (category !== 'Todos' && project.category !== category) return false
    if (!terms.length) return true
    const termsInProject = [project.title, folderName(project), project.category, project.context ?? '', project.description, ...project.technologies, ...(project.examples ?? [])]
    const text = searchable([...termsInProject, ...termsInProject.map(t)].join(' '))
    return terms.every(term => text.includes(term))
  })

  function openProject(project: Project, button: HTMLButtonElement) {
    trigger.current = button
    setSelected(project)
  }

  useLayoutEffect(() => {
    const panel = dialog.current
    if (!selected || !panel) return

    const source = trigger.current?.getBoundingClientRect()
    document.body.classList.add('dialog-open')
    panel.showModal()
    let opening: Animation | undefined
    if (source?.width && source.height) {
      const target = panel.getBoundingClientRect()
      const x = Math.min(innerWidth, Math.max(0, source.left + source.width / 2)) - (target.left + target.width / 2)
      const y = Math.min(innerHeight, Math.max(0, source.top + source.height / 2)) - (target.top + target.height / 2)
      const scale = Math.max(.64, Math.min(.9, source.width / target.width, source.height / target.height))
      opening = panel.animate(
        [{ transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: .35 }, { transform: 'none', opacity: 1 }],
        { duration: 360, easing: 'cubic-bezier(.22,.68,.23,1)' },
      )
    }

    return () => {
      opening?.cancel()
      document.body.classList.remove('dialog-open')
    }
  }, [selected])

  return (
    <section className="work dark-section" id="proyectos" aria-labelledby="work-title">
      <SectionEdge/>
      <div className="shell">
        <p className="eyebrow"><span className="section-mark"/> {t('Portafolio')}</p>
        <div className="work-heading">
          <h2 id="work-title" data-title-reveal>{t('Proyectos')}<span className="accent">.</span></h2>
          <a href="#catalogo" className="pill paper-control">{t('Ver todos los proyectos')}</a>
        </div>
        <div className="work-grid" aria-label={t('Proyectos destacados')}>
          {featured.map(project => (
            <article key={project.id} className="project">
              <button type="button" className="project-trigger" aria-label={`${t("Ver destacado")}: ${t(project.title)}`} onClick={event => openProject(project, event.currentTarget)}>
                <span className="art-wrap">
                  <Media project={project} />
                  {!project.image && <span className="art-caption">{t('Ilustración conceptual')}</span>}
                  <span className="project-open" aria-hidden="true"><CirclePlus size={23} strokeWidth={1.4}/></span>
                </span>
                <span className="project-label">
                  <ProjectMeta project={project}/>
                  <span className="project-name">{t(project.title)}</span>
                </span>
              </button>
            </article>
          ))}
        </div>
        <section className="catalog" id="catalogo" aria-labelledby="catalog-title">
          <div className="catalog-heading">
            <h3 id="catalog-title">{t('Todos los proyectos')}</h3>
            <label className="catalog-search">
              <span className="catalog-prompt" aria-hidden="true">&gt;</span>
              <input type="search" placeholder={t('Buscar proyectos')} value={query} onChange={event => setQuery(event.currentTarget.value)} />
              <span className="sr-only">{t('Buscar proyectos')}</span>
            </label>
          </div>
          <div className="explorer">
            <div className="catalog-console">
              <div className="catalog-views">
                <button type="button" aria-label={t('Vista de carpetas')} title={t('Vista de carpetas')} aria-pressed={folders} onClick={() => setFolders(true)}><LayoutGrid size={17}/></button>
                <button type="button" aria-label={t('Vista de lista')} title={t('Vista de lista')} aria-pressed={!folders} onClick={() => setFolders(false)}><List size={18}/></button>
              </div>
              <span className="catalog-path" aria-hidden="true">C:\<span>Rafael\</span>{t('Proyectos')}</span>
              <p className="catalog-count" role="status">{visible.length} {t(visible.length === 1 ? 'proyecto' : 'proyectos')}</p>
            </div>
            <div className="filters" role="group" aria-label={t('Filtrar proyectos')}>
              {filters.map(filter => <button type="button" key={filter} aria-pressed={category === filter} onClick={() => setCategory(filter)}>{t(filter)}</button>)}
            </div>
            {visible.length > 0 ? <ul className={folders ? 'catalog-folders' : 'catalog-list'} key={category} onKeyDown={navigateExplorer}>
              {visible.map(project => <li key={project.id}>
                <button type="button" className="catalog-entry" aria-haspopup="dialog" title={folders ? t(project.title) : undefined} onClick={event => openProject(project, event.currentTarget)}>
                  {folders ? <ProjectFolder project={project}><Media project={project}/></ProjectFolder> : <>
                    <span><ProjectMeta project={project}/><span className="catalog-name">{t(project.title)}</span></span>
                    <CirclePlus size={22} strokeWidth={1.4} aria-hidden="true"/>
                  </>}
                </button>
              </li>)}
            </ul> : <div className="catalog-empty">
              <p>{t('No hay proyectos que coincidan con la búsqueda.')}</p>
              <button type="button" className="pill paper-control" onClick={() => { setCategory('Todos'); setQuery('') }}>{t('Restablecer filtros')}</button>
            </div>}
          </div>
        </section>
      </div>
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} onClose={() => { setSelected(null); trigger.current?.focus({ preventScroll: true }) }}>
        {selected && <div className="dialog-content">
          <button type="button" className="dialog-close paper-control" aria-label={t('Cerrar proyecto')} autoFocus onClick={() => dialog.current?.close()}><X size={22}/></button>
          <figure className="dialog-art">
            <Media project={selected}/>
            {(!selected.image || selected.image.caption) && <figcaption className="art-caption">{t(selected.image?.caption ?? 'Ilustración conceptual')}</figcaption>}
          </figure>
          <div className="dialog-body">
            <p className="eyebrow">{t(selected.category)}{selected.context && ` · ${t(selected.context)}`}</p>
            <h3 id="project-dialog-title">{t(selected.title)}</h3>
            <p>{t(selected.description)}</p>
            {selected.examples?.length ? <ul className="project-examples">{selected.examples.map(example => <li key={example}>{t(example)}</li>)}</ul> : null}
            {selected.technologies.length > 0 && <ul className="tags">{selected.technologies.map(technology => <li key={technology}>{t(technology)}</li>)}</ul>}
            {selected.video && <video controls preload="none" src={assetUrl(selected.video)}><a href={assetUrl(selected.video)}>{t('Descargar vídeo')}</a></video>}
            <div className="link-row">
              {selected.github && <a href={selected.github} className="pill paper-control"><GitFork size={17}/> {t('Repositorio')}</a>}
              {selected.resource && <a href={selected.resource.url} className="pill paper-control"><FileText size={17}/> {t(selected.resource.label)}</a>}
              {selected.walkthrough && <a href={selected.walkthrough} className="pill paper-control"><Play size={17}/> {t('Ver vídeo')}</a>}
              {selected.demo && <a href={selected.demo} className="pill paper-control"><CodeXml size={17}/> {t('Demo')}</a>}
            </div>
          </div>
        </div>}
      </dialog>
    </section>
  )
}
