// import { useEffect, useRef } from 'react'

// /**
//  * useScrollReveal — attaches IntersectionObserver to add "visible" class
//  * on scroll, triggering CSS reveal transitions.
//  */
// export function useScrollReveal(threshold = 0.12) {
//   const ref = useRef(null)

//   useEffect(() => {
//     const el = ref.current
//     if (!el) return

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add('visible')
//           observer.unobserve(entry.target)
//         }
//       },
//       { threshold }
//     )

//     // Observe direct children with .reveal class
//     const children = el.querySelectorAll('.reveal')
//     children.forEach((child) => observer.observe(child))

//     // Also observe the element itself if it has .reveal
//     if (el.classList.contains('reveal')) observer.observe(el)

//     return () => observer.disconnect()
//   }, [threshold])

//   return ref
// }
