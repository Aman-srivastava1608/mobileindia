import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

export function startScrollMotion(page) {
  gsap.registerPlugin(ScrollTrigger)
  const motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray('[data-reveal]', page).forEach(element => {
      gsap.from(element, { opacity: 0, y: 24, duration: .7, ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 96%', once: true },
      })
    })
  })
  motion.add('(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis()
    const tick = time => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.to(page.querySelector('.laptop-art img'), { yPercent: -8, scale: 1.13, ease: 'none',
      scrollTrigger: { trigger: page.querySelector('.laptop-feature'), start: 'top bottom', end: 'bottom top', scrub: true },
    })
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  })
  return () => motion.revert()
}
