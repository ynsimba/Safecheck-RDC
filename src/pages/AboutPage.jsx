import { Link } from 'react-router-dom'
import { SiteSeo } from '../components/SiteSeo'
import aboutImage from '../assets/about.png'

export function AboutPage() {
  return (
    <main className="min-h-screen bg-white py-20">
      <SiteSeo
        title="À propos | Safecheck RDC"
        description="Safecheck RDC est une structure spécialisée dans la gestion médicale, la prévention des risques professionnels et l'audit des soins."
        canonicalPath="/a-propos"
      />
      <div className="section-shell">
        <Link
          to="/"
          className="inline-flex rounded-lg border border-navy/20 px-4 py-2 text-sm font-semibold text-navy shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:border-brand/40 hover:text-navy hover:shadow-[0_0_16px_rgba(186,229,38,0.3)]"
        >
          Retour à l'accueil
        </Link>
        <h1 className="mt-6 text-4xl font-semibold text-navy">À propos de Safecheck RDC</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-navy/80">
            <p>
              Safecheck RDC met la technologie et l’expertise médicale au cœur de ses interventions pour garantir plus
              de transparence, une meilleure maîtrise des coûts et une amélioration continue de la qualité des soins.
            </p>
            <p>
              Nous agissons comme tiers de confiance entre entreprises, assureurs, établissements de soins et
              patients, afin d’assurer une collaboration efficace et équitable.
            </p>
          </div>
          <img src={aboutImage} alt="Équipe Safecheck RDC" className="h-80 w-full rounded-2xl object-cover" />
        </div>
      </div>
    </main>
  )
}
