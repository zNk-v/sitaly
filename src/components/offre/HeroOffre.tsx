import { useState } from "react";
import { Star } from "lucide-react";
import { LogoFranceNum } from "@/components/FranceNum";
import { TraitsFond } from "@/components/TraitsFond";
import { NOTE_GOOGLE } from "@/data/avis-google";
import { EXEMPLES, image } from "@/data/offre";
import { Telephone } from "@/components/offre/Cadre";
import { FormulaireSite } from "@/components/offre/FormulaireSite";

/** Blocs 1 à 3 : la promesse, le formulaire, puis un vrai site pour le métier choisi. */
export function HeroOffre() {
  return (
    <section className="relative isolate overflow-x-clip px-5 pt-6 pb-12 sm:px-6 sm:pt-16 sm:pb-20 lg:pt-14">
      <TraitsFond />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,31rem)_minmax(0,1fr)] lg:gap-12">
        <div>
          <h1 className="titre-produit text-[min(2.3rem,9.4vw)] leading-[1.08] sm:text-6xl sm:leading-[1.04] lg:text-[3.2rem]">
            Créez votre site professionnel avec l'IA{" "}
            <span className="whitespace-nowrap text-violet">en une minute</span>
          </h1>
          <div id="voir-mon-site" className="mt-6 scroll-mt-28 sm:mt-8">
            <FormulaireSite />
          </div>
          <p className="mt-3 text-[15px] leading-6 text-black/70">
            <strong className="font-semibold text-ink">Sans compte ni carte.</strong> Vous voyez
            d'abord, vous décidez ensuite.
          </p>
          <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-ink sm:text-[15px]">
            <li className="flex items-center gap-2">
              <LogoFranceNum className="h-8 w-auto rounded" decoratif />
              Activateur France Num
            </li>
            <li className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-current text-etoile" aria-hidden="true" />
              {NOTE_GOOGLE.note}/5 sur Google
            </li>
          </ul>
        </div>
        <DemoOffre />
      </div>
    </section>
  );
}

function DemoOffre() {
  const [choix, setChoix] = useState<(typeof EXEMPLES)[number]["id"]>("plombier");
  const actuel = EXEMPLES.find((e) => e.id === choix) ?? EXEMPLES[0];
  const metier = actuel.nom.toLowerCase();
  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight text-ink">
        Un site adapté à votre métier
      </h2>
      <div role="group" aria-label="Métier de l'exemple" className="mt-4 flex flex-wrap gap-2">
        {EXEMPLES.map((e) => (
          <button
            key={e.id}
            type="button"
            aria-pressed={e.id === choix}
            onClick={() => setChoix(e.id)}
            className={`min-h-11 rounded-full px-4 text-[15px] lg:px-3 font-medium transition-colors focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:outline-none ${
              e.id === choix
                ? "bg-violet text-white"
                : "bg-paper-deep text-black/80 hover:text-black"
            }`}
          >
            {e.nom}
          </button>
        ))}
      </div>
      <figure className="mt-6">
        <div className="relative sm:pr-14 sm:pb-10">
          <div className="hidden overflow-hidden rounded-2xl border border-black/10 sm:block">
            <img
              key={choix}
              src={image(`site-${choix}`, 640)}
              srcSet={`${image(`site-${choix}`, 640)} 640w, ${image(`site-${choix}`, 1280)} 1280w`}
              sizes="(min-width: 1280px) 660px, (min-width: 1024px) 50vw, 88vw"
              width={1280}
              height={780}
              loading="lazy"
              decoding="async"
              alt={`Exemple de site pour ${metier}, sur ordinateur.`}
              className="h-auto w-full motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300"
            />
          </div>
          <Telephone
            key={`${choix}-tel`}
            id={choix}
            alt={`Exemple de site pour ${metier}, sur téléphone.`}
            className="mx-auto w-60 sm:absolute sm:right-0 sm:bottom-0 sm:w-36 xl:w-40"
          />
        </div>
        <figcaption className="mt-4 text-[13px] text-black/60">
          Sites affichés par Sitaly. Entreprises fictives, photos créées par l'IA.
        </figcaption>
      </figure>
    </div>
  );
}
