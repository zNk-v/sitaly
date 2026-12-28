/**
 * Mesure des demandes de contact dans GA4.
 *
 * Jusqu'ici, rien ne disait quelle page produisait des clients : le
 * formulaire ouvrait la messagerie du visiteur et les clics sur le téléphone
 * ou le Calendly n'étaient pas comptés. Trois événements suffisent :
 *
 * - `generate_lead` : un formulaire a bien été transmis ;
 * - `click_tel` : clic sur un numéro de téléphone ;
 * - `click_calendly` : clic vers la prise de rendez-vous ;
 * - `click_creer` : clic vers l'entrée de création de l'app (20 novembre
 *   2026). `prolongerCampagne` dit déjà d'où vient le visiteur, mais pas de
 *   quelle page il est parti : `utm_campaign` porte le nom du moteur. Sans
 *   cet événement, rien ne distingue une inscription partie de
 *   /creation-site-internet/ d'une inscription partie d'une autre page
 *   indexée, et la ligne « clics vers l'app » du tableau de bord
 *   hebdomadaire reste vide. `suivreEvenement` ajoute `page_location`, donc
 *   la page de départ arrive sans paramètre inventé.
 *
 * Dans GA4, marquer `generate_lead`, `click_calendly` et `click_creer` comme
 * événements clés.
 *
 * Le consentement reste géré par le mode de consentement déjà en place
 * (`__root.tsx`) : gtag décide lui-même de ce qu'il envoie selon le choix du
 * visiteur. Ce module ne fait qu'émettre les événements.
 */

type Gtag = (commande: "event", nom: string, params?: Record<string, unknown>) => void;

export function suivreEvenement(nom: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  try {
    gtag("event", nom, { page_location: window.location.href, ...params });
  } catch {
    // La mesure ne doit jamais casser la page.
  }
}

/**
 * Un seul écouteur pour tout le site, posé sur le document : les liens `tel:`,
 * Calendly et les entrées de l'app sont répartis dans une vingtaine de
 * composants, et les annoter un par un en oublierait toujours un. Les liens
 * ne portent donc aucun paramètre de plus : un `utm_source` écrit en dur
 * empêcherait `avecCampagne` de poser `utm_source=seo`.
 */
export function suivreClicsDeContact(): () => void {
  if (typeof document === "undefined") return () => {};
  const auClic = (event: MouseEvent) => {
    const cible = event.target as Element | null;
    const lien = cible?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!lien) return;
    const href = lien.getAttribute("href") ?? "";
    if (href.startsWith("tel:")) {
      suivreEvenement("click_tel", { link_url: href });
    } else if (href.includes("calendly.com")) {
      suivreEvenement("click_calendly", { link_url: href });
    } else if (
      lien.hostname === "app.sitaly.fr" &&
      (lien.pathname === "/creer" || lien.search.includes("activite="))
    ) {
      // Les deux formes que produit `lienCreation()`, et rien d'autre :
      // /connexion et /app/parrainage restent dehors, ce sont des clients
      // existants et non des inscriptions. On lit `search` et non
      // `searchParams`, qui n'existe que sur `URL` : un `HTMLAnchorElement`
      // porte `hostname`, `pathname` et `search`.
      suivreEvenement("click_creer", { link_url: lien.href });
    }
  };
  document.addEventListener("click", auClic, { capture: true });
  return () => document.removeEventListener("click", auClic, { capture: true });
}

/**
 * La mesure d'audience de Sitaly (4 novembre 2026), sans cookie : chaque
 * page vue part à la fonction mesure de l'app (Supabase), qui n'en garde
 * qu'une empreinte du jour, effacée le lendemain. Exemptée de consentement
 * par la CNIL, elle compte aussi les visiteurs qui refusent les cookies de
 * GA4. Toutes les minutes, tant que l'onglet est visible, un « battement »
 * alimente le direct du tableau de bord. Rien ne part en local.
 */
// Depuis le 5 novembre 2026, la balise passe par mesure.sitaly.fr (programme des sites
// de l'app), qui ajoute le pays et la ville lus par Cloudflare avant la fonction mesure.
const MESURE = "https://mesure.sitaly.fr/v";
let premiereVue = true;

function envoyerMesure(corps: Record<string, unknown>): void {
  try {
    const donnees = new Blob([JSON.stringify({ s: "sitaly.fr", ...corps })], {
      type: "text/plain",
    });
    if (!navigator.sendBeacon?.(MESURE, donnees))
      void fetch(MESURE, { method: "POST", body: donnees, keepalive: true }).catch(() => {});
  } catch {
    // La mesure ne doit jamais casser la page.
  }
}

const mesureActive = () =>
  typeof window !== "undefined" && /(^|\.)sitaly\.fr$/.test(window.location.hostname);

export function compterVue(chemin: string): void {
  if (!mesureActive()) return;
  // La provenance rangée (campagneDeVisite), et non l'adresse brute : un clic
  // sur une annonce ChatGPT sans utm_ se compte quand même comme une annonce.
  const provenance = premiereVue
    ? campagneDeVisite(window.location.search, document.referrer)
    : null;
  envoyerMesure({
    p: chemin,
    r: premiereVue ? document.referrer : null,
    q: premiereVue ? (provenance ? `?${provenance}` : window.location.search) : undefined,
  });
  premiereVue = false;
}

/**
 * Les étapes de la page /offre/ (28 décembre 2026). Chacune part à deux
 * endroits : GA4, si le visiteur accepte les cookies, et la mesure de Sitaly,
 * sans cookie, qui la range comme une page (/offre/etape/…), sur le modèle de
 * /creer/etape/… dans l'app. Une étape compte une fois par chargement.
 *
 * Ce sont des intentions, jamais des inscriptions : la suite du parcours
 * (aperçu, compte, essai, paiement) se compte dans l'app et chez Stripe.
 */
export type EtapeOffre =
  | "landing_page_view"
  | "pricing_section_view"
  | "activity_described"
  | "google_chosen"
  | "trial_cta_clicked";

const etapesComptees = new Set<string>();

export function suivreEtapeOffre(nom: EtapeOffre, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined" || etapesComptees.has(nom)) return;
  etapesComptees.add(nom);
  const c = campagneDeVisite(window.location.search, document.referrer);
  suivreEvenement(nom, {
    ...params,
    origine: c?.get("utm_source") ?? "direct",
    origine_detail: c?.get("utm_campaign") ?? undefined,
  });
  // La vue de la page est déjà comptée par compterVue : seules les suivantes s'ajoutent.
  if (nom !== "landing_page_view" && mesureActive()) {
    envoyerMesure({ p: `/offre/etape/${nom.replaceAll("_", "-")}` });
  }
}

/** Le battement de présence ; renvoie de quoi l'arrêter. */
export function battreMesure(): () => void {
  if (!mesureActive()) return () => {};
  const minuterie = window.setInterval(() => {
    if (document.visibilityState === "visible") envoyerMesure({ b: true });
  }, 60_000);
  return () => window.clearInterval(minuterie);
}

/**
 * Les moteurs de recherche et les assistants IA (7 novembre 2026) : un visiteur
 * qui en arrive, sans lien de pub, porte utm_source=seo et le nom du moteur en
 * campagne jusqu'à l'app. Le centre de pilotage suit ainsi les inscriptions
 * venues du référencement (rubrique Organique de l'espace Pub).
 */
const MOTEURS: [RegExp, string][] = [
  [/(^|\.)google\./, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)ecosia\.org$/, "ecosia"],
  [/(^|\.)qwant\.com$/, "qwant"],
  [/(^|\.)yahoo\./, "yahoo"],
  [/(^|\.)search\.brave\.com$/, "brave"],
  [/(^|\.)(chatgpt\.com|chat\.openai\.com)$/, "chatgpt"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/(^|\.)gemini\.google\.com$/, "gemini"],
  [/(^|\.)copilot\.microsoft\.com$/, "copilot"],
  [/(^|\.)claude\.ai$/, "claude"],
  [/(^|\.)chat\.mistral\.ai$/, "mistral"],
];
function moteurDe(referent: string): string | null {
  try {
    const hote = new URL(referent).hostname;
    // gemini.google.com passe avant google.
    if (/(^|\.)gemini\.google\.com$/.test(hote)) return "gemini";
    return MOTEURS.find(([motif]) => motif.test(hote))?.[1] ?? null;
  } catch {
    return null;
  }
}

/** Les noms qu'une annonce ChatGPT peut porter dans utm_source. */
const ANNONCE_CHATGPT = /^(chatgpt[-_. ]?ads|openai([-_. ]?ads)?)$/;
/** Les supports payants : `utm_source=chatgpt` seul peut aussi venir d'une réponse. */
const SUPPORT_PAYANT = /^(paid|cpc|ppc)$/;
const valeurUtm = (v: string | null) => v?.trim().slice(0, 60) || null;

/**
 * D'où vient la visite, en paramètres utm_ rangés, ou null si on l'ignore.
 *
 * - Annonce ChatGPT : `oppref`, la référence de clic qu'OpenAI ajoute à
 *   l'adresse, suffit à la reconnaître, avec ou sans utm_. Elle devient
 *   utm_source=chatgpt-ads, comme utm_source=chatgpt avec un support payant.
 *   utm_content, le nom de l'annonce, suit jusqu'au compte. La référence elle-même n'est ni gardée ni
 *   transmise : c'est un identifiant publicitaire, il demande l'accord du
 *   visiteur.
 * - Réponse de ChatGPT, sans annonce : ChatGPT ajoute de lui-même
 *   utm_source=chatgpt.com à ses liens. Elle rejoint le référencement (seo),
 *   avec les autres assistants : sans cela, elle passait pour une campagne.
 * - Toute autre campagne garde ses propres paramètres.
 * - Sinon, un moteur de recherche ou un assistant, d'après la page d'avant.
 */
export function campagneDeVisite(recherche: string, referent: string): URLSearchParams | null {
  const arrivee = new URLSearchParams(recherche);
  const source = valeurUtm(arrivee.get("utm_source"));
  const range = (s: string, moyen: string, campagne: string) =>
    new URLSearchParams({ utm_source: s, utm_medium: moyen, utm_campaign: campagne });

  const support = valeurUtm(arrivee.get("utm_medium"))?.toLowerCase() ?? "";
  const annonceChatGPT =
    arrivee.has("oppref") ||
    (source !== null &&
      (ANNONCE_CHATGPT.test(source.toLowerCase()) ||
        (source.toLowerCase() === "chatgpt" && SUPPORT_PAYANT.test(support))));
  if (annonceChatGPT) {
    const annonce = range(
      "chatgpt-ads",
      "cpc",
      valeurUtm(arrivee.get("utm_campaign")) ?? "sans-nom",
    );
    const contenu = valeurUtm(arrivee.get("utm_content"));
    if (contenu) annonce.set("utm_content", contenu);
    return annonce;
  }
  if (source && /^(www\.)?chatgpt\.com$/i.test(source)) return range("seo", "organique", "chatgpt");
  if (source) {
    const garder = new URLSearchParams();
    for (const cle of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = valeurUtm(arrivee.get(cle));
      if (v) garder.set(cle, v);
    }
    return garder;
  }
  const moteur = moteurDe(referent);
  return moteur ? range("seo", "organique", moteur) : null;
}

/** La campagne gardée pour la visite, ajoutée aux liens et aux formulaires vers l'app. */
let campagneGardee: URLSearchParams | null = null;

/** Une adresse de l'app, complétée par la campagne de la visite (pub ou moteur). */
export function avecCampagne(href: string): string {
  if (!campagneGardee) return href;
  try {
    const url = new URL(href);
    if (url.hostname !== "app.sitaly.fr") return href;
    // Le bandeau du haut porte utm_source=site : il effaçait la pub qui avait
    // amené le visiteur. L'origine de la visite passe devant.
    const deja = url.searchParams.get("utm_source");
    if (deja && deja !== "site") return href;
    campagneGardee.forEach((v, k) => url.searchParams.set(k, v));
    return url.toString();
  } catch {
    return href;
  }
}

/**
 * La campagne d'une pub jusqu'à l'inscription (6 novembre 2026). Les pubs
 * arrivent avec ?utm_source=meta&utm_campaign=… ; ces paramètres sont lus une
 * fois, gardés en mémoire (rien sur l'appareil) et ajoutés au moment du clic
 * à tout lien vers app.sitaly.fr. L'app les rattache au compte créé, et le
 * centre de pilotage suit chaque campagne jusqu'à l'abonnement.
 */
export function prolongerCampagne(): () => void {
  if (typeof document === "undefined") return () => {};
  const garder = campagneDeVisite(window.location.search, document.referrer);
  if (!garder) return () => {};
  campagneGardee = garder;
  const completer = (event: MouseEvent) => {
    const lien = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!lien || lien.hostname !== "app.sitaly.fr") return;
    const complete = avecCampagne(lien.href);
    if (complete !== lien.href) lien.href = complete;
  };
  document.addEventListener("click", completer, { capture: true });
  document.addEventListener("auxclick", completer, { capture: true });
  return () => {
    document.removeEventListener("click", completer, { capture: true });
    document.removeEventListener("auxclick", completer, { capture: true });
  };
}
