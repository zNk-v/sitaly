import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

/**
 * Le bouton d'une page produit qui descend avec le visiteur (7 novembre 2026) :
 * caché sur le premier écran, où le bouton du titre suffit, puis figé en bas
 * de l'écran. Il se pose au-dessus du bandeau des cookies tant que celui-ci est
 * affiché (variable --bandeau-cookies, voir CookieConsent).
 */
/**
 * Pendant qu'un bouton collant occupe le bas de l'écran, la bulle de
 * discussion doit passer au-dessus de lui et non sur lui : la variable
 * --bouton-collant donne sa hauteur, comme --bandeau-cookies donne celle du
 * bandeau des cookies (16 novembre 2026, SITA-22).
 */
let demandeurs = 0;

/**
 * Sur téléphone, plus rien ne reste collé en bas (15 décembre 2026, Teddy :
 * « on est vite dérangé ») : l'en-tête porte le bouton. `telephone` garde la
 * place pour une barre qui, elle, s'y affiche encore (SceneRetouches).
 */
export function useBoutonCollant(montre: boolean, telephone = false) {
  useEffect(() => {
    if (!montre) return;
    if (!telephone && window.matchMedia("(max-width: 639px)").matches) return;
    // Deux barres peuvent se croiser (accueil) : la place n'est rendue que
    // lorsque la dernière s'en va.
    demandeurs += 1;
    const racine = document.documentElement;
    racine.style.setProperty("--bouton-collant", "4rem");
    return () => {
      demandeurs -= 1;
      if (demandeurs === 0) racine.style.removeProperty("--bouton-collant");
    };
  }, [montre, telephone]);
}

export function BoutonCollant({ libelle, href }: { libelle: string; href: string }) {
  const [montre, setMontre] = useState(false);
  useEffect(() => {
    const maj = () => setMontre(window.scrollY > 500);
    maj();
    window.addEventListener("scroll", maj, { passive: true });
    return () => window.removeEventListener("scroll", maj);
  }, []);
  useBoutonCollant(montre);

  return (
    <div
      className={`fixed inset-x-0 z-40 hidden justify-center sm:flex px-3 transition-all duration-500 ${montre ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      style={{ bottom: "calc(var(--bandeau-cookies, 0px) + 1rem)" }}
      aria-hidden={!montre}
    >
      <a
        href={href}
        tabIndex={montre ? 0 : -1}
        className="inline-flex min-h-12 w-full max-w-sm items-center justify-center gap-2 rounded-full bg-violet px-6 text-base font-medium text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)] backdrop-blur hover:bg-ink-deep"
      >
        {libelle} <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}
