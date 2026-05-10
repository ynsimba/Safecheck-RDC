import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faArrowUp,
  faBars,
  faClock,
  faComputerMouse,
  faEnvelope,
  faTimes,
  faLaptopMedical,
  faMapLocationDot,
  faPhone,
  faShieldHalved,
  faUserDoctor,
} from '@fortawesome/free-solid-svg-icons'
import { faLinkedinIn, faWhatsapp, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import heroSlide1Avif from './assets/hero/hero-1.avif'
import heroSlide1Webp from './assets/hero/hero-1.webp'
import heroSlide2Avif from './assets/hero/hero-2.avif'
import heroSlide2Webp from './assets/hero/hero-2.webp'
import heroSlide3Avif from './assets/hero/hero-3.avif'
import heroSlide3Webp from './assets/hero/hero-3.webp'
import aboutImage from './assets/about.png'
import logoImage from './assets/logo-2.png'
import partnerArmp from './assets/partners/ARMP.png'
import partnerTransco from './assets/partners/Transco_logo.png'
import partnerArptc from './assets/partners/arptc.png'
import partnerCnss from './assets/partners/cnss.png'
import saasImage from './assets/saas.png'
import whyImage from './assets/why.png'
import { Counter } from './components/Counter'
import { Reveal } from './components/Reveal'
import { SectionHeading } from './components/SectionHeading'
import { SiteSeo } from './components/SiteSeo'
import { navItems, services, stats, testimonials } from './data/siteData'
import { bootstrapAnalytics, trackEvent, trackScrollDepth } from './lib/analytics'

const COOKIE_CONSENT_KEY = 'safecheck_cookie_consent'
const CONTACT_LAST_SUBMIT_KEY = 'safecheck_contact_last_submit_ms'
const CONTACT_COOLDOWN_MS = 60_000
const CONTACT_MIN_FILL_MS = 4_000
const DEFAULT_HOLIDAY_DATES = ['2026-01-01', '2026-05-01', '2026-06-30', '2026-12-25']

function getCookie(name) {
  if (typeof document === 'undefined') return null
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop().split(';').shift()
  return null
}

function setCookie(name, value, days = 180) {
  if (typeof document === 'undefined') return
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString()
  const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax${secure}`
}

function parseHolidayDates(rawValue) {
  if (!rawValue || typeof rawValue !== 'string') return DEFAULT_HOLIDAY_DATES
  const cleaned = rawValue
    .split(',')
    .map((value) => value.trim())
    .filter((value) => /^\d{4}-\d{2}-\d{2}$/.test(value))
  return cleaned.length > 0 ? cleaned : DEFAULT_HOLIDAY_DATES
}

function App() {
  const [activeSection, setActiveSection] = useState('services')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [heroSlideIndex, setHeroSlideIndex] = useState(0)
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now())
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false)
  const [isAppointmentSubmitting, setIsAppointmentSubmitting] = useState(false)
  const [appointmentStatus, setAppointmentStatus] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [appointmentTime, setAppointmentTime] = useState('')
  const [appointmentSuccessData, setAppointmentSuccessData] = useState(null)
  const [hasConsent, setHasConsent] = useState(false)
  const [cookieConsent, setCookieConsent] = useState(() => {
    const savedConsent = getCookie(COOKIE_CONSENT_KEY)
    return savedConsent === 'accepted' || savedConsent === 'rejected' ? savedConsent : null
  })
  const [showCookieBanner, setShowCookieBanner] = useState(() => {
    const savedConsent = getCookie(COOKIE_CONSENT_KEY)
    return !(savedConsent === 'accepted' || savedConsent === 'rejected')
  })
  const heroSlideRefs = useRef([])
  const rafIdRef = useRef(0)
  const whyItems = [
    {
      icon: faUserDoctor,
      title: 'Expertise pluridisciplinaire',
      text: 'Une équipe de médecins, juristes et auditeurs engagée pour fournir des analyses fiables et des décisions médicales structurées.',
    },
    {
      icon: faLaptopMedical,
      title: 'Innovation technologique',
      text: 'Nos outils numériques assurent un suivi transparent et en temps réel des dossiers médicaux, avec précision et traçabilité.',
    },
    {
      icon: faMapLocationDot,
      title: 'Connaissance du terrain',
      text: 'Implantés en RDC, nous adaptons nos interventions aux réalités locales, aux risques sectoriels et aux enjeux de chaque organisation.',
    },
    {
      icon: faShieldHalved,
      title: 'Engagement et confidentialité',
      text: 'Nous protégeons les données sensibles et garantissons une collaboration éthique entre entreprises, assureurs et prestataires de santé.',
    },
  ]
  const serviceSubmenu = [
    'Convention médicale de soins de santé',
    'Audit de la facturation des soins médicaux',
    'Médecine du travail et gestion des risques PRO',
    'Médecine d’expertise et assurance',
  ]
  const faqItems = [
    {
      question: 'Quels types d’entreprises peuvent collaborer avec Safecheck RDC ?',
      answer:
        'Nous accompagnons les entreprises privées, institutions publiques, assureurs et organisations multisites souhaitant optimiser la gestion de leurs dépenses santé.',
    },
    {
      question: 'Comment se déroule une mission d’audit médical ?',
      answer:
        'Nous commençons par un diagnostic de vos flux, puis nous analysons les dossiers, détectons les anomalies et livrons des recommandations opérationnelles mesurables.',
    },
    {
      question: 'Vos solutions incluent-elles un suivi en temps réel ?',
      answer:
        'Oui. Notre approche intègre des tableaux de bord et des indicateurs de pilotage pour un suivi continu de la conformité, des coûts et de la qualité des soins.',
    },
    {
      question: 'Comment démarrer une collaboration avec votre équipe ?',
      answer:
        'Vous pouvez nous contacter via le formulaire ci-dessous. Un expert Safecheck RDC vous recontacte rapidement pour cadrer vos besoins et vos objectifs.',
    },
  ]
  const heroSlides = [
    { avif: heroSlide1Avif, webp: heroSlide1Webp, fallback: heroSlide1Webp },
    { avif: heroSlide2Avif, webp: heroSlide2Webp, fallback: heroSlide2Webp },
    { avif: heroSlide3Avif, webp: heroSlide3Webp, fallback: heroSlide3Webp },
  ]
  const partnerLogos = [
    { src: partnerArmp, alt: 'Logo ARMP' },
    { src: partnerTransco, alt: 'Logo Transco' },
    { src: partnerArptc, alt: 'Logo ARPTC' },
    { src: partnerCnss, alt: 'Logo CNSS' },
  ]

  useEffect(() => {
    if (cookieConsent === 'accepted') {
      bootstrapAnalytics()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.2 },
    )
    navItems.forEach((item) => {
      const section = document.getElementById(item.id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [cookieConsent])

  useEffect(() => {
    const updateHeroParallax = () => {
      const offset = Math.min(window.scrollY * 0.24, 140)
      heroSlideRefs.current.forEach((slideNode) => {
        if (slideNode) slideNode.style.transform = `translateY(${offset}px) scale(1.08)`
      })
    }
    const onScroll = () => {
      setScrolled(window.scrollY > 18)
      if (!rafIdRef.current) {
        rafIdRef.current = window.requestAnimationFrame(() => {
          updateHeroParallax()
          rafIdRef.current = 0
        })
      }
      if (cookieConsent === 'accepted') trackScrollDepth()
    }
    updateHeroParallax()
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafIdRef.current) window.cancelAnimationFrame(rafIdRef.current)
    }
  }, [cookieConsent])

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % heroSlides.length)
    }, 4500)
    return () => clearInterval(heroTimer)
  }, [heroSlides.length])

  useEffect(() => {
    if (!isAppointmentModalOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsAppointmentModalOpen(false)
        setAppointmentStatus('')
        setAppointmentSuccessData(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isAppointmentModalOpen])

  const testimonial = useMemo(() => testimonials[testimonialIndex], [testimonialIndex])
  const sectionTransition = {
    initial: { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }
  const weekdayAppointmentSlots = useMemo(
    () => ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
    [],
  )
  const saturdayAppointmentSlots = useMemo(() => ['08:00', '09:00', '10:00', '11:00', '12:00'], [])
  const minAppointmentDate = useMemo(() => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    return today.toISOString().split('T')[0]
  }, [])
  const holidayDates = useMemo(
    () => parseHolidayDates(import.meta.env.VITE_HOLIDAY_DATES),
    [],
  )
  const appointmentTimeSlots = useMemo(() => {
    if (!appointmentDate) return []
    if (holidayDates.includes(appointmentDate)) return []
    const requestedDate = new Date(`${appointmentDate}T00:00:00`)
    const dayOfWeek = requestedDate.getDay()
    if (dayOfWeek === 0) return []
    if (dayOfWeek === 6) return saturdayAppointmentSlots
    return weekdayAppointmentSlots
  }, [appointmentDate, holidayDates, saturdayAppointmentSlots, weekdayAppointmentSlots])
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '243860803567'
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Bonjour Safecheck RDC, je souhaite une consultation.',
  )}`
  const calendlyUrl = import.meta.env.VITE_CALENDLY_URL || 'https://calendly.com'
  const schemaOrganization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Safecheck RDC',
    url: 'https://safecheck-rdc.com',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+243860803567',
      contactType: 'customer support',
      areaServed: 'CD',
    },
  }

  const submitContactForm = async (event) => {
    event.preventDefault()
    if (!hasConsent) {
      setFormStatus('Veuillez accepter la politique de confidentialité.')
      return
    }

    const formData = new FormData(event.currentTarget)
    if (formData.get('company_website')) return
    const startedAt = Number(formData.get('form_started_at') || 0)
    const elapsed = Date.now() - startedAt
    if (!Number.isFinite(startedAt) || elapsed < CONTACT_MIN_FILL_MS) {
      setFormStatus('Soumission trop rapide detectee. Veuillez reessayer.')
      return
    }
    const lastSubmitAt = Number(localStorage.getItem(CONTACT_LAST_SUBMIT_KEY) || 0)
    if (Date.now() - lastSubmitAt < CONTACT_COOLDOWN_MS) {
      setFormStatus('Merci de patienter 1 minute avant un nouvel envoi.')
      return
    }

    const payload = Object.fromEntries(formData.entries())
    delete payload.company_website
    delete payload.form_started_at
    payload.name = String(payload.name || '').trim()
    payload.email = String(payload.email || '').trim()
    payload.phone = String(payload.phone || '').trim()
    payload.company = String(payload.company || '').trim()
    payload.message = String(payload.message || '').trim()
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^[0-9+()\s-]{8,20}$/
    if (payload.name.length < 3) {
      setFormStatus('Le nom doit contenir au moins 3 caracteres.')
      return
    }
    if (!emailPattern.test(payload.email)) {
      setFormStatus('Veuillez saisir un email valide.')
      return
    }
    if (payload.phone && !phonePattern.test(payload.phone)) {
      setFormStatus('Le numero de telephone semble invalide.')
      return
    }
    if (payload.message.length < 20) {
      setFormStatus('Le message doit contenir au moins 20 caracteres.')
      return
    }

    setIsSubmitting(true)
    setFormStatus('')
    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact'

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('http-error')

      trackEvent('contact_form_submit', { source: 'website' })
      localStorage.setItem(CONTACT_LAST_SUBMIT_KEY, String(Date.now()))
      setFormStatus('Demande envoyée avec succès. Notre équipe vous recontacte rapidement.')
      event.currentTarget.reset()
      setHasConsent(false)
      setFormStartedAt(Date.now())
    } catch {
      trackEvent('contact_form_error', { source: 'website' })
      setFormStatus("L'envoi a échoué. Verifiez votre configuration de l'API contact.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const acceptCookies = () => {
    setCookie(COOKIE_CONSENT_KEY, 'accepted')
    setCookieConsent('accepted')
    setShowCookieBanner(false)
    bootstrapAnalytics()
    trackEvent('cookie_consent', { status: 'accepted' })
  }

  const rejectCookies = () => {
    setCookie(COOKIE_CONSENT_KEY, 'rejected')
    setCookieConsent('rejected')
    setShowCookieBanner(false)
  }

  const submitAppointmentForm = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = Object.fromEntries(formData.entries())
    payload.name = String(payload.name || '').trim()
    payload.email = String(payload.email || '').trim()
    payload.phone = String(payload.phone || '').trim()
    payload.company = String(payload.company || '').trim()
    payload.date = String(payload.date || '').trim()
    payload.time = String(payload.time || '').trim()
    payload.message = String(payload.message || '').trim()
    payload.source = 'appointment_modal'

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^[0-9+()\s-]{8,20}$/

    if (payload.name.length < 3) {
      setAppointmentStatus('Le nom doit contenir au moins 3 caracteres.')
      return
    }
    if (!emailPattern.test(payload.email)) {
      setAppointmentStatus('Veuillez saisir un email valide.')
      return
    }
    if (!phonePattern.test(payload.phone)) {
      setAppointmentStatus('Le numero de telephone semble invalide.')
      return
    }
    if (!payload.date || !payload.time) {
      setAppointmentStatus('Veuillez choisir une date et une heure.')
      return
    }
    const requestedDate = new Date(`${payload.date}T00:00:00`)
    const dayOfWeek = requestedDate.getDay()
    if (dayOfWeek === 0) {
      setAppointmentStatus('Les rendez-vous ne sont pas disponibles le dimanche.')
      return
    }
    if (requestedDate.toISOString().slice(0, 10) < minAppointmentDate) {
      setAppointmentStatus('La date choisie est deja passee.')
      return
    }
    if (holidayDates.includes(payload.date)) {
      setAppointmentStatus('La date choisie est un jour ferie, merci de selectionner une autre date.')
      return
    }
    const allowedSlots =
      dayOfWeek === 6
        ? saturdayAppointmentSlots
        : dayOfWeek >= 1 && dayOfWeek <= 5
          ? weekdayAppointmentSlots
          : []
    if (!allowedSlots.includes(payload.time)) {
      setAppointmentStatus('Veuillez choisir un creneau disponible pour la date selectionnee.')
      return
    }
    if (payload.message.length < 10) {
      setAppointmentStatus('Merci de preciser votre besoin (10 caracteres minimum).')
      return
    }

    setIsAppointmentSubmitting(true)
    setAppointmentStatus('')
    try {
      const endpoint = import.meta.env.VITE_APPOINTMENT_ENDPOINT || '/api/appointments'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('http-error')

      trackEvent('appointment_form_submit', { source: 'website' })
      setAppointmentSuccessData({
        name: payload.name,
        email: payload.email,
        date: payload.date,
        time: payload.time,
      })
      setAppointmentStatus('')
      event.currentTarget.reset()
      setAppointmentDate('')
      setAppointmentTime('')
      setTimeout(() => {
        setIsAppointmentModalOpen(false)
        setAppointmentStatus('')
        setAppointmentSuccessData(null)
      }, 900)
    } catch {
      trackEvent('appointment_form_error', { source: 'website' })
      setAppointmentStatus("L'envoi a echoue. Verifiez votre configuration de l'API contact.")
    } finally {
      setIsAppointmentSubmitting(false)
    }
  }

  return (
    <div className="overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-md bg-brand px-4 py-2 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller au contenu principal
      </a>
      <SiteSeo
        title="Safecheck RDC | Gouvernance médicale intelligente"
        description="Safecheck RDC accompagne les entreprises avec l'audit médical, la conformité, le pilotage des coûts santé et la prévention des risques."
        canonicalPath="/"
        jsonLd={schemaOrganization}
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-glass backdrop-blur-2xl' : ''}`}
      >
        <div className={`transition-all duration-300 ${scrolled ? 'bg-navy/90' : 'bg-transparent'}`}>
          {scrolled && (
            <div className="hidden bg-white/5 backdrop-blur-md lg:block">
              <div className="section-shell py-2">
                <div className="grid items-center justify-items-center gap-3 text-xs text-white/85 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
                  <div className="flex items-center justify-center gap-3 py-1 text-center">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/10 text-white/90">
                      <FontAwesomeIcon icon={faEnvelope} />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">Email</p>
                      <a href="mailto:info@safecheck-rdc.com" className="font-semibold text-white hover:text-brand">
                        info@safecheck-rdc.com
                      </a>
                    </div>
                  </div>

                  <div className="hidden items-center justify-center gap-3 py-1 text-center md:flex">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/10 text-white/90">
                      <FontAwesomeIcon icon={faClock} />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
                        Heures de service
                      </p>
                      <p className="font-semibold text-white">Lun - Samedi 08:00 - 17:00</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3 py-1 text-center">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/10 text-white/90">
                      <FontAwesomeIcon icon={faPhone} />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">Téléphone</p>
                      <a href="tel:+243860803567" className="font-semibold text-white hover:text-brand">
                        +(243) 860 803 567
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <nav
            className={`section-shell flex items-center justify-between transition-all duration-300 ${scrolled ? 'py-2 md:py-3' : 'py-3 md:py-5'}`}
            aria-label="Navigation principale"
          >
            <a href="/" className="inline-flex items-center" aria-label="Retour a l'accueil">
              <img
                src={logoImage}
                alt="Safecheck RDC"
                className="h-8 w-auto object-contain sm:h-10"
                width="180"
                height="48"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </a>
            <ul className="hidden items-center gap-7 lg:flex">
              {navItems.map((item) => (
                <li key={item.id}>
                  {item.id === 'services' ? (
                    <div className="group relative">
                      <a
                        href={`#${item.id}`}
                        className={`text-sm font-semibold transition ${
                          activeSection === item.id ? 'text-white' : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                      <div className="invisible absolute left-1/2 top-full z-50 mt-3 w-80 -translate-x-1/2 rounded-xl bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                        {serviceSubmenu.map((subItem) => (
                          <a
                            key={subItem}
                            href="/services"
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-navy transition hover:bg-brand/10"
                          >
                            {subItem}
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a
                      href={`#${item.id}`}
                      className={`text-sm font-semibold transition ${
                        activeSection === item.id ? 'text-white' : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 text-white transition hover:bg-white/10 lg:hidden"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              <FontAwesomeIcon icon={mobileMenuOpen ? faTimes : faBars} aria-hidden="true" />
            </button>
            <a
              href="#contact"
              className="hidden rounded-xl border border-brand/45 bg-brand/20 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:bg-brand/35 hover:shadow-[0_0_22px_rgba(186,229,38,0.35)] lg:inline-flex"
              onClick={() => trackEvent('cta_click', { cta: 'header_contact' })}
            >
              Contacter notre équipe
            </a>
          </nav>
          {mobileMenuOpen && (
            <div id="mobile-nav" className="section-shell pb-4 lg:hidden">
              <div className="rounded-2xl border border-white/15 bg-navy/95 p-4 shadow-soft backdrop-blur-xl">
                <ul className="space-y-1">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block rounded-lg px-3 py-2 text-sm font-semibold transition ${
                          activeSection === item.id ? 'bg-white/10 text-white' : 'text-white/85 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li className="pt-2">
                    <a
                      href="#contact"
                      onClick={() => {
                        setMobileMenuOpen(false)
                        trackEvent('cta_click', { cta: 'header_contact_mobile' })
                      }}
                      className="block rounded-lg bg-brand px-3 py-2 text-center text-sm font-semibold text-navy shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:bg-brand/90 hover:shadow-[0_0_18px_rgba(186,229,38,0.4)]"
                    >
                      Contacter notre équipe
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </header>
      <main id="main-content">
      <section className="relative flex h-screen min-h-[100dvh] items-center overflow-hidden bg-navy pt-24 text-white sm:pt-28 lg:pt-32">
        {heroSlides.map((slide, index) => (
          <picture
            key={slide.fallback}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === heroSlideIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source srcSet={slide.avif} type="image/avif" />
            <source srcSet={slide.webp} type="image/webp" />
            <img
              src={slide.fallback}
              alt=""
              className="h-full w-full object-cover will-change-transform"
              ref={(node) => {
                heroSlideRefs.current[index] = node
              }}
              width="1672"
              height="941"
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
              style={{ transform: 'translateY(0px) scale(1.08)' }}
              aria-hidden="true"
            />
          </picture>
        ))}
        <div className="absolute inset-0 bg-navy/55" aria-hidden="true" />
        <div className="section-shell relative w-full">
          <Reveal className="max-w-2xl">
            <motion.p
              className="mb-2 text-sm font-bold uppercase tracking-[0.15em] text-brand"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              Safecheck RDC
            </motion.p>
            <motion.h1
              className="max-w-xl text-3xl font-semibold leading-[1.1] sm:text-5xl md:text-6xl"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              L'innovation au service de la santé et de la conformité médicale
            </motion.h1>
            <motion.button
              type="button"
              className="mt-8 inline-flex rounded-md bg-brand px-6 py-3 text-base font-semibold text-navy shadow-lg shadow-brand/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(186,229,38,0.55)]"
              onClick={() => {
                setIsAppointmentModalOpen(true)
                setAppointmentStatus('')
                setAppointmentSuccessData(null)
                trackEvent('cta_click', { cta: 'hero_appointment' })
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Prendre un rendez-vous
            </motion.button>
          </Reveal>
        </div>

        <div className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-white/85">
            <FontAwesomeIcon icon={faComputerMouse} className="text-xl" aria-hidden="true" />
            <motion.span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-brand"
              animate={{ y: [0, 10, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </section>

      <motion.section id="about" className="bg-white py-16 sm:py-20" {...sectionTransition}>
        <div className="section-shell">
          <Reveal>
            <div className="w-full rounded-3xl bg-white p-6 sm:p-10 lg:p-12">
              <p className="mb-4 inline-flex rounded-full border border-navy/20 bg-brand/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-navy">
                À propos
              </p>
              <div className="mt-4 grid items-start gap-10 lg:grid-cols-2">
                <div>
                  <h2 className="text-3xl font-semibold leading-tight text-navy sm:text-4xl">SafeCheck RDC</h2>

                  <p className="mt-6 text-justify text-base leading-relaxed text-navy/80 sm:text-lg">
                    SafeCheck RDC est une structure spécialisée dans la gestion médicale, la prévention des risques
                    professionnels et l’audit des soins de santé. Nous mettons la technologie et l’expertise médicale au
                    cœur de nos interventions pour garantir une meilleure transparence, une maîtrise des coûts et une
                    amélioration continue de la qualité des soins.
                  </p>

                  <p className="mt-5 text-justify text-base leading-relaxed text-navy/80 sm:text-lg">
                    Nous agissons comme tiers de confiance entre les entreprises, les assureurs, les établissements de
                    soins et les patients, afin d’assurer une collaboration efficace et équitable.
                  </p>

                  <div className="mt-8 rounded-2xl border border-brand/30 bg-brand/5 p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy">Notre mission</p>
                    <p className="mt-3 text-justify text-base leading-relaxed text-navy/85 sm:text-lg">
                      Promouvoir un système de soins de santé plus transparent, plus efficace et économiquement durable en
                      RDC.
                    </p>
                  </div>
                </div>

                <motion.div
                  className="relative overflow-hidden rounded-3xl border border-brand/20 bg-white shadow-soft"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <motion.img
                    src={aboutImage}
                    alt="À propos de SafeCheck RDC"
                    className="h-full max-h-[420px] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="800"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.35 }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-transparent" />
                </motion.div>
              </div>
            </div>
          </Reveal>
        </div>
      </motion.section>

      <motion.section id="services" className="bg-cloud py-16 sm:py-20 lg:py-24" {...sectionTransition}>
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Services premium"
              title="Un portefeuille de services pensé pour la performance santé"
              text="De la convention médicale à l'audit de facturation, chaque service est conçu pour allier qualité des soins, conformité et efficacité budgétaire."
              centered
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.07} className="h-full">
                <motion.div
                  className="group flex h-full min-h-[320px] flex-col rounded-2xl border border-brand/30 bg-white p-7 shadow-soft transition duration-300 hover:border-brand"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-5 overflow-hidden rounded-xl border border-brand/20">
                    <motion.img
                      src={service.image}
                      alt={service.title}
                      className="h-36 w-full object-cover"
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="288"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.35 }}
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-navy">{service.title}</h3>
                  <p className="mt-3 text-navy/75">
                    Diagnostic rigoureux, contrôle opérationnel et recommandations concrètes pour des gains rapides et durables.
                  </p>
                  <span className="mt-auto inline-flex gap-2 pt-5 text-sm font-semibold text-navy">
                    Découvrir <FontAwesomeIcon icon={faArrowRight} className="transition group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section id="platform" className="bg-brand py-16 sm:py-20 lg:py-24 text-navy" {...sectionTransition}>
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Plateforme SaaS"
              title="Un système de pilotage médical intégré, mesurable et actionnable"
              text="Centralisez vos données de santé, suivez vos flux financiers et pilotez vos décisions avec des indicateurs exploitables en temps réel."
            />
          </Reveal>
          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            <Reveal className="rounded-2xl border border-navy/20 bg-white/80 p-6 lg:col-span-2">
              <p className="text-sm uppercase tracking-[0.2em] text-navy">Tableau de bord global</p>
              <img
                src={saasImage}
                alt="Dashboard SafeCheck"
                className="mx-auto mt-6 h-auto w-full max-w-[29.5rem]"
                loading="lazy"
                decoding="async"
                width="944"
                height="590"
              />
            </Reveal>
            <div className="space-y-6">
              {['Détection de fraude active', 'Conformité médicale continue', 'Reporting intelligent automatisé'].map((item) => (
                <Reveal key={item}>
                  <motion.div
                    className="rounded-2xl border border-navy/20 bg-white/80 p-5"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-sm font-semibold text-navy">{item}</p>
                    <div className="mt-4 h-2 rounded-full bg-navy/15">
                      <motion.div
                        className="h-2 rounded-full bg-navy"
                        initial={{ width: 0 }}
                        whileInView={{ width: '82%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                      />
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="why"
        className="py-16 text-white sm:py-20 lg:py-24"
        style={{
          background:
            'radial-gradient(circle at 18% 18%, rgba(186,229,38,0.16), transparent 30%), linear-gradient(135deg, #1f304a 0%, #1f304a 100%)',
        }}
        {...sectionTransition}
      >
        <div className="section-shell grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand">Pourquoi nous ?</p>
              <div className="mb-8 h-px w-16 bg-white/50" />
              <div className="space-y-7">
                {whyItems.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.08}>
                    <article className="flex gap-4">
                      <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand">
                        <FontAwesomeIcon icon={item.icon} />
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/80">{item.text}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <motion.div
              className="relative mx-auto h-[320px] w-[320px] sm:h-[420px] sm:w-[420px]"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.div
                className="absolute inset-0 rounded-full border-[28px] border-brand"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              />
              <div className="absolute inset-[34px] overflow-hidden rounded-full">
                <img
                  src={whyImage}
                  alt="Équipe SafeCheck RDC"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                  width="840"
                  height="840"
                />
              </div>
            </motion.div>
          </Reveal>
        </div>
      </motion.section>

      <motion.section className="bg-cloud py-20" {...sectionTransition}>
        <div className="section-shell mx-auto grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <Counter value={stat.value} suffix={stat.suffix} label={stat.label} />
            </Reveal>
          ))}
        </div>
      </motion.section>

      <motion.section className="bg-white py-16 sm:py-20 lg:py-24" {...sectionTransition}>
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Preuves de confiance"
              title="Des résultats mesurables et des références vérifiables"
              text="Intégrez ici vos logos autorisés, vos certifications et vos études de cas chiffrées validées."
              centered
            />
          </Reveal>
          <Reveal delay={0.05}>
            <motion.div
              className="group mt-10 overflow-hidden rounded-2xl bg-cloud/60 p-4 sm:p-5"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="partner-marquee-track">
                {[...partnerLogos, ...partnerLogos].map((partner, index) => (
                  <motion.div
                    key={`${partner.alt}-${index}`}
                    className="partner-marquee-item flex h-20 min-w-[170px] items-center justify-center rounded-xl bg-white px-5 sm:h-24 sm:min-w-[210px]"
                    whileHover={{ y: -3, scale: 1.02 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                  >
                    <img
                      src={partner.src}
                      alt={partner.alt}
                      className="max-h-12 w-auto object-contain opacity-80 grayscale transition duration-300 group-hover:opacity-95 group-hover:grayscale-0 sm:max-h-14"
                      loading="lazy"
                      decoding="async"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Reveal>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {[
              { metric: '-38%', label: 'Réduction moyenne des coûts santé' },
              { metric: '+54%', label: 'Détection des anomalies de facturation' },
              { metric: '99.2%', label: 'Conformité des dossiers vérifiés' },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 0.08}>
                <motion.article
                  className="rounded-2xl border border-brand/25 bg-brand/5 p-6"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-3xl font-semibold text-navy">{item.metric}</p>
                  <p className="mt-2 text-sm text-navy/75">{item.label}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section className="bg-white py-16 sm:py-20 lg:py-24" {...sectionTransition}>
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Process Safecheck RDC"
              title="Un workflow médical intelligent en cinq étapes"
              text="Une méthode claire, reproductible et orientée résultats pour fiabiliser vos opérations de santé."
              centered
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {['Collecte des données', 'Vérification médicale', 'Analyse intelligente', 'Détection des anomalies', 'Reporting & optimisation'].map(
              (step, index) => (
              <Reveal key={step} delay={index * 0.08}>
                <div className="rounded-2xl border border-brand/30 bg-white p-5 text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-navy">0{index + 1}</p>
                  <p className="mt-3 text-sm font-semibold text-navy">{step}</p>
                </div>
              </Reveal>
            ),
            )}
          </div>
        </div>
      </motion.section>

      <motion.section className="bg-navy py-16 text-white sm:py-20 lg:py-24" {...sectionTransition}>
        <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Témoignages exécutifs"
              title="La voix des organisations que nous accompagnons"
              text="Des directions qui structurent leur gouvernance médicale autour de la transparence, de la conformité et des résultats."
              tone="light"
            />
          </Reveal>
          <motion.blockquote
            key={testimonial.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-xl"
          >
            <p className="text-lg leading-relaxed text-white/95">"{testimonial.quote}"</p>
            <footer className="mt-7 border-t border-white/20 pt-5">
              <p className="font-bold text-brand">{testimonial.name}</p>
              <p className="text-sm text-white/80">{testimonial.role}</p>
            </footer>
          </motion.blockquote>
        </div>
      </motion.section>

      <motion.section className="bg-brand py-16 text-navy sm:py-20 lg:py-24" {...sectionTransition}>
        <div className="section-shell">
          <Reveal>
            <div className="rounded-3xl border border-navy/15 bg-white/75 p-10 text-center sm:p-14">
              <p className="text-sm uppercase tracking-[0.24em] text-navy/80">
                Prêt à maîtriser vos dépenses santé ?
              </p>
              <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold sm:text-5xl">
                Faites de votre budget santé un moteur de performance, de conformité et de confiance.
              </h2>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <motion.a
                  href="/services"
                  className="rounded-xl bg-navy px-6 py-3 font-semibold text-white shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:bg-navy/90 hover:shadow-[0_0_22px_rgba(186,229,38,0.35)]"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Démarrer un audit médical
                </motion.a>
                <motion.a
                  href={calendlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-navy/25 px-6 py-3 font-semibold text-navy shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:bg-white/40 hover:shadow-[0_0_18px_rgba(31,48,74,0.2)]"
                  onClick={() => trackEvent('cta_click', { cta: 'book_consultation_calendly' })}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Planifier une consultation
                </motion.a>
              </div>
            </div>
          </Reveal>
        </div>
      </motion.section>

      <motion.section id="faq" className="bg-white py-16 sm:py-20 lg:py-24" {...sectionTransition}>
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Questions fréquentes"
              text="Retrouvez les réponses aux questions les plus fréquentes sur nos services et notre accompagnement."
              centered
            />
          </Reveal>

          <div className="mx-auto mt-12 max-w-4xl space-y-4">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index
              return (
                <Reveal key={item.question} delay={index * 0.05}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="w-full rounded-2xl border border-brand/30 bg-white p-6 text-left shadow-soft transition hover:border-brand"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg font-semibold text-navy">{item.question}</h3>
                      <span className="text-2xl font-semibold text-brand" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </div>
                    {isOpen && (
                      <p
                        id={`faq-answer-${index}`}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                        className="mt-4 text-sm leading-relaxed text-navy/75"
                      >
                        {item.answer}
                      </p>
                    )}
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </motion.section>

      <motion.section id="contact" className="bg-navy py-16 text-white sm:py-20 lg:py-24" {...sectionTransition}>
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Contact"
              title="Parlons de vos objectifs santé"
              text="Décrivez votre besoin et notre équipe vous recontacte rapidement avec une proposition adaptée."
              tone="light"
              centered
            />
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-12 max-w-4xl">
            <form
              onSubmit={submitContactForm}
              className="grid gap-5 rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-xl sm:grid-cols-2 sm:p-10"
              aria-label="Formulaire de contact"
            >
              <label className="flex flex-col gap-2 text-sm" htmlFor="contact_name">
                Nom complet
                <input
                  id="contact_name"
                  name="name"
                  type="text"
                  placeholder="Votre nom"
                  required
                  minLength={3}
                  autoComplete="name"
                  aria-required="true"
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm" htmlFor="contact_email">
                Email professionnel
                <input
                  id="contact_email"
                  name="email"
                  type="email"
                  placeholder="vous@entreprise.com"
                  required
                  autoComplete="email"
                  aria-required="true"
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm" htmlFor="contact_phone">
                Téléphone
                <input
                  id="contact_phone"
                  name="phone"
                  type="tel"
                  placeholder="+243 ..."
                  pattern="^[0-9+()\\s-]{8,20}$"
                  autoComplete="tel"
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm" htmlFor="contact_company">
                Entreprise
                <input
                  id="contact_company"
                  name="company"
                  type="text"
                  placeholder="Nom de l’entreprise"
                  autoComplete="organization"
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm sm:col-span-2" htmlFor="contact_need">
                Votre besoin
                <textarea
                  id="contact_need"
                  name="message"
                  rows={5}
                  placeholder="Décrivez votre contexte, vos objectifs et vos contraintes..."
                  required
                  minLength={20}
                  aria-required="true"
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                />
              </label>
              <input type="text" name="company_website" className="hidden" tabIndex={-1} autoComplete="off" />
              <input type="hidden" name="form_started_at" value={String(formStartedAt)} />
              <label className="flex items-center gap-2 text-xs text-white/80 sm:col-span-2" htmlFor="contact_consent">
                <input
                  id="contact_consent"
                  type="checkbox"
                  checked={hasConsent}
                  onChange={(event) => setHasConsent(event.target.checked)}
                  className="h-4 w-4 rounded border border-white/30 bg-white/10"
                />
                J'accepte que mes données soient utilisées pour être recontacté par Safecheck RDC.
              </label>
              {formStatus ? <p className="text-sm text-brand sm:col-span-2">{formStatus}</p> : null}
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-xl bg-brand px-6 py-3 font-semibold text-navy shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:bg-brand/90 hover:shadow-[0_0_24px_rgba(186,229,38,0.45)]"
                >
                  {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </motion.section>

      <footer className="bg-[#162943] py-14 text-white/85">
        <div className="section-shell grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <Reveal delay={0}>
          <div>
            <img
              src={logoImage}
              alt="Safecheck RDC"
              className="h-10 w-auto object-contain"
              width="180"
              height="48"
              loading="lazy"
              decoding="async"
            />
            <p className="mt-3 text-sm font-semibold text-white">Pour des soins justes et de qualité.</p>
          </div>
          </Reveal>
          <Reveal delay={0.06}>
          <div>
            <h4 className="font-semibold text-white">Navigation</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:text-brand">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          </Reveal>
          <Reveal delay={0.12}>
          <div>
            <h4 className="font-semibold text-white">Services</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {services.slice(0, 4).map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </div>
          </Reveal>
          <Reveal delay={0.18}>
          <div>
            <h4 className="font-semibold text-white">Legal</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="/politique-confidentialite" className="hover:text-brand">
                  Politique de confidentialite
                </a>
              </li>
              <li>
                <a href="/politique-cookies" className="hover:text-brand">
                  Politique cookies
                </a>
              </li>
              <li>
                <a href="/mentions-legales" className="hover:text-brand">
                  Mentions legales
                </a>
              </li>
            </ul>
          </div>
          </Reveal>
          <Reveal delay={0.24}>
          <div>
            <h4 className="font-semibold text-white">Newsletter</h4>
            <div className="mt-4 flex rounded-xl border border-white/20 bg-white/5 p-1">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full bg-transparent px-3 text-sm text-white placeholder:text-white/70 focus:outline-none"
              />
              <button type="button" className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-navy">
                Envoyer
              </button>
            </div>
            <div className="mt-5 flex gap-3 text-sm">
              <a
                href="#"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:border-brand"
                aria-label="LinkedIn Safecheck RDC"
              >
                <FontAwesomeIcon icon={faLinkedinIn} aria-hidden="true" />
              </a>
              <a
                href="#"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:border-brand"
                aria-label="X (Twitter) Safecheck RDC"
              >
                <FontAwesomeIcon icon={faXTwitter} aria-hidden="true" />
              </a>
            </div>
          </div>
          </Reveal>
        </div>
        <div className="section-shell mt-14 border-t border-white/30 pt-6 text-xs text-white/80">
          <p>©2026. Safecheck RDC. All Rights Reserved | Designed by Yves NSIMBA.</p>
          <button
            type="button"
            onClick={() => setShowCookieBanner(true)}
            className="mt-3 inline-flex rounded-md border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-brand hover:text-brand"
          >
            Gerer mes cookies
          </button>
        </div>
      </footer>
      </main>

      {scrolled && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-lg transition hover:-translate-y-1 hover:bg-navy/90"
          aria-label="Retour en haut"
        >
          <FontAwesomeIcon icon={faArrowUp} aria-hidden="true" />
        </button>
      )}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
          aria-label="Contacter via WhatsApp"
          onClick={() => trackEvent('cta_click', { cta: 'whatsapp_quick_contact' })}
        >
          <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
        </a>
        <a
          href="tel:+243860803567"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-lg transition hover:scale-105"
          aria-label="Appeler Safecheck RDC"
          onClick={() => trackEvent('cta_click', { cta: 'phone_quick_contact' })}
        >
          <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
        </a>
      </div>
      {showCookieBanner && (
        <div className="fixed inset-x-3 bottom-3 z-[90] rounded-2xl border border-white/20 bg-navy/95 p-4 text-white shadow-2xl backdrop-blur-xl sm:inset-x-6 sm:bottom-6 sm:p-5">
          <p className="text-sm font-semibold">Gestion des cookies</p>
          <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
            Nous utilisons des cookies pour mesurer l'audience et ameliorer votre experience. Vous pouvez accepter ou
            refuser les cookies analytiques.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={rejectCookies}
              className="rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm"
            >
              Refuser
            </button>
            <button
              type="button"
              onClick={acceptCookies}
              className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-navy transition hover:bg-brand/90 sm:text-sm"
            >
              Accepter
            </button>
          </div>
        </div>
      )}
      {isAppointmentModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/75 p-4 backdrop-blur-sm"
          onClick={() => {
            setIsAppointmentModalOpen(false)
            setAppointmentStatus('')
            setAppointmentSuccessData(null)
          }}
        >
          <div
            className="w-full max-w-2xl rounded-3xl border border-white/15 bg-[#162943] p-6 text-white shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">Prise de rendez-vous</p>
                <h3 className="mt-2 text-2xl font-semibold">Planifiez un échange avec notre équipe</h3>
              </div>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition hover:bg-white/10"
                onClick={() => {
                  setIsAppointmentModalOpen(false)
                  setAppointmentStatus('')
                  setAppointmentSuccessData(null)
                }}
                aria-label="Fermer la fenêtre de rendez-vous"
              >
                <FontAwesomeIcon icon={faTimes} aria-hidden="true" />
              </button>
            </div>
            {appointmentSuccessData ? (
              <div className="rounded-2xl border border-brand/40 bg-brand/10 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Demande envoyee</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Merci {appointmentSuccessData.name}, votre rendez-vous est bien enregistre.
                </p>
                <p className="mt-3 text-sm text-white/85">
                  Un conseiller vous contacte rapidement a {appointmentSuccessData.email}.
                </p>
                <p className="mt-1 text-sm text-white/85">
                  Creneau demande: {appointmentSuccessData.date} a {appointmentSuccessData.time}
                </p>
              </div>
            ) : (
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={submitAppointmentForm} aria-label="Formulaire de rendez-vous">
              <label className="flex flex-col gap-2 text-sm" htmlFor="appointment_name">
                Nom complet
                <input
                  id="appointment_name"
                  name="name"
                  type="text"
                  required
                  minLength={3}
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                  placeholder="Votre nom"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm" htmlFor="appointment_email">
                Email professionnel
                <input
                  id="appointment_email"
                  name="email"
                  type="email"
                  required
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                  placeholder="vous@entreprise.com"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm" htmlFor="appointment_phone">
                Telephone
                <input
                  id="appointment_phone"
                  name="phone"
                  type="tel"
                  required
                  pattern="^[0-9+()\\s-]{8,20}$"
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                  placeholder="+243 ..."
                />
              </label>
              <label className="flex flex-col gap-2 text-sm" htmlFor="appointment_company">
                Entreprise
                <input
                  id="appointment_company"
                  name="company"
                  type="text"
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                  placeholder="Nom de l'entreprise"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm" htmlFor="appointment_date">
                Date souhaitee
                <input
                  id="appointment_date"
                  name="date"
                  type="date"
                  required
                  min={minAppointmentDate}
                  value={appointmentDate}
                  onChange={(event) => {
                    setAppointmentDate(event.target.value)
                    setAppointmentTime('')
                  }}
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-brand focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm" htmlFor="appointment_time">
                Heure souhaitee
                <select
                  id="appointment_time"
                  name="time"
                  required
                  value={appointmentTime}
                  onChange={(event) => setAppointmentTime(event.target.value)}
                  disabled={!appointmentDate || appointmentTimeSlots.length === 0}
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-brand focus:outline-none"
                >
                  <option value="" className="bg-[#162943] text-white">
                    {!appointmentDate
                      ? 'Selectionner une date d abord'
                      : appointmentTimeSlots.length === 0
                        ? 'Aucun creneau disponible'
                        : 'Selectionner un creneau'}
                  </option>
                  {appointmentTimeSlots.map((slot) => (
                    <option key={slot} value={slot} className="bg-[#162943] text-white">
                      {slot}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm sm:col-span-2" htmlFor="appointment_message">
                Votre besoin
                <textarea
                  id="appointment_message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-brand focus:outline-none"
                  placeholder="Contexte, objectif de la consultation, urgence..."
                />
              </label>
              {appointmentStatus ? <p className="text-sm text-brand sm:col-span-2">{appointmentStatus}</p> : null}
              <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isAppointmentSubmitting}
                  className="rounded-xl bg-brand px-6 py-3 font-semibold text-navy shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:bg-brand/90 hover:shadow-[0_0_24px_rgba(186,229,38,0.45)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isAppointmentSubmitting ? 'Envoi en cours...' : 'Confirmer le rendez-vous'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAppointmentModalOpen(false)
                    setAppointmentStatus('')
                    setAppointmentSuccessData(null)
                  }}
                  className="rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Annuler
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
