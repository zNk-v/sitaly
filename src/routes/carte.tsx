import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Check, Phone, UserPlus } from "lucide-react";
import { SitalyLogo } from "@/components/SitalyLogo";
import { CookieConsentBandeau } from "@/components/CookieConsent";
import { FormulaireCarte } from "@/components/carte/FormulaireCarte";
import { MurDeSites } from "@/components/offre/MurDeSites";
import { CarteRealisations, Etoiles } from "@/components/CarteRealisations";
import { AVIS_GOOGLE, NOTE_GOOGLE } from "@/data/avis-google";
import { BENEFICES } from "@/data/offre";
import { CREATEUR_IA, ESSAI } from "@/data/offres";
import { euros, SITALY_PHONE } from "@/lib/config";
import { suivreCarte } from "@/lib/suivi-carte";

import teddy112 from "@/assets/teddy-vidal-carte-112.webp";
import teddy224 from "@/assets/teddy-vidal-carte-224.webp";

/**
 * Page d'arrivée du QR code imprimé sur les cartes de visite, refaite le
 * 31 décembre 2026 : elle vendait l'agence, elle présente maintenant l'app.
 *
 * Le visiteur a rencontré Teddy. Il le reconnaît, voit de vrais sites, puis crée
 * le sien. Appeler et garder le numéro restent possibles, en second. Rien n'est
 * collé en bas de l'écran, et la bulle de discussion ne s'affiche pas ici.
 *
 * Hors index et hors sitemap. Aucun lien interne n'y mène, d'où son ajout
 * explicite à `pages` dans vite.config.ts pour que le prérendu la génère.
 */

const TEL_HREF = `tel:${SITALY_PHONE}`;
const SECOND = "bouton-secondaire w-full px-3 py-3 text-[15px] whitespace-nowrap";

export const Route = createFileRoute("/carte")({
  head: () => ({
    meta: [
      { title: "Teddy Vidal, fondateur de Sitaly" },
      {
        name: "description",
        content:
          "Teddy Vidal, fondateur de Sitaly. Décrivez votre activité et voyez votre site internet, gratuitement et sans carte bancaire.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Teddy Vidal, fondateur de Sitaly" },
      { property: "og:url", content: "https://sitaly.fr/carte/" },
    ],
  }),
  component: Carte,
});

function Carte() {
  // Un seul événement de scan par chargement.
  useEffect(() => {
    suivreCarte("carte_scan");
  }, []);

  return (
    <div className="min-h-svh bg-background pb-12">
      <CookieConsentBandeau />

      {/* ---------- Premier écran ---------- */}
      <section className="relative">
        {/* Le mur se réduit avec la hauteur de l'écran : les boutons restent visibles. */}
        <div className="relative h-[clamp(6rem,calc(100svh-29.5rem),17rem)] overflow-hidden">
          <MurDeSites surPage />
        </div>

        <div className="relative mx-auto max-w-md px-5">
          <div className="flex items-center gap-3">
            <img
              src={teddy112}
              srcSet={`${teddy112} 1x, ${teddy224} 2x`}
              width={112}
              height={112}
              fetchPriority="high"
              decoding="async"
              alt=""
              className="h-14 w-14 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="font-display text-[17px] font-extrabold leading-tight tracking-tight">
                Teddy Vidal
              </p>
              <p className="text-[13px] whitespace-nowrap text-muted-foreground">
                Ravi de vous avoir rencontré
              </p>
            </div>
            <SitalyLogo className="logo-jour h-5! shrink-0" />
            <SitalyLogo variant="blanc" className="logo-nuit h-5! shrink-0" />
          </div>

          <h1 className="mt-4 font-display text-[min(2.1rem,8.6vw)] font-extrabold leading-[1.06] tracking-[-0.04em]">
            Ils ont leur site.
            <br />
            <span className="text-violet-ink">Voyez le vôtre.</span>
          </h1>

          <div className="mt-4">
            <FormulaireCarte />
          </div>

          <div className="mt-4 grid grid-cols-[2fr_3fr] gap-2.5">
            <a href={TEL_HREF} onClick={() => suivreCarte("carte_clic_appel")} className={SECOND}>
              <Phone className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              Appeler
            </a>
            <a
              href="/teddy-vidal.vcf"
              onClick={() => suivreCarte("carte_garder_numero")}
              className={SECOND}
            >
              <UserPlus className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              Garder mon numéro
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-md px-5 pt-4">
        <CarteRealisations />

        {/* Les avis de la fiche Google, en entier. Initiale en pastille : la
            fiche ne donne pas de photo exploitable, et une photo récupérée
            ailleurs ne serait pas celle que l'auteur a choisie. */}
        <section className="mt-14" aria-labelledby="carte-avis">
          <p className="rail-label text-muted-foreground">Avis Google</p>
          <div className="mt-2 flex items-end justify-between gap-4">
            <h2
              id="carte-avis"
              className="font-display text-[1.75rem] font-extrabold leading-[1.05] tracking-[-0.035em]"
            >
              Ce qu'ils disent <span className="mot-fort">de Teddy</span>
            </h2>
            <div className="shrink-0 text-right">
              <p className="font-display text-2xl font-extrabold leading-none">
                {NOTE_GOOGLE.note}
              </p>
              <Etoiles note={5} />
            </div>
          </div>
          <ul className="mt-5 flex flex-col gap-3">
            {AVIS_GOOGLE.map((a) => (
              <li key={a.auteur} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold text-white"
                    style={{ background: "var(--gradient-ruban)" }}
                  >
                    {a.auteur.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-tight">{a.auteur}</p>
                    <p className="text-xs text-muted-foreground">{a.date}</p>
                  </div>
                  <Etoiles note={a.note} />
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">{a.texte}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- L'application ---------- */}
        <section className="mt-14" aria-labelledby="carte-app">
          <h2
            id="carte-app"
            className="font-display text-[1.75rem] font-extrabold leading-[1.05] tracking-[-0.035em]"
          >
            Votre site, et de quoi <span className="mot-fort">gérer votre activité</span>
          </h2>
          <ul className="mt-6 flex flex-col gap-5">
            {BENEFICES.map((b) => (
              <li key={b.titre} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-signal-ink" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{b.titre}</p>
                  <p className="mt-0.5 text-[15px] leading-relaxed text-muted-foreground">
                    {b.texte}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] leading-relaxed">
            <span className="font-semibold">
              {ESSAI.jours} jours d'essai gratuit, puis {euros(CREATEUR_IA.essentiel.mensuel)} par
              mois.
            </span>{" "}
            <span className="text-muted-foreground">Sans engagement au mois.</span>
          </p>
        </section>

        {/* ---------- Le sur-mesure ---------- */}
        <section className="mt-14 rounded-2xl border border-border bg-card p-5">
          <h2 className="font-display text-xl font-extrabold tracking-tight">
            Vous préférez qu'on s'en occupe&nbsp;?
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            Appelez-moi. Je crée votre site avec vous, sur devis.
          </p>
          <a
            href={TEL_HREF}
            onClick={() => suivreCarte("carte_clic_appel", { emplacement: "sur_mesure" })}
            className="bouton-secondaire mt-4 w-full px-6 py-3.5"
          >
            <Phone className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            Appeler Teddy
          </a>
        </section>

        <footer className="mt-12 flex flex-col items-start gap-3 border-t border-border pt-6 text-sm">
          <Link to="/" className="font-semibold underline underline-offset-4">
            Voir le site complet
          </Link>
          <a href="mailto:contact@sitaly.fr" className="text-muted-foreground">
            contact@sitaly.fr
          </a>
        </footer>
      </div>
    </div>
  );
}
