import { Link } from 'react-router-dom'
import { SiteSeo } from '../components/SiteSeo'

export function LegalNoticePage() {
  return (
    <main className="min-h-screen bg-white py-20">
      <SiteSeo
        title="Mentions legales | Safecheck RDC"
        description="Informations legales de Safecheck RDC : editeur, contact et responsabilites."
        canonicalPath="/mentions-legales"
      />
      <div className="section-shell max-w-4xl">
        <Link to="/" className="inline-flex rounded-lg border border-navy/20 px-4 py-2 text-sm font-semibold text-navy">
          Retour a l'accueil
        </Link>
        <h1 className="mt-6 text-4xl font-semibold text-navy">Mentions legales</h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-navy/80 sm:text-base">
          <p>
            Editeur du site: Safecheck RDC. Pour toute question, vous pouvez nous contacter a l'adresse
            info@safecheck-rdc.com.
          </p>
          <p>
            Le contenu du site est fourni a titre informatif. Safecheck RDC met en oeuvre des efforts raisonnables pour
            garantir la fiabilite des informations publiees.
          </p>
        </div>
      </div>
    </main>
  )
}
