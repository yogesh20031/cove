'use client'

import { useReducer, useRef, type FocusEvent, type PointerEvent } from 'react'
import { PauseIcon } from '@/components/icons/PauseIcon'
import { PlayIcon } from '@/components/icons/PlayIcon'
import { TREATMENTS } from '@/content/treatments'
import { useHydrated } from '@/hooks/useHydrated'
import { useInView } from '@/hooks/useInView'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { TreatmentRow } from './TreatmentRow'
import { TreatmentStage } from './TreatmentStage'
import styles from './TreatmentsFeature.module.css'

type State = { current: number; stopped: boolean; hovering: boolean; focused: boolean }
type Action =
  | { type: 'choose'; index: number }
  | { type: 'advance' }
  | { type: 'toggle' }
  | { type: 'hover'; hovering: boolean }
  | { type: 'focus'; focused: boolean }

const initial: State = { current: 0, stopped: false, hovering: false, focused: false }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    // Choosing a treatment means the visitor is in charge now: the timer stops for good.
    case 'choose':
      return { ...state, current: action.index, stopped: true }
    case 'advance':
      return { ...state, current: (state.current + 1) % TREATMENTS.length }
    case 'toggle':
      return { ...state, stopped: !state.stopped }
    case 'hover':
      return { ...state, hovering: action.hovering }
    case 'focus':
      return { ...state, focused: action.focused }
  }
}

export function TreatmentsFeature() {
  const [state, dispatch] = useReducer(reducer, initial)
  const root = useRef<HTMLDivElement>(null)
  const inView = useInView(root, 0.4)
  const hydrated = useHydrated()
  const reduce = useReducedMotion()
  // The timer only runs on wide screens: on a phone the list is the whole section, and rows opening by
  // themselves would move the text someone is reading.
  const wide = useMediaQuery('(min-width: 60rem)')
  const autoplay = wide && !reduce && !state.stopped
  const running = autoplay && inView && !state.hovering && !state.focused

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') dispatch({ type: 'hover', hovering: true })
  }
  const onBlur = (event: FocusEvent<HTMLOListElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) dispatch({ type: 'focus', focused: false })
  }

  return (
    <div
      ref={root}
      className={cn(
        'gap-12 grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:items-start lg:gap-[clamp(3rem,7vw,7rem)]',
        autoplay && styles.autoplay,
        running && styles.running,
      )}
    >
      <div>
        {/* Only the list pauses the timer: pressing Play below it must actually start things moving. */}
        <ol
          data-reveal-group
          className="border-b border-rule"
          onPointerEnter={onPointerEnter}
          onPointerLeave={() => dispatch({ type: 'hover', hovering: false })}
          onFocus={() => dispatch({ type: 'focus', focused: true })}
          onBlur={onBlur}
        >
          {TREATMENTS.map((treatment, index) => (
            <TreatmentRow
              key={treatment.id}
              treatment={treatment}
              number={String(index + 1).padStart(2, '0')}
              open={state.current === index}
              collapsed={hydrated && state.current !== index}
              onOpen={() => dispatch({ type: 'choose', index })}
              onFilled={() => dispatch({ type: 'advance' })}
            />
          ))}
        </ol>
        {wide && !reduce && (
          <button
            type="button"
            onClick={() => dispatch({ type: 'toggle' })}
            aria-label={
              state.stopped
                ? 'Play: open each treatment in turn'
                : 'Pause: stop opening treatments automatically'
            }
            className="gap-2 mt-5 inline-flex items-center py-2 text-label font-semibold text-ink-soft hover:text-ink"
          >
            {state.stopped ? (
              <PlayIcon className="text-gold-text" />
            ) : (
              <PauseIcon className="text-gold-text" />
            )}
            {state.stopped ? 'Play' : 'Pause'}
          </button>
        )}
      </div>
      <TreatmentStage treatments={TREATMENTS} current={state.current} />
    </div>
  )
}
