let lenisRef = null
const listeners = new Set()
let raf = 0
let active = false

export function bindLenis(instance) {
  lenisRef = instance
}

export function getLenis() {
  return lenisRef
}

export function onMotionFrame(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

function loop(time) {
  if (!active) return
  raf = requestAnimationFrame(loop)
  lenisRef?.raf(time)
  listeners.forEach((fn) => fn(time))
}

export function startMotionFrame() {
  if (active) return
  active = true
  raf = requestAnimationFrame(loop)
}

export function stopMotionFrame() {
  active = false
  cancelAnimationFrame(raf)
  lenisRef = null
}

export function holdScroll() {
  if (!lenisRef) return
  lenisRef.scrollTo(window.scrollY, { immediate: true, force: true })
}

export function jumpToTop() {
  if (lenisRef) {
    lenisRef.resize()
    lenisRef.scrollTo(0, { immediate: true, force: true })
  } else {
    window.scrollTo(0, 0)
  }
}
