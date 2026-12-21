import { BOOKING_COPY } from '@/content/booking'

// Holds the two columns' places while the diary loads.
export function BookingSkeleton() {
  return (
    <div className="mt-[clamp(3rem,6vw,4.5rem)]">
      <noscript>
        <p className="mb-8 max-w-144 text-large font-semibold">{BOOKING_COPY.noScript}</p>
      </noscript>
      <div
        aria-busy="true"
        className="gap-12 grid lg:grid-cols-[minmax(0,1.5fr)_minmax(20rem,0.75fr)] lg:gap-[clamp(3rem,6vw,6rem)]"
      >
        <p className="sr-only">Loading the diary</p>
        <div className="border-b border-rule">
          {[1, 2, 3].map((step) => (
            <div key={step} className="border-t border-rule py-10">
              <div className="h-7 w-56 bg-sage" />
            </div>
          ))}
        </div>
        <div className="h-120 bg-forest" />
      </div>
    </div>
  )
}
