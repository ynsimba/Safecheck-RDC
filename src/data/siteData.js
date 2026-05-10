import { faClipboardCheck, faMagnifyingGlassChart, faShieldHeart } from '@fortawesome/free-solid-svg-icons'
import auditImage from '../assets/Service/audit.png'
import conventionImage from '../assets/Service/convention.png'
import medecineImage from '../assets/Service/medecine.png'
import negociationImage from '../assets/Service/negociation.png'
import optimisationImage from '../assets/Service/optimisation.png'
import securiteImage from '../assets/Service/securite.png'

export const navItems = [
  { id: 'services', label: 'Services' },
  { id: 'platform', label: 'Plateforme' },
  { id: 'why', label: 'Pourquoi Safecheck RDC?' },
  { id: 'contact', label: 'Contact' },
]

export const trustLogos = ['SONAS', 'Rawbank', 'Kamoa', 'Orange RDC', 'HÔPITAL CMC', 'AXA']

export const services = [
  {
    title: 'Convention de prise en charge médicale',
    image: conventionImage,
  },
  {
    title: 'Renégociation des conventions existantes',
    image: negociationImage,
  },
  {
    title: 'Audit de la facturation des soins de santé',
    image: auditImage,
  },
  {
    title: 'Médecine du travail',
    image: medecineImage,
  },
  {
    title: 'Sécurité et santé des employés',
    image: securiteImage,
  },
  {
    title: 'Optimisation des processus de facturation',
    image: optimisationImage,
  },
]

export const stats = [
  { value: 13, suffix: ' K', label: 'Conventionnés' },
  { value: 29, suffix: ' +', label: 'Sociétés & Institutions' },
  { value: 50, suffix: ' +', label: 'Hôpitaux' },
]

export const reasons = [
  {
    title: 'Visibilité exécutive en temps réel',
    text: 'Toutes les données médicales et financières consolidées dans un cockpit unique, lisible par les directions RH, Finance et Opérations.',
    icon: faShieldHeart,
  },
  {
    title: 'Détection proactive des anomalies',
    text: 'Erreurs, doublons, incohérences et surfacturations identifiées en amont pour protéger vos budgets et renforcer la conformité.',
    icon: faMagnifyingGlassChart,
  },
  {
    title: 'Gouvernance médicale mesurable',
    text: 'Des indicateurs exploitables pour piloter vos conventions, vos coûts et la qualité de prise en charge avec rigueur.',
    icon: faClipboardCheck,
  },
]

export const cases = [
  {
    title: 'Impact sur les entreprises',
    result: 'Des dépenses médicales transformées en levier de performance',
    text: 'Vous gagnez en maîtrise budgétaire, en transparence et en qualité de décision grâce à des données fiables et actionnables.',
  },
  {
    title: 'Impact sur les employés',
    result: 'Un parcours de soin fluide, rapide et structuré',
    text: 'Vos collaborateurs accèdent aux bons soins, au bon moment, avec un meilleur suivi et une expérience santé plus sereine.',
  },
  {
    title: 'Impact sur les prestataires',
    result: 'Un cadre de collaboration plus clair et plus stable',
    text: "Les prestataires bénéficient de règles lisibles, d’une meilleure visibilité et d’une relation plus efficiente avec l’entreprise.",
  },
]

export const testimonials = [
  {
    name: 'Direction RH',
    role: 'Entreprise multisites, RDC',
    quote:
      'Safecheck RDC a professionnalisé notre gouvernance santé : plus de visibilité, moins de frictions et une meilleure qualité de prise en charge.',
  },
  {
    name: 'Direction Financière',
    role: 'Institution privée, RDC',
    quote:
      'Chaque dépense est tracée, analysée et challengée. Nous avons repris le contrôle sur nos coûts médicaux.',
  },
  {
    name: 'Direction Opérations',
    role: 'Groupe corporate, RDC',
    quote:
      'Le suivi en temps réel nous permet de décider plus vite, avec des données solides et une exécution beaucoup plus rigoureuse.',
  },
]
