import { SectionTitle } from './SectionTitle'
import { useLanguage } from '../language'
import { useEffect, useState } from 'react'
import type { OpenProject } from './Projects'
import { SkillBoard } from './SkillBoard'
import { Plus, GitBranch } from 'lucide-react'
import { SectionEdge } from './SectionEdge'
import { experience, volunteering } from '../data/experience'
import type { Milestone } from '../data/experience'
import { education } from '../data/education'
import { certifications } from '../data/certifications'

const chapters = [
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'formacion', label: 'Formación' },
  { id: 'habilidades', label: 'Habilidades' },
]

function Timeline({ items, branch }: { items: Milestone[]; branch: string }) {
  const { t } = useLanguage()
  return (
    <>
      <div className="branch">
        <GitBranch size={16} />
        {branch}
      </div>
      <ol className="timeline">
        {items.map((item, index) => (
          <li key={item.title}>
            <svg className="branch-track" viewBox="0 0 32 100" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M1 0 C1 16 24 6 24 24V76C24 94 1 84 1 100" />
            </svg>
            {item.date && (
              <p className="eyebrow milestone-date">
                {t(item.date)}
                {index === 0 && branch === 'main' && <span className="head-label">HEAD</span>}
              </p>
            )}
            <h4>{t(item.title)}</h4>
            {item.organization && <p className="organization">{t(item.organization)}</p>}
            {item.description && <p>{t(item.description)}</p>}
            {item.responsibilities && (
              <ul>
                {item.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{t(responsibility)}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </>
  )
}

export function Resume({ openProject }: { openProject: OpenProject }) {
  const { t } = useLanguage()
  const [active, setActive] = useState(chapters[0].id)
  useEffect(() => {
    const sections = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((item): item is HTMLElement => Boolean(item))
    let frame = 0

    function updateChapter() {
      frame = 0
      const boundary = window.innerHeight * 0.4
      const chapter = sections.reduce(
        (current, section) => (section.getBoundingClientRect().top <= boundary ? section.id : current),
        chapters[0].id,
      )
      setActive(chapter)
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateChapter)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  return (
    <section id="trayectoria" className="resume" aria-labelledby="resume-title">
      <SectionEdge />
      <div className="shell">
        <svg className="resume-connector" aria-hidden="true" focusable="false">
          <path pathLength="1" />
        </svg>
        <p className="eyebrow">
          <span className="section-mark" /> {t('Currículum')}
        </p>
        <SectionTitle as="h2" id="resume-title" effect="split" dot>
          {t('Trayectoria')}
        </SectionTitle>
        <div className="resume-layout">
          <nav className="chapter-nav" aria-label={t('Capítulos del currículum')}>
            {chapters.map((chapter) => (
              <a key={chapter.id} href={`#${chapter.id}`} aria-current={active === chapter.id ? 'location' : undefined}>
                <span />
                {t(chapter.label)}
              </a>
            ))}
          </nav>
          <div className="resume-content">
            <section id="experiencia">
              <SectionTitle as="h3" effect="branch">
                {t('Experiencia')}
              </SectionTitle>
              <Timeline branch="main" items={[...experience, ...volunteering]} />
            </section>
            <section id="formacion">
              <SectionTitle as="h3" effect="focus">
                {t('Formación')}
              </SectionTitle>
              <Timeline branch="education" items={education} />
              {certifications.length > 0 && (
                <details className="accordion">
                  <summary>
                    {t('Certificaciones y cursos')} <Plus size={19} />
                  </summary>
                  <ul>
                    {certifications.map((item) => (
                      <li key={item.title}>
                        {t(item.title)}
                        {item.organization && ` · ${t(item.organization)}`}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </section>
            <section id="habilidades">
              <SectionTitle as="h3" effect="signal">
                {t('Habilidades')}
              </SectionTitle>
              <SkillBoard openProject={openProject} />
            </section>
          </div>
        </div>
        <div className="resume-end" aria-hidden="true" />
      </div>
    </section>
  )
}
