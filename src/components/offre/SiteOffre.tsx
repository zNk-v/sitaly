import { useState } from "react";
import { Check } from "lucide-react";
import { TitreSection } from "@/components/produit/Produit";
import { ATOUTS_SITE, EXEMPLES, image } from "@/data/offre";
import { Telephone } from "@/components/offre/Cadre";

/** Six métiers au choix : le visiteur cherche le sien, ou le plus proche. */
export function ExemplesOffre() {
  const [choix, setChoix] = useState<(typeof EXEMPLES)[number]["id"]>("plombier");
  const actuel = EXEMPLES.find((e) => e.id === choix) ?? EXEMPLES[0];
  return (
    <section id="exemples" className="scroll-mt-20 px-5 py-12 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection
          surtitre="Exemples"
          titre="Votre site professionnel créé en une minute"
          sousTitre="Donnez votre métier, votre ville et votre nom : l'IA écrit les textes et met tout en page. Voici ce que cela donne pour six métiers."
        />
        <div
          role="group"
          aria-label="Métier de l'exemple"
          className="mt-8 flex flex-wrap gap-2 sm:mt-12"
        >
          {EXEMPLES.map((e) => (
            <button
              key={e.id}
              type="button"
              aria-pressed={e.id === choix}
              onClick={() => setChoix(e.id)}
              className={`min-h-11 rounded-full px-4 text-[15px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:outline-none ${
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
          <div className="relative sm:pr-20 lg:pr-28">
            <div className="hidden overflow-hidden rounded-2xl border border-black/10 sm:block">
              <img
                key={choix}
                src={image(`site-${choix}`, 640)}
                srcSet={`${image(`site-${choix}`, 640)} 640w, ${image(`site-${choix}`, 1280)} 1280w`}
                sizes="(min-width: 1152px) 1040px, 88vw"
                width={1280}
                height={780}
                loading="lazy"
                decoding="async"
                alt={`Exemple de site pour ${actuel.nom.toLowerCase()}, sur ordinateur.`}
                className="h-auto w-full motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300"
              />
            </div>
            <Telephone
              key={`${choix}-tel`}
              id={choix}
              alt={`Exemple de site pour ${actuel.nom.toLowerCase()}, sur téléphone.`}
              className="mx-auto w-56 sm:absolute sm:right-0 sm:-bottom-8 sm:w-40 lg:w-56"
            />
          </div>
          <figcaption className="mt-5 text-[13px] text-black/60 sm:mt-12">
            Sites affichés par Sitaly. Entreprises fictives, photos créées par l'IA.
          </figcaption>
        </figure>
        <ul className="mt-8 grid gap-x-10 gap-y-3 text-[17px] leading-7 text-black/80 lg:grid-cols-3">
          {ATOUTS_SITE.map((a) => (
            <li key={a} className="flex gap-3">
              <Check className="mt-1.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
