// What jsdom lacks. Imported first by component tests.
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

const matches: Record<string, boolean> = {}

/** Sets what a media query answers, e.g. setMedia('(min-width: 60rem)', true). */
export const setMedia = (query: string, value: boolean) => {
  matches[query] = value
}

window.matchMedia = (query: string) => {
  const list = new EventTarget()
  return Object.assign(list, {
    matches: matches[query] ?? false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
  })
}

class NoObserver {
  readonly root = null
  readonly rootMargin = ''
  readonly scrollMargin = ''
  readonly thresholds: readonly number[] = []
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
window.IntersectionObserver = NoObserver
window.ResizeObserver = NoObserver
window.scrollTo = () => {}
Element.prototype.scrollIntoView = () => {}

afterEach(cleanup)
