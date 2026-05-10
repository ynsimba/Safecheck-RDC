let initialized = false
const reachedDepths = new Set()

export function bootstrapAnalytics() {
  if (initialized) return
  initialized = true

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID
  if (gaId && typeof window !== 'undefined' && !window.gtag) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
    document.head.appendChild(script)

    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', gaId)
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return
  if (window.gtag) window.gtag('event', eventName, params)
  if (window._paq) window._paq.push(['trackEvent', 'Safecheck', eventName, JSON.stringify(params)])
}

export function trackScrollDepth() {
  if (typeof window === 'undefined') return
  const doc = document.documentElement
  const total = doc.scrollHeight - window.innerHeight
  if (total <= 0) return
  const percent = Math.round((window.scrollY / total) * 100)
  ;[25, 50, 75, 100].forEach((depth) => {
    if (percent >= depth && !reachedDepths.has(depth)) {
      reachedDepths.add(depth)
      trackEvent('scroll_depth', { depth })
    }
  })
}
