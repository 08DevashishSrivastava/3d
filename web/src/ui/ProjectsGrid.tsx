import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects'

const EASE = [0.22, 1, 0.36, 1]

function ProjectCover({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false)
  const src =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots[0]
      : `${import.meta.env.BASE_URL}images/projects/${project.id}.png`

  if (src && !imgError) {
    return (
      <div className="pj-cover">
        <img src={src} alt={`${project.title} preview`} loading="lazy" onError={() => setImgError(true)} />
        <div className="pj-cover-scrim" />
      </div>
    )
  }

  return (
    <div className="pj-cover pj-cover-typo">
      <div className="pj-cover-grid" aria-hidden="true" />
      <div className="pj-cover-typo-inner">
        <span className="pj-cover-kicker">{project.categories[0]}</span>
        <span className="pj-cover-title">{project.title}</span>
        <span className="pj-cover-stack">{project.techStack.slice(0, 4).join(' · ')}</span>
      </div>
    </div>
  )
}

export function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <>
      <motion.div
        className="wk-detail-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      />
      <motion.div
        className="wk-detail pj-modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, scale: 0.985, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.99, y: 8 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <button className="wk-detail-close" onClick={onClose} aria-label="Close project details">
          ✕
        </button>

        <div className="pj-modal-cover">
          <ProjectCover project={project} />
        </div>

        <article className="wk-detail-article">
          <header className="wk-detail-head">
            <div className="pj-modal-badges">
              {project.categories.map((c) => (
                <span key={c} className="wk-badge">
                  {c}
                </span>
              ))}
              {project.status && <span className="pj-status-pill">{project.status}</span>}
            </div>
            <h3 className="wk-detail-title">{project.title}</h3>
            <div className="wk-detail-sub">{project.tagline}</div>
          </header>

          <div className="wk-md">
            <h3>Overview</h3>
            <p>{project.overview}</p>

            <h3>Problem Statement</h3>
            <p>{project.problemStatement}</p>

            <h3>Proposed Solution</h3>
            <p>{project.proposedSolution}</p>

            <h3>Core Features</h3>
            <ul>
              {project.coreFeatures.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>

            <h3>Technology Stack</h3>
            <div className="pj-chip-row">
              {project.techStack.map((t) => (
                <span key={t} className="pj-chip">
                  {t}
                </span>
              ))}
            </div>

            <h3>Architecture</h3>
            <ul>
              {project.architecture.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>

            <h3>Implementation Highlights</h3>
            <ul>
              {project.implementationHighlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>

            {project.testingAndSecurity && project.testingAndSecurity.length > 0 && (
              <>
                <h3>Verified Testing &amp; Security</h3>
                <ul>
                  {project.testingAndSecurity.map((ts, i) => (
                    <li key={i}>{ts}</li>
                  ))}
                </ul>
              </>
            )}

            {project.installation && project.installation.length > 0 && (
              <>
                <h3>Installation</h3>
                <pre>
                  <code>{project.installation.join('\n')}</code>
                </pre>
              </>
            )}

            {project.screenshots && project.screenshots.length > 1 && (
              <>
                <h3>Screenshots</h3>
                <div className="pj-modal-screens">
                  {project.screenshots.map((s, idx) => (
                    <img key={idx} src={s} alt={`${project.title} preview ${idx + 1}`} loading="lazy" />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="wk-detail-links">
            {project.demoUrl && (
              <a
                className="wk-detail-link"
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Deployment <span aria-hidden="true">↗</span>
              </a>
            )}
            <a
              className="wk-detail-link"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Repository <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </motion.div>
    </>
  )
}

export default function ProjectsGrid({
  projects,
  loading,
  selectedCategory,
  onSelectCategory,
  activeProject,
  onOpenProject,
  onCloseProject,
}: {
  projects: ProjectItem[]
  loading: boolean
  selectedCategory: ProjectCategory
  onSelectCategory: (cat: ProjectCategory) => void
  activeProject: ProjectItem | null
  onOpenProject: (p: ProjectItem) => void
  onCloseProject: () => void
}) {
  const [showAllRepos, setShowAllRepos] = useState(false)

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projects.length }
    for (const cat of PROJECT_CATEGORIES) {
      if (cat === 'All') continue
      counts[cat] = projects.filter((p) => p.categories.includes(cat)).length
    }
    return counts
  }, [projects])

  const visibleCategories = useMemo(
    () => PROJECT_CATEGORIES.filter((cat) => (categoryCounts[cat] ?? 0) > 0),
    [categoryCounts]
  )

  const filteredProjects = useMemo(() => {
    const byCat =
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.categories.includes(selectedCategory))

    if (selectedCategory !== 'All' || showAllRepos) {
      return byCat
    }
    return byCat.filter((p) => p.featured)
  }, [projects, selectedCategory, showAllRepos])

  const secondaryCount = useMemo(
    () => projects.filter((p) => !p.featured).length,
    [projects]
  )

  return (
    <section id="projects" className="pj-section">
      <div className="pj-header">
        <div>
          <span className="pj-eyebrow">GitHub-Synced Engineering</span>
          <h2 className="pj-heading">Selected Projects</h2>
        </div>
        <p className="pj-sub">
          Verified repositories, AI middleware, full-stack SaaS platforms, and data science systems.
        </p>
      </div>

      <div className="pj-filters" role="tablist" aria-label="Project categories">
        {visibleCategories.map((cat) => {
          const active = selectedCategory === cat
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              className={`pj-filter-btn${active ? ' is-active' : ''}`}
              onClick={() => onSelectCategory(cat)}
            >
              <span>{cat}</span>
              <span className="pj-filter-count">{categoryCounts[cat]}</span>
            </button>
          )
        })}
      </div>

      {loading ? (
        <div className="pj-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="pj-card pj-skeleton" aria-hidden="true">
              <div className="pj-sk-cover" />
              <div className="pj-sk-line is-lg" />
              <div className="pj-sk-line" />
              <div className="pj-sk-line is-sm" />
            </div>
          ))}
        </div>
      ) : (
        <div className="pj-grid">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              className="pj-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div className="pj-card-media" onClick={() => onOpenProject(project)}>
                <ProjectCover project={project} />
                <span className="pj-cat-badge">{project.categories[0]}</span>
                {project.status && <span className="pj-status-badge">{project.status}</span>}
              </div>

              <div className="pj-card-body">
                <h3 className="pj-card-title">{project.title}</h3>
                <p className="pj-card-desc">{project.description}</p>

                <div className="pj-chip-row">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span key={tech} className="pj-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pj-card-actions">
                  <a
                    className="pj-btn"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                  {project.demoUrl && (
                    <a
                      className="pj-btn is-accent"
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  <button className="pj-btn is-ghost" onClick={() => onOpenProject(project)}>
                    Details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {selectedCategory === 'All' && secondaryCount > 0 && (
        <div className="pj-more-wrap">
          <button
            className="pj-more-btn"
            onClick={() => setShowAllRepos((v) => !v)}
          >
            {showAllRepos
              ? 'Show Featured Projects Only'
              : `View All Projects (+${secondaryCount} more)`}
          </button>
        </div>
      )}

      <AnimatePresence>
        {activeProject && (
          <ProjectDetailModal project={activeProject} onClose={onCloseProject} />
        )}
      </AnimatePresence>
    </section>
  )
}
