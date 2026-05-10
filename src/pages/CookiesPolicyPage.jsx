import { Link } from 'react-router-dom'
import { SiteSeo } from '../components/SiteSeo'

export function CookiesPolicyPage() {
  return (
    <main className="min-h-screen bg-white py-20">
      <SiteSeo
        title="Politique cookies | Safecheck RDC"
        description="Decouvrez comment Safecheck RDC utilise les cookies et comment gerer votre consentement."
        canonicalPath="/politique-cookies"
      />
      <div className="section-shell max-w-4xl">
        <Link to="/" className="inline-flex rounded-lg border border-navy/20 px-4 py-2 text-sm font-semibold text-navy">
          Retour a l'accueil
        </Link>
        <h1 className="mt-6 text-4xl font-semibold text-navy">Politique cookies</h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-navy/80 sm:text-base">
          <p>
            Nous utilisons des cookies strictement necessaires au fonctionnement du site ainsi que des cookies
            analytiques, actives uniquement apres votre consentement.
          </p>
          <p>
            Vous pouvez accepter ou refuser les cookies analytiques a tout moment via le bouton "Gerer mes cookies"
            disponible dans le pied de page.
          </p>
        </div>
      </div>
    </main>
  )
}
