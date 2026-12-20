import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Icon from '../components/common/Icon'
import SectionHead from '../components/common/SectionHead'
import { useSiteData } from '../api/useSiteData'
import { services as fallbackServices } from '../data/services'
import heroImage from '../assets/house-hero.png'

const serviceIcons = ['plan', 'cube', 'check', 'pin']

const whyReasons = [
  'Practical, buildable planning shaped around your plot',
  'Vastu-aware layouts tailored to your family lifestyle',
  '3D visualization before construction decisions begin',
  'Structural, electrical and plumbing drawing coordination',
  'Clear quantities and BOQ support for better cost clarity',
  'Detailed working drawings that help execution on site',
  'Direct communication with one clear design direction',
  'Support from the first brief through site coordination',
]

export default function Home({ go }) {
  const dimensionFlowRef = useRef(null)
  const services = useSiteData('/services', fallbackServices)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const items = gsap.utils.toArray('.dimension-item')
      if (!items.length) return

      gsap.set(items, { autoAlpha: 0, y: 18 })
      gsap.set(items[0], { autoAlpha: 1, y: 0 })

      const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.8 })
      items.forEach((item, index) => {
        const nextItem = items[(index + 1) % items.length]
        timeline
          .to(item, { autoAlpha: 0, y: -18, duration: 0.35, ease: 'power2.in' })
          .to(nextItem, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out' }, '-=0.08')
      })
    }, dimensionFlowRef)

    return () => context.revert()
  }, [])

  return (
    <>
      <section className="hero" style={{ '--hero': `url(${heroImage})` }}>
        <div className="hero-copy">
          <span className="eyebrow light">AKASH HOUSE PLANNING · DESIGN TO DELIVERY</span>
          <h1>
            Your home, planned
            <br />
            in 2D. <em>Built in 3D.</em>
          </h1>
          <div className="dimension-flow" ref={dimensionFlowRef} aria-label="Design dimensions">
            <span className="dimension-kicker">ONE IDEA · EVERY DETAIL</span>
            <div className="dimension-stage">
              <span className="dimension-item">
                <b>2D</b>
                <small>PLAN</small>
              </span>
              <span className="dimension-item">
                <b>3D</b>
                <small>ELEVATION</small>
              </span>
              <span className="dimension-item">
                <b>4D</b>
                <small>EXPERIENCE</small>
              </span>
              <span className="dimension-item">
                <b>5D</b>
                <small>COST CLARITY</small>
              </span>
            </div>
            <span className="dimension-line" />
          </div>
          <p>
            Vastu-aware plans, distinctive elevations and practical drawings that make every construction
            decision feel simple and confident.
          </p>
          <div className="hero-chip-row" aria-label="Core services">
            <span>2D Planning</span>
            <span>3D Elevation</span>
            <span>5D Design</span>
          </div>
          <div className="hero-actions">
            <button className="primary" onClick={() => go('projects')}>
              Explore projects <Icon type="arrow" />
            </button>
            <button className="text-btn" onClick={() => go('contact')}>
              Discuss your plot
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div>
            <strong>3+</strong>
            <span>
              Years of
              <br />
              field experience
            </span>
          </div>
          <div>
            <strong>50+</strong>
            <span>
              Plans &
              <br />
              site assignments
            </span>
          </div>
          <div>
            <strong>2D-5D</strong>
            <span>
              Complete design
              <br />
              capability
            </span>
          </div>
        </div>
        <div className="scroll-cue">
          SCROLL TO EXPLORE <span />
        </div>
      </section>

      <section className="intro-grid">
        <div>
          <span className="eyebrow">BUILT ON PRACTICAL EXPERIENCE</span>
          <h2>
            Design thinking,
            <br />
            <i>grounded in reality.</i>
          </h2>
        </div>
        <div>
          <p>
            I combine civil engineering knowledge with hands-on field experience to create homes that look
            refined, function beautifully and remain practical to execute.
          </p>
          <button className="link-btn" onClick={() => go('about')}>
            More about my approach <Icon type="arrow" />
          </button>
        </div>
      </section>

      <section className="home-services">
        <SectionHead eyebrow="WHAT I DO" title="One partner, from plan to site." />
        <div className="service-strip">
          {services.slice(0, 4).map((service, index) => (
            <article key={service.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <Icon type={serviceIcons[index]} />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
        <button className="primary dark" onClick={() => go('services')}>
          View all services <Icon type="arrow" />
        </button>
      </section>

      <section className="why-choose" style={{ '--why-image': `url(${heroImage})` }}>
        <div className="why-choose-heading">
          <span className="eyebrow">WHY AKASH HOUSE PLANNING</span>
          <h2>
            A clearer way to move from
            <br />
            <i>idea to buildable home.</i>
          </h2>
          <p>Building trust through practical design, coordinated drawings and honest project clarity.</p>
        </div>

        <div className="why-stats" aria-label="Akash House Planning highlights">
          <div className="why-stat"><strong>3+</strong><span>Years of field experience</span></div>
          <div className="why-stat"><strong>50+</strong><span>Plans & site assignments</span></div>
          <div className="why-stat"><strong>2D–5D</strong><span>Complete design capability</span></div>
          <div className="why-stat"><strong>6</strong><span>Core service areas</span></div>
          <div className="why-stat"><strong>1</strong><span>Clear design direction</span></div>
        </div>

        <div className="why-reasons">
          <div className="why-reasons-heading">
            <span className="eyebrow">THE AKASH DIFFERENCE</span>
            <h3>Reasons to choose a practical design partner</h3>
          </div>
          <div className="why-reason-grid">
            {whyReasons.map((reason) => (
              <div className="why-reason" key={reason}>
                <Icon type="check" />
                <span>{reason}</span>
              </div>
            ))}
          </div>
          <button className="primary dark" onClick={() => go('experience')}>
            Explore the workflow <Icon type="arrow" />
          </button>
        </div>
      </section>
    </>
  )
}
