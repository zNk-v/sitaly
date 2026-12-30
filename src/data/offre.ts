import { APP_URL, euros } from "@/lib/config";
import { CREATEUR_IA as IA, ESSAI, MENTION_TVA } from "@/data/offres";

/**
 * La page /offre/ (28 décembre 2026) : celle des annonces ChatGPT, pour un
 * visiteur qui ne connaît pas Sitaly. Un seul objectif : qu'il voie son site.
 *
 * Ce fichier porte ses textes. Les montants viennent de src/data/offres.ts et
 * les limites de l'app (sitaly-saas, src/lib/entitlements.ts) : rien n'est
 * recopié en dur. Chaque promesse a été vérifiée dans le code de l'app.
 */

/**
 * Un lien vers le vrai générateur : avec une phrase, l'app écrit le site tout de
 * suite ; sans elle, l'app pose la question. La formule se choisit ensuite, dans
 * la fenêtre « Publier ».
 */
export function lienOffre(activite = ""): string {
  const phrase = activite.trim().slice(0, 600);
  const url = new URL(phrase ? `${APP_URL}/` : `${APP_URL}/creer`);
  if (phrase) url.searchParams.set("activite", phrase);
  return url.toString();
}

/** Espaces insécables : jamais de « ? » ni de guillemet seul en début de ligne. */
export const insecable = (t: string) =>
  t.replace(/ ([:;?!»€]|jours)/g, "\u00a0$1").replace(/« /g, "«\u00a0");

const IMG = "/vitrine/offre";
export const image = (nom: string, largeur: number) => `${IMG}/${nom}-${largeur}.webp`;

/** Les exemples qui s'écrivent seuls dans le champ. Le premier reste affiché sans animation. */
export const EXEMPLES_ACTIVITE = [
  "Menuisier à Tours, escaliers et meubles sur mesure.",
  "Coiffeuse à Vannes, coupe, couleur et balayage.",
  "Plombier à Angers, dépannage et salles de bains.",
] as const;

/** Trois bénéfices, compris dans Essentiel comme dans Pro. L'app lit et publie les
 * avis Google, elle ne modifie pas la fiche : ne pas écrire « gestion de la fiche ». */
export const BENEFICES = [
  {
    titre: "Site professionnel",
    texte: "Votre nom de domaine est offert. Vous modifiez tout, quand vous voulez.",
  },
  {
    titre: "Devis et factures",
    texte: "En nombre illimité. Vos clients acceptent en ligne et paient par carte.",
  },
  {
    titre: "Avis Google",
    texte: "L'IA prépare la réponse à chaque avis. Vous la publiez d'un clic.",
  },
] as const;

const nb = (n: number) => n.toLocaleString("fr-FR");

/** Ce que le prix ne dit pas en une ligne, replié sous lui. */
export const FACTURATION = [
  `Voir votre site ne demande pas de carte. Elle s'enregistre quand vous le mettez en ligne : c'est là que commencent les ${ESSAI.jours} jours gratuits.`,
  `À la fin de l'essai, votre carte est débitée automatiquement chaque mois, sauf si vous avez résilié avant. L'essai vaut pour le premier abonnement d'un compte.`,
  `${IA.essentiel.nom}, ${euros(IA.essentiel.mensuel)} par mois ou ${euros(IA.essentiel.annuel)} par an : tous les outils, 4 pages et ${nb(IA.essentiel.credits)} crédits IA par mois.`,
  `${IA.pro.nom}, ${euros(IA.pro.mensuel)} par mois ou ${euros(IA.pro.annuel)} par an : 8 pages, ${nb(IA.pro.credits)} crédits IA par mois, le modèle d'IA le plus avancé et une mise en place avec un expert. Le même essai s'applique.`,
  `${MENTION_TVA}.`,
];

export const FAQ_OFFRE = [
  {
    q: "Puis-je modifier mon site ?",
    a: "Oui, autant de fois que vous le voulez, à la main ou en demandant à l'IA. Les retouches à la main ne coûtent aucun crédit.",
  },
  {
    q: "Le nom de domaine est-il compris ?",
    a: "Oui, un nom en .fr ou en .com. Il se réserve après votre premier paiement. Pendant l'essai, votre site est en ligne à l'adresse votre-nom.sitaly.fr. Si vous avez déjà un nom de domaine, vous pouvez le brancher dès l'essai.",
  },
  {
    q: "Comment résilier ?",
    a: `Depuis votre espace, rubrique Abonnement. Pendant les ${ESSAI.jours} jours, rien n'est prélevé. Ensuite, l'abonnement mensuel s'arrête à la fin du mois payé.`,
  },
];
