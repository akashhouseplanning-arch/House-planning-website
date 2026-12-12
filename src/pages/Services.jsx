import { useState } from 'react'
import { useSiteData } from '../api/useSiteData'
import Icon from '../components/common/Icon'
import { services as fallbackServices } from '../data/services'

const serviceShowcases = {
  '2D Planning': {
    eyebrow: 'FEATURED 2D PLANNING',
    heading: 'Selected 2D Plans',
    items: [
      {
        title: 'Mr. Ishwar Ji — Ground Floor Plan',
        detail: '15 × 40 ground floor layout',
        file: '/ishwar-ground-floor-plan.pdf',
      },
      {
        title: 'Mr. Abhishek Ji — Planning',
        detail: 'Residential planning layout',
        file: '/abhishek-planning.pdf',
      },
    ],
  },
  '3D Elevation': {
    eyebrow: 'FEATURED 3D ELEVATIONS',
    heading: 'Selected 3D Exterior Concepts',
    items: [
      {
        title: 'Mr. Rajesh Sharma Ji — Modern Duplex Facade',
        detail: '30 × 50 east-facing G+1 elevation with warm wood & stone cladding',
        image: '/previews/3d-elevation-duplex.jpg',
        deliverables: 'Day & night 3D renders, material palette, parapet & balcony detailing',
      },
      {
        title: 'Mrs. Sunita Verma Ji — Contemporary Corner Elevation',
        detail: '25 × 45 two-side open corner plot with cantilevered pergola',
        image: '/previews/3d-elevation-duplex.jpg',
        deliverables: 'Front & side 3D views, lighting layout, exterior color schedule',
      },
    ],
  },
  '5D Design': {
    eyebrow: 'FEATURED 5D DESIGN',
    heading: 'Design, Quantities & Cost Clarity',
    items: [
      {
        title: 'Mr. Vikram Patel Ji — Complete 5D Residence Package',
        detail: '1,850 sq.ft. G+1 home with stage-wise budget & material schedule',
        image: '/previews/5d-design-model.jpg',
        deliverables: '2D + 3D model linked with BOQ, steel/cement estimates & milestone costing',
      },
      {
        title: 'Mr. Deepak Gupta Ji — 5D Villa Costing & Walkthrough',
        detail: '2,400 sq.ft. courtyard home with interior & exterior cost breakdown',
        image: '/previews/5d-design-model.jpg',
        deliverables: 'Room-wise finish schedule, contractor-ready BOQ & budget variance sheet',
      },
    ],
  },
  'Site Execution': {
    eyebrow: 'FEATURED SITE EXECUTION',
    heading: 'On-Ground Supervision & Quality Checks',
    items: [
      {
        title: 'Mr. Manoj Tiwari Ji — Turnkey Site Supervision',
        detail: '20 × 45 residential build — plinth to finishing stage',
        deliverables: 'Weekly site visits, reinforcement & shuttering checks, mason coordination',
      },
      {
        title: 'Mr. Arvind Joshi Ji — Structural & Finishing Audit',
        detail: '30 × 40 G+2 residence — brickwork, plumbing & electrical alignment',
        deliverables: 'Drawing-to-site verification, curing & concrete quality logs',
      },
    ],
  },
  'Structural Planning': {
    eyebrow: 'FEATURED STRUCTURAL PLANNING',
    heading: 'Safe & Efficient Structural Drawings',
    items: [
      {
        title: 'Mr. Sanjay Mehta Ji — RCC Frame & Foundation Layout',
        detail: '25 × 50 G+2 residential structure',
        image: '/previews/structural-drawing.jpg',
        deliverables: 'Column-beam-footing schedule, slab reinforcement & bar bending details',
      },
      {
        title: 'Mr. Prakash Nair Ji — Seismic-Safe Duplex Structure',
        detail: '30 × 40 plot with open-plan living & double-height foyer',
        image: '/previews/structural-drawing.jpg',
        deliverables: 'Working structural drawings, staircase & lintel detailing',
      },
    ],
  },
  Estimation: {
    eyebrow: 'FEATURED ESTIMATION',
    heading: 'Practical BOQ & Budget Planning',
    items: [
      {
        title: 'Mr. Suresh Yadav Ji — Pre-Construction BOQ',
        detail: '1,500 sq.ft. G+1 home — complete grey structure to finishing estimate',
        deliverables: 'Itemized material quantities, labor rates & stage-wise cashflow plan',
      },
      {
        title: 'Mrs. KavitaDeshmukh Ji — Renovation & Extension Estimate',
        detail: 'First-floor addition (1,100 sq.ft.) with waterproofing & elevation',
        deliverables: 'Comparative contractor quote sheet & material procurement checklist',
      },
    ],
  },
}

export default function Services({ go }) {
  const services = useSiteData('/services', fallbackServices)
  const [activeService, setActiveService] = useState(null)

  const activeShowcase = activeService ? serviceShowcases[activeService] : null

  return (
    <section className="inner-page">
      <div className="page-title split">
        <div>
          <span className="eyebrow">SERVICES</span>
          <h1>
            Everything your home
            <br />
            <i>needs to take shape.</i>
          </h1>
        </div>
        <p>Flexible services for a single drawing or a complete design-to-site package.</p>
      </div>

      <div className="service-grid">
        {services.map((service) => {
          const isSelected = activeService === service.title
          return (
            <article
              className="is-selectable"
              key={service.title}
              role="button"
              tabIndex={0}
              onClick={() => setActiveService(service.title)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setActiveService(service.title)
                }
              }}
              aria-expanded={isSelected}
              aria-controls="service-showcase-modal"
            >
              <span>{service.num}</span>
              <h2>{service.title}</h2>
              <p>{service.text}</p>
            </article>
          )
        })}
      </div>

      {activeShowcase && (
        <div
          className="plan-modal-overlay"
          role="presentation"
          onClick={() => setActiveService(null)}
        >
          <section
            id="service-showcase-modal"
            className="plan-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="featured-plan-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="plan-modal-close"
              type="button"
              onClick={() => setActiveService(null)}
              aria-label={`Close ${activeService}`}
            >
              <Icon type="close" />
            </button>
            <div className="plan-modal-heading">
              <span className="eyebrow">{activeShowcase.eyebrow}</span>
              <h2 id="featured-plan-title">{activeShowcase.heading}</h2>
            </div>
            <div className="planning-gallery">
              {activeShowcase.items.map((item) => (
                <article className="planning-image" key={item.title}>
                  <div className="planning-image-heading">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  {item.file ? (
                    <>
                      <object data={item.file} type="application/pdf" aria-label={item.title}>
                        <a href={item.file} target="_blank" rel="noreferrer">
                          Open plan PDF
                        </a>
                      </object>
                      <a className="plan-open-link" href={item.file} target="_blank" rel="noreferrer">
                        Open full size <Icon type="arrow" />
                      </a>
                    </>
                  ) : (
                    <>
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 8, marginBottom: 12 }}
                        />
                      )}
                      <p style={{ margin: '12px 0', color: 'inherit', opacity: 0.85 }}>
                        <strong>Deliverables:</strong> {item.deliverables}
                      </p>
                      <button
                        type="button"
                        className="plan-open-link"
                        onClick={() => {
                          setActiveService(null)
                          go('contact')
                        }}
                      >
                        Discuss similar project <Icon type="arrow" />
                      </button>
                    </>
                  )}
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      <div className="cta-band">
        <div>
          <span className="eyebrow light">NOT SURE WHAT YOU NEED?</span>
          <h2>
            Tell me about your plot.
            <br />
            We'll find the right starting point.
          </h2>
        </div>
        <button className="primary" onClick={() => go('contact')}>
          Book a consultation <Icon type="arrow" />
        </button>
      </div>
    </section>
  )
}
