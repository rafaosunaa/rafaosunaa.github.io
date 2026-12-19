import { SectionTitle } from './SectionTitle'
import { useLanguage } from '../language'
import { assetUrl } from '../assets'
import { Fragment, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, Ref } from 'react'
import { CirclePlus, ChevronLeft, ChevronRight, Expand, CodeXml, GitFork, Play } from 'lucide-react'
import { LayoutGrid, List, FileText, X, Square, Minus, Copy, FolderOpen } from './PixelIcons'
import { categories, projects } from '../data/projects'
import type { Category, Project } from '../data/projects'
import { AppPreview } from './AppPreviews'
import { ProjectFolder, folderName } from './ProjectFolder'
import { ProjectArtwork } from './Artwork'
import { SectionEdge } from './SectionEdge'

const filters = ['Todos', ...categories] as const
const featured = projects.filter((project) => project.featured)

function searchable(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
}

function navigateExplorer(event: KeyboardEvent<HTMLUListElement>) {
  if (!event.key.startsWith('Arrow') || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const grid = event.currentTarget
  const entries = Array.from(grid.querySelectorAll<HTMLButtonElement>('.catalog-entry'))
  const index = entries.findIndex((entry) => entry === event.target)
  if (index < 0) return

  let next = entries[index + (event.key === 'ArrowLeft' ? -1 : 1)]
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    // The practice section starts on a fresh row even when the previous row isn't full.
    const current = entries[index].getBoundingClientRect()
    const direction = event.key === 'ArrowUp' ? -1 : 1
    const candidates = entries
      .map((entry) => {
        const box = entry.getBoundingClientRect()
        return { entry, dy: (box.top - current.top) * direction, dx: Math.abs(box.left - current.left) }
      })
      .filter((item) => item.dy > 1)
    next = candidates.sort((a, b) => a.dy - b.dy || a.dx - b.dx)[0]?.entry
  }
  if (next) {
    event.preventDefault()
    next.focus()
  }
}

function ProjectMeta({ project }: { project: Project }) {
  const { t } = useLanguage()
  if (project.practices) return <span className="project-meta">{t('Prácticas por área')}</span>
  return (
    <span className="project-meta">
      {t(project.category)}
      {project.context && ` · ${t(project.context)}`}
    </span>
  )
}

function ProjectGallery({ project }: { project: Project }) {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const images = project.gallery
  if (!images?.length)
    return (
      <figure className="dialog-art">
        <ProjectArtwork kind={project.artwork} />
        <figcaption className="art-caption">{t('Ilustración conceptual')}</figcaption>
      </figure>
    )

  const image = images[index]
  const move = (step: number) => setIndex((current) => (current + step + images.length) % images.length)
  return (
    <figure
      className="project-gallery"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}
    >
      <a
        className="gallery-view"
        href={assetUrl(image.src)}
        target="_blank"
        rel="noopener noreferrer"
        title={t('Abrir imagen original')}
        aria-label={t('Abrir imagen original') + ' · ' + t(image.alt)}
      >
        <img key={image.src} src={assetUrl(image.src)} alt={t(image.alt)} />
        <span className="os-key">
          <Expand size={17} />
        </span>
      </a>
      <figcaption>
        <span aria-live="polite">{t(image.alt)}</span>
        {images.length > 1 && (
          <div className="gallery-controls">
            <button type="button" className="os-key" aria-label={t('Imagen anterior')} onClick={() => move(-1)}>
              <ChevronLeft size={18} />
            </button>
            {index + 1} / {images.length}
            <button type="button" className="os-key" aria-label={t('Imagen siguiente')} onClick={() => move(1)}>
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </figcaption>
    </figure>
  )
}

export type OpenProject = (project: Project, trigger: HTMLButtonElement) => void

export function Projects({ ref }: { ref: Ref<OpenProject> }) {
  useImperativeHandle(ref, () => openProject)
  const { t } = useLanguage()
  const [category, setCategory] = useState<Category | 'Todos'>('Todos')
  const [folders, setFolders] = useState(true)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Project | null>(null)
  const [minimized, setMinimized] = useState<Project[]>([])
  const savedWindows = useRef(new Map<string, { scroll: number; maximized: boolean; trigger: HTMLButtonElement | null }>())
  const [maximized, setMaximized] = useState(false)
  const status = useRef<HTMLSpanElement>(null)
  const grid = useRef<HTMLUListElement>(null)
  const previous = useRef(new Map<string, DOMRect>())
  const drag = useRef<{ x: number; y: number } | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const terms = searchable(query.trim()).split(/\s+/).filter(Boolean)
  const visible = projects.filter((project) => {
    const sources = [project, ...(project.practices ?? [])]
    if (category !== 'Todos' && !sources.some((item) => item.category === category)) return false
    if (!terms.length) return true
    const termsInProject = sources.flatMap((item) => [
      item.title,
      folderName(item),
      item.category,
      item.context ?? '',
      item.description,
      ...(item.languages ?? []),
      ...item.technologies,
      ...(item.examples ?? []),
    ])
    const text = searchable([...termsInProject, ...termsInProject.map(t)].join(' '))
    return terms.every((term) => text.includes(term))
  })

  function showStatus(project: Project | null) {
    if (status.current)
      status.current.textContent = project
        ? t(project.title) + ' · ' + t(project.practices ? 'Prácticas por área' : project.category)
        : ''
  }

  function snapshot() {
    previous.current.clear()
    showStatus(null)
    if (!folders || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    for (const item of grid.current?.querySelectorAll<HTMLElement>('[data-id]') ?? []) {
      previous.current.set(item.getAttribute('data-id')!, item.getBoundingClientRect())
    }
  }

  useLayoutEffect(() => {
    if (!previous.current.size) return
    for (const item of grid.current?.querySelectorAll<HTMLElement>('[data-id]') ?? []) {
      const old = previous.current.get(item.getAttribute('data-id')!)
      item.getAnimations().forEach((animation) => animation.cancel())
      const box = item.getBoundingClientRect()
      item.animate(
        [
          old
            ? { transform: 'translate(' + (old.x - box.x) + 'px,' + (old.y - box.y) + 'px)' }
            : { opacity: 0, transform: 'scale(.88)' },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 320, easing: 'cubic-bezier(.2,.72,.26,1)' },
      )
    }
    previous.current.clear()
  }, [category, query])

  function startDrag(event: PointerEvent<HTMLElement>) {
    if (maximized || event.button !== 0 || event.pointerType !== 'mouse' || (event.target as Element).closest('button'))
      return
    const box = dialog.current!.getBoundingClientRect()
    drag.current = { x: event.clientX - box.x, y: event.clientY - box.y }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function moveWindow(event: PointerEvent<HTMLElement>) {
    const panel = dialog.current
    if (!panel || !drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    const left = Math.max(0, Math.min(innerWidth - panel.offsetWidth, event.clientX - drag.current.x))
    const top = Math.max(0, Math.min(innerHeight - panel.offsetHeight, event.clientY - drag.current.y))
    panel.style.translate =
      left - (innerWidth - panel.offsetWidth) / 2 + 'px ' + (top - (innerHeight - panel.offsetHeight) / 2) + 'px'
  }

  function openProject(project: Project, button: HTMLButtonElement) {
    const saved = savedWindows.current.get(project.id)
    trigger.current = button.closest('.window-dock') && saved?.trigger?.isConnected ? saved.trigger : button
    setMaximized(saved?.maximized ?? false)
    setMinimized((items) => items.filter((item) => item !== project))
    setSelected(project)
  }

  useLayoutEffect(() => {
    const panel = dialog.current
    if (!selected || !panel) return

    const source = trigger.current?.getBoundingClientRect()
    document.body.classList.add('dialog-open')
    panel.style.translate = ''
    panel.showModal()
    panel.focus({ preventScroll: true })
    const saved = savedWindows.current.get(selected.id)
    if (saved) {
      panel.querySelector<HTMLElement>('.window-page')!.scrollTop = saved.scroll
      savedWindows.current.delete(selected.id)
    }
    const center = () => {
      panel.style.translate = ''
    }
    window.addEventListener('resize', center)
    let opening: Animation | undefined
    if (source?.width && source.height) {
      const target = panel.getBoundingClientRect()
      const x = Math.min(innerWidth, Math.max(0, source.left + source.width / 2)) - (target.left + target.width / 2)
      const y = Math.min(innerHeight, Math.max(0, source.top + source.height / 2)) - (target.top + target.height / 2)
      const scale = Math.max(0.64, Math.min(0.9, source.width / target.width, source.height / target.height))
      opening = panel.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 0.35 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 360, easing: 'cubic-bezier(.22,.68,.23,1)' },
      )
    }

    return () => {
      window.removeEventListener('resize', center)
      opening?.cancel()
      document.body.classList.remove('dialog-open')
    }
  }, [selected])

  return (
    <section className="work dark-section" id="proyectos" aria-labelledby="work-title">
      <SectionEdge />
      <div className="shell">
        <p className="eyebrow">
          <span className="section-mark" /> {t('Portafolio')}
        </p>
        <div className="work-heading">
          <SectionTitle as="h2" id="work-title" effect="keys" dot>
            {t('Proyectos')}
          </SectionTitle>
          <a href="#catalogo" className="pill os-control">
            {t('Ver todos los proyectos')}
          </a>
        </div>
        <div className="work-grid" aria-label={t('Proyectos destacados')}>
          {featured.map((project) => (
            <article key={project.id} className="project">
              <button
                type="button"
                className="project-trigger"
                aria-haspopup="dialog"
                onClick={(event) => openProject(project, event.currentTarget)}
              >
                <span className="art-wrap">
                  <AppPreview project={project} />
                </span>
                <span className="project-label">
                  <ProjectMeta project={project} />
                  <span className="project-name">{t(project.title)}</span>
                  <span className="demo-caption">{t('Simulación visual')}</span>
                </span>
              </button>
            </article>
          ))}
        </div>
        <section className="catalog" id="catalogo" aria-labelledby="catalog-title">
          <div className="catalog-heading">
            <SectionTitle as="h3" id="catalog-title" effect="window">
              {t('Todos los proyectos')}
            </SectionTitle>
            <label className="catalog-search">
              <span className="catalog-prompt" aria-hidden="true">
                &gt;
              </span>
              <input
                type="search"
                placeholder={t('Buscar proyectos')}
                value={query}
                onChange={(event) => {
                  snapshot()
                  setQuery(event.currentTarget.value)
                }}
              />
              <span className="sr-only">{t('Buscar proyectos')}</span>
            </label>
          </div>
          <div className="explorer">
            <div className="catalog-console">
              <div className="catalog-views">
                <button
                  type="button"
                  aria-label={t('Vista de carpetas')}
                  title={t('Vista de carpetas')}
                  aria-pressed={folders}
                  onClick={() => setFolders(true)}
                >
                  <LayoutGrid size={17} />
                </button>
                <button
                  type="button"
                  aria-label={t('Vista de lista')}
                  title={t('Vista de lista')}
                  aria-pressed={!folders}
                  onClick={() => setFolders(false)}
                >
                  <List size={18} />
                </button>
              </div>
              <span className="catalog-path" aria-hidden="true">
                C:\<span>Rafael\</span>
                {t('Proyectos')}
              </span>
              <p className="catalog-count" role="status">
                {visible.length} {t(visible.length === 1 ? 'carpeta' : 'carpetas')}
              </p>
            </div>
            <div className="filters" role="group" aria-label={t('Filtrar proyectos')}>
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  aria-pressed={category === filter}
                  onClick={() => {
                    if (category !== filter) {
                      snapshot()
                      setCategory(filter)
                    }
                  }}
                >
                  {t(filter)}
                </button>
              ))}
            </div>
            {visible.length > 0 ? (
              <ul ref={grid} className={folders ? 'catalog-folders' : 'catalog-list'} onKeyDown={navigateExplorer}>
                {visible.map((project, index) => (
                  <Fragment key={project.id}>
                    {project.practices && !visible[index - 1]?.practices && (
                      <li className="lab-divider">
                        <h4>{t('Prácticas por área')}</h4>
                      </li>
                    )}
                    <li data-id={project.id} className={project.practices ? 'lab-folder' : undefined}>
                      <button
                        type="button"
                        className="catalog-entry"
                        aria-haspopup="dialog"
                        title={folders ? t(project.title) : undefined}
                        onPointerEnter={() => showStatus(project)}
                        onPointerLeave={() => showStatus(null)}
                        onFocus={() => showStatus(project)}
                        onBlur={() => showStatus(null)}
                        onClick={(event) => openProject(project, event.currentTarget)}
                      >
                        {folders ? (
                          <ProjectFolder project={project}>
                            {project.gallery?.length ? (
                              <img className="project-image" src={assetUrl(project.thumbnail ?? project.gallery[0].src)} decoding="async" loading="lazy" alt="" />
                            ) : (
                              <ProjectArtwork kind={project.artwork} />
                            )}
                          </ProjectFolder>
                        ) : (
                          <>
                            <span>
                              <ProjectMeta project={project} />
                              <span className="catalog-name">{t(project.title)}</span>
                            </span>
                            <CirclePlus size={22} strokeWidth={1.4} aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </li>
                  </Fragment>
                ))}
              </ul>
            ) : (
              <div className="catalog-empty">
                <p>{t('No hay proyectos que coincidan con la búsqueda.')}</p>
                <button
                  type="button"
                  className="pill os-control"
                  onClick={() => {
                    setCategory('Todos')
                    setQuery('')
                  }}
                >
                  {t('Restablecer filtros')}
                </button>
              </div>
            )}
            <div className="explorer-status">
              <FolderOpen size={16} />
              <span ref={status} />
              <span>
                {t(category)} · {visible.length} / {projects.length}
              </span>
            </div>
          </div>
        </section>
      </div>
      {minimized.length > 0 && (
        <div className="window-dock">
          {minimized.map((project) => (
            <button
              type="button"
              className="os-key"
              key={project.id}
              aria-label={t('Restaurar') + ' ' + t(project.title)}
              onClick={(event) => openProject(project, event.currentTarget)}
            >
              <FolderOpen size={16} />
              {t(folderName(project))}
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialog}
        className={'project-dialog os-frame' + (maximized ? ' maximized' : '')}
        aria-labelledby="project-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
        onClose={() => {
          setSelected(null)
          ;(trigger.current?.isConnected ? trigger.current : grid.current?.querySelector('button'))?.focus({
            preventScroll: true,
          })
        }}
      >
        {selected && (
          <div className="dialog-content">
            <div
              className="title-strip window-handle"
              onPointerDown={startDrag}
              onPointerMove={moveWindow}
              onLostPointerCapture={() => {
                drag.current = null
              }}
            >
              <FolderOpen size={17} />
              <span>{t(folderName(selected))}</span>
              <button
                type="button"
                className="os-key"
                aria-label={t('Minimizar')}
                data-tip={t('Minimizar')}
                onClick={() => {
                  savedWindows.current.set(selected.id, {
                    scroll: dialog.current!.querySelector('.window-page')!.scrollTop,
                    maximized,
                    trigger: trigger.current,
                  })
                  setMinimized((items) => [...items, selected])
                  dialog.current?.close()
                }}
              >
                <Minus size={17} />
              </button>
              <button
                type="button"
                className="os-key"
                aria-label={t(maximized ? 'Restaurar' : 'Maximizar')}
                data-tip={t(maximized ? 'Restaurar' : 'Maximizar')}
                onClick={() => {
                  dialog.current!.style.translate = ''
                  setMaximized(!maximized)
                }}
              >
                {maximized ? <Copy size={15} /> : <Square size={15} />}
              </button>
              <button
                type="button"
                className="dialog-close os-key"
                aria-label={t('Cerrar proyecto')}
                data-tip={t('Cerrar')}
                onClick={() => dialog.current?.close()}
              >
                <X size={19} />
              </button>
            </div>
            <div className="window-page">
              {!selected.practices && <ProjectGallery key={selected.id} project={selected} />}
              <div className="dialog-body">
                <p className="eyebrow">
                  {!selected.practices && t(selected.category)}
                  {selected.practices ? t('Prácticas por área') : selected.context && ` · ${t(selected.context)}`}
                </p>
                <h3 id="project-dialog-title">{t(selected.title)}</h3>
                <p>{t(selected.description)}</p>
                <Examples project={selected} />
                <div className="project-stack">
                  {(
                    [
                      ['Lenguajes', selected.languages],
                      ['Tecnologías y herramientas', selected.technologies],
                    ] as const
                  ).map(([label, items]) =>
                    items?.length ? (
                      <div key={label}>
                        <h4>{t(label)}</h4>
                        <ul className="tags">
                          {items.map((item) => (
                            <li key={item}>{t(item)}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null,
                  )}
                </div>
                {selected.video && (
                  <video controls preload="none" src={assetUrl(selected.video)}>
                    <a href={assetUrl(selected.video)}>{t('Descargar vídeo')}</a>
                  </video>
                )}
                {selected.practices ? (
                  <div className="practice-list">
                    <h4>{t('Material de prácticas')}</h4>
                    {selected.practices.map((item) => (
                      <Practice key={item.id} project={item} />
                    ))}
                  </div>
                ) : (
                  <Links project={selected} />
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

function Examples({ project }: { project: Project }) {
  const { t } = useLanguage()
  return project.examples?.length ? (
    <div className="project-details">
      <h4>{t('En detalle')}</h4>
      <ul className="project-examples">
        {project.examples.map((example) => (
          <li key={example}>{t(example)}</li>
        ))}
      </ul>
    </div>
  ) : null
}

function Links({ project }: { project: Project }) {
  const { t } = useLanguage()
  return (
    <div className="link-row">
      {project.github && (
        <a href={project.github} className="pill os-control">
          <GitFork size={17} /> {t('Repositorio')}
        </a>
      )}
      {project.resource && (
        <a href={project.resource.url} className="pill os-control">
          <FileText size={17} /> {t(project.resource.label)}
        </a>
      )}
      {project.walkthrough && (
        <a href={project.walkthrough} className="pill os-control">
          <Play size={17} /> {t('Ver vídeo')}
        </a>
      )}
      {project.demo && (
        <a href={project.demo} className="pill os-control">
          <CodeXml size={17} /> {t('Demo')}
        </a>
      )}
    </div>
  )
}

function Practice({ project }: { project: Project }) {
  const { t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  return (
    <details onToggle={(event) => setExpanded(event.currentTarget.open)}>
      <summary>{t(project.title)}</summary>
      {expanded && (
        <div>
          <ProjectGallery project={project} />
          <p>{t(project.description)}</p>
          <Examples project={project} />
          <Links project={project} />
        </div>
      )}
    </details>
  )
}
