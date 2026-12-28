import type { ReactNode } from "react";
import { LienFranceNum, LogoFranceNum } from "@/components/FranceNum";
import { Etoiles, LogoGoogle } from "@/components/accueil/communs";
import { TraitsFond } from "@/components/TraitsFond";
import { SitalyLogo } from "@/components/SitalyLogo";
import { FICHE_GOOGLE_URL, NOTE_GOOGLE } from "@/data/avis-google";
import { ESSAI } from "@/data/offres";
import { BENEFICES, FACTURATION, FAQ_OFFRE, insecable } from "@/data/offre";
import { SITALY_EMAIL } from "@/lib/config";
import { suivreEtapeOffre } from "@/lib/mesure";

const TITRE = "text-2xl font-semibold tracking-tight text-ink sm:text-3xl";
const RANGEE =
  "mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] lg:gap-16";

const ATOUT = "text-[17px] font-semibold text-ink sm:text-lg";
const LIEN_ATOUT = "underline decoration-black/25 underline-offset-4 hover:decoration-black";

function DrapeauFrancais() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className="h-5 w-[30px] shrink-0 rounded-[3px]">
      <path fill="#000091" d="M0 0h10v20H0z" />
      <path fill="#fff" d="M10 0h10v20H10z" />
      <path fill="#e1000f" d="M20 0h10v20H20z" />
      <rect
        x=".5"
        y=".5"
        width="29"
        height="19"
        rx="2.5"
        fill="none"
        stroke="#000"
        strokeOpacity=".15"
      />
    </svg>
  );
}

/** Les trois atouts demandés par Teddy ; les deux qui se vérifient mènent à leur preuve. */
export function AtoutsOffre() {
  return (
    <section
      aria-label="Pourquoi nous faire confiance"
      className="px-5 pt-8 sm:px-8 lg:border-b lg:border-black/10 lg:py-9"
    >
      <ul className="mx-auto grid max-w-5xl border-t border-black/15 sm:grid-cols-3 sm:border-0 [&>li]:flex [&>li]:min-h-16 [&>li]:items-center [&>li]:gap-3 [&>li]:border-b [&>li]:border-black/15 sm:[&>li]:border-0">
        <li className={ATOUT}>
          <DrapeauFrancais />
          Entreprise française
        </li>
        <li className={`${ATOUT} sm:justify-center`}>
          <LogoFranceNum className="h-10 w-auto rounded" decoratif />
          <LienFranceNum className={LIEN_ATOUT}>Activateur France Num</LienFranceNum>
        </li>
        <li className={`${ATOUT} sm:justify-end`}>
          <LogoGoogle className="h-6 w-6 shrink-0" />
          <Etoiles className="h-5 w-5" />
          <a href={FICHE_GOOGLE_URL} target="_blank" rel="noopener" className={LIEN_ATOUT}>
            {NOTE_GOOGLE.note.replace(",0", "")}/5 sur Google
          </a>
        </li>
      </ul>
    </section>
  );
}

export function BeneficesOffre() {
  return (
    <section aria-label="Ce que Sitaly fait pour vous" className="px-5 pb-20 sm:px-8 sm:pb-32">
      <ul className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3 md:gap-12">
        {BENEFICES.map((b) => (
          <li key={b.titre}>
            <h2 className="text-xl font-semibold tracking-tight text-ink">{b.titre}</h2>
            <p className="mt-2 max-w-xs text-base leading-7 text-black/70">{b.texte}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Depliable({
  titre,
  children,
  surOuverture,
}: {
  titre: string;
  children: ReactNode;
  surOuverture?: () => void;
}) {
  return (
    <details
      onToggle={(e) => e.currentTarget.open && surOuverture?.()}
      className="group border-t border-black/15 last:border-b"
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[17px] leading-6 font-medium text-ink marker:content-none focus-visible:outline-2 focus-visible:outline-violet [&::-webkit-details-marker]:hidden">
        {insecable(titre)}
        <svg
          viewBox="0 0 12 12"
          className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-45"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 1.5v9M1.5 6h9" />
        </svg>
      </summary>
      <div className="space-y-3 pb-6 text-base leading-7 text-black/70">{children}</div>
    </details>
  );
}

export function QuestionsOffre() {
  return (
    <section className="relative isolate overflow-x-clip px-5 pb-20 sm:px-8 sm:pb-32">
      <TraitsFond />
      <div className={RANGEE}>
        <h2 className={TITRE}>Questions</h2>
        <div>
          {FAQ_OFFRE.map((f) => (
            <Depliable key={f.q} titre={f.q}>
              <p>{insecable(f.a)}</p>
            </Depliable>
          ))}
          {/* Aucun prix apparent (Teddy, 28 décembre 2026) : il se lit ici, et l'app
              le montre avant la carte. pricing_section_view compte cette ouverture. */}
          <Depliable
            titre={`Que se passe-t-il après les ${ESSAI.jours} jours ?`}
            surOuverture={() => suivreEtapeOffre("pricing_section_view")}
          >
            {FACTURATION.map((t) => (
              <p key={t}>{insecable(t)}</p>
            ))}
          </Depliable>
        </div>
      </div>
    </section>
  );
}

export function FinOffre() {
  return (
    <section className="relative isolate overflow-x-clip px-5 pt-10 pb-24 sm:px-8 sm:pt-20 sm:pb-36">
      <TraitsFond />
      <div className="mx-auto max-w-5xl">
        <h2 className="titre-produit max-w-xl text-[2rem] sm:text-5xl">
          Voyez votre site <span className="mot-fort">avant de décider</span>
        </h2>
        <a
          href="#creer"
          onClick={(e) => {
            // Même chemin pour tous : le formulaire du haut, curseur dans le champ.
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "instant" });
            document
              .querySelector<HTMLElement>("#creer textarea, #creer input[type=email]")
              ?.focus({ preventScroll: true });
          }}
          className="mt-8 inline-flex min-h-13 w-full items-center justify-center rounded-xl bg-violet px-7 text-base font-semibold text-white transition hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)] focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
        >
          Voir mon site gratuitement
        </a>
      </div>
    </section>
  );
}

/** Un pied de page court. Des liens simples : la page est en clair, la suivante recharge son thème. */
export function PiedOffre() {
  return (
    <footer className="px-5 py-8 text-sm text-black/60 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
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
            <a
              key={l.to}
              href={l.to}
              className="inline-flex min-h-11 items-center hover:text-black"
            >
              {l.nom}
            </a>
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
