'use client'

import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import gsap from 'gsap'
import {
  clearFlight,
  getFlightSnapshot,
  getServerFlightSnapshot,
  subscribeFlight,
} from '@/lib/projectFlight'

export default function ProjectFlight() {
  const snap = useSyncExternalStore(
    subscribeFlight,
    getFlightSnapshot,
    getServerFlightSnapshot,
  )
  const nodeRef = useRef(null)
  const flight = snap.flight

  useLayoutEffect(() => {
    const node = nodeRef.current
    if (!flight || !node) return undefined

    const from = flight.rect
    gsap.set(node, {
      top: from.top,
      left: from.left,
      width: from.width,
      height: from.height,
      borderRadius: 0,
    })

    if (!snap.landing || snap.landing.slug !== flight.slug) {
      const timer = window.setTimeout(clearFlight, 2800)
      return () => window.clearTimeout(timer)
    }

    const to = snap.landing.el.getBoundingClientRect()
    const tween = gsap.to(node, {
      top: to.top,
      left: to.left,
      width: to.width,
      height: to.height,
      borderRadius: 16,
      duration: 1.05,
      ease: 'expo.inOut',
      overwrite: true,
      onComplete: clearFlight,
    })

    return () => tween.kill()
  }, [flight, snap.landing])

  if (!flight) return null

  return (
    <div
      ref={nodeRef}
      aria-hidden
      className="pointer-events-none fixed z-[80] overflow-hidden bg-[#07080c]"
      style={{
        top: flight.rect.top,
        left: flight.rect.left,
        width: flight.rect.width,
        height: flight.rect.height,
      }}
    >
      {flight.src ? (
        <img src={flight.src} alt="" className="h-full w-full object-cover object-top" />
      ) : (
        <div
          className="h-full w-full"
          style={{
            background: `radial-gradient(ellipse at 60% 40%, ${flight.accent}99, #07080c 72%)`,
          }}
        />
      )}
    </div>
  )
}
