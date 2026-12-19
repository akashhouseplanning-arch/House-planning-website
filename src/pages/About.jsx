import Icon from '../components/common/Icon'

export default function About({ go }) {
  return (
    <section className="inner-page about-page">
      <div className="page-title">
        <span className="eyebrow">ABOUT THE ENGINEER</span>
        <h1>
          Technical clarity.
          <br />
          <i>Creative perspective.</i>
        </h1>
      </div>

      <div className="about-layout">
        <div className="portrait-card">
          <div className="blueprint-lines" />
          <span>ENGINEER'S NOTE</span>
          <blockquote>"A beautiful design only succeeds when it can be built well."</blockquote>
        </div>

        <div className="story">
          <h2>Hello, I'm the engineer behind Akash House Planning.</h2>
          <p>
            With over three years of hands-on experience in civil engineering and field execution, I understand
            what happens beyond the drawing board. My work brings together practical planning, buildable
            detailing and contemporary design.
          </p>
          <p>
            I work across 2D floor planning, 3D elevations, structural drawings, electrical drawings, plumbing
            drawings, 5D visualization, quantity estimation and site coordination - giving clients one clear
            design direction from concept to construction.
          </p>

          <div className="values">
            <div>
              <b>01</b>
              <h3>Buildability first</h3>
              <p>Every idea is tested against site reality.</p>
            </div>
            <div>
              <b>02</b>
              <h3>Clear communication</h3>
              <p>No jargon - just transparent decisions.</p>
            </div>
            <div>
              <b>03</b>
              <h3>Purposeful design</h3>
              <p>Every square foot earns its place.</p>
            </div>
          </div>

          <button className="primary dark" onClick={() => go('contact')}>
            Let's work together <Icon type="arrow" />
          </button>
        </div>
      </div>
    </section>
  )
}
