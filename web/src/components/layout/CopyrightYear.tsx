import { cacheLife } from 'next/cache'

// The clock can't be read while prerendering unless the result is cached.
export async function CopyrightYear() {
  'use cache'
  cacheLife('days')
  return <>{new Date().getFullYear()}</>
}
