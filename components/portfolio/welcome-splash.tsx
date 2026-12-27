'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

/** Full-viewport welcome splash screen that displays for at least 2 seconds on every page load. */
export default function WelcomeSplash() {
  const [fading, setFading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const fadeTimer = window.setTimeout(() => {
      setFading(true)
      document.body.style.overflow = prevOverflow
    }, 2000)

    const doneTimer = window.setTimeout(() => {
      setDone(true)
    }, 2450)

    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(doneTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [])

  if (done) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading JPX Solutions"
      className={`fixed inset-0 z-50 flex h-dvh w-full items-center justify-center overflow-hidden bg-[var(--canvas)] transition-opacity duration-450 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* End-to-end JPX Solutions background */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
        aria-hidden="true"
      >
        <Image
          src="/Bold Geometric Logo for JPX Solution-2/no background/jpx-solutions-light.png"
          alt=""
          width={2000}
          height={401}
          priority
          className="w-full max-w-none object-contain opacity-[0.08] dark:hidden"
        />
        <Image
          src="/Bold Geometric Logo for JPX Solution-2/no background/image.png"
          alt=""
          width={2000}
          height={401}
          priority
          className="hidden w-full max-w-none object-contain opacity-[0.12] dark:block"
        />
      </div>

      {/* Centered cursive welcome writing animation */}
      <div className="relative z-10 flex items-center justify-center px-6 text-center">
        <span className="animate-welcome-write inline-block px-4 py-2 text-[40px] font-bold leading-none text-[var(--ink)] sm:text-[52px] md:text-[64px]">
          Welcome.
        </span>
      </div>
    </div>
  )
}
