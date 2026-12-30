import { useEffect, type RefObject } from "react";

/**
 * L'écriture automatique d'un champ : ses exemples s'écrivent et s'effacent dans
 * le texte d'aide, jamais dans la valeur. Rien ne part donc si le visiteur
 * n'écrit rien. Elle s'arrête pour de bon dès qu'il touche le champ, et ne
 * démarre pas si l'appareil demande moins d'animations.
 */
export function useEcritureAuto(
  champ: RefObject<HTMLTextAreaElement | null>,
  exemples: readonly string[],
): void {
  useEffect(() => {
    const el = champ.current;
    if (!el || el.value || document.activeElement === el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let minuterie = 0;
    let exemple = 0;
    let lettres = 0;
    let efface = false;

    const pas = () => {
      const texte = exemples[exemple];
      lettres += efface ? -2 : 1;
      lettres = Math.max(0, Math.min(texte.length, lettres));
      // Une espace insécable quand tout est effacé : un texte vide ferait sauter Safari.
      el.placeholder = lettres ? `${texte.slice(0, lettres)}|` : "\u00a0";
      let attente = efface ? 22 : 48;
      if (!efface && lettres === texte.length) {
        el.placeholder = texte;
        efface = true;
        attente = 1900;
      } else if (efface && lettres === 0) {
        efface = false;
        exemple = (exemple + 1) % exemples.length;
        attente = 350;
      }
      minuterie = window.setTimeout(pas, attente);
    };
    const arreter = () => {
      window.clearTimeout(minuterie);
      el.placeholder = exemples[0];
    };

    minuterie = window.setTimeout(pas, 500);
    el.addEventListener("focus", arreter, { once: true });
    return () => {
      window.clearTimeout(minuterie);
      el.removeEventListener("focus", arreter);
    };
  }, [champ, exemples]);
}
