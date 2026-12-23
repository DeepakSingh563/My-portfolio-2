/**
 * Updates CSS variables (--mouse-x, --mouse-y) on a `.spotlight-card` element
 * to drive cursor-following Aurora radial glow without React re-renders.
 */
export function handleSpotlightMove(e) {
  const target = e.currentTarget
  const rect = target.getBoundingClientRect()
  target.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
  target.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
}
