import { TraitsFond } from "@/components/TraitsFond";
import { useEffect, useState } from "react";
import { CircleCheck, Lock, ShieldCheck, Star } from "lucide-react";
import { BarreIA } from "@/components/produit/Produit";
import { LienFranceNum, LogoFranceNum } from "@/components/FranceNum";
import { VITRINE } from "@/data/vitrine";
import { ESSAI } from "@/data/offres";
import { champAnnonce } from "@/data/metiers-annonce";
import { FICHE_GOOGLE_URL, NOTE_GOOGLE } from "@/data/avis-google";
import { IleDynamique, TitreTournant, type Effets } from "@/components/accueil/EffetsAccueil";

/**
 * Les badges de confiance sous la barre (25/11/2026). Chaque promesse est déjà
 * écrite ailleurs : Stripe dans les CGV, la garantie et l'absence d'engagement
 * dans src/data/offres.ts, la note dans src/data/avis-google.ts. Au survol,
 * chaque icône a son propre petit mouvement (styles.css, « badge-icone »).
 */
const BADGE = "group inline-flex items-center gap-1.5 whitespace-nowrap";
const ICONE = "badge-icone h-4 w-4 shrink-0 text-black/60";

/**
 * Le hero de l'accueil depuis le 25 novembre 2026, choisi par Teddy parmi
 * quatre essais inspirés de 21st.dev (« AI Composer ») : un titre, une phrase,
 * et la boîte IA en pilule posée sur des traits flous bleus et violets qui
 * dérivent lentement (le rose du premier essai est passé au violet).
 *
 * Le violet du bouton est celui du badge « −15 % » (`bg-violet`, #7429c3).
 * Aucune lueur autour du bouton ni de la boîte : Teddy n'en veut plus.
 */
export function HeroComposer({ effets }: { effets?: Effets }) {
  const [activite, setActivite] = useState("");
  // Venu d'une annonce (/?metier=paysagiste) : « Paysagiste à » est déjà écrit.
  // Ce que le visiteur a pu taper avant n'est pas effacé.
  useEffect(() => setActivite((v) => v || champAnnonce()), []);

  return (
    <section className="hero-accueil relative isolate flex min-h-[calc(100svh-var(--entete-hauteur))] items-center overflow-hidden px-4 py-16 sm:px-6">
      <TraitsFond />

      <div className="mx-auto w-full max-w-3xl text-center">
        {effets?.ile && <IleDynamique />}
        {/* Sur /?offre=prix seulement : Teddy l'a demandé en avant le 13/12/2026. */}
        <div className="accueil-prix mb-4">
          {/* Une ligne au lieu de trois : le bouton et l'exemple remontent d'autant. */}
          <LienFranceNum className="inline-flex items-center gap-2.5 rounded-xl border border-black/[0.06] bg-white py-1.5 pr-3.5 pl-2 text-left transition hover:border-black/15">
            <LogoFranceNum className="h-9 w-auto" decoratif />
            <p className="text-[13px] leading-tight text-black/60">
              <strong className="block text-sm font-semibold text-black">
                Activateur France Num
              </strong>
              Référencé par l'initiative de l'État
            </p>
          </LienFranceNum>
        </div>
        <h1
          className={`titre-produit mx-auto ${effets?.mot && !VITRINE.accueilTitre ? "max-w-4xl text-[2.2rem] sm:text-6xl" : "max-w-2xl text-[2.4rem] sm:text-6xl"}`}
        >
          {effets?.mot && !VITRINE.accueilTitre ? (
            <TitreTournant />
          ) : (
            (VITRINE.accueilTitre ?? "Votre site internet, créé par l'IA en une minute")
          )}
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-balance text-black/60">
          <span className="accueil-ordinaire">
            {VITRINE.accueilSousTitre ??
              "Décrivez votre activité, l'IA écrit votre site et le met en ligne."}
          </span>
          <span className="accueil-annonce">
            Dites où vous travaillez, l'IA écrit votre site et vous le montre.
          </span>
          <span className="accueil-prix">
            Voyez-le avant de payer : décrivez votre activité, l'IA l'écrit en une minute.
          </span>
        </p>

        <div className="hero-barre mx-auto mt-10 max-w-xl">
          <BarreIA activite={activite} setActivite={setActivite} />
        </div>
        <p className="accueil-annonce mt-3 text-[15px] font-semibold text-black/80">
          Aperçu gratuit, sans compte ni carte
        </p>
        <p className="accueil-prix mt-3 text-[15px] font-semibold text-black/80">
          Aperçu gratuit, sans compte ni carte.
        </p>
        {/* Un site fini dès le premier écran. `lazy` : l'accueil ordinaire, où
            ce bloc reste caché, ne télécharge pas l'image. */}
        <figure className="accueil-prix mx-auto mt-6 max-w-2xl">
          <img
            src="/vitrine/exemple/paysagiste-760.webp"
            srcSet="/vitrine/exemple/paysagiste-760.webp 760w, /vitrine/exemple/paysagiste-1520.webp 1520w"
            sizes="(min-width: 704px) 672px, calc(100vw - 32px)"
            width={760}
            height={440}
            loading="lazy"
            alt="Le site d'un paysagiste fait avec Sitaly : son titre, sa photo, un bouton pour appeler et un bouton pour demander un devis."
            className="h-auto w-full rounded-2xl border border-black/10"
          />
          <figcaption className="mt-2 text-[13px] text-black/60">
            Un site fait avec Sitaly. Entreprise fictive.
          </figcaption>
        </figure>
        <ul className="badges-hero mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-black/60 lg:-mx-16">
          <li className={BADGE}>
            <Lock className={`${ICONE} badge-icone--cadenas`} aria-hidden="true" />
            Paiement sécurisé par Stripe
          </li>
          <li className={BADGE}>
            <ShieldCheck className={`${ICONE} badge-icone--bouclier`} aria-hidden="true" />
            {ESSAI.jours} jours d'essai gratuit
          </li>
          <li className={BADGE}>
            <CircleCheck className={`${ICONE} badge-icone--coche`} aria-hidden="true" />
            Sans engagement
          </li>
          <li>
            <a
              href={FICHE_GOOGLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BADGE} hover:text-black`}
            >
              <Star className={`${ICONE} badge-icone--etoile`} aria-hidden="true" />
              {NOTE_GOOGLE.note}/5 sur Google
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
