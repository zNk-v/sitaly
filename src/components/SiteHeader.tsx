import { useEffect, useState } from "react";
import { VITRINE } from "@/data/vitrine";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { SitalyLogo } from "@/components/SitalyLogo";
import { MainNav } from "@/components/MainNav";
import { MobileMenu, type AppelPrincipal } from "@/components/MobileMenu";
import { APP_URL, SITALY_PHONE, SITALY_PHONE_DISPLAY } from "@/lib/config";
import { BoutonTheme, OngletTheme } from "@/components/OngletTheme";
import { BandeauPromo } from "@/components/BandeauPromo";

/**
 * L'en-tête du site, en un seul endroit.
 *
 * Il existait en trois copies — l'accueil, les pages secondaires, les landings
 * métier — qui avaient dérivé chacune de leur côté : deux fonds différents,
 * deux bordures différentes, et un bouton resté sur l'ancien style là où les
 * deux autres avaient suivi.
 *
 * Il ne barre plus la page, il flotte au-dessus. Ce n'est pas qu'une affaire
 * de goût : en occupant 65 px de flux, le bandeau repoussait l'écran collé du
 * hero d'autant, et cet écran finissait donc 65 px sous le pli — le repère de
 * défilement était coupé par le bas de la fenêtre à tous les formats. Hors du
 * flux, l'écran collé coïncide avec la fenêtre.
 *
 * La pastille est transparente en haut de page, où elle laisse voir le champ
 * du hero, et prend son fond une fois le défilement engagé. C'est la timeline
 * de défilement qui la peint, donc aucun écouteur. Sans `animation-timeline`,
 * elle reste peinte : un en-tête transparent bloqué au-dessus d'une section
 * claire serait illisible.
 */
export function SiteHeader({
  accueil = false,
  nav = "complete",
  premierEcran = "clair",
  appel,
}: {
  /** Sur l'accueil, le logo renvoie à l'ancre de tête plutôt qu'à la route. */
  accueil?: boolean;
  /** Les landings métier n'ouvrent pas les menus déroulants. */
  nav?: "complete" | "simple";
  /** Sur un premier écran sombre, la pastille reste peinte : ses liens sont
      en encre et s'effaceraient sur le fond. */
  premierEcran?: "clair" | "sombre";
  /** Le bouton principal d'une page qui vend une seule offre : son libellé, et
      l'offre que le questionnaire reçoit déjà choisie. Par défaut, « Trouver
      mon offre » sans offre. */
  appel?: AppelPrincipal;
}) {
  /* Le logo existe en deux couleurs : le blanc ne s'affiche que menu mobile
     ouvert, quand la pastille passe au sombre (styles.css, « logo-nuit »). */
  const logos = (
    <>
      <SitalyLogo className="logo-jour" />
      <SitalyLogo variant="blanc" className="logo-nuit" />
    </>
  );
  const Logo = accueil ? (
    <a href="#top" className="flex min-h-11 items-center" aria-label="Sitaly — accueil">
      {logos}
    </a>
  ) : (
    <Link to="/" className="flex min-h-11 items-center" aria-label="Sitaly — accueil">
      {logos}
    </Link>
  );

  /* Dès qu'on quitte le haut de page, la pastille se resserre au centre
     (25/11/2026) : sur bureau, elle passe de 80 à 64 rem. */
  const [resserre, setResserre] = useState(false);
  /* Sur téléphone (15/12/2026), le bandeau rend sa place dès le défilement, et
     « Créer mon site » prend celle du bouton jour/nuit une fois le premier
     écran passé : il remplace la barre collée en bas, qui couvrait le texte. */
  const [avance, setAvance] = useState(false);
  useEffect(() => {
    const mesurer = () => {
      setResserre(window.scrollY > 120);
      setAvance(window.scrollY > 500);
    };
    mesurer();
    window.addEventListener("scroll", mesurer, { passive: true });
    return () => window.removeEventListener("scroll", mesurer);
  }, []);

  return (
    <>
      {/* Le filet de progression en dégradé a été retiré le 25/11/2026 :
          Teddy le trouvait daté. */}
      {/* La gouttière ne doit pas intercepter les clics destinés au hero. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
        {/* Le bandeau fin de l'essai gratuit (le Black Friday du 27 au 30 novembre), d'un bord à l'autre de la fenêtre, au-dessus de la pastille. */}
        <div
          className={`-mx-3 mb-2 transition-[margin] duration-300 ease-out motion-reduce:transition-none sm:-mx-4 sm:-mt-4 ${resserre ? "-mt-11" : "-mt-3"}`}
        >
          <BandeauPromo />
        </div>
        {/* Le bandeau d'annonce, réglé depuis le centre de pilotage de l'app (src/data/vitrine.ts). */}
        {VITRINE.annonce && (
          <div className="pointer-events-auto mx-auto mb-2 flex w-fit max-w-full justify-center">
            {VITRINE.annonce.lien ? (
              <a
                href={VITRINE.annonce.lien}
                className="truncate rounded-full bg-ink px-4 py-1.5 text-center text-[13px] font-medium text-white shadow-lg hover:bg-ink-deep"
              >
                {VITRINE.annonce.texte} <span aria-hidden="true">→</span>
              </a>
            ) : (
              <p className="truncate rounded-full bg-ink px-4 py-1.5 text-center text-[13px] font-medium text-white shadow-lg">
                {VITRINE.annonce.texte}
              </p>
            )}
          </div>
        )}
        <div
          className={`entete-plaque${premierEcran === "sombre" ? " entete-plaque--fixe" : ""} pointer-events-auto mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full pl-5 pr-2 transition-[max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:pl-6 sm:pr-2 ${resserre ? "lg:max-w-[64rem]" : ""}`}
        >
          {Logo}

          {nav === "complete" ? (
            <MainNav />
          ) : (
            <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
              <Link to="/" className="lien-entete">
                Accueil
              </Link>
              <Link to="/blog/" className="lien-entete">
                Blog
              </Link>
            </nav>
          )}

          <div className="flex items-center gap-1 sm:gap-3">
            {/* Depuis le 30 octobre 2026, comme chez durable.com : se connecter,
                ou créer son site dans l'application. Une page de service garde
                son appel (questionnaire, avec l'offre déjà choisie) et le
                téléphone. */}
            {appel ? (
              <>
                <a
                  href={`tel:${SITALY_PHONE}`}
                  className="lien-entete hidden items-center gap-2 sm:inline-flex"
                  aria-label={`Appeler Sitaly au ${SITALY_PHONE_DISPLAY}`}
                >
                  <Phone className="h-4 w-4" />
                  <span className="hidden xl:inline">{SITALY_PHONE_DISPLAY}</span>
                </a>
                <Link
                  to="/mon-projet/"
                  search={appel.offre ? { offre: appel.offre } : {}}
                  className="bouton hidden h-10 px-5 text-sm sm:inline-flex"
                >
                  {appel.label}
                  <ArrowRight className="bouton-fleche h-4 w-4" />
                </Link>
              </>
            ) : (
              <>
                <a href={`${APP_URL}/connexion`} className="lien-entete hidden sm:inline-flex">
                  Se connecter
                </a>
                <a
                  href={`${APP_URL}/creer`}
                  className="bouton hidden h-10 px-5 text-sm sm:inline-flex"
                >
                  Créer mon site
                  <ArrowRight className="bouton-fleche h-4 w-4" />
                </a>
              </>
            )}
            {!appel && avance && (
              <a
                href={`${APP_URL}/creer`}
                className="bouton bouton-entete-mobile h-10 px-4 text-sm whitespace-nowrap motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-300 sm:hidden"
              >
                Créer mon site
              </a>
            )}
            <span className={!appel && avance ? "hidden sm:contents" : "contents"}>
              <BoutonTheme />
            </span>
            <MobileMenu onHome={accueil} appel={appel} />
          </div>
        </div>
      </header>
      {/* Hors de l'en-tête : son flou deviendrait le cadre d'un élément fixe. */}
      <OngletTheme />
    </>
  );
}
