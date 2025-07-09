/**
 * Утилиты для работы с корзиной
 */

const CART_ID_KEY = 'cart_id'
const CART_SESSION_ID_KEY = 'cart_session_id'

/**
 * Получает ID корзины из localStorage
 */
export function getCartIdFromStorage(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(CART_ID_KEY)
}

/**
 * Сохраняет ID корзины в localStorage
 */
export function setCartIdToStorage(cartId: string): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(CART_ID_KEY, cartId)
}

/**
 * Удаляет ID корзины из localStorage
 */
export function removeCartIdFromStorage(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(CART_ID_KEY)
}

/**
 * Получает ID сессии корзины из cookies
 */
export function getCartSessionIdFromCookies(): string | null {
  if (typeof document === 'undefined') return null
  
  const cookies = document.cookie.split(';')
  const sessionCookie = cookies.find(cookie => 
    cookie.trim().startsWith(`${CART_SESSION_ID_KEY}=`)
  )
  
  if (sessionCookie) {
    return sessionCookie.split('=')[1]
  }
  
  return null
}

/**
 * Устанавливает ID сессии корзины в cookies
 */
export function setCartSessionIdToCookies(sessionId: string): void {
  if (typeof document === 'undefined') return
  
  // Устанавливаем cookie на 30 дней
  const expires = new Date()
  expires.setDate(expires.getDate() + 30)
  
  document.cookie = `${CART_SESSION_ID_KEY}=${sessionId}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`
}

/**
 * Удаляет ID сессии корзины из cookies
 */
export function removeCartSessionIdFromCookies(): void {
  if (typeof document === 'undefined') return
  
  document.cookie = `${CART_SESSION_ID_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
}

/**
 * Получает ID корзины для API запросов
 * Приоритет: localStorage > cookies
 */
export function getCartIdForApi(): { cartId?: string; sessionId?: string } {
  const cartId = getCartIdFromStorage()
  const sessionId = getCartSessionIdFromCookies()
  
  return {
    cartId: cartId || undefined,
    sessionId: sessionId || undefined,
  }
}

/**
 * Сохраняет данные корзины после успешного API запроса
 */
export function saveCartData(cartId: string, sessionId?: string): void {
  setCartIdToStorage(cartId)
  if (sessionId) {
    setCartSessionIdToCookies(sessionId)
  }
}

/**
 * Очищает данные корзины
 */
export function clearCartData(): void {
  removeCartIdFromStorage()
  removeCartSessionIdFromCookies()
} 
