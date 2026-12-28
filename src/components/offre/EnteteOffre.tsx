import { Link } from "@tanstack/react-router";
import { SitalyLogo } from "@/components/SitalyLogo";
import { lienOffre } from "@/data/offre";

/**
 * L'en-tête de la page des annonces : le logo, trois ancres et un bouton. Ni
 * menus ni bandeau : chaque sortie de plus coûte un visiteur payé. Le bouton
 * reste visible sur téléphone, où rien n'est collé en bas (DESIGN.md).
 */
const ANCRES = [
  { nom: "Exemples", vers: "#exemples" },
  { nom: "Fonctionnalités", vers: "#fonctionnalites" },
  { nom: "Formules", vers: "#formules" },
  { nom: "Questions", vers: "#questions" },
];

export function EnteteOffre() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="entete-plaque entete-plaque--fixe pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full pr-2 pl-5 sm:pl-6">
        <Link to="/" className="flex min-h-11 items-center" aria-label="Sitaly, accueil">
          <SitalyLogo className="logo-jour" />
          <SitalyLogo variant="blanc" className="logo-nuit" />
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Sur cette page">
          {ANCRES.map((a) => (
            <a key={a.vers} href={a.vers} className="lien-entete">
              {a.nom}
            </a>
          ))}
        </nav>
        <a
          href={lienOffre()}
          className="bouton inline-flex h-10 items-center px-5 text-sm whitespace-nowrap"
        >
          Créer mon site
        </a>
      </div>
    </header>
  );
}
