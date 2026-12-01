'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { bindLenis, startMotionFrame, stopMotionFrame } from '@/lib/motionFrame'

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      anchors: true,
      stopInertiaOnNavigate: true,
      allowNestedScroll: true,
    })
    bindLenis(lenis)
    startMotionFrame()
    return () => {
      stopMotionFrame()
      lenis.destroy()
    }
  }, [])

  return children
}
