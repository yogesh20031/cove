export type VisitGroup = 'consult' | 'care'
export type SignatureVisitId = 'veneers' | 'implants' | 'invisalign' | 'whitening'
export type VisitId = SignatureVisitId | 'unsure' | 'checkup' | 'child'

/** 'YYYY-MM-DD', a Sydney calendar date. */
export type DayId = string
/** 'HH:mm', 24h Sydney wall-clock time. */
export type ClockTime = string
export type TimeWindow = 'morning' | 'afternoon' | 'evening'

export type Visit = {
  id: VisitId
  group: VisitGroup
  name: string
  line: string
  minutes: number
  feeLabel: string
  feeNote: string
}

export type Slot = { time: ClockTime; available: boolean }
export type AvailabilityDay = { dayId: DayId; slots: readonly Slot[] }
export type RequestDay = { dayId: DayId; windows: readonly TimeWindow[] }

export type BookingOptions =
  { mode: 'live'; days: readonly AvailabilityDay[] } | { mode: 'request'; days: readonly RequestDay[] }

export type OpenSlot = { dayId: DayId; time: ClockTime }

export type AvailabilityProvider = {
  getDays(input: { fromDayId: DayId; dayCount: number; now: Date }): Promise<AvailabilityDay[]>
  isAvailable(input: { dayId: DayId; time: ClockTime; visitId: VisitId; now: Date }): Promise<boolean>
}

export type BookingRequest = {
  reference: string
  visit: Visit
  when:
    | { kind: 'slot'; dayId: DayId; time: ClockTime; startUtc: string; endUtc: string }
    | { kind: 'window'; dayId: DayId; window: TimeWindow }
  patient: { name: string; phone: string; email: string; firstVisit: boolean; nervous: boolean; note: string }
  /** When the server accepted the request, ISO 8601. */
  consentAt: string
}

export type DeliveryResult = { ok: true } | { ok: false; reason: 'unavailable' | 'rejected' }
export type BookingSink = { deliver(request: BookingRequest): Promise<DeliveryResult> }

export type BookingField = 'visit' | 'slot' | 'name' | 'phone' | 'email' | 'note' | 'consent'
export type FieldErrors = Partial<Record<BookingField, string>>

export type Confirmation = {
  reference: string
  visitName: string
  visitGroup: VisitGroup
  minutes: number
  dayLabel: string
  firstName: string
  when:
    { kind: 'slot'; timeLabel: string; startUtc: string; endUtc: string } | { kind: 'window'; phrase: string }
}

export type BookingActionState =
  | { status: 'idle' }
  | { status: 'invalid'; fieldErrors: FieldErrors }
  /** The live slot was taken after the page loaded. */
  | { status: 'unavailable' }
  /** The bot check failed. */
  | { status: 'blocked' }
  /** Delivery failed: the page offers the phone instead. */
  | { status: 'failed' }
  | { status: 'requested'; confirmation: Confirmation }
