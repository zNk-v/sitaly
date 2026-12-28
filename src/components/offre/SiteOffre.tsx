import { useState } from "react";
import { Check } from "lucide-react";
import { TitreSection } from "@/components/produit/Produit";
import { ATOUTS_SITE, ETAPES_CREATION, EXEMPLES, image } from "@/data/offre";
import { Telephone } from "@/components/offre/Cadre";
import { FormulaireSite } from "@/components/offre/FormulaireSite";

/** Les quatre étapes, puis le vrai générateur. */
export function CreationOffre() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection
          surtitre="Commencer"
          titre="Votre site professionnel créé en une minute"
          sousTitre="Vous le voyez en entier avant de créer un compte et avant de sortir votre carte."
        />
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {ETAPES_CREATION.map((e, k) => (
            <li key={e.titre} className="border-t border-black/15 pt-5">
              <span className="text-2xl font-semibold text-violet tabular-nums">{k + 1}</span>
              <h3 className="mt-3 text-lg font-semibold text-ink">{e.titre}</h3>
              <p className="mt-2 leading-7 text-black/70">{e.texte}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <FormulaireSite bouton="Générer mon site gratuitement" />
          <p className="mt-3 text-[15px] text-black/70">
            Aperçu sans compte et sans carte bancaire.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Six métiers au choix : le visiteur cherche le sien, ou le plus proche. */
export function ExemplesOffre() {
  const [choix, setChoix] = useState<(typeof EXEMPLES)[number]["id"]>("plombier");
  const actuel = EXEMPLES.find((e) => e.id === choix) ?? EXEMPLES[0];
  return (
    <section id="exemples" className="scroll-mt-20 px-5 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection
          surtitre="Exemples"
          titre="Bien plus qu'un modèle de site internet"
          sousTitre="Chaque métier a son allure, ses mots et le bouton que ses clients attendent. Choisissez le plus proche du vôtre."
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
              className="mx-auto w-64 sm:absolute sm:right-0 sm:-bottom-8 sm:w-40 lg:w-56"
            />
          </div>
          <figcaption className="mt-5 text-[13px] text-black/60 sm:mt-12">
            Sites affichés par Sitaly. Entreprises fictives, photos créées par l'IA.
          </figcaption>
        </figure>
        <ul className="mt-10 grid gap-x-10 gap-y-3 text-lg text-black/80 sm:grid-cols-2">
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
