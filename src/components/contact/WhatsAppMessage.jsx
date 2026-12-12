import { useMemo, useState } from 'react'
import Icon from '../common/Icon'
import { getWhatsAppUrl } from '../../data/contactDetails'

const defaultMessage =
  'Hello Akash House Planning, I want to discuss a house design/construction project. Please contact me.'

export default function WhatsAppMessage() {
  const [message, setMessage] = useState(defaultMessage)
  const whatsappUrl = useMemo(() => getWhatsAppUrl(message), [message])

  return (
    <section className="whatsapp-message" aria-labelledby="whatsapp-message-title">
      <div>
        <span className="eyebrow light">WHATSAPP MESSAGE</span>
        <h2 id="whatsapp-message-title">Message directly on WhatsApp.</h2>
        <p>Edit the message if needed. When you tap the button, WhatsApp opens with this text ready to send.</p>
      </div>

      <label>
        Message
        <textarea value={message} rows="4" onChange={(event) => setMessage(event.target.value)} />
      </label>

      <a className="primary whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer">
        Message on WhatsApp <Icon type="message" />
      </a>
    </section>
  )
}
