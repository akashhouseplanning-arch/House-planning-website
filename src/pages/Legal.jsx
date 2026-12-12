export default function Legal() {
  return (
    <section className="legal-page" id="legal">
      <div className="legal-heading">
        <span className="eyebrow light">SITE INFORMATION</span>
        <h2>Clear terms for a clear process.</h2>
      </div>
      <div className="legal-grid">
        <article id="privacy">
          <span>01</span>
          <h3>Privacy policy</h3>
          <p>Information shared through this website is used only to understand your enquiry, prepare a response and coordinate the requested house planning service. We do not sell or publish personal information.</p>
        </article>
        <article id="terms">
          <span>02</span>
          <h3>Terms of use</h3>
          <p>Website content is provided for general information. Final scope, drawings, revisions, timelines and fees are confirmed separately with each client before work begins.</p>
        </article>
        <article id="disclaimer">
          <span>03</span>
          <h3>Design disclaimer</h3>
          <p>Planning visuals and estimates are prepared from the information provided by the client. Site, structural and local approval requirements should be verified with the appropriate professionals.</p>
        </article>
      </div>
    </section>
  )
}
