import ContactForm from '../components/contact/ContactForm'
import WhatsAppMessage from '../components/contact/WhatsAppMessage'
import Icon from '../components/common/Icon'
import { getWhatsAppUrl } from '../data/contactDetails'

export default function Contact() {
  return (
    <section className="contact-page">
      <div className="contact-intro">
        <span className="eyebrow light">START A CONVERSATION</span>
        <h1>
          Let's plan your
          <br />
          <i>next space.</i>
        </h1>
        <p>Share your plot size, location and requirements. I'll help you understand the right next step.</p>

        <div className="contact-lines">
          <a href="mailto:akash.houseplanning@gmail.com">
            <Icon type="mail" />
            <span>
              <small>EMAIL</small>
              akash.houseplanning@gmail.com
            </span>
          </a>
          <a href="tel:+919171780508">
            <Icon type="phone" />
            <span>
              <small>CALL</small>
              +91 91717 80508
            </span>
          </a>
          <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
            <Icon type="message" />
            <span>
              <small>WHATSAPP</small>
              Open chat with ready message
            </span>
          </a>
        </div>
      </div>

      <div className="contact-actions">
        <ContactForm />
        <WhatsAppMessage />
      </div>
    </section>
  )
}
