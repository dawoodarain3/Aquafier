// Central place for business contact details used across the site.
export const WHATSAPP_NUMBER = '923392004842' // +92 339 2004842, digits only for wa.me
export const PHONE_DISPLAY = '+92 339 2004842'
export const PHONE_TEL = '+923392004842'
export const EMAIL = 'aquafiersolution@gmail.com'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
