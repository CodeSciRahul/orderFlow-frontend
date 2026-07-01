const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api/v1'

export const env = Object.freeze({
  apiBaseUrl,
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
})
