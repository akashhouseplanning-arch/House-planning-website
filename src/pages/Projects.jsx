import Icon from '../components/common/Icon'
import { useSiteData } from '../api/useSiteData'
import { projects as fallbackProjects } from '../data/projects'

export default function Projects({ go }) {
  const projects = useSiteData('/projects', fallbackProjects)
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

      <div className="project-grid">
        {projects.map((project, index) => (
          <article className={project.cls} key={project.name}>
            <div className="project-visual">
              <div className="mini-building">
                <i />
                <i />
                <i />
              </div>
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

      <div className="project-note">
        <p>Have a reference, sketch or plot dimensions?</p>
        <button className="link-btn" onClick={() => go('contact')}>
          Let's turn it into a buildable design <Icon type="arrow" />
        </button>
      </div>
    </section>
  )
}
