import { useEffect, useState } from 'react'
import ContactForm from '../components/contact/ContactForm'
import WhatsAppMessage from '../components/contact/WhatsAppMessage'
import Icon from '../components/common/Icon'
import { apiGet } from '../api/client'
import { whatsappPhone as fallbackPhone } from '../data/contactDetails'

export default function Contact() {
  const [settings, setSettings] = useState({})

  useEffect(() => {
    apiGet('/settings').then((data) => setSettings(data || {})).catch(() => {})
  }, [])

  const phone = settings.whatsappPhone || fallbackPhone
  const email = settings.email || 'akash.houseplanning@gmail.com'
  const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Akash House Planning, I want to discuss a house project.')}`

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
          <a href={`mailto:${email}`}>
            <Icon type="mail" />
            <span>
              <small>EMAIL</small>
              {email}
            </span>
          </a>
          <a href={`tel:+${phone.replace(/\D/g, '')}`}>
            <Icon type="phone" />
            <span>
              <small>CALL</small>
              +{phone}
            </span>
          </a>
          {settings.address && (
            <div className="contact-line-static">
              <Icon type="pin" />
              <span>
                <small>OFFICE</small>
                {settings.address}
              </span>
            </div>
          )}
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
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
