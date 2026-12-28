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

export const ETAPES_CREATION = [
  {
    titre: "Décrivez votre activité",
    texte: "Votre métier, votre ville et le nom de votre entreprise. Trois réponses suffisent.",
  },
  {
    titre: "L'IA rédige et met en page",
    texte: "Textes, couleurs, sections et photo d'accueil, choisis pour votre métier.",
  },
  {
    titre: "Personnalisez le résultat",
    texte: "Écrivez ce que vous voulez changer, ou corrigez à la main dans l'éditeur.",
  },
  {
    titre: "Publiez",
    texte:
      "Votre site part en ligne sur votre-nom.sitaly.fr, puis sur votre nom de domaine offert dès le premier paiement.",
  },
];

export const ATOUTS_SITE = [
  "Des textes écrits pour votre métier et votre ville",
  "19 thèmes, changés en un clic",
  "Vos couleurs, votre logo, vos photos",
  "Des pages pour vos prestations",
  "Une version téléphone prête dès le départ",
];

export const PILIERS = [
  {
    titre: "Votre visibilité",
    texte: "Être trouvé sur Google, et cité par les assistants IA.",
    points: [
      "Bases du référencement posées sur chaque page",
      "Score de visibilité Google et IA, fichier llms.txt",
      "Articles de blog écrits par l'IA",
      "Avis Google relevés et affichés sur le site",
      "Nom de domaine offert",
    ],
    capture: {
      nom: "visibilite",
      hauteur: 599,
      alt: "Le score de visibilité, 45 sur 100, et les actions qui le font monter : annuaires et recherches à couvrir.",
    },
  },
  {
    titre: "Vos clients",
    texte: "Chaque demande arrive au même endroit, avec sa réponse déjà rédigée.",
    points: [
      "Formulaire de contact et demandes entrantes",
      "Réponses préparées par l'IA, envoyées par vous",
      "Carnet de clients illimité",
      "Rendez-vous réservés en ligne",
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
      "Devis acceptés en ligne par vos clients",
      "Factures payables par carte, avec Stripe",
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
    titre: "Votre intelligence artificielle",
    texte: "Elle prépare, vous décidez. Aucun outil de plus à apprendre.",
    points: [
      "Création du site entier",
      "Retouches demandées en une phrase",
      "Photos, logo et articles de blog",
      "Aide aux réponses clients et aux avis",
    ],
    capture: {
      nom: "editeur",
      hauteur: 624,
      alt: "L'éditeur de site : l'IA répond qu'elle a ajouté une section Tarifs et propose d'annuler.",
    },
  },
] as const;

/** Ce que vous demandez, ce que l'IA prépare, ce qui reste entre vos mains. Coûts : src/site/credits.ts de l'app. */
export const USAGES_IA = [
  {
    demande: "« Ajoute une section avec mes tarifs »",
    fait: "Elle écrit la section et la place dans votre page.",
    main: "Vous relisez, ou vous annulez d'un clic.",
    credits: "2 crédits",
  },
  {
    demande: "Un client écrit depuis votre site",
    fait: "Elle rédige la réponse dans votre ton et signale les urgences.",
    main: "Rien ne part sans votre envoi.",
    credits: "1 crédit",
  },
  {
    demande: "Un avis arrive sur votre fiche Google",
    fait: "Elle prépare une réponse adaptée à l'avis.",
    main: "Vous la publiez d'un clic.",
    credits: "1 crédit",
  },
  {
    demande: "« Un article sur l'entretien d'une chaudière »",
    fait: "Elle écrit l'article pour votre blog.",
    main: "Vous relisez avant de publier.",
    credits: "6 crédits",
  },
  {
    demande: "Il vous manque une photo",
    fait: "Elle en crée une pour illustrer votre métier.",
    main: "Elle n'est jamais présentée comme une de vos réalisations.",
    credits: "5 crédits",
  },
];

/** Les métiers et leurs pages, déjà en ligne sur sitaly.fr. */
export const METIERS_OFFRE: { titre: string; liens: { nom: string; to: string }[] }[] = [
  {
    titre: "Artisans et bâtiment",
    liens: [
      { nom: "Maçon", to: "/site-internet-macon/" },
      { nom: "Peintre", to: "/site-internet-peintre/" },
      { nom: "Menuisier", to: "/site-internet-menuisier/" },
      { nom: "Couvreur", to: "/site-internet-couvreur/" },
      { nom: "Carreleur", to: "/site-internet-carreleur/" },
      { nom: "Paysagiste", to: "/site-internet-paysagiste/" },
    ],
  },
  {
    titre: "Dépannage",
    liens: [
      { nom: "Plombier", to: "/site-internet-plombier/" },
      { nom: "Électricien", to: "/site-internet-electricien/" },
      { nom: "Chauffagiste", to: "/site-internet-chauffagiste/" },
      { nom: "Serrurier", to: "/site-internet-serrurier/" },
    ],
  },
  {
    titre: "Beauté et coiffure",
    liens: [
      { nom: "Coiffeuse", to: "/modeles/coiffeuse/" },
      { nom: "Esthéticienne", to: "/modeles/estheticienne/" },
    ],
  },
  {
    titre: "Santé et bien-être",
    liens: [
      { nom: "Ostéopathe", to: "/modeles/osteopathe/" },
      { nom: "Coach", to: "/modeles/coach/" },
    ],
  },
  { titre: "Commerces", liens: [{ nom: "Fleuriste", to: "/modeles/fleuriste/" }] },
  {
    titre: "Restaurants et métiers de bouche",
    liens: [
      { nom: "Restaurant", to: "/modeles/restaurant/" },
      { nom: "Boulanger", to: "/modeles/boulanger/" },
      { nom: "Traiteur", to: "/modeles/traiteur/" },
    ],
  },
  {
    titre: "Créatifs et consultants",
    liens: [
      { nom: "Photographe", to: "/modeles/photographe/" },
      { nom: "Consultant", to: "/modeles/consultant/" },
      { nom: "Formateur", to: "/modeles/formateur/" },
    ],
  },
  {
    titre: "Prestataires de services",
    liens: [
      { nom: "Nettoyage", to: "/modeles/nettoyage/" },
      { nom: "VTC", to: "/modeles/vtc/" },
    ],
  },
];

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
    bouton: "Essayer Essentiel gratuitement",
    points: [
      "Site créé par l'IA, jusqu'à 4 pages",
      "Nom de domaine offert",
      `${nb(IA.essentiel.credits)} crédits IA par mois`,
      "Référencement Google et IA",
      "Devis et factures illimités",
      "Carnet de clients illimité",
      "Prise de rendez-vous en ligne",
      "Agents IA : demandes du site et avis Google",
      "Avis Google affichés sur votre site",
      "Assistance par e-mail, en français",
    ],
  },
  pro: {
    nom: IA.pro.nom,
    mensuel: IA.pro.mensuel,
    annuel: IA.pro.annuel,
    pour: "Plus de possibilités, plus d'IA et un accompagnement pour développer votre activité.",
    bouton: "Essayer Pro gratuitement",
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

export const FAQ_OFFRE = [
  {
    q: "Comment créer mon site avec Sitaly ?",
    a: "Indiquez votre métier, votre ville et le nom de votre entreprise. L'IA écrit le site et vous le montre en entier, en une minute environ, sans compte ni carte. S'il vous plaît, vous créez votre compte, vous le retouchez, puis vous le publiez.",
  },
  {
    q: "Dois-je savoir coder ?",
    a: "Non. Vous écrivez ce que vous voulez changer, comme à une personne, ou vous corrigez directement le texte sur la page.",
  },
  {
    q: "L'IA crée-t-elle vraiment mon site ?",
    a: "Oui : les textes, la mise en page, les couleurs et la photo d'accueil. Une IA peut se tromper, relisez avant de publier. Ses consignes lui interdisent d'inventer des avis, des chiffres ou des certifications.",
  },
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
    q: "Combien de pages puis-je créer ?",
    a: "Jusqu'à 4 pages avec Essentiel, jusqu'à 8 avec Pro.",
  },
  {
    q: "À quoi servent les crédits IA ?",
    a: "À payer les demandes faites à l'IA : 1 crédit pour retoucher une section, 2 pour une demande sur tout le site, 5 pour une photo, 6 pour un article de blog. Créer le site n'en coûte aucun. Les crédits se renouvellent chaque mois et ne se reportent pas.",
  },
  {
    q: "Comment fonctionne l'essai gratuit ?",
    a: `Vous choisissez Essentiel ou Pro et vous enregistrez une carte. Pendant ${ESSAI.jours} jours, vous utilisez Sitaly et votre site est en ligne, sans rien payer. L'essai vaut pour le premier abonnement d'un compte.`,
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
    q: "Puis-je récupérer mon nom de domaine ?",
    a: "Oui, il est enregistré à votre nom. Si vous arrêtez Sitaly, nous ne le renouvelons plus, et il reste à vous jusqu'à sa date d'expiration.",
  },
  {
    q: "Mon site sera-t-il visible sur Google ?",
    a: "Il part avec les bases : pages rapides, adaptées au téléphone, titres, descriptions et plan du site. Personne ne peut garantir une place dans les résultats. Votre score de visibilité vous dit quoi améliorer.",
  },
  {
    q: "Puis-je gérer mes devis et mes factures ?",
    a: "Oui, sans limite de nombre, dans les deux formules. Vos clients acceptent les devis en ligne, un devis accepté devient une facture, et les impayés sont relancés automatiquement.",
  },
  {
    q: "Puis-je accepter des paiements par carte ?",
    a: "Oui, en reliant votre compte Stripe. L'argent arrive directement chez vous. Sitaly ne prend aucune commission, seuls les frais de Stripe s'appliquent.",
  },
  {
    q: "Est-ce adapté à mon métier ?",
    a: "Le plus simple est de le vérifier : écrivez votre métier et votre ville, et regardez le site obtenu. C'est gratuit, sans compte ni carte.",
  },
];
