import { VISIT_BY_ID } from '@/content/visits'
import type { VisitId } from './types'

export const VISIT_IDS = [
  'veneers',
  'implants',
  'invisalign',
  'whitening',
  'unsure',
  'checkup',
  'child',
] as const

export const VISITS = VISIT_IDS.map((id) => VISIT_BY_ID[id])

export function isVisitId(value: unknown): value is VisitId {
  return VISIT_IDS.some((id) => id === value)
}

// The only way the server learns a fee or a length. Never read either from form data.
export const getVisit = (id: VisitId) => VISIT_BY_ID[id]
