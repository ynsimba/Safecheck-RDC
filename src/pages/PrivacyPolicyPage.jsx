import { Link } from 'react-router-dom'
import { SiteSeo } from '../components/SiteSeo'

export function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white py-20">
      <SiteSeo
        title="Politique de confidentialite | Safecheck RDC"
        description="Consultez la politique de confidentialite de Safecheck RDC et la gestion de vos donnees personnelles."
        canonicalPath="/politique-confidentialite"
      />
      <div className="section-shell max-w-4xl">
        <Link to="/" className="inline-flex rounded-lg border border-navy/20 px-4 py-2 text-sm font-semibold text-navy">
          Retour a l'accueil
        </Link>
        <h1 className="mt-6 text-4xl font-semibold text-navy">Politique de confidentialite</h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-navy/80 sm:text-base">
          <p>
            Safecheck RDC collecte uniquement les donnees necessaires pour traiter vos demandes, fournir ses services et
            ameliorer votre experience utilisateur.
          </p>
          <p>
            Les donnees transmises via les formulaires ne sont utilisees qu'a des fins professionnelles legitimes et ne
            sont pas revendues a des tiers.
          </p>
          <p>
            Vous pouvez demander l'acces, la correction ou la suppression de vos donnees en ecrivant a
            info@safecheck-rdc.com.
          </p>
        </div>
      </div>
    </main>
  )
}
