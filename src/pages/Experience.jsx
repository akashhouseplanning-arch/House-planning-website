import Icon from '../components/common/Icon'
import { useSiteData } from '../api/useSiteData'
import { capabilities, experienceSteps as fallbackExperienceSteps } from '../data/experience'

export default function Experience({ go }) {
  const experienceSteps = useSiteData('/experience', fallbackExperienceSteps)
  const siteSettings = useSiteData('/settings', { capabilities })
  const liveCapabilities = Array.isArray(siteSettings?.capabilities) && siteSettings.capabilities.length > 0
    ? siteSettings.capabilities
    : capabilities
  return (
    <section className="inner-page experience-page">
      <div className="page-title split">
        <div>
          <span className="eyebrow">EXPERIENCE</span>
          <h1>
            Drawings informed
            <br />
            by <i>the field.</i>
          </h1>
        </div>
        <p>
          Site experience changes how you design. Details become sharper, coordination becomes easier and
          costly surprises reduce.
        </p>
      </div>

      <div className="timeline">
        {experienceSteps.map((step, index) => (
          <article key={step.title}>
            <div className="timeline-dot">{index + 1}</div>
            <span>{step.period}</span>
            <h2>{step.title}</h2>
            <p>{step.description}</p>
          </article>
        ))}
      </div>

      <div className="capability">
        <div>
          <span className="eyebrow light">THE COMPLETE WORKFLOW</span>
          <h2>Concept - Drawing - Model - Quantity - Site</h2>
        </div>
        <div className="cap-list">
          {liveCapabilities.map((capability) => (
            <span key={capability}>
              <Icon type="check" />
              {capability}
            </span>
          ))}
        </div>
        <button className="primary" onClick={() => go('contact')}>
          Start your project <Icon type="arrow" />
        </button>
      </div>
    </section>
  )
}
