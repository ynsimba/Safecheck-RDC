/* eslint-disable react-refresh/only-export-components */
import { Suspense, StrictMode, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import './index.css'
import { PageTransition } from './components/PageTransition.jsx'

const App = lazy(() => import('./App.jsx'))
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx').then((module) => ({ default: module.ServicesPage })))
const AboutPage = lazy(() => import('./pages/AboutPage.jsx').then((module) => ({ default: module.AboutPage })))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx').then((module) => ({ default: module.ContactPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx').then((module) => ({ default: module.NotFoundPage })))
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage.jsx').then((module) => ({ default: module.PrivacyPolicyPage })),
)
const CookiesPolicyPage = lazy(() =>
  import('./pages/CookiesPolicyPage.jsx').then((module) => ({ default: module.CookiesPolicyPage })),
)
const LegalNoticePage = lazy(() =>
  import('./pages/LegalNoticePage.jsx').then((module) => ({ default: module.LegalNoticePage })),
)
const routeOrder = ['/', '/services', '/a-propos', '/contact', '/politique-confidentialite', '/politique-cookies', '/mentions-legales']

function getRouteIndex(pathname) {
  const index = routeOrder.indexOf(pathname)
  return index === -1 ? routeOrder.length : index
}

function AnimatedRoutes() {
  const location = useLocation()
  const prefersReducedMotion = useReducedMotion()
  const previousPathRef = useRef(location.pathname)
  const [direction, setDirection] = useState(1)
  const [isNavigating, setIsNavigating] = useState(false)

  useEffect(() => {
    const previousIndex = getRouteIndex(previousPathRef.current)
    const currentIndex = getRouteIndex(location.pathname)
    setDirection(currentIndex >= previousIndex ? 1 : -1)
    setIsNavigating(true)
    const timer = window.setTimeout(() => setIsNavigating(false), 520)
    previousPathRef.current = location.pathname
    return () => window.clearTimeout(timer)
  }, [location.pathname])

  return (
    <>
      {!prefersReducedMotion && (
        <AnimatePresence>
          {isNavigating ? (
            <motion.div
              key={location.pathname}
              className="pointer-events-none fixed left-0 right-0 top-0 z-[80] h-2"
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <motion.div
                className="h-1 w-full origin-left bg-gradient-to-r from-brand via-lime-300 to-brand shadow-[0_0_20px_rgba(186,229,38,0.7)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.div
                className="mt-[2px] h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-brand/70 to-transparent blur-[1px]"
                initial={{ scaleX: 0.1, opacity: 0.5 }}
                animate={{ scaleX: 1, opacity: 0.9 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      )}
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition direction={direction}>
                <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
                  <App />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="/services"
            element={
              <PageTransition direction={direction}>
                <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
                  <ServicesPage />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="/a-propos"
            element={
              <PageTransition direction={direction}>
                <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
                  <AboutPage />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition direction={direction}>
                <Suspense fallback={<div className="min-h-screen bg-navy" aria-hidden="true" />}>
                  <ContactPage />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="/politique-confidentialite"
            element={
              <PageTransition direction={direction}>
                <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
                  <PrivacyPolicyPage />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="/politique-cookies"
            element={
              <PageTransition direction={direction}>
                <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
                  <CookiesPolicyPage />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="/mentions-legales"
            element={
              <PageTransition direction={direction}>
                <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
                  <LegalNoticePage />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition direction={direction}>
                <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
                  <NotFoundPage />
                </Suspense>
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
