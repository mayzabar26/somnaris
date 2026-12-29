export function scrollToSection(id: string, reduced: boolean): void {
  const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth'
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior })
  } else {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior, block: 'start' })
  }
  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(null, '', `#${id}`)
  }
}
