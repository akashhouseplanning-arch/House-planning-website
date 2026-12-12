export const whatsappPhone = '919171780508'

export function getWhatsAppUrl(message = 'Hello Akash House Planning, I want to discuss a house project.') {
  return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`
}
