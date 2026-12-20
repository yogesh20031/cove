import Link from 'next/link'
import { Suspense } from 'react'
import { BookingLede } from '@/components/booking/BookingLede'
import { BookingLoader } from '@/components/booking/BookingLoader'
import { BookingSkeleton } from '@/components/booking/BookingSkeleton'
import { ChevronIcon } from '@/components/icons/ChevronIcon'
import { BOOKING_COPY } from '@/content/booking'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/book', SEO.book)

export default function BookPage({ searchParams }: PageProps<'/book'>) {
  return (
    <div data-tone="ivory" className="pt-page-top pb-[clamp(5rem,10vw,8rem)] bg-ivory text-ink">
      <div className="wrap group/book">
        {/* The confirmation takes the whole page. */}
        <div className="group-has-[[data-confirmation]]/book:hidden">
          <Link
            href="/"
            className="mb-8 gap-1.5 inline-flex items-center text-small font-semibold text-ink-soft hover:text-ink"
          >
            <ChevronIcon />
            Back to home
          </Link>
          <h1 className="serif text-page-title intro-line">
            <span>{BOOKING_COPY.title}</span>
          </h1>
          <p className="mt-5 max-w-144 intro-lede text-large text-ink-soft">
            {/* The fallback holds the same space until the mode is known. */}
            <Suspense fallback={<span className="invisible">{BOOKING_COPY.ledeLive}</span>}>
              <BookingLede />
            </Suspense>
          </p>
        </div>
        <Suspense fallback={<BookingSkeleton />}>
          <BookingLoader searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  )
}
