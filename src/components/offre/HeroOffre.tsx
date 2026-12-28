import { Check } from "lucide-react";
import { TraitsFond } from "@/components/TraitsFond";
import { CREATEUR_IA, ESSAI } from "@/data/offres";
import { image } from "@/data/offre";
import { euros } from "@/lib/config";
import { Capture, Telephone } from "@/components/offre/Cadre";
import { FormulaireSite } from "@/components/offre/FormulaireSite";

const REPERES = [
  "Aperçu gratuit, sans compte ni carte",
  `${ESSAI.jours} jours d'essai gratuit`,
  `Deux formules, dès ${euros(CREATEUR_IA.essentiel.mensuel)} par mois`,
  "Sans engagement au mois",
];

const ALT_TELEPHONE =
  "Le site d'un plombier créé avec Sitaly, sur téléphone : son titre, un bouton pour appeler et un bouton pour demander un devis.";

/**
 * Le premier écran : la promesse à gauche, le produit à droite. Le tableau de
 * bord montre dans une seule vraie capture ce que le titre annonce : le site,
 * une demande, un rendez-vous, un devis à facturer.
 */
export function HeroOffre() {
  return (
    <section className="relative isolate overflow-x-clip px-5 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:pt-14">
      <TraitsFond />
      <div className="mx-auto grid max-w-[80rem] items-center gap-12 lg:grid-cols-[minmax(0,33rem)_minmax(0,1fr)] lg:gap-14">
        <div>
          <h1 className="titre-produit text-[min(2.3rem,8.6vw)] leading-[1.08] sm:text-6xl sm:leading-[1.04] lg:text-[3.2rem]">
            <span className="block">Votre site internet.</span>
            <span className="block">Vos clients.</span>
            <span className="block">Votre activité.</span>
            <span className="block whitespace-nowrap text-violet">Tout au même endroit.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-7 text-black/70">
            Sitaly crée votre site professionnel avec l'IA et vous donne les outils pour développer
            votre activité, gérer vos clients et gagner du temps au quotidien.
          </p>
          <div className="mt-7">
            <FormulaireSite bouton="Créer mon site gratuitement" />
          </div>
          <ul className="mt-5 grid gap-x-5 gap-y-2 text-[15px] text-black/70 sm:grid-cols-2">
            {REPERES.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <Check className="mt-1 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex flex-wrap gap-x-6">
            {[
              { nom: "Découvrir les fonctionnalités", vers: "#fonctionnalites" },
              { nom: "Voir les formules", vers: "#formules" },
            ].map((l) => (
              <a
                key={l.vers}
                href={l.vers}
                className="inline-flex min-h-11 items-center text-[15px] font-semibold text-ink underline decoration-black/30 underline-offset-4 hover:decoration-current"
              >
                {l.nom}
              </a>
            ))}
          </p>
        </div>

        {/* Ordinateur : le tableau de bord déborde du cadre, le téléphone passe devant. */}
        <figure className="relative hidden lg:block">
          <div className="w-[118%] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.6)]">
            <img
              src={image("tableau-de-bord", 760)}
              srcSet={`${image("tableau-de-bord", 760)} 760w, ${image("tableau-de-bord", 1520)} 1520w`}
              sizes="820px"
              width={1520}
              height={1199}
              loading="lazy"
              alt="Le tableau de bord de Sitaly : l'aperçu du site, puis les choses à faire du jour, une demande urgente, un rendez-vous et un devis accepté à facturer."
              className="h-auto w-full"
            />
          </div>
          <Telephone
            id="plombier"
            alt={ALT_TELEPHONE}
            className="absolute -bottom-12 -left-10 w-44 xl:w-48"
          />
          <figcaption className="mt-4 pl-44 text-[13px] text-black/60 xl:pl-48">
            Captures de Sitaly. Entreprise et clients fictifs.
          </figcaption>
        </figure>

        {/* Téléphone et tablette : les deux mêmes écrans, à une taille lisible. */}
        <figure className="lg:hidden">
          <div className="mx-auto flex max-w-md items-start gap-3">
            <Telephone id="plombier" alt={ALT_TELEPHONE} className="w-[46%] shrink-0" />
            <div className="mt-10 min-w-0 flex-1 overflow-hidden rounded-2xl border border-black/10 bg-white">
              <Capture
                nom="a-faire"
                hauteur={545}
                alt="Les choses à faire du jour dans Sitaly : répondre à une demande, un rendez-vous demain, un devis accepté à facturer."
              />
            </div>
          </div>
          <figcaption className="mt-4 text-center text-[13px] text-black/60">
            Captures de Sitaly. Entreprise et clients fictifs.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
