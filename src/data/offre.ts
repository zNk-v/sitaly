import { euros, APP_URL } from "@/lib/config";
import { CREATEUR_IA as IA, ESSAI, MENTION_TVA } from "@/data/offres";

/**
 * La page /offre/ (28 décembre 2026) : celle des annonces ChatGPT, pour un
 * visiteur qui ne connaît pas Sitaly. Elle montre l'outil entier, là où
 * l'accueil montre d'abord le créateur de site.
 *
 * Ce fichier porte ses textes. Les montants viennent de src/data/offres.ts et
 * les limites de l'app (sitaly-saas, src/lib/entitlements.ts) : rien n'est
 * recopié en dur. Chaque promesse a été vérifiée dans le code de l'app.
 */

export type Formule = "essentiel" | "pro";
export type Periode = "mois" | "an";

/**
 * Un lien vers le vrai tunnel : l'aperçu, le compte, puis le paiement Stripe.
 * `formule` et `periode` suivent le visiteur jusqu'à la fenêtre « Publier »
 * (sitaly-saas, src/lib/formuleChoisie.ts), où sa formule est déjà choisie.
 */
export function lienOffre({
  activite,
  formule,
  periode,
}: { activite?: string; formule?: Formule; periode?: Periode } = {}): string {
  const phrase = activite?.trim().slice(0, 600);
  const url = new URL(phrase ? `${APP_URL}/` : `${APP_URL}/creer`);
  if (phrase) url.searchParams.set("activite", phrase);
  if (formule) {
    url.searchParams.set("formule", formule);
    url.searchParams.set("periode", periode ?? "mois");
  }
  return url.toString();
}

/** Espaces insécables : jamais de « ? » ni de guillemet seul en début de ligne. */
export const insecable = (t: string) =>
  t.replace(/ ([:;?!»€])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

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

export const ATOUTS_SITE = [
  "19 thèmes, changés en un clic",
  "Vos couleurs, votre logo, vos photos",
  "Retouches à la main, ou demandées à l'IA en une phrase",
];

/** Les trois outils, celui qui rapporte des clients d'abord. Empilés sur téléphone : rien de caché. */
export const PILIERS = [
  {
    titre: "Vos clients",
    texte: "L'IA rédige la réponse à chaque demande. Rien ne part sans votre envoi.",
    points: [
      "Demandes du site au même endroit",
      "Rendez-vous réservés en ligne",
      "Carnet de clients illimité",
    ],
    capture: {
      nom: "demandes",
      hauteur: 628,
      alt: "Une demande reçue du site : une fuite sous un évier, signalée urgente, avec la réponse déjà rédigée et le bouton pour l'envoyer.",
    },
  },
  {
    titre: "Vos devis et factures",
    texte: "Du devis accepté en ligne à la facture payée par carte.",
    points: [
      "Devis et factures illimités",
      "Impayés relancés automatiquement",
      "Devis sans réponse à relancer, avec Pro",
    ],
    capture: {
      nom: "factures",
      hauteur: 633,
      alt: "La liste des devis et des factures, avec leur montant et leur état : envoyé, accepté, à encaisser, payée.",
    },
  },
  {
    titre: "Votre visibilité",
    texte: "Être trouvé sur Google, et cité par les assistants IA.",
    points: [
      "Bases du référencement sur chaque page",
      "Réponses aux avis Google, publiées d'un clic",
      "Articles de blog écrits par l'IA",
    ],
    capture: {
      nom: "visibilite",
      hauteur: 599,
      alt: "Le score de visibilité, 45 sur 100, et les actions qui le font monter : annuaires et recherches à couvrir.",
    },
  },
] as const;

const nb = (n: number) => n.toLocaleString("fr-FR");

export const CARTES: Record<
  Formule,
  {
    nom: string;
    mensuel: number;
    annuel: number;
    pour: string;
    bouton: string;
    intro?: string;
    mention?: string;
    points: string[];
  }
> = {
  essentiel: {
    nom: IA.essentiel.nom,
    mensuel: IA.essentiel.mensuel,
    annuel: IA.essentiel.annuel,
    pour: "Pour créer votre présence professionnelle et gérer votre activité.",
    bouton: "Commencer avec Essentiel",
    points: [
      "Site créé par l'IA, jusqu'à 4 pages",
      "Nom de domaine offert",
      "Devis et factures illimités",
      "Clients et rendez-vous en ligne",
      "Réponses aux demandes et aux avis préparées par l'IA",
      `${nb(IA.essentiel.credits)} crédits IA par mois`,
    ],
  },
  pro: {
    nom: IA.pro.nom,
    mensuel: IA.pro.mensuel,
    annuel: IA.pro.annuel,
    pour: "Plus de possibilités, plus d'IA et un accompagnement pour développer votre activité.",
    bouton: "Commencer avec Pro",
    intro: `Tout ${IA.essentiel.nom}, plus :`,
    mention: "Pour aller plus loin",
    points: [
      "Site jusqu'à 8 pages",
      `${nb(IA.pro.credits)} crédits IA par mois`,
      "Le modèle d'IA le plus avancé",
      "Suivi des devis sans réponse depuis 3 jours",
      "SMS de relance préparés par l'IA",
      "Mise en place avec un expert Sitaly",
    ],
  },
};

const E = `${euros(IA.essentiel.mensuel)} par mois`;
const P = `${euros(IA.pro.mensuel)} par mois`;

/** Sept questions : celles que la page ne règle pas déjà plus haut. */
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
    q: "À quoi servent les crédits IA ?",
    a: "À payer les demandes faites à l'IA : 1 crédit pour retoucher une section, 2 pour une demande sur tout le site, 5 pour une photo, 6 pour un article de blog. Créer le site n'en coûte aucun. Les crédits se renouvellent chaque mois et ne se reportent pas.",
  },
  {
    q: "Quand serai-je prélevé ?",
    a: `À la fin des ${ESSAI.jours} jours, puis chaque mois à la même date : ${E} avec Essentiel, ${P} avec Pro. Si vous choisissez l'année, ${euros(IA.essentiel.annuel)} ou ${euros(IA.pro.annuel)} en une fois. ${MENTION_TVA}.`,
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
