import { CREATEUR_IA } from "@/data/offres";
import { euros } from "@/lib/config";

/**
 * L'accueil au métier de l'annonce (11 décembre 2026, accord de Teddy).
 *
 * Une annonce Google mène vers `/?metier=paysagiste` : le titre affiche
 * « Votre site de paysagiste » au lieu de faire défiler les métiers, et le
 * champ contient déjà « Paysagiste à », où le visiteur ajoute sa ville. Sans
 * ce paramètre, ou avec une valeur hors de cette liste, l'accueil ne change
 * pas.
 *
 * L'accueil est un fichier statique, le même pour tous : SCRIPT_METIER lit
 * l'adresse dans <head>, avant le premier affichage, et pose le métier sur
 * <html>, avec les règles qui affichent le bon titre : il ne change pas sous
 * les yeux du visiteur.
 *
 * Même principe pour les recherches de prix (13 décembre 2026) : une annonce
 * « prix site internet » mène vers `/?offre=prix`, où le titre donne le prix
 * d'Essentiel et la suite promet l'aperçu avant de payer.
 */
export const METIERS_ANNONCE: Record<string, { titre: string; champ: string }> = {
  artisan: { titre: "d'artisan", champ: "" },
  plombier: { titre: "de plombier", champ: "Plombier" },
  electricien: { titre: "d'électricien", champ: "Électricien" },
  couvreur: { titre: "de couvreur", champ: "Couvreur" },
  macon: { titre: "de maçon", champ: "Maçon" },
  peintre: { titre: "de peintre", champ: "Peintre en bâtiment" },
  menuisier: { titre: "de menuisier", champ: "Menuisier" },
  carreleur: { titre: "de carreleur", champ: "Carreleur" },
  chauffagiste: { titre: "de chauffagiste", champ: "Chauffagiste" },
  paysagiste: { titre: "de paysagiste", champ: "Paysagiste" },
  serrurier: { titre: "de serrurier", champ: "Serrurier" },
};

const titres = Object.fromEntries(Object.entries(METIERS_ANNONCE).map(([id, m]) => [id, m.titre]));

/**
 * Sur téléphone, l'îlot des notifications cède sa place : la barre et « sans
 * compte ni carte » tiennent au-dessus du bandeau des cookies.
 */
const REGLES = [
  "html[data-metier] :is(.titre-annonce,.accueil-annonce){display:revert}",
  "html[data-metier] :is(.titre-tournant,.accueil-ordinaire){display:none}",
  ".titre-annonce-metier::before{content:var(--metier-annonce)}",
  "@media (max-width:639px){html[data-metier] .ile-accueil{display:none}}",
].join("");

/**
 * L'accueil au prix : le hero perd sa pleine hauteur, pour que les premiers
 * exemples de sites dépassent en bas de l'écran.
 */
const REGLES_PRIX = [
  "html[data-offre] :is(.titre-prix,.accueil-prix){display:revert}",
  "html[data-offre] :is(.titre-ordinaire,.accueil-ordinaire,.ile-accueil){display:none}",
  '.titre-prix::before{content:"Votre site internet à "}',
  `.titre-prix-montant::before{content:"${euros(CREATEUR_IA.essentiel.mensuel)} par mois"}`,
  "html[data-offre] .hero-accueil{min-height:0;padding-block:2rem}",
].join("");

/** Seules les valeurs de la liste passent : rien de l'adresse n'est recopié dans la page. */
export const SCRIPT_METIER = `(function(){try{var t=${JSON.stringify(titres)},q=new URLSearchParams(location.search),m=q.get("metier"),c=function(x){var s=document.createElement("style");s.textContent=x;document.head.appendChild(s)};if(q.get("offre")==="prix"){document.documentElement.dataset.offre="prix";c(${JSON.stringify(REGLES_PRIX)})}else if(m&&Object.prototype.hasOwnProperty.call(t,m)){var r=document.documentElement;r.dataset.metier=m;r.style.setProperty("--metier-annonce",JSON.stringify(t[m]));c(${JSON.stringify(REGLES)})}}catch(e){}})();`;

/** Ce que le champ contient à l'arrivée : « Paysagiste à », ou rien. */
export function champAnnonce(): string {
  if (typeof document === "undefined") return "";
  const id = document.documentElement.dataset.metier;
  const champ = id ? METIERS_ANNONCE[id]?.champ : "";
  return champ ? `${champ} à ` : "";
}

/**
 * Le texte du champ, prêt pour l'application. Elle ne reconnaît une ville
 * qu'avec ses majuscules (villeDansLaPhrase, sitaly-saas) : « Paysagiste à
 * rennes » devient « Paysagiste à Rennes ». Une ville laissée vide retire le
 * « à » resté en fin de phrase, et l'application la demande.
 */
export function phrasePourApp(activite: string): string {
  const debut = champAnnonce();
  const texte = activite.trim();
  if (!debut) return texte;
  if (!texte.startsWith(debut)) return texte.replace(/\s+à$/, "");
  const ville = texte
    .slice(debut.length)
    .trimStart()
    .replace(
      /^((?:l[ae]s?\s+)?)([\p{L}'’-]+)/iu,
      (_, article: string, mot: string) =>
        majuscule(article) +
        mot
          .split("-")
          .map((m) => (/^(?:sur|sous|en|de|du|des|le|la|les|lès)$/i.test(m) ? m : majuscule(m)))
          .join("-"),
    );
  return debut + ville;
}

const majuscule = (m: string) => m.charAt(0).toLocaleUpperCase("fr") + m.slice(1);
