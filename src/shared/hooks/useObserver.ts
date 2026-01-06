import { RefObject, useEffect, useState } from 'react'

export function useObserver(ref: RefObject<HTMLElement>) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const refCurrent = ref.current

    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries
        if (isVisible) return
        setIsVisible(entry.isIntersecting)
      },
      {
        threshold: 0.5
      }
    )

    if (refCurrent) {
      observer.observe(refCurrent)
    }

    return () => {
      if (refCurrent) {
        observer.unobserve(refCurrent)
      }
    }
  })

  return isVisible
}
