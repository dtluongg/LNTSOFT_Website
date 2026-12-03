let activeRafId: number | null = null
let activeCancelListeners: (() => void) | null = null

function cancelActiveScroll() {
  if (activeRafId !== null) {
    cancelAnimationFrame(activeRafId)
    activeRafId = null
  }
  if (activeCancelListeners) {
    activeCancelListeners()
    activeCancelListeners = null
  }
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Smoothly scroll window to target Y using requestAnimationFrame with easeInOutCubic.
 * Uses `behavior: 'instant'` per frame so CSS `scroll-behavior: smooth` does not lag.
 */
export function smoothScrollToY(targetY: number, durationMs?: number) {
  cancelActiveScroll()

  const startY = window.scrollY
  const distance = targetY - startY
  if (Math.abs(distance) < 2) return

  const duration =
    durationMs ?? Math.min(1200, Math.max(750, Math.round(Math.abs(distance) * 0.5)))

  const onUserInterrupt = () => cancelActiveScroll()
  window.addEventListener('wheel', onUserInterrupt, { passive: true })
  window.addEventListener('touchstart', onUserInterrupt, { passive: true })
  activeCancelListeners = () => {
    window.removeEventListener('wheel', onUserInterrupt)
    window.removeEventListener('touchstart', onUserInterrupt)
  }

  let startTime: number | null = null

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp
    const elapsed = timestamp - startTime
    const progress = Math.min(1, elapsed / duration)
    const eased = easeInOutCubic(progress)

    window.scrollTo({
      top: startY + distance * eased,
      behavior: 'instant' as ScrollBehavior,
    })

    if (progress < 1) {
      activeRafId = requestAnimationFrame(step)
    } else {
      cancelActiveScroll()
    }
  }

  activeRafId = requestAnimationFrame(step)
}

/**
 * Scroll smoothly to a DOM element by ID, subtracting fixed navbar offset.
 */
export function scrollToSection(id: string, offset = 90, durationMs?: number): boolean {
  const el = document.getElementById(id)
  if (!el) return false

  const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset)
  smoothScrollToY(targetY, durationMs)
  return true
}

/**
 * Smoothly scroll back to top of the page.
 */
export function smoothScrollToTop(durationMs = 700) {
  smoothScrollToY(0, durationMs)
}
