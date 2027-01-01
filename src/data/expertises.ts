import { euros } from "@/lib/config";
import { CREATEUR_IA as IA, ESSAI, offre } from "@/data/offres";
import { Bot, Globe, Megaphone } from "lucide-react";

/**
 * Source unique des pages d'expertise.
 *
 * Le menu de l'en-tête, les pages elles-mêmes, le maillage interne et le
 * sitemap dérivent tous de ce fichier : ajouter une expertise, c'est ajouter
 * une entrée ici et un fichier de route de dix lignes.
 *
 * Trois familles, une page par entrée. Le découpage suit la demande du client :
 * un visiteur qui cherche « site e-commerce » ou « référencement local » doit
 * tomber sur une page qui ne parle que de ça, et Google avec lui. Une page
 * unique qui traite les seize sujets ne se classe sur aucun.
 *
 * Chaque page porte son propre texte. C'est la condition pour qu'elles ne
 * soient pas traitées comme des gabarits dupliqués : même structure, contenus
 * distincts.
 */

export type FamilleId = "site" | "acquisition";

/**
 * La couleur de chaque famille. Source unique : le menu, l'accueil, le pied de
 * page, les pages d'expertise et les rubriques du blog s'y rattachent, de sorte
 * qu'une teinte veuille dire la même chose partout sur le site.
 *
 * L'attribution vient du client : la présence en bleu, l'acquisition en rouge
 * #aa1212, l'automatisation en violet. Elle ne suit donc pas l'ordre du dégradé de
 * marque, et c'est voulu : ce qui compte est qu'un lecteur associe une teinte
 * à un métier, pas que les trois se suivent.
 *
 * Trois jetons par famille, parce qu'une teinte ne tient pas les trois rôles.
 * `couleur` sert au trait et aux aplats. `encre` sert au texte sur papier : le
 * violet du trait y tombe à 2,54:1, quand les jetons `-ink`, tous à une clarté
 * de 0,47, tiennent au-delà de 7:1. `surEncre` sert au texte sur le fond sombre
 * du pied de page, où les jetons `-ink` passeraient sous 2:1.
 */
export const COULEURS_FAMILLE: Record<
  FamilleId,
  { couleur: string; encre: string; surEncre: string }
> = {
  site: { couleur: "var(--blue)", encre: "var(--blue-ink)", surEncre: "var(--blue-on-ink)" },
  acquisition: {
    couleur: "var(--red-acquisition)",
    encre: "var(--red-acquisition)",
    surEncre: "var(--red-on-ink)",
  },
};

export interface Famille {
  id: FamilleId;
  titre: string;
  /** Une ligne, affichée en tête de colonne dans le menu et sur l'accueil. */
  resume: string;
  icone: React.ComponentType<{ className?: string }>;
}

/* L'ordre est celui de l'offre depuis le 18 octobre 2026 : le site internet
   revient en tête (c'est le service qui fait tourner Sitaly), l'acquisition
   ensuite, les agents IA en complément. Menu, menu mobile, accueil et pied de
   page le suivent tous. */
export const FAMILLES: Famille[] = [
  {
    id: "site",
    titre: "Site internet",
    resume: "Le site, sa mise en ligne et son entretien.",
    icone: Globe,
  },
  {
    id: "acquisition",
    titre: "Acquisition",
    resume: "Être trouvé sur Google.",
    icone: Megaphone,
  },
];

export interface Expertise {
  /** Segment d'URL, sans slash. Sert aussi de clé. */
  slug: string;
  famille: FamilleId;
  /** Libellé court, dans le menu et le maillage. */
  label: string;
  /**
   * Le service en groupe nominal, déterminant compris : il nomme les
   * intertitres de la page (« Ce que comprend un site vitrine »), pour que
   * seize pages du même gabarit ne portent pas les mêmes H2.
   */
  nomService: string;
  /** Une ligne sous le libellé dans le menu. */
  menuDesc: string;
  /** Page déjà écrite ailleurs : aucune route n'est générée pour elle. */
  externe?: "route" | "statique";

  titre: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** Les trois repères sous le titre. */
  reperes: [string, string, string];
  /**
   * Le premier pas de la page, quand il n'est ni le questionnaire ni le
   * diagnostic : l'inscription libre-service dans l'application. Seul le
   * libellé est ici, la destination vient de `lienCreation()`, source unique
   * de l'entrée de l'app pour tout le site. `secondaire` garde une sortie
   * pour qui préfère un site géré par Sitaly.
   */
  appel?: {
    principal: string;
    secondaire?: { libelle: string; to: string };
    /** Le titre de l'appel final, en deux morceaux : le second est accentué. */
    titre: [string, string];
    phrase: string;
  };
  comprend: { t: string; d: string }[];
  quand: { t: string; d: string }[];
  faq: { q: string; a: string }[];
  /** Articles du blog proposés sous les questions (slugs), s'il y en a. */
  aLire?: string[];
  /**
   * Le déroulé, du diagnostic à la mise en service. Affiché dans le bloc
   * « Ce que comprend » : un complément, pas un cinquième bloc.
   */
  etapes?: { t: string; d: string }[];
  /** Des exemples par secteur, affichés dans le bloc « Pour qui ». */
  exemples?: { secteur: string; d: string }[];
}

/** Chemin de la page, slash final compris. */
export function cheminExpertise(e: Pick<Expertise, "slug">): string {
  return `/${e.slug}/`;
}

/* ---------------------------------------------------------------------------
   Famille 1 — Site internet
   --------------------------------------------------------------------------- */

const SITE: Expertise[] = [
  {
    slug: "creation-site-internet",
    famille: "site",
    label: "Création de site internet",
    nomService: "un site créé avec l'IA",
    menuDesc: "Votre site écrit par l'IA, aperçu gratuit avant de payer.",
    titre: "Créer son site internet avec l'IA en une minute | Sitaly",
    description:
      "Décrivez votre activité en une phrase : l'IA écrit votre site en une minute environ. Aperçu gratuit, sans compte ni carte, puis en ligne dès Essentiel.",
    eyebrow: "Sitaly App",
    h1: "Créez votre site internet avec l'IA, et voyez-le avant de payer",
    intro:
      "Vous décrivez votre activité en une phrase. L'IA écrit les textes, choisit la mise en page et crée une première photo, en une minute environ. Vous voyez votre site entier gratuitement, sans compte ni carte. Pour le mettre en ligne, choisissez Essentiel ou Pro : Essentiel coûte 39 € par mois après 14 jours d'essai gratuit.",
    reperes: [
      "Aperçu gratuit, sans compte ni carte",
      "Écrit en une minute environ",
      "14 jours d'essai gratuit",
    ],
    appel: {
      principal: "Voir mon site gratuitement",
      secondaire: { libelle: "Site géré par Sitaly", to: "/offres/presence/" },
      titre: ["Votre site, ", "en une phrase"],
      phrase:
        "Décrivez votre activité et voyez ce que l'IA a écrit, sans compte ni carte. Publiez avec Essentiel ou Pro.",
    },
    comprend: [
      {
        t: "Le site écrit à partir d'une phrase",
        d: "« Fleuriste à Nantes, bouquets de mariage et livraison » suffit à lancer la création. L'IA écrit les pages, choisit la mise en page et crée une première photo. La création elle-même ne consomme aucun crédit.",
      },
      {
        t: "Les retouches, écrites comme à une personne",
        d: "« Ajoute mes horaires », « ton plus chaleureux », « une section tarifs ». Pour corriger un mot, double-cliquez dessus. Une retouche de section coûte 1 crédit, une demande sur tout le site 2, une photo créée par l'IA 5.",
      },
      {
        t: "L'adresse, l'hébergement et le certificat",
        d: "Avec Essentiel et Pro, le site est publié sur votre-nom.sitaly.fr, hébergement et HTTPS compris, et Sitaly vous offre un nom en .fr ou en .com, enregistré à votre nom et branché sur le site en quelques heures.",
      },
      {
        t: "Les devis et les factures",
        d: "Devis acceptés en ligne, factures payées par carte sans commission Sitaly. Essentiel et Pro les laissent illimités et relancent les impayés.",
      },
      {
        t: "Les rendez-vous et les avis Google",
        d: "Compris en Essentiel et Pro : page de réservation, confirmation et rappel par e-mail, fiche Google connectée et réponse préparée pour chaque avis.",
      },
    ],
    etapes: [
      {
        t: "Décrivez votre activité",
        d: "Une phrase : votre métier, votre ville, ce qui vous distingue.",
      },
      {
        t: "Relisez chaque texte",
        d: "Une IA peut se tromper. Corrigez les prix, les horaires et tout ce qui doit être exact.",
      },
      {
        t: "Publiez en un clic",
        d: "Choisissez Essentiel ou Pro : le site part en ligne sur votre-nom.sitaly.fr, avec votre nom de domaine offert.",
      },
      {
        t: "Branchez votre fiche Google",
        d: "Reliez votre fiche à l'adresse du site : elle amène souvent les premiers appels.",
      },
    ],
    quand: [
      {
        t: "Vous n'avez rien en ligne",
        d: "Vos clients vérifient qui vous êtes avant d'appeler. Sans site, la vérification s'arrête sur un concurrent.",
      },
      {
        t: "Vous voulez garder la main",
        d: "Vos horaires, vos prix et vos photos changent le jour où vous le décidez. Rien à demander à personne, rien à attendre.",
      },
      {
        t: "Vous préférez qu'on s'en occupe",
        /* Les deux montants sont lus dans `offres.ts` et non retapés. Le `!`
           dit au type ce que la donnée dit déjà : `mensuel` est optionnel sur
           l'interface `Offre` (une prestation peut se chiffrer sur devis),
           mais Présence porte bien un prix mensuel (`offres.ts:78`). Un repli
           `?? 0` afficherait « 0 € » le jour où il disparaîtrait. */
        d: `Alors l'application n'est pas pour vous. Sitaly crée et tient le site à votre place avec l'offre Présence, à ${euros(offre("presence").mensuel!)} par mois et ${euros(offre("presence").depart)} de mise en service.`,
      },
    ],
    faq: [
      {
        q: "Peut-on créer son site internet gratuitement avec Sitaly ?",
        a: `En partie. L'aperçu est gratuit : l'IA écrit votre site entier et vous le voyez sans compte ni carte, puis vous le retouchez dans l'éditeur. Le mettre en ligne demande ${IA.essentiel.nom}, à ${euros(IA.essentiel.mensuel)} par mois, ou ${IA.pro.nom}, à ${euros(IA.pro.mensuel)} par mois, après ${ESSAI.jours} jours d'essai gratuit.`,
      },
      {
        q: "Combien de temps faut-il pour créer le site ?",
        a: "Environ une minute pour la création. Vous le relisez, vous changez ce que vous voulez, puis vous le publiez en un clic avec Essentiel ou Pro. Le temps qui suit dépend de ce que vous voulez corriger, pas de nous.",
      },
      {
        q: "L'IA peut-elle écrire des choses fausses sur mon activité ?",
        a: "Une IA peut se tromper : relisez avant de publier. Ses consignes lui interdisent d'inventer des avis, des chiffres, des certifications ou des années d'expérience, et elle n'écrit des prix que si vous les donnez.",
      },
      {
        q: "Je préfère qu'on s'occupe de tout : c'est possible ?",
        a: `Oui. L'offre Présence comprend cinq pages écrites pour vous, l'hébergement et votre fiche Google tenue par Sitaly, à ${euros(offre("presence").mensuel!)} par mois et ${euros(offre("presence").depart)} de mise en service. Sa page en donne le détail.`,
      },
    ],
    aLire: ["creer-site-internet-gratuit", "creer-site-internet-sans-coder", "prix-site-internet"],
  },
];

/* ---------------------------------------------------------------------------
   Assemblage
   --------------------------------------------------------------------------- */

/** Les expertises qui ont leur page générée depuis ce fichier. */
export const EXPERTISES: Expertise[] = SITE;

export function expertise(slug: string): Expertise {
  const e = EXPERTISES.find((x) => x.slug === slug);
  if (!e) throw new Error(`Expertise inconnue : ${slug}`);
  return e;
}

/**
 * Une entrée de menu. Les pages écrites avant ce fichier (Google Ads, ChatGPT
 * Ads, Agents IA) y figurent au même titre que les autres : le visiteur n'a
 * pas à savoir laquelle est générée et laquelle ne l'est pas.
 *
 * `href` plutôt que `to` désigne une page servie hors du routeur, depuis
 * `public/` : un `Link` la ferait chercher au routeur, qui ne la connaît pas.
 */
export interface EntreeMenu {
  label: string;
  desc: string;
  /** Le prix affiché à côté du libellé, pour les offres de la grille. */
  prix?: string;
  /** Le pictogramme de l'entrée, dans les menus de l'en-tête. */
  icone?: React.ComponentType<{ className?: string }>;
  to?: string;
  /** Ancre sur la page `to`, sans « # » : une carte de /tarifs/. */
  hash?: string;
  href?: string;
  /** Pas encore de page : l'entrée s'affiche avec « Bientôt », sans lien. */
  bientot?: boolean;
}
