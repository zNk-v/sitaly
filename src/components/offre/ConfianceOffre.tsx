import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LienFranceNum, LogoFranceNum } from "@/components/FranceNum";
import { NoteGoogle } from "@/components/produit/Produit";
import { SitalyLogo } from "@/components/SitalyLogo";
import { TraitsFond } from "@/components/TraitsFond";
import { CREATEUR_IA as IA, ESSAI, MENTION_TVA } from "@/data/offres";
import { BENEFICES, FAQ_OFFRE, insecable } from "@/data/offre";
import { euros, SITALY_EMAIL } from "@/lib/config";
import { suivreEtapeOffre } from "@/lib/mesure";
import { FormulaireSite } from "@/components/offre/FormulaireSite";

const TITRE = "titre-produit text-[2.1rem] sm:text-5xl";

/** « 11 janvier » : la date du premier paiement pour qui démarre aujourd'hui. */
function useDatePaiement() {
  const [date, setDate] = useState<string | null>(null);
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + ESSAI.jours);
    setDate(d.toLocaleDateString("fr-FR", { day: "numeric", month: "long" }));
  }, []);
  return date;
}

/** Bloc 4, la réassurance : ce que paie le visiteur, et quand. */
export function EssaiOffre() {
  const date = useDatePaiement();
  const bloc = useRef<HTMLOListElement>(null);

  // pricing_section_view : le haut des prix a passé le bas de l'écran d'un tiers.
  useEffect(() => {
    const el = bloc.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        suivreEtapeOffre("pricing_section_view");
        obs.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const etapes = [
    {
      montant: euros(0),
      quand: "pour voir votre site",
      texte: "Sans compte ni carte.",
    },
    {
      montant: euros(0),
      quand: `pendant ${ESSAI.jours} jours`,
      texte: "Vous enregistrez une carte, votre site est en ligne et tous les outils sont ouverts.",
    },
    {
      montant: euros(IA.essentiel.mensuel),
      quand: "par mois ensuite",
      texte: `Sans engagement. Votre carte est débitée automatiquement, sauf si vous résiliez avant${date ? ` le ${date} pour un essai activé aujourd'hui` : " la fin de l'essai"}.`,
    },
  ];
  return (
    <section className="px-5 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className={TITRE}>Ce que vous payez, et quand</h2>
        <ol ref={bloc} className="mt-8 grid gap-y-7 sm:mt-10 lg:grid-cols-3">
          {etapes.map((x, k) => (
            <li
              key={x.quand}
              className={`border-l-2 pl-5 lg:border-t-2 lg:border-l-0 lg:pt-5 lg:pr-8 lg:pl-0 ${k === 2 ? "border-violet" : "border-black/20"}`}
            >
              <p className="flex flex-wrap items-baseline gap-x-2.5">
                <span className="text-3xl font-bold tracking-tight text-ink tabular-nums">
                  {x.montant}
                </span>
                <span className="text-base font-medium text-ink">{x.quand}</span>
              </p>
              <p className="mt-1 text-base leading-7 text-black/70">{x.texte}</p>
            </li>
          ))}
        </ol>
        <p className="mt-7 max-w-3xl text-[15px] leading-6 text-black/70">
          Prix de la formule {IA.essentiel.nom}. La formule {IA.pro.nom} est à{" "}
          {euros(IA.pro.mensuel)} par mois, avec le même essai. {MENTION_TVA}. L'essai vaut pour le
          premier abonnement d'un compte.
        </p>
      </div>
    </section>
  );
}

/** Bloc 5, la décision : quatre bénéfices, trois preuves, cinq questions, puis le même formulaire. */
export function DecisionOffre() {
  return (
    <section className="relative isolate overflow-x-clip px-5 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-28">
      <TraitsFond />
      <div className="mx-auto max-w-6xl">
        <h2 className={TITRE}>Plus qu'un site</h2>
        <ul className="mt-8 grid gap-x-14 gap-y-6 sm:mt-10 sm:grid-cols-2">
          {BENEFICES.map((b) => (
            <li key={b.titre}>
              <h3 className="text-lg font-semibold text-ink">{b.titre}</h3>
              <p className="mt-1 text-base leading-7 text-black/70">{b.texte}</p>
            </li>
          ))}
        </ul>

        <ul className="mt-12 grid gap-x-12 border-y border-black/15 lg:grid-cols-3">
          <li className="flex items-center gap-4 border-b border-black/15 py-4 lg:border-0 lg:py-6">
            <LienFranceNum className="shrink-0">
              <LogoFranceNum className="h-14 w-auto rounded-lg" />
            </LienFranceNum>
            <p className="text-base leading-6 text-black/70">
              <strong className="block font-semibold text-ink">Activateur France Num</strong>
              Dans l'annuaire de l'initiative de l'État.
            </p>
          </li>
          <li className="border-b border-black/15 py-4 text-base leading-6 text-black/70 lg:border-0 lg:py-6">
            <span className="-my-2.5 inline-flex min-h-11 items-center font-semibold text-ink">
              <NoteGoogle />
            </span>
            <span className="mt-1 block">Avis de clients dont Sitaly a créé le site.</span>
          </li>
          <li className="py-4 text-base leading-6 text-black/70 lg:py-6">
            <strong className="block font-semibold text-ink">Paiement par Stripe</strong>
            Entreprise française, fondée par Teddy Vidal.
          </li>
        </ul>

        <div className="mt-14 grid gap-14 sm:mt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={TITRE}>Vos questions</h2>
            <div className="mt-6 border-b border-black/15">
              {FAQ_OFFRE.map((f) => (
                <details key={f.q} className="group border-t border-black/15">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg leading-6 font-medium text-ink marker:content-none focus-visible:outline-2 focus-visible:outline-violet [&::-webkit-details-marker]:hidden">
                    {insecable(f.q)}
                    <svg
                      viewBox="0 0 12 12"
                      className="h-4 w-4 shrink-0 transition-transform group-open:rotate-45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M6 1.5v9M1.5 6h9" />
                    </svg>
                  </summary>
                  <p className="pb-6 text-[17px] leading-7 text-black/75">{insecable(f.a)}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className={TITRE}>Voyez votre site avant de décider</h2>
            <div className="mt-6">
              <FormulaireSite />
            </div>
            <p className="mt-3 text-[15px] leading-6 text-black/70">Sans compte ni carte.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Un pied de page court : les mentions obligatoires et un contact. */
export function PiedOffre() {
  return (
    <footer className="border-t border-black/10 px-5 py-10 text-[15px] text-black/70 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <SitalyLogo className="logo-jour" />
          <SitalyLogo variant="blanc" className="logo-nuit" />
        </div>
        <nav aria-label="Informations légales" className="flex flex-wrap gap-x-6">
          {[
            { to: "/mentions-legales/", nom: "Mentions légales" },
            { to: "/politique-confidentialite/", nom: "Confidentialité" },
            { to: "/cgv/", nom: "CGV" },
            { to: "/cookies/", nom: "Cookies" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="inline-flex min-h-11 items-center hover:text-black"
            >
              {l.nom}
            </Link>
          ))}
          <a
            href={`mailto:${SITALY_EMAIL}`}
            className="inline-flex min-h-11 items-center hover:text-black"
          >
            {SITALY_EMAIL}
          </a>
        </nav>
      </div>
    </footer>
  );
}
