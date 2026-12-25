import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { pages, siteUrl } from '../../config/seo'

/** Keeps the page's search details in step with the address, as the built HTML file for it has them. */
function describe(pathname: string) {
  const page = pages[pathname]
  document.title = page?.title ?? 'Eternivity'
  if (!page) return
  document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
  document.querySelector('link[rel="canonical"], meta[name="robots"]')?.remove()
  const tag = document.createElement(page.noindex ? 'meta' : 'link')
  if (tag instanceof HTMLLinkElement) {
    tag.rel = 'canonical'
    tag.href = siteUrl + pathname
  } else {
    tag.setAttribute('name', 'robots')
    tag.setAttribute('content', 'noindex')
  }
  document.head.append(tag)
}

/**
 * What a full page load would do and a client-side link does not: name the page, start at its top, and
 * move keyboard and screen-reader focus to the new content.
 */
export default function RouteEffects() {
  const { pathname } = useLocation()
  const navigation = useNavigationType()
  const previous = useRef(pathname)

  useEffect(() => {
    describe(pathname)
    if (previous.current === pathname) return
    previous.current = pathname
    if (navigation !== 'POP') window.scrollTo(0, 0)
    const main = document.getElementById('main')
    // A page that focused its own first field keeps it
    if (main && !main.contains(document.activeElement)) main.focus({ preventScroll: true })
  }, [pathname, navigation])

  return null
}
