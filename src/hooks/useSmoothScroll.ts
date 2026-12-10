import { useEffect } from 'react'

export function useSmoothScroll() {
  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      const link = target.closest('a[href^="#"]') as HTMLAnchorElement | null

      if (!link) return

      const id = link.getAttribute('href')?.slice(1)
      if (!id) return

      const element = document.getElementById(decodeURIComponent(id))

      if (!element) return

      event.preventDefault()
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [])
}
