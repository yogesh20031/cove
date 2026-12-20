import 'server-only'

export const isProduction = process.env.VERCEL_ENV === 'production'
