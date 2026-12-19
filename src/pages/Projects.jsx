import { useEffect, useState } from 'react'
import Icon from '../components/common/Icon'
import { getAssetUrl } from '../api/client'
import { useSiteData } from '../api/useSiteData'
import { projects as fallbackProjects } from '../data/projects'

export default function Projects({ go }) {
  const projects = useSiteData('/projects', fallbackProjects)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (projects.length < 2 || isPaused) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length)
    }, 4800)
    return () => window.clearInterval(timer)
  }, [isPaused, projects.length])

  const goToProject = (index) => {
    setActiveIndex((index + projects.length) % projects.length)
  }

  const safeIndex = projects.length ? Math.min(activeIndex, projects.length - 1) : 0

  return (
    <section className="inner-page">
      <div className="page-title">
        <span className="eyebrow">SELECTED WORK</span>
        <h1>
          Designed with intent.
          <br />
          <i>Detailed for site.</i>
        </h1>
      </div>

      <div
        className="project-slider"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        aria-label="Selected projects slider"
      >
        <div className="project-slider-track" aria-live="polite">
          {projects.map((project, index) => (
            <article className={`project-slide ${project.cls}${index === safeIndex ? ' active' : ''}`} key={project.name}>
              <div className={`project-visual${project.image ? ' has-project-image' : ''}`}>
                {project.image ? (
                  <img className="project-slide-image" src={getAssetUrl(project.image)} alt={`${project.name} preview`} />
                ) : (
                  <div className="mini-building">
                    <i />
                    <i />
                    <i />
                  </div>
                )}
                <span>0{index + 1}</span>
              </div>
              <div className="project-info">
                <div>
                  <small>{project.type}</small>
                  <h2>{project.name}</h2>
                </div>
                <b>{project.meta}</b>
              </div>
            </article>
          ))}
        </div>
        {projects.length > 1 && (
          <>
            <button className="project-slider-arrow previous" type="button" onClick={() => goToProject(safeIndex - 1)} aria-label="Previous project">←</button>
            <button className="project-slider-arrow next" type="button" onClick={() => goToProject(safeIndex + 1)} aria-label="Next project">→</button>
            <div className="project-slider-dots" aria-label="Choose project">
              {projects.map((project, index) => (
                <button
                  className={index === safeIndex ? 'active' : ''}
                  type="button"
                  key={project.name}
                  onClick={() => goToProject(index)}
                  aria-label={`Show ${project.name}`}
                  aria-current={index === safeIndex ? 'true' : undefined}
                />
              ))}
            </div>
            <div className="project-thumbnails" aria-label="Project previews">
              {projects.map((project, index) => (
                <button
                  className={index === safeIndex ? 'active' : ''}
                  type="button"
                  key={`${project.name}-thumbnail`}
                  onClick={() => goToProject(index)}
                  aria-label={`Preview ${project.name}`}
                  aria-current={index === safeIndex ? 'true' : undefined}
                >
                  {project.image ? (
                    <img src={getAssetUrl(project.image)} alt="" />
                  ) : (
                    <span>0{index + 1}</span>
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="project-note">
        <p>Have a reference, sketch or plot dimensions?</p>
        <button className="link-btn" onClick={() => go('contact')}>
          Let's turn it into a buildable design <Icon type="arrow" />
        </button>
      </div>
    </section>
  )
}
