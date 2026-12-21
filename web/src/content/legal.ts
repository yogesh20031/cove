import { PRACTICE } from './practice'

/** Plain text, or a link inside a sentence. */
export type TextPart = string | { label: string; href: string; external?: boolean }
export type LegalSection = { id: string; heading: string; body: readonly (readonly TextPart[])[] }
export type LegalPage = { title: string; lede: string; sections: readonly LegalSection[] }

const phone: TextPart = { label: PRACTICE.phone.display, href: PRACTICE.phone.href }
const email: TextPart = { label: PRACTICE.email, href: `mailto:${PRACTICE.email}` }

// TODO: replace with the practice's reviewed privacy policy and collection notice before launch.
export const LEGAL_IS_PLACEHOLDER = true

export const LEGAL_PLACEHOLDER_NOTE =
  'Prototype placeholder. The practice will replace this page with its reviewed privacy policy before launch.'

export const PRIVACY: LegalPage = {
  title: 'Privacy',
  lede: 'How we look after your information.',
  sections: [
    {
      id: 'principles',
      heading: 'Our approach',
      body: [
        [
          'We follow the Australian Privacy Principles in the Privacy Act 1988. Health information gets extra care: it’s collected only to look after you, and kept private.',
        ],
      ],
    },
    {
      id: 'collect',
      heading: 'What we collect',
      body: [
        [
          'When you book, we ask for your name, mobile, email, whether you’ve been to Bharosa before, and anything you choose to tell us. At your visit we keep clinical records, as every dental practice must.',
        ],
      ],
    },
    {
      id: 'use',
      heading: 'Why we use it',
      body: [
        [
          'To arrange and confirm your appointment, send reminders, and provide your care. We don’t sell your information or use it for advertising.',
        ],
        ['Your booking request is sent to the Bharosa team by email. It isn’t stored on this website.'],
      ],
    },
    {
      id: 'see',
      heading: 'Who can see it',
      body: [
        [
          'The Bharosa team, and the providers that run our booking and records systems, under agreements that keep it private. We share clinical information with another practitioner or your health fund only with your consent, or when the law requires it.',
        ],
      ],
    },
    {
      id: 'overseas',
      heading: 'Providers outside Australia',
      body: [
        [
          'Some providers that handle this website may process data outside Australia: Vercel (hosting), Brevo (email delivery) and Cloudflare (the check that keeps automated bookings out).',
        ],
      ],
    },
    {
      id: 'access',
      heading: 'Seeing or correcting your information',
      body: [['Ask us at any time. Call ', phone, ' or email ', email, '.']],
    },
    {
      id: 'concern',
      heading: 'If you have a concern',
      body: [
        [
          'Tell us first and we’ll respond within 30 days. If you’re not satisfied with our answer, you can contact the Office of the Australian Information Commissioner at ',
          { label: 'oaic.gov.au', href: 'https://www.oaic.gov.au', external: true },
          '.',
        ],
      ],
    },
  ],
}

export const ACCESSIBILITY: LegalPage = {
  title: 'Accessibility',
  lede: 'How to reach us if any part of this site doesn’t work for you.',
  sections: [
    {
      id: 'aim',
      heading: 'What we aim for',
      body: [
        [
          'We aim for this site to meet WCAG 2.2 at level AA. It works with a keyboard and screen readers, and it respects your device’s reduced-motion setting.',
        ],
      ],
    },
    {
      id: 'another-way',
      heading: 'Booking another way',
      body: [
        [
          'Everything you can book here, you can book by phone. Call ',
          phone,
          ' and we’ll do it for you, or message us on ',
          { label: 'WhatsApp', href: PRACTICE.whatsapp, external: true },
          '.',
        ],
      ],
    },
    {
      id: 'tell-us',
      heading: 'Tell us what went wrong',
      body: [
        [
          'If something on this site doesn’t work for you, let us know what you were trying to do. We’ll help straight away and fix it for everyone. For access to the studio itself, ask us when you book.',
        ],
      ],
    },
  ],
}
