/**
 * Les sections ajoutées aux pages métiers que Google place en deuxième page
 * (1er janvier 2027). Search Console montre les mêmes demandes pour chacune :
 * « création site internet <métier> », « prix », « agence web <métier> »,
 * « créer un site de <métier> ». Chaque texte répond à l'une d'elles.
 */
export interface RenfortMetier {
  /** Un site d'exemple de src/data/exemples.ts, et la phrase qui dit ce qu'il est. */
  exemple: { id: string; titre: string; texte: string };
  etapesTitre: string;
  etapes: { titre: string; texte: string }[];
  pagesTitre: string;
  pagesIntro: string;
  pages: { recherche: string; page: string; contenu: string }[];
  /** Le choix entre agence, freelance, outil à modèles et Sitaly. Liens `[ancre](/chemin/)` permis. */
  choixTitre: string;
  choixIntro: string;
  choixConseil: string;
}

/** Les mêmes prix pour tous : relevés et sourcés dans l'article sur le coût d'un site. */
export const CHOIX_COMMUNS = [
  {
    nom: "Agence web",
    prix: "5 000 € de création",
    detail:
      "Valeur médiane de 3 565 budgets réels, citée dans [Sitaly ou une agence](/comparer/agence/). L'agence écrit et règle tout, et vous passez par elle pour les changements.",
  },
  {
    nom: "Freelance",
    prix: "500 à 2 000 €",
    detail:
      "Fourchette de Codeur.com pour un site vitrine simple. L'hébergement, le domaine et la maintenance se paient souvent à part.",
  },
  {
    nom: "Outil à modèles",
    prix: "environ 17 € par mois",
    detail:
      "Le forfait Light de Wix, relevé le 30 octobre 2026 en paiement annuel. Vous écrivez les textes et vous montez les pages vous-même.",
  },
  {
    nom: "Sitaly",
    prix: "39 ou 79 € par mois",
    detail:
      "L'IA écrit le site, vous le retouchez en une phrase. Hébergement et nom de domaine compris, 14 jours d'essai, sans engagement.",
  },
];

export const RENFORTS_METIERS: Record<string, RenfortMetier> = {
  serrurier: {
    exemple: {
      id: "serrurier",
      titre: "Voyez un site de serrurier",
      texte:
        "Serrurerie Talvenec est une entreprise fictive de Quimper. L'IA a écrit les textes et monté les pages : ouvrez-le pour voir ce que lirait un client devant sa porte claquée.",
    },
    etapesTitre: "Créer un site internet de serrurier en trois étapes",
    etapes: [
      {
        titre: "Décrivez votre activité",
        texte:
          "Serrurier, votre ville, le nom de votre entreprise. Précisez si vous faites du dépannage, de la porte blindée ou les deux : l'IA ne met pas les mêmes pages en avant.",
      },
      {
        titre: "Relisez ce que l'IA a écrit",
        texte:
          "Ajoutez votre SIRET, l'adresse de l'atelier et vos prix de déplacement et d'ouverture. Corrigez une phrase en l'écrivant, comme dans un message.",
      },
      {
        titre: "Publiez et reliez votre fiche Google",
        texte:
          "Le site part en ligne avec votre nom de domaine. Collez son adresse dans votre fiche Google : le client y retrouve le même nom et le même numéro.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site de serrurier ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Chacune répond à une recherche différente.",
    pages: [
      {
        recherche: "serrurier + votre ville",
        page: "Accueil",
        contenu: "Numéro cliquable, zone couverte, adresse de l'atelier, avis et prix de base.",
      },
      {
        recherche: "ouverture de porte claquée prix",
        page: "Dépannage et tarifs",
        contenu: "Prix du déplacement, porte claquée, porte fermée à clé, majoration de nuit.",
      },
      {
        recherche: "porte blindée + votre ville",
        page: "Portes blindées et serrures",
        contenu: "Marques posées, niveaux de résistance, photos de pose, demande de devis.",
      },
      {
        recherche: "changer serrure après cambriolage",
        page: "Après une effraction",
        contenu: "Mise en sécurité, démarches auprès de l'assurance, facture détaillée.",
      },
    ],
    choixTitre: "Agence web ou site par IA : combien coûte un site de serrurier ?",
    choixIntro:
      "Les prix vont d'une quinzaine d'euros par mois à plusieurs milliers d'euros. L'écart vient surtout de la personne qui écrit le site et de celle qui le modifie ensuite.",
    choixConseil:
      "Une agence se justifie si vous gérez plusieurs ateliers ou une boutique de serrures en ligne. Pour un serrurier seul ou une petite équipe, un site que vous modifiez vous-même évite de payer chaque changement de tarif. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
  carreleur: {
    exemple: {
      id: "carreleur",
      titre: "Voyez un site de carreleur",
      texte:
        "Carrelage Morvillard est une entreprise fictive de Nancy. L'IA a écrit les textes et monté les pages : ouvrez-le pour voir comment vos poses seraient présentées.",
    },
    etapesTitre: "Créer un site internet de carreleur en trois étapes",
    etapes: [
      {
        titre: "Décrivez vos poses",
        texte:
          "Carreleur, votre ville, le nom de votre entreprise. Citez vos spécialités : douche à l'italienne, grand format, mosaïque, terrasse sur plots.",
      },
      {
        titre: "Ajoutez vos photos de chantier",
        texte:
          "Trois chantiers bien pris valent mieux que vingt photos floues. Pour chacun, une vue d'ensemble et un gros plan sur les joints ou les coupes.",
      },
      {
        titre: "Publiez et partagez l'adresse",
        texte:
          "Le site part en ligne avec votre nom de domaine. Mettez son adresse sur vos devis, votre véhicule et votre fiche Google.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site de carreleur ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Chacune part d'un projet de votre client.",
    pages: [
      {
        recherche: "carreleur + votre ville",
        page: "Accueil",
        contenu: "Vos types de pose, votre zone, trois chantiers, le bouton de devis.",
      },
      {
        recherche: "douche à l'italienne + votre ville",
        page: "Salle de bain et douche",
        contenu: "Étanchéité, pente, receveur à carreler, garantie décennale, photos.",
      },
      {
        recherche: "pose carrelage terrasse prix",
        page: "Terrasse et extérieur",
        contenu: "Pose collée ou sur plots, résistance au gel, surface, fourchette de prix.",
      },
      {
        recherche: "pose carrelage grand format",
        page: "Sols et grands formats",
        contenu: "Préparation du support, calepinage, pièces traitées, délais.",
      },
    ],
    choixTitre: "Agence, freelance ou IA : combien coûte un site de carreleur ?",
    choixIntro:
      "Le prix dépend surtout de la personne qui écrit les pages et range vos photos. Comparez aussi ce que coûte l'ajout d'un chantier six mois plus tard.",
    choixConseil:
      "Un freelance convient si vous voulez une identité dessinée pour vous et un photographe sur place. Si vous avez déjà des photos sur votre téléphone, vous pouvez commencer seul. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
  peintre: {
    exemple: {
      id: "peintre",
      titre: "Voyez un site de peintre en bâtiment",
      texte:
        "Castagné Peinture est une entreprise fictive de Toulouse. L'IA a écrit les textes et monté les pages : ouvrez-le pour voir ce que vos clients liraient.",
    },
    etapesTitre: "Créer un site internet de peintre en bâtiment en trois étapes",
    etapes: [
      {
        titre: "Décrivez vos chantiers",
        texte:
          "Peintre en bâtiment, votre ville, le nom de votre entreprise. Précisez la part d'intérieur, de façade et de décoration : l'IA classe les pages dans cet ordre.",
      },
      {
        titre: "Ajoutez vos avant-après",
        texte:
          "Prenez la pièce avant de bâcher, puis au même endroit le jour de la réception. Deux photos du même angle racontent mieux votre travail qu'un long texte.",
      },
      {
        titre: "Publiez et demandez vos premiers avis",
        texte:
          "Le site part en ligne avec votre nom de domaine. Envoyez le lien d'avis Google à vos derniers clients : leurs mots s'affichent ensuite sur le site.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site de peintre en bâtiment ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Séparez les particuliers des professionnels : ils n'attendent pas les mêmes preuves.",
    pages: [
      {
        recherche: "peintre en bâtiment + votre ville",
        page: "Accueil",
        contenu: "Vos prestations, votre zone, vos avant-après, le bouton de devis.",
      },
      {
        recherche: "peinture appartement prix m2",
        page: "Peinture intérieure",
        contenu: "Préparation des murs, nombre de couches, protection, fourchette au m².",
      },
      {
        recherche: "ravalement façade + votre ville",
        page: "Façade",
        contenu: "Nettoyage, traitement, échafaudage, déclaration en mairie, délais.",
      },
      {
        recherche: "peintre pour syndic + votre ville",
        page: "Syndics et professionnels",
        contenu: "Parties communes, chantiers occupés, attestations, interlocuteur unique.",
      },
    ],
    choixTitre: "Combien coûte un site internet de peintre en bâtiment ?",
    choixIntro:
      "Quatre solutions existent, avec des prix et un temps passé très différents. Regardez aussi comment vous ajouterez un chantier une fois le site en ligne.",
    choixConseil:
      "Une agence a du sens si vous répondez à des appels d'offres et que vous voulez une image d'entreprise sur mesure. Pour trouver des particuliers et quelques syndics, un site simple et tenu à jour suffit. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
  plombier: {
    exemple: {
      id: "plombier",
      titre: "Voyez un site de plombier",
      texte:
        "Plomberie Hervieux est une entreprise fictive d'Angers. L'IA a écrit les textes et monté les pages : ouvrez-le sur votre téléphone, comme le ferait un client avec une fuite.",
    },
    etapesTitre: "Créer un site internet de plombier en trois étapes",
    etapes: [
      {
        titre: "Décrivez votre activité",
        texte:
          "Plombier, votre ville, le nom de votre entreprise. Dites si vous faites surtout du dépannage, de la salle de bain ou du chauffage.",
      },
      {
        titre: "Relisez et complétez",
        texte:
          "Vérifiez le numéro, les communes desservies et vos horaires d'urgence. Une photo de vous ou de votre camion remplace l'image créée par l'IA.",
      },
      {
        titre: "Publiez et reliez votre fiche Google",
        texte:
          "Le site part en ligne avec votre nom de domaine. Collez son adresse dans votre fiche Google, avec le même numéro des deux côtés.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site de plombier ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Séparez l'urgence des travaux : le client pressé et celui qui compare ne lisent pas la même chose.",
    pages: [
      {
        recherche: "plombier + votre ville",
        page: "Accueil",
        contenu: "Numéro cliquable, communes desservies, délai d'arrivée, avis.",
      },
      {
        recherche: "fuite d'eau dépannage + votre ville",
        page: "Dépannage",
        contenu: "Fuites, canalisations bouchées, prix du déplacement, horaires.",
      },
      {
        recherche: "remplacement chauffe-eau prix",
        page: "Chauffe-eau et chauffage",
        contenu: "Marques posées, durée du remplacement, entretien, fourchette de prix.",
      },
      {
        recherche: "rénovation salle de bain + votre ville",
        page: "Salle de bain",
        contenu: "Photos de chantiers, étapes des travaux, demande de devis.",
      },
    ],
    choixTitre: "Agence web ou site par IA : combien coûte un site de plombier ?",
    choixIntro:
      "Les prix vont d'une quinzaine d'euros par mois à plusieurs milliers d'euros. Posez la même question partout : combien coûte l'ajout d'une commune ou d'un tarif ?",
    choixConseil:
      "Une agence se justifie pour une entreprise avec plusieurs équipes et plusieurs villes. Pour un plombier seul, un site que vous modifiez depuis le camion fait le travail. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
  couvreur: {
    exemple: {
      id: "couvreur",
      titre: "Voyez un site de couvreur",
      texte:
        "Toitures Morvan est une entreprise fictive de Laval. L'IA a écrit les textes et monté les pages : ouvrez-le pour voir ce que lirait un client avec une fuite au plafond.",
    },
    etapesTitre: "Créer un site internet de couvreur en trois étapes",
    etapes: [
      {
        titre: "Décrivez vos chantiers",
        texte:
          "Couvreur, votre ville, le nom de votre entreprise. Dites si vous faites aussi la zinguerie, la charpente, l'isolation ou la façade.",
      },
      {
        titre: "Ajoutez vos preuves",
        texte:
          "Votre assurance décennale, vos photos de toits avant et après, vos avis. Un client qui signe une réfection complète lit tout cela avant d'appeler.",
      },
      {
        titre: "Publiez et reliez votre fiche Google",
        texte:
          "Le site part en ligne avec votre nom de domaine. Collez son adresse dans votre fiche Google, avec le même numéro des deux côtés.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site de couvreur ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Séparez l'urgence des gros travaux : le client avec une fuite ne lit pas comme celui qui refait son toit.",
    pages: [
      {
        recherche: "couvreur + votre ville",
        page: "Accueil",
        contenu: "Numéro cliquable, zone couverte, décennale, photos de toits.",
      },
      {
        recherche: "fuite toiture urgence + votre ville",
        page: "Fuites et dépannage",
        contenu: "Bâchage, recherche de fuite, tuiles remplacées, délai d'intervention.",
      },
      {
        recherche: "réfection toiture prix m2",
        page: "Réfection de toiture",
        contenu: "Matériaux posés, étapes, durée, fourchette au m².",
      },
      {
        recherche: "nettoyage toiture démoussage",
        page: "Entretien et démoussage",
        contenu: "Méthode, traitement, fréquence, photos avant et après.",
      },
    ],
    choixTitre: "Agence web ou site par IA : combien coûte un site de couvreur ?",
    choixIntro:
      "Un seul chantier de toiture rembourse la plupart de ces solutions. Comparez surtout ce que vous payez encore au bout de deux ans, et qui ajoute vos photos.",
    choixConseil:
      "Une agence se justifie si vous avez plusieurs équipes et plusieurs départements. Pour une petite entreprise de couverture, un site tenu à jour avec de vraies photos fait le travail. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
  macon: {
    exemple: {
      id: "macon",
      titre: "Voyez un site de maçon",
      texte:
        "Maçonnerie Bréhier est une entreprise fictive de Fougères. L'IA a écrit les textes et monté les pages : ouvrez-le pour voir comment vos ouvrages seraient présentés.",
    },
    etapesTitre: "Créer un site internet de maçon en trois étapes",
    etapes: [
      {
        titre: "Décrivez vos ouvrages",
        texte:
          "Maçon, votre ville, le nom de votre entreprise. Citez ce que vous voulez vendre : extension, mur porteur, dalle, rénovation de murs en pierre.",
      },
      {
        titre: "Montrez un chantier du début à la fin",
        texte:
          "Fondations, élévation, finition. Trois photos du même chantier rassurent plus que dix façades terminées.",
      },
      {
        titre: "Publiez et partagez l'adresse",
        texte:
          "Le site part en ligne avec votre nom de domaine. Mettez son adresse sur vos devis, votre panneau de chantier et votre fiche Google.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site de maçon ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Chacune part d'un projet, parce que le client cherche son extension avant de chercher un maçon.",
    pages: [
      {
        recherche: "maçon + votre ville",
        page: "Accueil",
        contenu: "Vos ouvrages, votre zone, votre décennale, le bouton de devis.",
      },
      {
        recherche: "extension maison + votre ville",
        page: "Extension et gros œuvre",
        contenu: "Étapes, durée, démarches d'urbanisme, chantier en photos.",
      },
      {
        recherche: "ouverture mur porteur prix",
        page: "Mur porteur",
        contenu: "Étude de structure, étaiement, pose de la poutre, fourchette de prix.",
      },
      {
        recherche: "dalle béton terrasse prix",
        page: "Dalles et terrasses",
        contenu: "Épaisseur, ferraillage, finition, surface minimale.",
      },
    ],
    choixTitre: "Combien coûte un site internet de maçon ?",
    choixIntro:
      "Quatre solutions existent, avec des prix et un temps passé très différents. Demandez à chaque fois ce que coûte l'ajout d'un chantier.",
    choixConseil:
      "Une agence a du sens si vous visez des promoteurs et des marchés publics. Pour des particuliers à trente kilomètres autour de chez vous, un site clair avec vos photos suffit. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
  menuisier: {
    exemple: {
      id: "menuisier",
      titre: "Voyez un site de menuisier",
      texte:
        "Menuiserie Delorme est une entreprise fictive d'Annecy. L'IA a écrit les textes et monté les pages : ouvrez-le pour voir comment vos fabrications seraient présentées.",
    },
    etapesTitre: "Créer un site internet de menuisier en trois étapes",
    etapes: [
      {
        titre: "Décrivez votre atelier",
        texte:
          "Menuisier, votre ville, le nom de votre entreprise. Précisez ce qui vous distingue : fabrication sur mesure, pose de fenêtres, agencement ou escaliers.",
      },
      {
        titre: "Ajoutez vos réalisations",
        texte:
          "Un placard, un escalier, une fenêtre posée. Pour chaque photo, notez l'essence de bois et la pièce : le client s'y projette.",
      },
      {
        titre: "Publiez et partagez l'adresse",
        texte:
          "Le site part en ligne avec votre nom de domaine. Mettez son adresse sur vos devis, votre véhicule et votre fiche Google.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site de menuisier ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Séparez la pose du sur-mesure : les deux clients n'ont ni le même budget ni les mêmes questions.",
    pages: [
      {
        recherche: "menuisier + votre ville",
        page: "Accueil",
        contenu: "Atelier, zone, réalisations, demande de devis.",
      },
      {
        recherche: "pose fenêtre + votre ville",
        page: "Fenêtres et portes",
        contenu: "Bois, PVC ou alu, dépose, isolation, délais de commande.",
      },
      {
        recherche: "placard sur mesure prix",
        page: "Agencement sur mesure",
        contenu: "Prise de cotes, matériaux, plan, fourchette de prix.",
      },
      {
        recherche: "escalier bois sur mesure",
        page: "Escaliers",
        contenu: "Formes, essences, normes de sécurité, photos de pose.",
      },
    ],
    choixTitre: "Agence, freelance ou IA : combien coûte un site de menuisier ?",
    choixIntro:
      "Le prix dépend surtout de la personne qui écrit les pages et range vos photos. Comparez aussi ce que coûte l'ajout d'une réalisation six mois plus tard.",
    choixConseil:
      "Un freelance convient si vous voulez un catalogue soigné avec des photos de studio. Si vos réalisations sont déjà dans votre téléphone, vous pouvez commencer seul. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
  paysagiste: {
    exemple: {
      id: "paysagiste",
      titre: "Voyez un site de paysagiste",
      texte:
        "Jardins de Lescar est une entreprise fictive de Pau. L'IA a écrit les textes et monté les pages : ouvrez-le pour voir comment vos jardins seraient présentés.",
    },
    etapesTitre: "Créer un site internet de paysagiste en trois étapes",
    etapes: [
      {
        titre: "Décrivez votre travail",
        texte:
          "Paysagiste, votre ville, le nom de votre entreprise. Indiquez la part de création et la part d'entretien : l'IA donne la première place à ce que vous voulez vendre.",
      },
      {
        titre: "Ajoutez vos jardins",
        texte:
          "Photographiez le terrain avant les travaux, puis le jardin une saison plus tard. Le client voit ce que le temps apporte.",
      },
      {
        titre: "Publiez avant le printemps",
        texte:
          "Le site part en ligne avec votre nom de domaine. Google met des semaines à placer une page : mieux vaut publier en hiver qu'en avril.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site de paysagiste ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Séparez la création, qui se vend en photos, de l'entretien, qui se vend en régularité.",
    pages: [
      {
        recherche: "paysagiste + votre ville",
        page: "Accueil",
        contenu: "Vos prestations, votre zone, trois jardins, la demande de visite.",
      },
      {
        recherche: "aménagement jardin prix",
        page: "Création de jardin",
        contenu: "Plan, plantations, terrasse, étapes, fourchettes de budget.",
      },
      {
        recherche: "entretien jardin crédit d'impôt",
        page: "Entretien",
        contenu: "Fréquence, tâches comprises, conditions du crédit d'impôt, tarif.",
      },
      {
        recherche: "élagage + votre ville",
        page: "Taille et élagage",
        contenu: "Périodes de taille, sécurité, évacuation des déchets verts.",
      },
    ],
    choixTitre: "Combien coûte un site internet de paysagiste ?",
    choixIntro:
      "Quatre solutions existent, avec des prix et un temps passé très différents. Regardez aussi comment vous changerez la page d'accueil d'une saison à l'autre.",
    choixConseil:
      "Une agence a du sens si vous concevez des jardins haut de gamme et que l'image compte autant que le devis. Pour vivre de la création et de l'entretien près de chez vous, un site simple et à jour suffit. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
  chauffagiste: {
    exemple: {
      id: "chauffagiste",
      titre: "Voyez un site de chauffagiste",
      texte:
        "Chauffage Brévenne est une entreprise fictive de Chambéry. L'IA a écrit les textes et monté les pages : ouvrez-le pour voir ce que lirait un client sans chauffage.",
    },
    etapesTitre: "Créer un site internet de chauffagiste en trois étapes",
    etapes: [
      {
        titre: "Décrivez votre activité",
        texte:
          "Chauffagiste, votre ville, le nom de votre entreprise. Citez vos énergies : gaz, fioul, granulés, pompe à chaleur.",
      },
      {
        titre: "Relisez et complétez",
        texte:
          "Ajoutez vos marques, vos qualifications et le prix d'un entretien annuel. Le client compare ces trois points avant d'appeler.",
      },
      {
        titre: "Publiez avant la saison de chauffe",
        texte:
          "Le site part en ligne avec votre nom de domaine. Google met des semaines à placer une page : publiez-la avant les premiers froids.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site de chauffagiste ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Séparez la panne, le contrat annuel et l'installation : ce sont trois clients différents.",
    pages: [
      {
        recherche: "chauffagiste + votre ville",
        page: "Accueil",
        contenu: "Numéro cliquable, communes, énergies, marques, avis.",
      },
      {
        recherche: "dépannage chaudière + votre ville",
        page: "Dépannage",
        contenu: "Pannes courantes, délai, prix du déplacement, horaires.",
      },
      {
        recherche: "entretien chaudière prix",
        page: "Contrat d'entretien",
        contenu: "Ce que comprend la visite, tarif annuel, attestation remise.",
      },
      {
        recherche: "installation pompe à chaleur + votre ville",
        page: "Pompe à chaleur",
        contenu: "Étude du logement, aides, qualification, étapes de la pose.",
      },
    ],
    choixTitre: "Agence web ou site par IA : combien coûte un site de chauffagiste ?",
    choixIntro:
      "Les prix vont d'une quinzaine d'euros par mois à plusieurs milliers d'euros. Posez la même question partout : combien coûte le changement d'un tarif d'entretien ?",
    choixConseil:
      "Une agence se justifie pour une entreprise avec plusieurs techniciens et un service de contrats. Pour un chauffagiste seul, un site que vous modifiez vous-même suffit. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
  electricien: {
    exemple: {
      id: "electricien",
      titre: "Voyez un site d'électricien",
      texte:
        "Kerdal Électricité est une entreprise fictive de Lorient. L'IA a écrit les textes et monté les pages : ouvrez-le pour voir ce que lirait un client avant de vous confier son tableau.",
    },
    etapesTitre: "Créer un site internet d'électricien en trois étapes",
    etapes: [
      {
        titre: "Décrivez votre activité",
        texte:
          "Électricien, votre ville, le nom de votre entreprise. Dites si vous faites du dépannage, de la rénovation ou des bornes de recharge.",
      },
      {
        titre: "Ajoutez vos qualifications",
        texte:
          "Qualifelec, IRVE, RGE, assurance : n'écrivez que celles que vous avez. Le client les vérifie avant de confier son installation.",
      },
      {
        titre: "Publiez et reliez votre fiche Google",
        texte:
          "Le site part en ligne avec votre nom de domaine. Collez son adresse dans votre fiche Google, avec le même nom et le même numéro.",
      },
    ],
    pagesTitre: "Quelles pages mettre sur un site d'électricien ?",
    pagesIntro:
      "Quatre pages suffisent pour démarrer, et la formule Essentiel en comprend quatre. Chacune répond à une recherche différente, de la panne à la borne de recharge.",
    pages: [
      {
        recherche: "électricien + votre ville",
        page: "Accueil",
        contenu: "Numéro cliquable, zone couverte, qualifications, avis.",
      },
      {
        recherche: "dépannage électrique + votre ville",
        page: "Dépannage",
        contenu: "Pannes traitées, délai, prix du déplacement, horaires.",
      },
      {
        recherche: "mise aux normes tableau électrique prix",
        page: "Tableau et rénovation",
        contenu: "Diagnostic, norme suivie, durée des travaux, fourchette de prix.",
      },
      {
        recherche: "installation borne de recharge + votre ville",
        page: "Borne de recharge",
        contenu: "Qualification IRVE, puissance, aides, étapes de la pose.",
      },
    ],
    choixTitre: "Agence web ou site par IA : combien coûte un site d'électricien ?",
    choixIntro:
      "Les prix vont d'une quinzaine d'euros par mois à plusieurs milliers d'euros. L'écart vient surtout de la personne qui écrit le site et de celle qui le modifie ensuite.",
    choixConseil:
      "Une agence se justifie si vous répondez à des appels d'offres du tertiaire. Pour un électricien qui travaille chez des particuliers, un site que vous modifiez vous-même suffit. Le détail des postes est dans [le prix d'un site d'artisan](/blog/combien-coute-site-internet-artisan/).",
  },
};
