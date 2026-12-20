import { PRACTICE } from './practice'

export type Social = { id: 'instagram' | 'facebook' | 'whatsapp'; label: string; url: string | null }

// A button only renders when its profile exists. TODO: real URLs from the practice.
export const SOCIALS: readonly Social[] = [
  { id: 'instagram', label: 'Instagram', url: null },
  { id: 'facebook', label: 'Facebook', url: null },
  { id: 'whatsapp', label: 'WhatsApp', url: PRACTICE.whatsapp },
]
