import ContactForm from './ContactForm'
import Icon from '../common/Icon'

export default function FirstScrollContactPopup({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="popup-overlay" role="presentation" onClick={onClose}>
      <section className="contact-popup" role="dialog" aria-modal="true" aria-labelledby="contact-popup-title" onClick={(event) => event.stopPropagation()}>
        <button className="popup-close" type="button" onClick={onClose} aria-label="Close contact form">
          <Icon type="close" />
        </button>
        <div className="popup-copy">
          <span className="eyebrow">QUICK CONTACT</span>
          <h2 id="contact-popup-title">Planning a home project?</h2>
          <p>Share a few details and I will help you understand the best next step.</p>
        </div>
        <ContactForm compact />
      </section>
    </div>
  )
}
