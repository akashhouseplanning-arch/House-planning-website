import { useSiteData } from '../api/useSiteData'

const fallbackContent = {
  eyebrow: 'SITE INFORMATION',
  heading: 'Clear terms for a clear process.',
  privacyTitle: 'Privacy policy',
  privacyText: 'Information shared through this website is used only to understand your enquiry, prepare a response and coordinate the requested house planning service. We do not sell or publish personal information.',
  termsTitle: 'Terms of use',
  termsText: 'Website content is provided for general information. Final scope, drawings, revisions, timelines and fees are confirmed separately with each client before work begins.',
  disclaimerTitle: 'Design disclaimer',
  disclaimerText: 'Planning visuals and estimates are prepared from the information provided by the client. Site, structural and local approval requirements should be verified with the appropriate professionals.',
}

export default function Legal() {
  const content = useSiteData('/content/legal', fallbackContent)

  return (
    <section className="legal-page" id="legal">
      <div className="legal-heading">
        <span className="eyebrow light">{content.eyebrow}</span>
        <h2>{content.heading}</h2>
      </div>
      <div className="legal-grid">
        <article id="privacy">
          <span>01</span>
          <h3>{content.privacyTitle}</h3>
          <p>{content.privacyText}</p>
        </article>
        <article id="terms">
          <span>02</span>
          <h3>{content.termsTitle}</h3>
          <p>{content.termsText}</p>
        </article>
        <article id="disclaimer">
          <span>03</span>
          <h3>{content.disclaimerTitle}</h3>
          <p>{content.disclaimerText}</p>
        </article>
      </div>
    </section>
  )
}
