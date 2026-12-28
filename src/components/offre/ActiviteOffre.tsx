import { TitreSection } from "@/components/produit/Produit";
import { PILIERS } from "@/data/offre";
import { Capture } from "@/components/offre/Cadre";

/**
 * Les trois outils qui suivent le site, chacun avec l'écran réel de l'app. Ils
 * s'empilent sur téléphone : le carrousel d'avant en cachait trois sur quatre.
 */
export function PiliersOffre() {
  return (
    <section id="outils" className="scroll-mt-20 px-5 py-12 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection
          surtitre="Outils"
          titre="Votre site travaille. Sitaly vous aide à gérer la suite."
        />
        <div className="mt-8 grid gap-5 sm:mt-14 lg:grid-cols-3">
          {PILIERS.map((p) => (
            <article
              key={p.titre}
              className="flex flex-col overflow-hidden rounded-3xl bg-paper-sunk"
            >
              <div className="p-6 lg:p-7">
                <h3 className="text-2xl font-semibold tracking-tight text-ink">{p.titre}</h3>
                <p className="mt-2 text-[17px] leading-7 text-black/70">{p.texte}</p>
                <ul className="mt-4 space-y-1.5 text-base leading-6 text-black/80">
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              {/* La capture est coupée en bas de carte : elle montre l'écran, elle ne se lit pas en entier. */}
              <div className="mt-auto h-60 overflow-hidden px-6 sm:h-80 lg:px-7">
                <div className="mx-auto max-w-sm overflow-hidden rounded-t-2xl border border-b-0 border-black/10 bg-white">
                  <Capture nom={p.capture.nom} hauteur={p.capture.hauteur} alt={p.capture.alt} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-black/60">
          Captures de l'app avec des données d'exemple.
        </p>
      </div>
    </section>
  );
}
