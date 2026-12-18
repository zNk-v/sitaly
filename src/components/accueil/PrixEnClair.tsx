import { CREATEUR_IA, ESSAI } from "@/data/offres";
import { euros } from "@/lib/config";

/**
 * Ce que paie le visiteur, et quand : la réponse à « prix site internet ».
 * Affiché sur /?offre=prix seulement, juste sous le hero (règles dans
 * src/data/metiers-annonce.ts). La grille des formules reste plus bas.
 */
const MOMENTS = [
  {
    quand: "Aujourd'hui",
    prix: euros(0),
    texte: "Vous voyez votre site entier, sans compte ni carte.",
  },
  {
    quand: "Vous le mettez en ligne",
    prix: euros(0),
    texte: `Votre essai dure ${ESSAI.jours} jours. Vous enregistrez une carte et vous arrêtez quand vous voulez.`,
  },
  {
    quand: "Après l'essai",
    prix: `${euros(CREATEUR_IA.essentiel.mensuel)} par mois`,
    texte:
      "Nom de domaine, hébergement, devis et factures compris. Sans engagement, sans frais de création.",
  },
];

export function PrixEnClair() {
  return (
    <section className="accueil-prix px-4 pt-4 pb-14 sm:px-6" aria-labelledby="prix-en-clair">
      <div className="mx-auto max-w-5xl">
        <h2 id="prix-en-clair" className="text-center text-3xl font-semibold text-ink sm:text-4xl">
          Ce que vous payez, et quand
        </h2>
        <ol className="mt-8 grid gap-3 sm:grid-cols-3">
          {MOMENTS.map((m) => (
            <li key={m.quand} className="rounded-2xl border border-black/[0.06] bg-white p-5">
              <p className="text-sm text-black/60">{m.quand}</p>
              <p className="mt-1 text-2xl font-semibold text-black">{m.prix}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-black/60">{m.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
