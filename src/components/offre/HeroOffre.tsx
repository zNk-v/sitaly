import { TraitsFond } from "@/components/TraitsFond";
import { LogoOffre } from "@/components/offre/LogoOffre";
import { ESSAI } from "@/data/offres";
import { image, PHOTO_OFFRE } from "@/data/offre";
import { FormulaireSite } from "@/components/offre/FormulaireSite";

/**
 * Le premier écran, choisi par Teddy parmi trois le 28 décembre 2026 : un artisan
 * au travail, et le formulaire posé dessus. Sur téléphone, la photo se réduit avec
 * la hauteur de l'écran, pour que le bouton reste visible au-dessus des cookies.
 */
export function HeroOffre() {
  return (
    <section className="relative lg:flex lg:min-h-[min(100svh,56rem)] lg:items-center lg:px-8 lg:py-24">
      <div className="relative h-[clamp(5.5rem,calc(100svh-33rem),18rem)] overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
        <img
          {...PHOTO_OFFRE}
          width={1536}
          height={864}
          fetchPriority="high"
          alt="Un menuisier au travail dans son atelier."
          className="h-full w-full object-cover object-[0%_20%] lg:object-[25%_20%]"
        />
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 h-28 w-52 bg-[radial-gradient(ellipse_at_top_left,rgb(255_255_255/0.92),rgb(255_255_255/0.6)_45%,transparent_72%)] lg:h-64 lg:w-[34rem]"
        />
      </div>
      <a
        href="/"
        aria-label="Sitaly, accueil"
        className="absolute top-3 left-5 inline-flex min-h-11 items-center sm:left-8 lg:top-7 lg:left-[max(2rem,calc((100vw-72rem)/2))]"
      >
        <LogoOffre className="drop-shadow-[0_1px_6px_rgb(255_255_255/0.9)]" />
      </a>
      <div className="relative -mt-6 rounded-t-3xl bg-white px-5 pt-7 pb-4 sm:px-8 lg:mt-0 lg:mr-[max(0rem,calc((100vw-76rem)/2))] lg:ml-auto lg:w-[35rem] lg:rounded-3xl lg:p-11">
        <div className="mx-auto max-w-xl lg:max-w-none">
          <h1 className="titre-produit text-[min(2.15rem,8.9vw)] leading-[1.1] lg:text-[2.6rem]">
            Créez votre site professionnel avec l'IA{" "}
            <span className="whitespace-nowrap text-violet">en une minute</span>
          </h1>
          <p className="mt-3 text-[17px] leading-[1.55] text-black/70 lg:mt-4 lg:text-lg">
            Sitaly écrit les textes et met le site en page.
          </p>
          <div id="creer" className="mt-4 lg:mt-6">
            <FormulaireSite />
          </div>
          <p className="mt-4 text-[15px] leading-6 text-black/70">
            Sans carte bancaire pour voir votre site. {ESSAI.jours}&nbsp;jours d'essai gratuit.
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Ce que le visiteur obtient : un seul site, le plus beau. Rendu par le moteur de
 * l'app (tenue « ardoise », DA du 26 décembre 2026). Sur téléphone, sa version
 * mobile, dans un cadre : sans lui, on toucherait ses boutons pour les nôtres.
 */
export function ExempleOffre() {
  return (
    <section className="relative isolate overflow-x-clip px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
      <TraitsFond />
      <figure className="mx-auto max-w-5xl">
        <h2 className="mb-7 text-2xl font-semibold tracking-tight text-ink sm:mb-10 sm:text-3xl">
          Voici un site <span className="mot-fort">créé avec Sitaly</span>
        </h2>
        <picture>
          <source
            media="(max-width: 639px)"
            srcSet={image("site-couvreur-telephone", 780)}
            width={780}
            height={1596}
          />
          <img
            src={image("site-couvreur", 1280)}
            srcSet={[768, 1280, 1920].map((l) => `${image("site-couvreur", l)} ${l}w`).join(", ")}
            sizes="(min-width: 1088px) 1024px, 92vw"
            width={1920}
            height={1439}
            loading="lazy"
            decoding="async"
            alt="Le site d'un couvreur : une photo de lui sur un toit d'ardoise, son métier et sa ville en grand, un bouton pour appeler et un bouton pour demander un devis."
            className="mx-auto h-auto w-[17.5rem] rounded-[2.25rem] border-[6px] border-[#3a3a42] shadow-[0_30px_60px_-24px_rgb(60_20_110/0.55)] sm:w-full sm:rounded-2xl sm:border sm:border-black/10 sm:shadow-[0_50px_100px_-40px_rgb(60_20_110/0.55)]"
          />
        </picture>
        <figcaption className="mt-5 text-center text-[13px] text-black/60 sm:text-left">
          Entreprise fictive, photo créée par l'IA.
        </figcaption>
      </figure>
    </section>
  );
}
