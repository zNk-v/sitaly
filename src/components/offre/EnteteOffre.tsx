import { Link } from "@tanstack/react-router";
import { SitalyLogo } from "@/components/SitalyLogo";

/** Le logo seul, qui défile avec la page : le premier bouton visible est celui du formulaire. */
export function EnteteOffre() {
  return (
    <header className="px-5 pt-4 sm:px-8 sm:pt-6">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="inline-flex min-h-11 items-center" aria-label="Sitaly, accueil">
          <SitalyLogo className="logo-jour" />
          <SitalyLogo variant="blanc" className="logo-nuit" />
        </Link>
      </div>
    </header>
  );
}
