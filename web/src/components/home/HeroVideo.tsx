'use client'

import { useEffect, useRef, useState } from 'react'
import { PauseIcon } from '@/components/icons/PauseIcon'
import { PlayIcon } from '@/components/icons/PlayIcon'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './Hero.module.css'

// Autoplay can be refused (low power mode). The poster stays up, which is fine.
const play = (video: HTMLVideoElement) => void video.play().catch(() => undefined)

export function HeroVideo({ poster }: { poster: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const wide = useMediaQuery('(min-width: 60rem)')
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  // A desktop backdrop only, and it never starts by itself for people who asked for less motion.
  const autoplay = wide && !reduce

  useEffect(() => {
    const video = ref.current
    if (!video || !autoplay) return
    let pausedByScroll = false
    video.muted = true
    // The 2 MB video waits for the page's images, so on a slow line the photos arrive first
    // and the poster covers the wait.
    const start = () => {
      video.preload = 'auto'
      play(video)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    // No point decoding video nobody can see.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting && !video.paused) {
        pausedByScroll = true
        video.pause()
      } else if (entry?.isIntersecting && pausedByScroll) {
        pausedByScroll = false
        play(video)
      }
    })
    observer.observe(video)
    return () => {
      window.removeEventListener('load', start)
      observer.disconnect()
      video.pause()
    }
  }, [autoplay])

  function toggle() {
    const video = ref.current
    if (!video) return
    video.muted = true
    if (video.paused) play(video)
    else video.pause()
  }

  return (
    <>
      <div className={styles.media}>
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          aria-hidden="true"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/video/hero-waves.mp4" type="video/mp4" />
        </video>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        className={`${styles.videoToggle} size-11 place-items-center rounded-full border border-on-forest/30 bg-forest-deep/55 text-on-forest transition-colors hover:border-gold hover:bg-forest-deep/80`}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </>
  )
}
