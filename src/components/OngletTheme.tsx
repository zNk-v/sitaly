import { Moon, Sun } from "lucide-react";
import { basculerTheme, useTheme } from "@/lib/theme";

/**
 * Jour ou nuit (15 décembre 2026, demande de Teddy : « un petit onglet, très
 * discret »). Sur ordinateur, un onglet au bord droit de l'écran, qui s'avance
 * au survol ; sur téléphone, un bouton rond à côté du menu, où rien ne couvre
 * le texte.
 */
export function OngletTheme() {
  const theme = useTheme();
  const Icone = theme === "nuit" ? Sun : Moon;
  const suivant = theme === "nuit" ? "Mode jour" : "Mode nuit";
  return (
    <button
      type="button"
      onClick={basculerTheme}
      aria-label={`Passer en ${suivant.toLowerCase()}`}
      className="onglet-theme"
    >
      <Icone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span aria-hidden="true">{suivant}</span>
    </button>
  );
}

export function BoutonTheme() {
  const theme = useTheme();
  const Icone = theme === "nuit" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={basculerTheme}
      aria-label={theme === "nuit" ? "Passer en mode jour" : "Passer en mode nuit"}
      className="bouton-theme grid h-11 w-11 place-items-center rounded-full text-muted-foreground lg:hidden"
    >
      <Icone className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
    </button>
  );
}
