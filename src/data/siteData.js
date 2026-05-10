import { faClipboardCheck, faMagnifyingGlassChart, faShieldHeart } from '@fortawesome/free-solid-svg-icons'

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
    image:
      'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Renégociation des conventions existantes',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Audit de la facturation des soins de santé',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Médecine du travail',
    image:
      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Sécurité et santé des employés',
    image:
      'https://images.unsplash.com/photo-1598257006458-087169a1f08d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Optimisation des processus de facturation',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
  },
]

export const stats = [
  { value: 13, suffix: ' K', label: 'Conventionés' },
  { value: 29, suffix: ' +', label: 'Sociétés & Institutions' },
  { value: 50, suffix: ' +', label: 'Hopitaux' },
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
