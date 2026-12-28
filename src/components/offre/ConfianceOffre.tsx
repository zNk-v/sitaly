import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LienFranceNum, LogoFranceNum } from "@/components/FranceNum";
import { NoteGoogle, TitreSection } from "@/components/produit/Produit";
import { SitalyLogo } from "@/components/SitalyLogo";
import { TraitsFond } from "@/components/TraitsFond";
import { CREATEUR_IA as IA, ESSAI } from "@/data/offres";
import { FAQ_OFFRE, insecable, type Periode } from "@/data/offre";
import { euros, SITALY_EMAIL } from "@/lib/config";
import { FormulaireSite } from "@/components/offre/FormulaireSite";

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

/** Ce que paie le visiteur, et quand, juste sous les cartes : le prix ne se lit jamais sans son calendrier. */
export function EssaiOffre({ periode }: { periode: Periode }) {
  const date = useDatePaiement();
  const an = periode === "an";
  const [e, p] = an ? [IA.essentiel.annuel, IA.pro.annuel] : [IA.essentiel.mensuel, IA.pro.mensuel];
  const etapes = [
    {
      quand: "Aujourd'hui",
      montant: euros(0),
      texte: "Vous voyez votre site, sans compte ni carte.",
    },
    {
      quand: `Pendant ${ESSAI.jours} jours`,
      montant: euros(0),
      texte: "Vous enregistrez une carte, votre site est en ligne et tous les outils sont ouverts.",
    },
    {
      quand: "Ensuite",
      montant: `${euros(e)} ou ${euros(p)}`,
      texte: `Votre carte est débitée automatiquement, puis chaque ${an ? "année" : "mois"}, sauf si vous avez résilié avant.${date ? ` Pour un essai activé aujourd'hui, premier prélèvement le ${date}.` : ""}`,
    },
  ];
  return (
    <div className="mt-12 sm:mt-16">
      <h3 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Ce que vous payez, et quand
      </h3>
      <ol className="mt-6 grid gap-y-6 lg:grid-cols-3">
        {etapes.map((x, k) => (
          <li
            key={x.quand}
            className={`border-l-2 pl-5 lg:border-t-2 lg:border-l-0 lg:pt-5 lg:pr-7 lg:pl-0 ${k === 2 ? "border-violet" : "border-black/20"}`}
          >
            <p className="flex flex-wrap items-baseline gap-x-3">
              <span className="text-2xl font-bold tracking-tight text-ink tabular-nums">
                {x.montant}
              </span>
              <span className="text-[15px] font-medium text-black/70">{x.quand}</span>
            </p>
            <p className="mt-1 text-base leading-7 text-black/70">{x.texte}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-3xl text-base leading-7 text-black/80">
        Aucun frais de création. Vous résiliez depuis votre espace client, et l'abonnement mensuel
        reste sans engagement.
      </p>
    </div>
  );
}

/** Des preuves vérifiables, au moment du prix. */
export function PreuvesOffre() {
  return (
    <ul className="mt-10 grid gap-x-12 border-t border-black/15 md:grid-cols-3">
      <li className="flex items-center gap-4 border-b border-black/15 py-4 md:border-0">
        <LienFranceNum className="shrink-0">
          <LogoFranceNum className="h-14 w-auto rounded-lg" />
        </LienFranceNum>
        <p className="text-base leading-6 text-black/70">
          <strong className="block font-semibold text-ink">Activateur France Num</strong>
          Dans l'annuaire de l'initiative de l'État.
        </p>
      </li>
      <li className="border-b border-black/15 py-4 text-base leading-6 text-black/70 md:border-0">
        <span className="-my-2.5 inline-flex min-h-11 items-center font-semibold text-ink">
          <NoteGoogle />
        </span>
        <span className="mt-1 block">Avis de clients dont Sitaly a créé le site.</span>
      </li>
      <li className="py-4 text-base leading-6 text-black/70">
        <strong className="block font-semibold text-ink">Paiement par Stripe</strong>
        Entreprise française, fondée par Teddy Vidal.
      </li>
    </ul>
  );
}

export function FaqOffre() {
  return (
    <section id="questions" className="scroll-mt-20 px-5 py-12 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <TitreSection surtitre="Questions" titre="Vos questions, nos réponses" />
        <div className="mt-10 border-b border-black/15 sm:mt-12">
          {FAQ_OFFRE.map((f) => (
            <details key={f.q} className="group border-t border-black/15">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium text-ink marker:content-none focus-visible:outline-2 focus-visible:outline-violet [&::-webkit-details-marker]:hidden">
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
    </section>
  );
}

export function FinOffre() {
  return (
    <section className="relative isolate overflow-x-clip px-5 pt-10 pb-16 sm:px-6 sm:pt-20 sm:pb-32">
      <TraitsFond />
      <div className="mx-auto max-w-3xl">
        <h2 className="titre-produit text-[2.15rem] sm:text-6xl">
          Votre activité mérite un outil à sa hauteur.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-7 text-black/70">
          Créez votre site, développez votre visibilité et gérez votre activité avec Sitaly.
        </p>
        <div className="mt-8">
          <FormulaireSite bouton="Voir mon site gratuitement" />
        </div>
        <p className="mt-4 max-w-xl text-[15px] leading-6 text-black/70">
          Aperçu gratuit sans compte ni carte. Puis {ESSAI.jours} jours d'essai gratuit sur
          Essentiel ou Pro.
        </p>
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
