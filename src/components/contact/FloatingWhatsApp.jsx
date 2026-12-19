import { useEffect, useState } from 'react'
import Icon from '../common/Icon'
import { apiGet } from '../../api/client'
import { whatsappPhone as fallbackPhone } from '../../data/contactDetails'

export default function FloatingWhatsApp({ isMenuOpen = false }) {
  const [phone, setPhone] = useState(fallbackPhone)

  useEffect(() => {
    apiGet('/settings')
      .then((settings) => {
        if (settings?.whatsappPhone) setPhone(settings.whatsappPhone)
      })
      .catch(() => {})
  }, [])

  if (isMenuOpen) return null

  const url = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Akash House Planning, I want to discuss a house project.')}`

  return (
    <a
      className="floating-whatsapp"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Akash House Planning on WhatsApp"
    >
      <Icon type="whatsapp" />
    </a>
  )
}
