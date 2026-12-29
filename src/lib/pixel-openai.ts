/**
 * Le pixel d'OpenAI (29 décembre 2026), pour les publicités dans ChatGPT. La
 * campagne payait des clics sans que ChatGPT sache qui crée un compte.
 *
 * Rien ne part avant l'accord du visiteur au bandeau cookies : le script n'est
 * même pas chargé. Un refus coupe le pixel et efface ses cookies.
 *
 * Le compte se crée dans l'app, sur app.sitaly.fr, où ce script n'entre jamais :
 * l'app ouvre /suivi/compte-cree/ (public/suivi), une page vide d'ici, qui
 * relit cet accord avant d'envoyer « registration_completed ».
 */
const PIXEL_ID = "Fj7MMMwV2u8ueKmQAC5Mvz";
const SCRIPT = "https://bzrcdn.openai.com/sdk/oaiq.min.js";

type Oaiq = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    oaiq?: Oaiq;
  }
}

let actif = false;

const surSitaly = () =>
  typeof window !== "undefined" && /(^|\.)sitaly\.fr$/.test(window.location.hostname);

function poserLeScript() {
  if (window.oaiq) return;
  const file: Oaiq = (...args: unknown[]) => {
    file.q!.push(args);
  };
  file.q = [];
  window.oaiq = file;
  const s = document.createElement("script");
  s.async = true;
  s.src = SCRIPT;
  document.head.appendChild(s);
}

/** Appelé quand le visiteur a accepté les cookies (ou l'avait déjà fait). */
export function activerPixelOpenai(): void {
  if (actif || !surSitaly()) return;
  try {
    poserLeScript();
    window.oaiq?.("consent", true);
    window.oaiq?.("init", { pixelId: PIXEL_ID });
    window.oaiq?.("measure", "page_viewed", { type: "contents" });
    actif = true;
  } catch {
    // La mesure ne doit jamais casser la page.
  }
}

/** Appelé au refus : plus rien ne part, et les cookies d'OpenAI disparaissent. */
export function couperPixelOpenai(): void {
  if (!surSitaly()) return;
  try {
    window.oaiq?.("consent", false);
  } catch {
    // La mesure ne doit jamais casser la page.
  }
  actif = false;
  for (const nom of ["__oppref", "__obref", "__oppcref"]) {
    for (const domaine of ["", "; domain=.sitaly.fr"])
      document.cookie = `${nom}=; Max-Age=0; path=/${domaine}`;
  }
}
