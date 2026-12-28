import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { RepereRail } from "@/components/RepereRail";
import { TitreSection } from "@/components/produit/Produit";
import { insecable, METIERS_OFFRE, PILIERS, USAGES_IA } from "@/data/offre";
import { Capture } from "@/components/offre/Cadre";

/** Les quatre piliers, chacun avec l'écran réel de l'app. */
export function PiliersOffre() {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <section id="fonctionnalites" className="scroll-mt-20 px-5 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection
          surtitre="Fonctionnalités"
          titre="Votre site travaille. Sitaly vous aide à gérer la suite."
          sousTitre="Site, clients, devis, factures, rendez-vous, avis : une seule app, au lieu d'un outil pour chaque."
        />
        <div ref={rail} className="rail-mobile mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2">
          {PILIERS.map((p) => (
            <article
              key={p.titre}
              className="flex flex-col overflow-hidden rounded-3xl bg-paper-sunk"
            >
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-semibold tracking-tight text-ink">{p.titre}</h3>
                <p className="mt-2 text-lg leading-7 text-black/70">{p.texte}</p>
                <ul className="mt-5 space-y-2 text-base leading-6 text-black/80">
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              {/* La capture est coupée en bas de carte : elle montre l'écran, elle ne se lit pas en entier. */}
              <div className="mt-auto h-72 overflow-hidden px-6 sm:h-96 sm:px-8">
                <div className="mx-auto max-w-sm overflow-hidden rounded-t-2xl border border-b-0 border-black/10 bg-white">
                  <Capture nom={p.capture.nom} hauteur={p.capture.hauteur} alt={p.capture.alt} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <RepereRail rail={rail} total={PILIERS.length} />
        <p className="mt-6 text-[13px] text-black/60">
          Captures de l'app avec des données d'exemple.
        </p>
      </div>
    </section>
  );
}

/** Ce qui se demande, ce que l'IA fait, et qui décide. */
export function IaOffre() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection
          surtitre="Intelligence artificielle"
          titre="Vous travaillez. L'IA vous aide à avancer."
          sousTitre="Elle prépare le texte, la réponse ou la photo. Vous gardez le dernier mot."
        />
        <dl className="mt-10 sm:mt-14">
          {USAGES_IA.map((u) => (
            <div
              key={u.demande}
              className="grid gap-x-10 gap-y-2 border-t border-black/15 py-6 last:border-b lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_auto] lg:items-baseline"
            >
              <dt className="text-xl font-semibold tracking-tight text-ink">
                {insecable(u.demande)}
              </dt>
              <dd className="text-[17px] leading-7 text-black/80">
                {u.fait} <span className="font-medium text-ink">{u.main}</span>
              </dd>
              <dd className="text-[15px] text-black/60 lg:w-24 lg:text-right">{u.credits}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Les métiers, avec les pages qui leur sont déjà consacrées. */
export function MetiersOffre() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection
          surtitre="Pour qui"
          titre="Votre métier, notre point de départ"
          sousTitre="Un serrurier veut être appelé, une coiffeuse veut remplir son agenda. L'IA part de votre métier pour écrire et organiser le site."
        />
        <div className="mt-10 grid gap-x-12 sm:mt-14 md:grid-cols-2">
          {METIERS_OFFRE.map((m) => (
            <div key={m.titre} className="border-t border-black/15 py-5">
              <h3 className="text-lg font-semibold text-ink">{m.titre}</h3>
              <ul className="mt-1 flex flex-wrap gap-x-5">
                {m.liens.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="inline-flex min-h-11 items-center text-base text-black/70 underline decoration-black/25 underline-offset-4 hover:text-black sm:min-h-9"
                    >
                      {l.nom}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
