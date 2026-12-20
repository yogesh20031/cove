import { PHOTOS, type Photo } from './images'

export type StudioPanelData = { id: string; name: string; caption: string; photo: Photo }

export const STUDIO_INTRO =
  'Two private suites, a lounge with natural light and the technology to plan your treatment before anything begins.'

export const STUDIO_PANELS: readonly StudioPanelData[] = [
  {
    id: 'lounge',
    name: 'The lounge',
    caption: 'Two patients at a time, never a crowded waiting room.',
    photo: PHOTOS.studioLounge,
  },
  {
    id: 'consultation',
    name: 'Consultation',
    caption: 'Your scan on the big screen, so you see what we see.',
    photo: PHOTOS.studioConsult,
  },
  {
    id: 'imaging',
    name: '3D imaging',
    caption: 'Low-dose scans for implant planning.',
    photo: PHOTOS.studioImaging,
  },
  {
    id: 'design',
    name: 'Smile design',
    caption: 'Veneers and crowns designed digitally before they’re made.',
    photo: PHOTOS.studioDesign,
  },
  {
    id: 'recovery',
    name: 'Recovery room',
    caption: 'A bright space to sit for a minute before you head out.',
    photo: PHOTOS.studioLoungeBright,
  },
  {
    id: 'view',
    name: 'The view',
    caption: 'Bondi Icebergs, two minutes’ walk away.',
    photo: PHOTOS.experiencePool,
  },
]
