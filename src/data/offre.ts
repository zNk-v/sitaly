import { APP_URL } from "@/lib/config";
import { CREATEUR_IA as IA, ESSAI } from "@/data/offres";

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

/** Six sites rendus par le moteur de l'app, avec six allures. Entreprises inventées. */
export const EXEMPLES = [
  { id: "plombier", nom: "Plombier" },
  { id: "paysagiste", nom: "Paysagiste" },
  { id: "coiffeuse", nom: "Coiffeuse" },
  { id: "fleuriste", nom: "Fleuriste" },
  { id: "coach", nom: "Coach" },
  { id: "photographe", nom: "Photographe" },
] as const;

/** Quatre bénéfices, compris dans Essentiel comme dans Pro. */
export const BENEFICES = [
  {
    titre: "Des réponses déjà rédigées",
    texte: "L'IA prépare la réponse à chaque demande reçue du site. Vous relisez, vous envoyez.",
  },
  {
    titre: "Devis et factures illimités",
    texte: "Acceptés en ligne, payés par carte. Les impayés sont relancés automatiquement.",
  },
  {
    titre: "Rendez-vous en ligne",
    texte: "Vos clients réservent depuis votre site.",
  },
  {
    titre: "Nom de domaine offert",
    texte: "En .fr ou en .com, réservé après votre premier paiement.",
  },
] as const;

const nb = (n: number) => n.toLocaleString("fr-FR");

/** Cinq questions : celles que la page ne règle pas déjà plus haut. */
export const FAQ_OFFRE = [
  {
    q: "Puis-je modifier mon site après sa création ?",
    a: "Oui, autant de fois que vous le voulez, à la main ou en demandant à l'IA. Les retouches à la main ne coûtent aucun crédit.",
  },
  {
    q: "Mon nom de domaine est-il inclus ?",
    a: "Oui, un nom en .fr ou en .com, avec Essentiel comme avec Pro. Il se réserve après votre premier paiement, à la fin de l'essai. Pendant l'essai, votre site est en ligne à l'adresse votre-nom.sitaly.fr. Si vous avez déjà un nom de domaine, vous pouvez le brancher dès l'essai.",
  },
  {
    q: "Quelle est la différence entre Essentiel et Pro ?",
    a: `${IA.essentiel.nom} contient tous les outils : site, devis, factures, clients, rendez-vous, avis et agents IA. ${IA.pro.nom} ajoute jusqu'à 8 pages au lieu de 4, ${nb(IA.pro.credits)} crédits IA par mois au lieu de ${nb(IA.essentiel.credits)}, le modèle d'IA le plus avancé, le suivi des devis à relancer et une mise en place avec un expert.`,
  },
  {
    q: `Puis-je résilier pendant les ${ESSAI.jours} jours ?`,
    a: "Oui, depuis votre espace, rubrique Abonnement. Rien n'est alors prélevé. Ensuite, l'abonnement mensuel se résilie quand vous voulez et s'arrête à la fin du mois payé.",
  },
  {
    q: "Mon site sera-t-il visible sur Google ?",
    a: "Il part avec les bases : pages rapides, adaptées au téléphone, titres, descriptions et plan du site. Personne ne peut garantir une place dans les résultats. Votre score de visibilité vous dit quoi améliorer.",
  },
];
