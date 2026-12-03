/**
 * Les sons d'interface de sitaly.fr (3 décembre 2026).
 *
 * Synthétisés avec Web Audio : aucun fichier à télécharger, rien dans le
 * chemin critique, aucune licence à suivre. Chaque son dure moins de 250 ms et
 * reste discret (gain max 0,08).
 *
 * Le contexte audio n'est créé qu'au premier son, donc toujours après un geste
 * du visiteur : les navigateurs bloquent le son avant. Le visiteur peut tout
 * couper : la préférence tient dans localStorage (clé « sitaly-sons »).
 *
 * Pour remplacer un son par un fichier (UISFX, etc.), déposer le .mp3 dans
 * public/sons/ et jouer `new Audio("/sons/xxx.mp3")` dans la fonction voulue.
 */

const CLE = "sitaly-sons";

let ctx: AudioContext | null = null;

function contexte(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function sonsActifs(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CLE) !== "off";
  } catch {
    return true;
  }
}

export function activerSons(actif: boolean) {
  try {
    window.localStorage.setItem(CLE, actif ? "on" : "off");
  } catch {
    // Navigation privée stricte : la préférence vaut pour la page seulement.
  }
}

/** Une note courte : attaque rapide, chute exponentielle, glissement de hauteur facultatif. */
function note(
  c: AudioContext,
  {
    debut = 0,
    freq,
    vers,
    duree = 0.12,
    gain = 0.06,
    forme = "sine",
  }: {
    debut?: number;
    freq: number;
    vers?: number;
    duree?: number;
    gain?: number;
    forme?: OscillatorType;
  },
) {
  const t = c.currentTime + debut;
  const osc = c.createOscillator();
  const env = c.createGain();
  osc.type = forme;
  osc.frequency.setValueAtTime(freq, t);
  if (vers) osc.frequency.exponentialRampToValueAtTime(vers, t + duree * 0.6);
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(gain, t + 0.008);
  env.gain.exponentialRampToValueAtTime(0.0001, t + duree);
  osc.connect(env).connect(c.destination);
  osc.start(t);
  osc.stop(t + duree + 0.02);
}

function jouer(dessin: (c: AudioContext) => void) {
  if (!sonsActifs()) return;
  const c = contexte();
  if (!c) return;
  try {
    dessin(c);
  } catch {
    // Un son raté ne doit jamais casser l'interface.
  }
}

export const sons = {
  /** Le panneau s'ouvre : un « pop » qui monte. */
  ouvrir: () =>
    jouer((c) => {
      note(c, { freq: 520, vers: 880, duree: 0.11, gain: 0.07 });
      note(c, { debut: 0.05, freq: 1320, duree: 0.09, gain: 0.025 });
    }),
  /** Le panneau se ferme : le même pop, qui descend. */
  fermer: () =>
    jouer((c) => {
      note(c, { freq: 760, vers: 420, duree: 0.1, gain: 0.055 });
    }),
  /** Le visiteur envoie un message : une goutte brève. */
  envoyer: () =>
    jouer((c) => {
      note(c, { freq: 900, vers: 1500, duree: 0.08, gain: 0.05 });
    }),
  /** Une réponse arrive (IA ou Ted) : deux notes claires, une quinte. */
  recevoir: () =>
    jouer((c) => {
      note(c, { freq: 784, duree: 0.16, gain: 0.05, forme: "triangle" });
      note(c, { debut: 0.09, freq: 1175, duree: 0.22, gain: 0.045, forme: "triangle" });
    }),
  /** Un changement d'onglet : un tic à peine audible. */
  clic: () =>
    jouer((c) => {
      note(c, { freq: 1800, vers: 1200, duree: 0.035, gain: 0.03, forme: "triangle" });
    }),
};

/**
 * Le tic sur les boutons « Créer mon site » (3 décembre 2026), seul son des
 * pages en dehors du chat. Un seul écouteur sur le document plutôt qu'un
 * appel dans chacun des vingt composants qui portent ce bouton : un nouveau
 * bouton « Créer mon site » sonne sans rien ajouter. La préférence coupée dans
 * le chat vaut aussi ici.
 */
export function ticCreerMonSite(): () => void {
  if (typeof document === "undefined") return () => {};
  const auClic = (event: MouseEvent) => {
    const cible = (event.target as Element | null)?.closest?.("a, button");
    if (!cible) return;
    // Le bouton du hero n'a qu'une flèche : son nom est dans aria-label.
    const texte = (cible.getAttribute("aria-label") || cible.textContent || "")
      .replace(/\s+/g, " ")
      .trim();
    if (texte.startsWith("Créer mon site")) sons.clic();
  };
  document.addEventListener("click", auClic, { capture: true });
  return () => document.removeEventListener("click", auClic, { capture: true });
}
