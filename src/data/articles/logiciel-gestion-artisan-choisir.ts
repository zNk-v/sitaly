import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « logiciel-gestion-artisan-choisir ». Ses métadonnées vivent dans
    src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "Vous tapez « logiciel de gestion artisan » et vous tombez sur des dizaines d'outils qui promettent tous de « tout gérer ». Sous ce mot, les éditeurs rangent des choses très différentes : la facturation, la comptabilité, le planning de chantier, le suivi des clients, parfois le site internet. Avant de comparer des marques, décidez ce que vous attendez de l'outil. Ce guide vous aide à faire ce tri, puis à choisir sans payer pour des fonctions que vous n'ouvrirez jamais.",
  },

  { type: "h2", text: "Quel logiciel de gestion choisir quand on est artisan ?" },
  {
    type: "p",
    text: "Choisissez d'après votre point faible du moment. Si vos devis partent en retard et vos factures sont payées tard, prenez un outil de devis et facturation conforme et utilisable sur téléphone. Si votre planning se vide, il vous faut d'abord de quoi être trouvé et suivre vos demandes. Un outil qui couvre les deux évite de multiplier les abonnements.",
  },

  { type: "h2", text: "Deux familles d'outils à ne pas confondre" },
  { type: "h3", text: "1. La gestion administrative" },
  {
    type: "p",
    text: "Devis, factures, encaissements, parfois comptabilité et suivi de chantier. Ces outils pilotent l'argent qui entre et vos obligations légales. Pour un artisan qui facture chaque semaine, ils deviennent vite indispensables, en particulier avec la réforme de la facture électronique : la DGFiP indique sur [sa page consacrée à la réforme](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique) que toutes les entreprises doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026, et que les PME et micro-entreprises devront les émettre à partir du 1er septembre 2027.",
  },
  { type: "h3", text: "2. La gestion commerciale" },
  {
    type: "p",
    text: "Être trouvé sur Google, recevoir des demandes, suivre chaque contact, obtenir des avis, laisser les clients réserver un créneau. Cette partie décide du remplissage de votre planning, et c'est souvent celle qu'aucun outil ne couvre chez un artisan. Elle ne demande ni comptable ni compétence technique, mais elle demande de la régularité.",
  },
  {
    type: "table",
    caption: "Ce que couvre chaque famille d'outils",
    headers: ["", "Gestion administrative", "Gestion commerciale"],
    rows: [
      ["À quoi ça sert", "Chiffrer, facturer, encaisser, déclarer", "Être trouvé, suivre les demandes, fidéliser"],
      ["Ce que ça règle", "Les retards de paiement, la conformité", "Le carnet de commandes"],
      ["Signe que ça vous manque", "Factures envoyées en retard, impayés oubliés", "Planning irrégulier, demandes perdues, peu d'avis"],
      ["Ce que ça ne fait pas", "Vous amener une demande", "Tenir votre comptabilité"],
    ],
  },

  { type: "h2", text: "Ce que l'outil doit vous faire gagner" },
  {
    type: "p",
    text: "Listez vos tâches de la semaine qui vous coûtent le plus de temps ou d'argent. Un bon outil de gestion doit en supprimer au moins deux. Pour la plupart des artisans, la liste ressemble à ceci :",
  },
  {
    type: "ul",
    items: [
      "Faire le devis le soir, au lieu de l'envoyer depuis chez le client.",
      "Recopier un devis accepté pour en faire une facture.",
      "Relancer un client qui n'a pas payé, et y penser au bon moment.",
      "Retrouver le numéro de la personne qui a appelé il y a trois semaines.",
      "Demander un avis Google à la fin d'un chantier, puis oublier de le faire.",
      "Répondre au téléphone pour caler un rendez-vous pendant que vous travaillez.",
    ],
  },

  { type: "h2", text: "Les critères pour bien choisir" },
  { type: "h3", text: "La simplicité" },
  {
    type: "p",
    text: "Si l'outil demande une formation de plusieurs jours, il finira abandonné. Visez une prise en main en une soirée, avec des mots que vous employez déjà : client, devis, facture, rendez-vous.",
  },
  { type: "h3", text: "Le téléphone avant l'ordinateur" },
  {
    type: "p",
    text: "Votre bureau, c'est souvent la camionnette. Testez chaque action importante depuis votre téléphone : créer un client, envoyer un devis, voir qui n'a pas payé.",
  },
  { type: "h3", text: "La conformité des documents" },
  {
    type: "p",
    text: "Numérotation continue, facture figée après envoi, avoir pour corriger, mentions obligatoires. La fiche de Service Public Entreprendre sur [les mentions obligatoires d'une facture](https://entreprendre.service-public.gouv.fr/vosdroits/F31808) vous donne la liste à vérifier. Demandez aussi à l'éditeur comment il compte vous faire émettre des factures électroniques en septembre 2027.",
  },
  { type: "h3", text: "Un prix affiché et sans engagement" },
  {
    type: "p",
    text: "Un tarif mensuel public, résiliable quand vous voulez, vous laisse libre de changer. Fuyez les prix communiqués seulement après un rendez-vous commercial, et les contrats d'un an signés avant d'avoir testé l'outil sur un vrai chantier.",
  },
  { type: "h3", text: "La sortie de vos données" },
  {
    type: "p",
    text: "Avant de vous engager, vérifiez que vous pouvez exporter vos clients, vos devis et vos factures. Un outil dont on ne peut pas sortir vous coûte cher le jour où il ne vous convient plus.",
  },

  { type: "h2", text: "Un artisan seul a-t-il besoin d'un logiciel de gestion ?" },
  {
    type: "p",
    text: "Oui, dès que vous facturez régulièrement. Seul, personne ne relance à votre place, personne ne vérifie vos numéros de facture et personne ne rappelle le client oublié. Un outil simple remplace ce secrétariat absent. Un carnet et un tableur tiennent quelques mois, puis les oublis commencent à coûter des chantiers et des paiements.",
  },
  {
    type: "p",
    text: "Le tableur fait illusion un temps. Il ne vous préviendra jamais qu'une facture est échue, il n'enverra pas la demande d'avis et il ne sera pas prêt pour la facture électronique. Le passage à un vrai outil correspond au moment où vous arrêtez de gérer de mémoire.",
  },

  { type: "h2", text: "Une seule application ou plusieurs outils ?" },
  {
    type: "p",
    text: "Deux options s'offrent à vous. La première consiste à empiler des outils spécialisés : un logiciel de facturation, un agenda en ligne, un créateur de site, un outil d'avis. Chacun fait bien son travail, mais vous payez quatre abonnements et vous recopiez les mêmes informations à quatre endroits. La seconde consiste à prendre une application qui regroupe l'essentiel, au prix de fonctions moins poussées sur chaque point.",
  },
  {
    type: "p",
    text: "Le critère de décision tient à la complexité de vos chantiers. Un couvreur ou un maçon qui chiffre des métrés, gère des équipes et facture par situations de travaux a besoin d'un logiciel métier du bâtiment. Un plombier dépanneur, une coiffeuse, un paysagiste ou un photographe gagnent plus de temps avec une application unique.",
  },

  { type: "h2", text: "Où se place Sitaly" },
  {
    type: "p",
    text: "Sitaly est une application française pensée pour les artisans, indépendants, commerçants et TPE. Elle couvre la gestion commerciale et une partie de la gestion administrative :",
  },
  {
    type: "ul",
    items: [
      "Un site professionnel écrit par l'IA à partir d'une phrase, publié en une minute environ, que vous modifiez en écrivant ce que vous voulez changer.",
      "Une liste de clients avec un statut pour chacun (nouveau, contacté, devis envoyé, client, perdu) et l'origine de la fiche : formulaire du site, rendez-vous en ligne ou saisie à la main.",
      "Des [devis et factures](/produits/devis-et-factures/) conformes, acceptés en ligne, avec acompte par carte et relance des impayés à J+1, J+8 et J+15 en Essentiel et Pro.",
      "La prise de rendez-vous en ligne depuis votre site, en Essentiel et Pro.",
      "Les avis Google : réponse préparée par l'IA et publiée d'un clic, demande d'avis le lendemain d'une facture payée, QR code à imprimer.",
    ],
  },
  {
    type: "p",
    text: "Ce que Sitaly ne fait pas : la comptabilité, la bibliothèque d'ouvrages, les métrés et le planning d'équipe. Si ces fonctions vous sont indispensables, gardez un logiciel métier pour le chiffrage et regardez si le reste de Sitaly vous sert. La page [comment choisir un logiciel de devis et factures](/logiciel-devis-factures-artisan/) compare les approches et les prix.",
  },
  {
    type: "p",
    text: "L'aperçu de votre site est gratuit, sans compte ni carte. Essentiel coûte 39 € par mois après 14 jours d'essai gratuit (ou 398 € par an), et Pro 79 € par mois (ou 806 € par an), sans engagement au mois. Avec Essentiel et Pro, un nom de domaine en .fr ou .com est compris, enregistré à votre nom. Le détail figure sur la page [tarifs](/tarifs/).",
  },

  { type: "h2", text: "Comment démarrer sans y passer vos soirées" },
  {
    type: "ul",
    items: [
      "Notez vos trois tâches les plus pénibles de la semaine, celles que l'outil doit supprimer.",
      "Testez deux outils au plus, sur un vrai devis et un vrai client, depuis votre téléphone.",
      "Importez ou saisissez vos clients en cours d'abord, pas tout votre historique.",
      "Gardez l'outil que vous avez rouvert spontanément le troisième jour.",
    ],
  },

  {
    type: "quote",
    text: "Le bon logiciel de gestion est celui que vous ouvrez sans vous forcer, entre deux chantiers.",
  },

  {
    type: "faq",
    items: [
      {
        q: "C'est quoi un logiciel de gestion pour artisan ?",
        a: "Un outil qui centralise une partie de votre activité. Certains gèrent l'administratif (devis, factures, comptabilité, chantiers), d'autres le commercial (site, suivi des demandes, avis Google, rendez-vous). Les deux sont utiles mais ne règlent pas le même problème : identifiez le vôtre avant de choisir.",
      },
      {
        q: "Existe-t-il un logiciel de gestion gratuit pour artisan ?",
        a: "Oui, plusieurs outils ont une formule gratuite. Chez Sitaly, seul l'aperçu du site est gratuit, sans compte ni carte : la mise en ligne, la liste de clients, les devis, les factures, la prise de rendez-vous et la fiche Google connectée vont avec Essentiel ou Pro, dès 39 € par mois, après 14 jours d'essai gratuit.",
      },
      {
        q: "Mon logiciel doit-il gérer la facture électronique ?",
        a: "Oui. Selon la DGFiP, toutes les entreprises doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026, et les PME et micro-entreprises devront les émettre à partir du 1er septembre 2027. Demandez à votre éditeur, par écrit, comment il vous y prépare.",
      },
      {
        q: "Faut-il un logiciel métier du bâtiment ?",
        a: "Si vous chiffrez des chantiers lourds au mètre carré, avec bibliothèque d'ouvrages et situations de travaux, oui. Si vos devis tiennent en quelques lignes, une application plus simple vous fera gagner plus de temps, en particulier si elle couvre aussi votre site et vos avis.",
      },
      {
        q: "Faut-il être à l'aise avec l'informatique ?",
        a: "Non, à condition de choisir un outil simple. Testez-le depuis votre téléphone : si vous créez un client et envoyez un devis sans aide en dix minutes, il vous convient.",
      },
    ],
  },
];
