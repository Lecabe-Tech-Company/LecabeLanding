import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// The page is also rendered at build time, where there is no window to animate.
if (typeof window !== 'undefined') {
  gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger)
}

export { gsap, ScrollTrigger }
