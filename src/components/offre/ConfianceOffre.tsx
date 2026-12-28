import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { LienFranceNum } from "@/components/FranceNum";
import { SitalyLogo } from "@/components/SitalyLogo";
import { FICHE_GOOGLE_URL, NOTE_GOOGLE } from "@/data/avis-google";
import { CREATEUR_IA as IA, ESSAI } from "@/data/offres";
import { BENEFICES, FACTURATION, FAQ_OFFRE, insecable, lienOffre } from "@/data/offre";
import { euros, SITALY_EMAIL } from "@/lib/config";
import { suivreEtapeOffre } from "@/lib/mesure";

const TITRE = "text-2xl font-semibold tracking-tight text-ink sm:text-3xl";
const RANGEE =
  "mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] lg:gap-16";
const LIEN_PREUVE =
  "inline-flex min-h-11 items-center underline decoration-black/30 underline-offset-4 hover:decoration-black";

export function BeneficesOffre() {
  return (
    <section aria-label="Ce que Sitaly fait pour vous" className="px-5 pb-20 sm:px-8 sm:pb-32">
      <ul className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3 md:gap-12">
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

function Depliable({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <details className="group border-t border-black/15 last:border-b">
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

export function PrixOffre() {
  const bloc = useRef<HTMLDivElement>(null);

  // pricing_section_view : le prix a passé le bas de l'écran d'un tiers.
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

  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-32">
      <div ref={bloc} className={RANGEE}>
        <h2 className={TITRE}>Un prix simple</h2>
        <div>
          <p className="flex flex-wrap items-baseline gap-x-3 text-ink">
            <span className="text-5xl font-bold tracking-tight tabular-nums">
              {euros(IA.essentiel.mensuel)}
            </span>
            <span className="text-lg text-black/70">par mois, sans engagement</span>
          </p>
          <p className="mt-3 text-base leading-7 text-black/70">
            Les {ESSAI.jours} premiers jours sont gratuits. Une carte est demandée pour mettre le
            site en ligne.
          </p>
          <div className="mt-6">
            <Depliable titre="Paiement, essai et formule Pro">
              {FACTURATION.map((t) => (
                <p key={t}>{insecable(t)}</p>
              ))}
            </Depliable>
          </div>
          {/* La preuve de confiance : une ligne, deux liens vérifiables. */}
          <p className="mt-6 flex flex-wrap gap-x-6 text-[15px] text-black/80">
            <a href={FICHE_GOOGLE_URL} target="_blank" rel="noopener" className={LIEN_PREUVE}>
              {NOTE_GOOGLE.note}/5 sur Google
            </a>
            <LienFranceNum className={LIEN_PREUVE}>Activateur France Num</LienFranceNum>
          </p>
        </div>
      </div>
    </section>
  );
}

export function QuestionsOffre() {
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-32">
      <div className={RANGEE}>
        <h2 className={TITRE}>Questions</h2>
        <div>
          {FAQ_OFFRE.map((f) => (
            <Depliable key={f.q} titre={f.q}>
              <p>{insecable(f.a)}</p>
            </Depliable>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinOffre() {
  return (
    <section className="px-5 pb-24 sm:px-8 sm:pb-36">
      <div className="mx-auto max-w-6xl">
        <h2 className="titre-produit max-w-xl text-[2rem] sm:text-5xl">
          Voyez votre site avant de décider
        </h2>
        <a
          href={lienOffre()}
          onClick={() => suivreEtapeOffre("trial_cta_clicked")}
          className="mt-8 inline-flex min-h-13 w-full items-center justify-center rounded-full bg-violet px-7 text-base font-semibold text-white transition hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)] focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
        >
          Voir mon site gratuitement
        </a>
      </div>
    </section>
  );
}

/** Un pied de page court : les mentions obligatoires et un contact. */
export function PiedOffre() {
  return (
    <footer className="px-5 py-8 text-sm text-black/60 sm:px-8">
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
