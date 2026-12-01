const SERVER_SNAPSHOT = { flight: null, landing: null }

let flight = null
let landing = null
let snapshot = SERVER_SNAPSHOT
const listeners = new Set()

function emit() {
  snapshot = { flight, landing }
  listeners.forEach((fn) => fn())
}

export function subscribeFlight(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function getFlightSnapshot() {
  return snapshot
}

export function getServerFlightSnapshot() {
  return SERVER_SNAPSHOT
}

export function launchFlight(next) {
  flight = next
  landing = null
  emit()
}

export function setFlightLanding(slug, el) {
  if (!flight || flight.slug !== slug) return () => {}
  landing = { slug, el }
  emit()
  return () => {
    if (landing?.el === el) {
      landing = null
      emit()
    }
  }
}

export function clearFlight() {
  if (!flight && !landing) return
  flight = null
  landing = null
  emit()
}
