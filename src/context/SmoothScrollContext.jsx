import { createContext, useContext, useEffect, useRef, useCallback } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SmoothScrollContext = createContext({
  scrollTo: () => {},
  refresh: () => {},
})

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}

export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null)

  const refresh = useCallback(() => {
    lenisRef.current?.resize()
    ScrollTrigger.refresh()
  }, [])

  const scrollTo = useCallback((target, options = {}) => {
    const lenis = lenisRef.current
    if (lenis) {
      lenis.scrollTo(target, {
        offset: target === 0 || target === '#hero' ? 0 : -72,
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        ...options,
      })
      return
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' })
    } else if (typeof target === 'string') {
      const el = document.querySelector(target)
      el?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
      syncTouch: false,
      autoRaf: false,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const rafUpdate = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(rafUpdate)
    gsap.ticker.lagSmoothing(0)

    // Keep Lenis & ScrollTrigger synced whenever layout height changes (e.g. project filters, fonts, images)
    let resizeTimer = null
    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        lenis.resize()
        ScrollTrigger.refresh()
      }, 120)
    })
    resizeObserver.observe(document.body)

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        lenis.resize()
        ScrollTrigger.refresh()
      })
    }

    // Smoothly intercept in-page anchor links so every nav & CTA click uses Lenis
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || href === '#') return

      const targetEl = document.querySelector(href)
      if (!targetEl) return

      e.preventDefault()
      scrollTo(href)
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      clearTimeout(resizeTimer)
      resizeObserver.disconnect()
      document.removeEventListener('click', handleAnchorClick)
      gsap.ticker.remove(rafUpdate)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [scrollTo])

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, refresh }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
