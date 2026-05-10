import { Link } from 'react-router-dom'
import { SiteSeo } from '../components/SiteSeo'

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center bg-white">
      <SiteSeo
        title="404 | Safecheck RDC"
        description="Page introuvable."
        canonicalPath="/404"
      />
      <div className="section-shell text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Erreur 404</p>
        <h1 className="mt-4 text-5xl font-semibold text-navy">Page introuvable</h1>
        <p className="mt-4 text-navy/75">La page demandée n'existe pas ou a été déplacée.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-xl bg-navy px-6 py-3 font-semibold text-white shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:bg-navy/90 hover:shadow-[0_0_20px_rgba(186,229,38,0.35)]"
        >
          Retour à l'accueil
        </Link>
      </div>
    </main>
  )
}
