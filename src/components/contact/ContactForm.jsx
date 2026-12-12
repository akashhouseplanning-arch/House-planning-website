import { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../../api/client'
import { getWhatsAppUrl, whatsappPhone as fallbackPhone } from '../../data/contactDetails'
import { services as fallbackServices } from '../../data/services'
import Icon from '../common/Icon'

export default function ContactForm({ compact = false }) {
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [servicesList, setServicesList] = useState(fallbackServices)
  const [whatsappPhone, setWhatsappPhone] = useState(fallbackPhone)

  useEffect(() => {
    apiGet('/services')
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setServicesList(data)
      })
      .catch(() => {})

    apiGet('/settings')
      .then((data) => {
        if (data?.whatsappPhone) setWhatsappPhone(data.whatsappPhone)
      })
      .catch(() => {})
  }, [])

  const submit = async (event) => {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '').trim() || 'a client'
    const phone = String(formData.get('phone') || '').trim() || 'not shared'
    const service = String(formData.get('service') || '').trim() || 'a house planning service'
    const project = String(formData.get('project') || '').trim() || 'No additional details shared.'

    try {
      await apiPost('/enquiries', {
        name,
        phone,
        service,
        message: project,
        source: compact ? 'first-scroll-popup' : 'contact-form',
      })
    } catch {
      // Fallback: still open WhatsApp even if API is unreachable
    }

    const message = `Hello Akash House Planning, I am ${name}.\nPhone: ${phone}\nService: ${service}\nProject details: ${project}`
    const url = whatsappPhone
      ? `https://wa.me/${whatsappPhone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
      : getWhatsAppUrl(message)

    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(true)
    setSubmitting(false)
  }

  return (
    <form className={`contact-form${compact ? ' compact' : ''}`} onSubmit={submit}>
      <div className="form-top">
        <span>PROJECT ENQUIRY</span>
        <b>01 / 01</b>
      </div>
      <label>
        Your name
        <input required name="name" placeholder="Enter your full name" autoComplete="name" />
      </label>
      <label>
        Phone number
        <input required name="phone" type="tel" inputMode="tel" placeholder="+91 00000 00000" autoComplete="tel" />
      </label>
      <label>
        What do you need?
        <select name="service" defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {servicesList.map((service) => (
            <option key={service._id || service.title}>{service.title}</option>
          ))}
        </select>
      </label>
      <label>
        Tell me about your project
        <textarea name="project" rows={compact ? '3' : '4'} placeholder="Plot size, location, floors, requirements..." />
      </label>
      <button className="primary dark" type="submit" disabled={submitting}>
        {sent ? (
          'Enquiry received'
        ) : submitting ? (
          'Sending...'
        ) : (
          <>
            Send on WhatsApp <Icon type="arrow" />
          </>
        )}
      </button>
      {sent && (
        <p className="success">
          Your enquiry has been saved and WhatsApp has opened.
        </p>
      )}
    </form>
  )
}
