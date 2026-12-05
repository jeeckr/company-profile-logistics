import { useSyncExternalStore } from 'react'
import { getUser, removeUser, subscribeAuth } from '@/helpers/auth'

// useSyncExternalStore needs a stable snapshot, so compare by the raw stored string.
const snapshot = () => localStorage.getItem('logistics-demo-user')

export default function useAuth() {
  const raw = useSyncExternalStore(subscribeAuth, snapshot)
  return { user: raw ? getUser() : null, logout: removeUser }
}
