import type { StaticImageData } from 'next/image'
import dentistPortrait from '@/assets/images/dentist-portrait.webp'
import experienceDawn from '@/assets/images/experience-dawn.webp'
import experiencePool from '@/assets/images/experience-pool.webp'
import heroSmile from '@/assets/images/hero-smile.webp'
import heroPoster from '@/assets/images/hero-waves-poster.webp'
import locationBondi from '@/assets/images/location-bondi.webp'
import smileStudy from '@/assets/images/smile-study.webp'
import studioConsult from '@/assets/images/studio-consult.webp'
import studioDesign from '@/assets/images/studio-design.webp'
import studioImaging from '@/assets/images/studio-imaging.webp'
import studioLoungeBright from '@/assets/images/studio-lounge-bright.webp'
import studioLounge from '@/assets/images/studio-lounge.webp'
import treatmentImplants from '@/assets/images/treatment-implants.webp'
import treatmentInvisalign from '@/assets/images/treatment-invisalign.webp'
import treatmentVeneers from '@/assets/images/treatment-veneers.webp'
import treatmentWhitening from '@/assets/images/treatment-whitening.webp'

export type Photo = { src: StaticImageData; alt: string }

// All stock placeholders until the practice supplies its own photography. Credits: docs/SOURCES.md.
export const PHOTOS = {
  heroSmile: { src: heroSmile, alt: 'A woman smiling in warm, dappled sunlight' },
  heroPoster: { src: heroPoster, alt: '' },
  dentist: { src: dentistPortrait, alt: 'Dr Prerana Shrestha, principal dentist at Bharosa Dental Care' },
  experienceDawn: { src: experienceDawn, alt: 'An ocean pool at first light' },
  experiencePool: { src: experiencePool, alt: 'Bondi Icebergs pool and the open sea on a clear morning' },
  bondi: { src: locationBondi, alt: 'Aerial view of Bondi Beach and the Icebergs ocean pool' },
  smileStudy: { src: smileStudy, alt: 'An even, natural-looking smile' },
  studioLounge: { src: studioLounge, alt: 'A quiet lounge with warm timber and soft seating' },
  studioConsult: { src: studioConsult, alt: 'A dentist showing a patient a 3D model of their teeth' },
  studioImaging: { src: studioImaging, alt: 'A dentist reviewing 3D dental scans on a monitor' },
  studioDesign: { src: studioDesign, alt: 'A technician designing a dental restoration on screen' },
  studioLoungeBright: { src: studioLoungeBright, alt: 'A bright lounge with armchairs and tall windows' },
  veneers: { src: treatmentVeneers, alt: 'Close-up of a bright, natural smile' },
  implants: { src: treatmentImplants, alt: 'An older man smiling in warm sunlight' },
  invisalign: { src: treatmentInvisalign, alt: 'A woman smiling against a blue background' },
  whitening: { src: treatmentWhitening, alt: 'A woman smiling, in soft daylight, showing her bright teeth' },
} satisfies Record<string, Photo>
