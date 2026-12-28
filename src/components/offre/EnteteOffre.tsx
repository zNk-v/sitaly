import { Link } from "@tanstack/react-router";
import { SitalyLogo } from "@/components/SitalyLogo";

/**
 * L'en-tête de la page des annonces : le logo et un bouton, sans menu. Le bouton
 * ramène au formulaire : la page n'a qu'un chemin, voir son site. Il reste
 * visible sur téléphone, où rien n'est collé en bas (DESIGN.md).
 */
export function EnteteOffre() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="entete-plaque entete-plaque--fixe pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full pr-1.5 pl-5 sm:pl-6">
        <Link to="/" className="flex min-h-11 items-center" aria-label="Sitaly, accueil">
          <SitalyLogo className="logo-jour" />
          <SitalyLogo variant="blanc" className="logo-nuit" />
        </Link>
        <a
          href="#voir-mon-site"
          onClick={(e) => {
            // Le curseur arrive dans le champ : une touche de moins sur téléphone.
            e.preventDefault();
            window.scrollTo({ top: 0 });
            document
              .querySelector<HTMLInputElement>("#voir-mon-site input")
              ?.focus({ preventScroll: true });
          }}
          className="bouton inline-flex h-11 items-center px-5 text-sm whitespace-nowrap"
        >
          Voir mon site
        </a>
      </div>
    </header>
  );
}
