import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « google-ads-vs-seo-artisan ». Ses métadonnées vivent dans
    src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "Tôt ou tard, tout artisan se pose la question : payer Google pour apparaître en haut des résultats, ou travailler son site pour y monter sans payer le clic ? Les deux chemins mènent au même écran, la page de résultats où votre futur client choisit qui appeler. Ils ne coûtent pas la même chose, ne vont pas à la même vitesse et ne laissent pas la même chose derrière eux. Cet article compare les deux avec ce que Google dit lui-même, puis vous propose un ordre de marche selon votre situation.",
  },
  { type: "h2", text: "SEO ou Google Ads : que choisir quand on est artisan ?" },
  {
    type: "p",
    text: "Si vous avez besoin d'appels ce mois-ci et un budget à risquer, Google Ads répond plus vite. Si vous voulez des appels qui continuent sans payer chaque visite, le référencement naturel construit ce socle. La plupart des artisans commencent par la fiche Google, les avis et un site clair, puis ajoutent des annonces quand un besoin précis l'exige.",
  },
  { type: "h2", text: "Deux mécanismes différents" },
  {
    type: "p",
    text: "Le référencement naturel, ou SEO, consiste à rendre votre site et votre fiche Google assez clairs et pertinents pour que Google les montre dans ses résultats gratuits. Personne ne peut l'acheter : Google écrit qu'il [n'accepte jamais de paiement](https://support.google.com/websearch/answer/7585859?hl=fr) pour améliorer la position d'un contenu dans ses résultats, et sa fiche d'aide sur le classement local répète qu'aucun paiement ne permet d'obtenir une meilleure place.",
  },
  {
    type: "p",
    text: "Google Ads, ou SEA, vend des emplacements signalés comme des annonces. Vous fixez des mots clés, une zone et un budget, et vous payez [chaque clic](https://support.google.com/google-ads/answer/116495?hl=fr). La visibilité arrive vite et s'arrête avec le budget.",
  },
  {
    type: "table",
    caption: "Ce qui distingue les deux approches pour un artisan local",
    headers: ["Critère", "Référencement naturel (SEO)", "Google Ads (SEA)"],
    rows: [
      ["Ce que vous payez", "Votre temps, votre site, éventuellement un outil", "Chaque clic, plus les frais et la TVA applicables"],
      ["Délai avant les premiers effets", "De quelques heures à plusieurs mois, selon Google", "Dès la validation des annonces"],
      ["Si vous arrêtez", "Les pages restent en ligne et continuent d'être trouvées", "Les annonces disparaissent"],
      ["Contrôle du ciblage", "Indirect : vous choisissez les sujets de vos pages", "Direct : mots clés, zone, horaires"],
      ["Ce qui reste après un an", "Un site, des pages, des avis, une fiche à jour", "Des données sur les recherches qui convertissent"],
    ],
  },
  { type: "h2", text: "Combien de temps faut-il pour que le référencement naturel fonctionne ?" },
  {
    type: "p",
    text: "Personne ne peut vous donner une date. Le guide de démarrage SEO de Google indique que certains changements prennent effet en quelques heures et d'autres en plusieurs mois. La concurrence de votre ville, l'ancienneté de votre site et le nombre de vos avis pèsent sur ce délai. Méfiez-vous de quiconque vous promet la première place.",
  },
  {
    type: "p",
    text: "La phrase vient du [guide de démarrage SEO de Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr). Elle a une conséquence pratique : si votre trésorerie ne peut pas attendre, le référencement naturel ne suffira pas seul à remplir le planning des prochaines semaines.",
  },
  { type: "h2", text: "La fiche Google, terrain commun aux deux" },
  {
    type: "p",
    text: "Pour les recherches du type « électricien près de chez moi », Google affiche une carte et quelques fiches d'établissement avant les sites. Sa fiche d'aide [Améliorer votre classement local](https://support.google.com/business/answer/7091?hl=fr) cite trois critères : la pertinence de la fiche par rapport à la recherche, la distance, et la notoriété de l'établissement. Elle précise que le nombre d'avis et les notes positives comptent dans cette notoriété.",
  },
  {
    type: "p",
    text: "Créer et tenir sa fiche ne coûte rien. Pour savoir où vous en êtes, notre [audit de fiche Google](/outils/audit-fiche-google/) gratuit relève ce qui manque. Pour les avis, la rubrique [Avis Google](/produits/avis-google/) de Sitaly prépare une réponse à chaque avis, que vous publiez d'un clic, et envoie une demande d'avis à vos clients après une facture payée. Google interdit de [solliciter des avis de façon sélective](https://support.google.com/contributionpolicy/answer/7400114?hl=fr) : Sitaly envoie la même demande à chaque client, sans contrepartie.",
  },
  { type: "h2", text: "Quand le référencement naturel passe en premier" },
  {
    type: "ul",
    items: [
      "Votre planning est rempli par le bouche-à-oreille et vous voulez préparer la suite sans dépense mensuelle.",
      "Votre budget ne permet pas de payer des clics chaque mois.",
      "Vous travaillez dans une zone où peu de concurrents ont un site à jour.",
      "Vos clients posent des questions avant d'acheter (prix d'une toiture, délai d'une rénovation) et vous pouvez y répondre dans des articles.",
    ],
  },
  { type: "h2", text: "Quand Google Ads passe en premier" },
  {
    type: "ul",
    items: [
      "Vous venez de vous installer et votre site n'apparaît pas encore dans les résultats naturels.",
      "Vous devez remplir un creux de planning dans les semaines qui viennent.",
      "Vous testez une prestation nouvelle avant d'écrire des pages dessus.",
      "Votre métier connaît un pic saisonnier et vous voulez être visible au bon moment.",
    ],
  },
  {
    type: "p",
    text: "Dans ces cas, notre guide [Google Ads pour artisan : quand l'utiliser](/blog/google-ads-artisan-quand-utiliser/) détaille les réglages qui évitent de vider le budget : zone resserrée, exclusions, horaires, suivi des appels.",
  },
  { type: "h2", text: "Ce que le site apporte aux deux" },
  {
    type: "p",
    text: "Le visiteur arrive sur votre site par une annonce ou par un résultat gratuit : dans les deux cas, la page décide s'il appelle. Google compte d'ailleurs la qualité de la page de destination parmi les critères du [classement de l'annonce](https://support.google.com/google-ads/answer/1752122?hl=fr). Une page par prestation, votre numéro en haut, la zone couverte et vos avis servent donc vos annonces autant que votre référencement.",
  },
  {
    type: "p",
    text: "Sitaly prend en charge la partie technique du référencement à chaque publication : plan du site, données structurées, fichier llms.txt pour les assistants IA. La page [Référencement SEO et GEO](/produits/referencement-seo-geo/) explique ce qui est fait et donne un score qui indique quoi ajouter. Le GEO vise les assistants comme ChatGPT, Gemini ou Perplexity, que certains clients interrogent avant de chercher sur Google.",
  },
  { type: "h2", text: "Un ordre de marche sur douze mois" },
  {
    type: "ul",
    items: [
      "Premier mois : fiche Google complète, site avec une page par prestation, demande d'avis à chaque client.",
      "Si le planning a des trous : une petite campagne Google Ads sur une ou deux prestations, dans votre zone réelle, avec suivi des appels.",
      "Chaque mois : un article qui répond à une question que vos clients vous posent, des réponses à tous les avis.",
      "Tous les trimestres : regarder d'où viennent les demandes. Si les résultats gratuits apportent assez d'appels, baissez le budget publicitaire ; sinon, gardez les annonces sur les prestations qui signent.",
    ],
  },
  { type: "h2", text: "Questions fréquentes" },
  {
    type: "faq",
    items: [
      {
        q: "Si je n'ai qu'un petit budget, je le mets où ?",
        a: "D'abord dans ce qui ne s'arrête pas quand vous cessez de payer : la fiche Google, un site clair et les avis. Gardez la publicité pour un besoin précis et limité dans le temps, avec un plafond que vous acceptez de perdre.",
      },
      {
        q: "Payer Google Ads améliore-t-il mon classement naturel ?",
        a: "Non. Google déclare qu'il n'accepte aucun paiement pour améliorer la position d'un contenu dans ses résultats de recherche. Les annonces et les résultats gratuits suivent deux logiques séparées.",
      },
      {
        q: "Les clients font-ils confiance aux annonces ?",
        a: "Google indique que ses annonces sont [clairement désignées comme telles](https://support.google.com/websearch/answer/7585859?hl=fr) dans les résultats. Certains clients cliquent dessus, d'autres les évitent. Les avis visibles sur votre fiche et votre site rassurent dans les deux cas.",
      },
      {
        q: "Un blog sert-il à quelque chose pour un artisan ?",
        a: "Oui, s'il répond à de vraies questions de vos clients : prix d'une prestation, étapes d'un chantier, entretien. Le blog écrit par l'IA de Sitaly propose des idées tirées de votre activité et rédige l'article que vous relisez avant de publier.",
      },
      {
        q: "Peut-on promettre la première place sur Google ?",
        a: "Personne ne peut la promettre en résultats naturels, puisque Google ne vend pas ces positions. En publicité, la position dépend des enchères et de la qualité de vos annonces à chaque recherche.",
      },
    ],
  },
  { type: "h2", text: "Posez d'abord le socle" },
  {
    type: "p",
    text: "Que vous choisissiez les annonces, le référencement ou les deux, tout commence par un site qui donne envie d'appeler. Avec [Sitaly](https://app.sitaly.fr), vous écrivez une phrase sur votre activité, l'IA rédige le site en une minute environ : vous le voyez gratuitement, sans compte ni carte. Pour le mettre en ligne, Essentiel, à 39 € / mois après 14 jours d'essai gratuit, inclut un domaine en .fr ou en .com, la fiche Google connectée et la prise de rendez-vous.",
  },
];
