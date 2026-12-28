import { useSyncExternalStore } from "react";

/**
 * Jour et nuit sur la vitrine (15 décembre 2026). Teddy a préféré la nuit dès
 * qu'il l'a vue : c'est l'affichage d'arrivée (THEME_PAR_DEFAUT, à changer ici
 * seulement). Le choix du visiteur est gardé sur son appareil et relu avant le
 * premier affichage (SCRIPT_THEME, dans __root.tsx), sinon la page
 * clignoterait. Les couleurs : fin de styles.css, « Mode nuit ».
 */
export type Theme = "jour" | "nuit";

export const THEME_PAR_DEFAUT: Theme = "nuit";
export const COULEUR_BARRE: Record<Theme, string> = { jour: "#ffffff", nuit: "#0c0c0d" };

const CLE = "sitaly-theme";
const CHANGEMENT = "sitaly:theme";

/** /offre/ garde un seul affichage, quel que soit le réglage du visiteur. « jour » la remet en clair. */
const THEME_OFFRE: Theme = "nuit";
export const SCRIPT_THEME = `try{var t=/^\\/offre\\/?$/.test(location.pathname)?"${THEME_OFFRE}":localStorage.getItem("${CLE}");if(t==="jour"||t==="nuit"){document.documentElement.classList.toggle("nuit",t==="nuit");document.querySelector('meta[name="theme-color"]').setAttribute("content",t==="nuit"?"${COULEUR_BARRE.nuit}":"${COULEUR_BARRE.jour}")}}catch(e){}`;

const lire = (): Theme => (document.documentElement.classList.contains("nuit") ? "nuit" : "jour");

function appliquer(theme: Theme) {
  document.documentElement.classList.toggle("nuit", theme === "nuit");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COULEUR_BARRE[theme]);
  window.dispatchEvent(new Event(CHANGEMENT));
}

export function basculerTheme() {
  const suivant: Theme = lire() === "nuit" ? "jour" : "nuit";
  try {
    localStorage.setItem(CLE, suivant);
  } catch {
    // Navigation privée : le choix tient le temps de la page.
  }
  const sansMouvement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Un fondu d'une image à l'autre, plutôt que des centaines de transitions.
  if (document.startViewTransition && !sansMouvement) {
    document.documentElement.classList.add("theme-en-fondu");
    document
      .startViewTransition(() => appliquer(suivant))
      .finished.finally(() => document.documentElement.classList.remove("theme-en-fondu"));
  } else appliquer(suivant);
}

const ecouter = (prevenir: () => void) => {
  window.addEventListener(CHANGEMENT, prevenir);
  return () => window.removeEventListener(CHANGEMENT, prevenir);
};

export const useTheme = (): Theme => useSyncExternalStore(ecouter, lire, () => THEME_PAR_DEFAUT);
