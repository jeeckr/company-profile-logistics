// Demo-only auth state, kept in localStorage. There is no real session or token.
const USER_KEY = 'logistics-demo-user'
const EVENT = 'logistics-demo-auth-change'

export type DemoUser = { name: string; email: string }

export const getUser = (): DemoUser | null => {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? (JSON.parse(raw) as DemoUser) : null
  } catch {
    return null
  }
}
export const setUser = (user: DemoUser) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
  window.dispatchEvent(new Event(EVENT))
}
export const removeUser = () => {
  localStorage.removeItem(USER_KEY)
  window.dispatchEvent(new Event(EVENT))
}
export const subscribeAuth = (cb: () => void) => {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}
