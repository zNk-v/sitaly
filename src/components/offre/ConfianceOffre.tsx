import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LienFranceNum, LogoFranceNum } from "@/components/FranceNum";
import { NoteGoogle, TitreSection } from "@/components/produit/Produit";
import { SitalyLogo } from "@/components/SitalyLogo";
import { TraitsFond } from "@/components/TraitsFond";
import { CREATEUR_IA as IA, ESSAI } from "@/data/offres";
import { FAQ_OFFRE, insecable } from "@/data/offre";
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

/** Le calendrier de l'essai, avec le montant de chaque étape. */
export function EssaiOffre() {
  const date = useDatePaiement();
  const etapes = [
    {
      quand: "Aujourd'hui",
      montant: euros(0),
      titre: "Vous voyez votre site",
      texte: "L'aperçu complet est gratuit, sans compte ni carte bancaire.",
    },
    {
      quand: "Quand il vous plaît",
      montant: euros(0),
      titre: "Vous activez l'essai",
      texte:
        "Vous choisissez Essentiel ou Pro, vous créez votre compte et vous enregistrez une carte.",
    },
    {
      quand: `Pendant ${ESSAI.jours} jours`,
      montant: euros(0),
      titre: "Vous utilisez Sitaly",
      texte: "Votre site est en ligne et tous les outils de votre formule sont ouverts.",
    },
    {
      quand: "Après l'essai",
      montant: `${euros(IA.essentiel.mensuel)} ou ${euros(IA.pro.mensuel)}`,
      titre: "L'abonnement démarre",
      texte: `Votre carte est débitée automatiquement du prix de votre formule, puis chaque mois, sauf si vous avez résilié avant.${date ? ` Pour un essai activé aujourd'hui, ce serait le ${date}.` : ""}`,
    },
  ];
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection
          surtitre="Essai gratuit"
          titre="Essayez avant de vous engager"
          sousTitre="Ce que vous payez, et quand."
        />
        <ol className="mt-10 grid gap-y-8 sm:mt-14 lg:grid-cols-4">
          {etapes.map((e, k) => (
            <li
              key={e.quand}
              className={`border-l-2 pl-5 lg:border-t-2 lg:border-l-0 lg:pt-5 lg:pr-7 lg:pl-0 ${k === 3 ? "border-violet" : "border-black/20"}`}
            >
              <p className="text-[15px] font-medium text-black/70">{e.quand}</p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-ink tabular-nums">
                {e.montant}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-ink">{e.titre}</h3>
              <p className="mt-1 leading-7 text-black/70">{e.texte}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-3xl text-lg leading-8 text-black/80">
          Aucun prélèvement pendant l'essai et aucun frais de création. Vous résiliez depuis votre
          espace client, et l'abonnement mensuel reste sans engagement.
        </p>
      </div>
    </section>
  );
}

/** Des preuves vérifiables, chacune avec son lien quand elle en a un. */
export function PreuvesOffre() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection surtitre="Confiance" titre="À qui vous confiez votre site" />
        <div className="mt-10 grid gap-x-12 sm:mt-14 md:grid-cols-2">
          <div className="flex items-start gap-5 border-t border-black/15 py-6">
            <LienFranceNum className="shrink-0">
              <LogoFranceNum className="h-20 w-auto rounded-lg" />
            </LienFranceNum>
            <div>
              <h3 className="text-lg font-semibold text-ink">Activateur France Num</h3>
              <p className="mt-1 leading-7 text-black/70">
                Sitaly figure dans l'annuaire de l'initiative de l'État pour le numérique des
                petites entreprises. Touchez le logo pour voir la fiche.
              </p>
            </div>
          </div>
          <div className="border-t border-black/15 py-6">
            <h3 className="text-lg font-semibold text-ink">
              <NoteGoogle />
            </h3>
            <p className="mt-1 leading-7 text-black/70">
              Des avis de clients dont Sitaly a créé le site, à lire sur la fiche Google.
            </p>
          </div>
          <div className="border-t border-black/15 py-6">
            <h3 className="text-lg font-semibold text-ink">Paiement par Stripe</h3>
            <p className="mt-1 leading-7 text-black/70">
              Votre carte est enregistrée chez Stripe. Sitaly ne voit jamais son numéro.
            </p>
          </div>
          <div className="border-t border-black/15 py-6">
            <h3 className="text-lg font-semibold text-ink">Une entreprise française</h3>
            <p className="mt-1 leading-7 text-black/70">
              Sitaly a été fondé par Teddy Vidal. L'assistance répond par e-mail, en français.{" "}
              <Link to="/a-propos/" className="underline underline-offset-4 hover:text-black">
                En savoir plus
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqOffre() {
  return (
    <section id="questions" className="scroll-mt-20 px-5 py-16 sm:px-6 sm:py-28">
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
    <section className="relative isolate overflow-x-clip px-5 pt-16 pb-24 sm:px-6 sm:pt-20 sm:pb-32">
      <TraitsFond />
      <div className="mx-auto max-w-3xl">
        <h2 className="titre-produit text-[2.15rem] sm:text-6xl">
          Votre activité mérite un outil à sa hauteur.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-7 text-black/70">
          Créez votre site, développez votre visibilité et gérez votre activité avec Sitaly.
        </p>
        <div className="mt-8">
          <FormulaireSite bouton="Créer mon site gratuitement" />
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
