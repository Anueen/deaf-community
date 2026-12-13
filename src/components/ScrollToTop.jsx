import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useLayoutEffect(() => {
    const routeChanged = previousPath.current !== pathname

    previousPath.current = pathname

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })

    if (routeChanged) {
      document
        .getElementById('main-content')
        ?.focus({ preventScroll: true })
    }
  }, [pathname])

  return null
}

export default ScrollToTop
