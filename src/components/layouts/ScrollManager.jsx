
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const scrollToDestination = () => {
      if (hash) {
        const target = document.getElementById(
          decodeURIComponent(hash.slice(1))
        )

        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
          return
        }
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth'
      })
    }

    const frame = requestAnimationFrame(scrollToDestination)

    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
