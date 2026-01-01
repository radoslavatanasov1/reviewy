// Telegram contact configuration
export const TELEGRAM_USERNAME = 'masterofcomplications_admin'

export const getTelegramLink = (message?: string) => {
  const defaultMessage = "Hey! I'm interested in purchasing reviews from Reviewy. I'd like to discuss the details."
  const text = encodeURIComponent(message || defaultMessage)
  return `https://t.me/${TELEGRAM_USERNAME}?text=${text}`
}

export const getOrderTelegramLink = (reviewCount: number, reviewType: 'normal' | 'verified', totalPrice: number) => {
  const message = `Hey! I want to order ${reviewCount} ${reviewType} reviews for $${totalPrice}. Please let me know the next steps!`
  return getTelegramLink(message)
}

