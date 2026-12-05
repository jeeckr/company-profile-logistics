// Runtime configuration for the demo. No secrets or real API URLs are needed.
export const ENV = import.meta.env.MODE || 'development'
export const BASE_API_URL = '/api' // answered by the local mock adapter
export const SITE_URL = import.meta.env.VITE_SITE_URL || 'http://localhost:5173'
export const BASE_URL = SITE_URL

const config = {
  BASE_URL,
  BASE_API_URL,
  SITE_URL,
  ENV,
  isDevelopment: ENV === 'development',
  isProduction: ENV === 'production',
}

export default config
