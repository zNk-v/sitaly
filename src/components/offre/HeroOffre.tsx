import { CREATEUR_IA as IA, ESSAI } from "@/data/offres";
import { image } from "@/data/offre";
import { euros } from "@/lib/config";
import { FormulaireSite } from "@/components/offre/FormulaireSite";

/**
 * Le premier écran : un titre, une phrase, un champ, un bouton, un prix, un site.
 * Le violet n'y sert qu'au bouton, pour que l'œil sache où cliquer.
 */
export function HeroOffre() {
  return (
    <section className="px-5 pt-8 pb-16 sm:px-8 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h1 className="titre-produit text-[min(2.3rem,9.4vw)] leading-[1.1] sm:text-5xl sm:leading-[1.08]">
            Créez votre site professionnel avec l'IA en une&nbsp;minute
          </h1>
          <p className="mt-4 max-w-md text-[17px] leading-7 text-black/70 sm:mt-5 sm:text-lg">
            À partir de votre métier et de votre ville, Sitaly écrit les textes et met le site en
            page.
          </p>
          <div className="mt-7 sm:mt-9">
            <FormulaireSite />
          </div>
          <p className="mt-4 text-[15px] leading-6 text-black/70">
            Aperçu sans compte ni carte. Essai de {ESSAI.jours}&nbsp;jours, puis{" "}
            {euros(IA.essentiel.mensuel)} par&nbsp;mois.
          </p>
        </div>
        <figure>
          <img
            src={image("site-paysagiste", 640)}
            srcSet={`${image("site-paysagiste", 640)} 640w, ${image("site-paysagiste", 1280)} 1280w`}
            sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 92vw"
            width={1280}
            height={780}
            decoding="async"
            alt="Le site d'un paysagiste créé avec Sitaly : son titre, sa photo, un bouton pour appeler et un bouton pour demander un devis."
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-3 text-[13px] text-black/60">
            Exemple créé avec Sitaly. Entreprise fictive.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
