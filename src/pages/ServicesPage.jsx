import { Link } from 'react-router-dom'
import { SiteSeo } from '../components/SiteSeo'
import { services } from '../data/siteData'

export function ServicesPage() {
  return (
    <main className="min-h-screen bg-white py-20">
      <SiteSeo
        title="Services détaillés | Safecheck RDC"
        description="Découvrez les services détaillés de Safecheck RDC : conventions médicales, audit de facturation, médecine du travail et expertise."
        canonicalPath="/services"
      />
      <div className="section-shell">
        <Link
          to="/"
          className="inline-flex rounded-lg border border-navy/20 px-4 py-2 text-sm font-semibold text-navy shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:border-brand/40 hover:text-navy hover:shadow-[0_0_16px_rgba(186,229,38,0.3)]"
        >
          Retour à l'accueil
        </Link>
        <h1 className="mt-6 text-4xl font-semibold text-navy">Services détaillés</h1>
        <p className="mt-4 max-w-3xl text-navy/75">
          Safecheck RDC accompagne les entreprises avec des solutions médicales, financières et opérationnelles
          adaptées aux réalités locales.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-2xl border border-brand/30 bg-white p-6 shadow-soft">
              <img src={service.image} alt={service.title} className="h-40 w-full rounded-xl object-cover" loading="lazy" />
              <h2 className="mt-4 text-xl font-semibold text-navy">{service.title}</h2>
              <p className="mt-3 text-sm text-navy/70">
                Diagnostic métier, contrôle qualité et recommandations actionnables pour améliorer la performance santé.
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
