import { Link } from 'react-router-dom'
import { SiteSeo } from '../components/SiteSeo'

export function ContactPage() {
  return (
    <main className="min-h-screen bg-navy py-20 text-white">
      <SiteSeo
        title="Contact | Safecheck RDC"
        description="Contactez Safecheck RDC pour un audit médical, une optimisation des coûts santé ou une consultation spécialisée."
        canonicalPath="/contact"
      />
      <div className="section-shell">
        <Link
          to="/"
          className="inline-flex rounded-lg border border-brand/40 px-4 py-2 text-sm font-semibold text-brand shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:border-brand hover:shadow-[0_0_18px_rgba(186,229,38,0.35)]"
        >
          Retour à l'accueil
        </Link>
        <h1 className="mt-6 text-4xl font-semibold">Contact dédié</h1>
        <p className="mt-4 max-w-2xl text-white/80">
          Notre équipe vous répond rapidement pour cadrer vos besoins et définir une approche adaptée à votre
          organisation.
        </p>
        <form className="mt-10 grid gap-5 rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-xl sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm">
            Nom complet
            <input className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white" />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Email professionnel
            <input type="email" className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white" />
          </label>
          <label className="flex flex-col gap-2 text-sm sm:col-span-2">
            Besoin
            <textarea rows={5} className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white" />
          </label>
          <button
            type="submit"
            className="w-fit rounded-xl bg-brand px-6 py-3 font-semibold text-navy shadow-[0_0_0_rgba(186,229,38,0)] transition duration-300 hover:bg-brand/90 hover:shadow-[0_0_24px_rgba(186,229,38,0.45)] sm:col-span-2"
          >
            Envoyer ma demande
          </button>
        </form>
      </div>
    </main>
  )
}
