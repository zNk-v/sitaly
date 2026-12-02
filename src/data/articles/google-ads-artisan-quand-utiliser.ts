import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « google-ads-artisan-quand-utiliser ». Ses métadonnées vivent dans
    src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "Google Ads place votre annonce au-dessus des résultats de recherche, le jour même où vous la lancez. Pour un artisan, c'est tentant : un plombier qui démarre ou un couvreur qui voit son planning se vider en février veut des appels tout de suite, pas dans six mois. Mal réglée, une campagne vide pourtant le budget en quelques jours sans faire sonner le téléphone. Cet article vous aide à décider si le moment est le bon, puis à régler une première campagne avec les réglages que Google documente lui-même.",
  },
  { type: "h2", text: "Google Ads est-il utile pour un artisan ?" },
  {
    type: "p",
    text: "Oui, quand trois conditions sont réunies : des gens cherchent votre métier dans votre zone, votre site leur donne envie d'appeler, et vous pouvez répondre au téléphone. Google Ads achète de la visibilité immédiate auprès de personnes qui ont déjà un besoin. Il ne rattrape pas un site qui ne convainc pas et ne remplace pas votre fiche Google.",
  },
  {
    type: "p",
    text: "Le principe tient en une phrase : vous payez quand quelqu'un clique sur votre annonce. Google l'écrit dans sa définition du [coût par clic](https://support.google.com/google-ads/answer/116495?hl=fr) : chaque clic vous est facturé, et le montant réel reste souvent inférieur à l'enchère maximale que vous avez fixée. Personne ne vous facture l'affichage seul sur une campagne au clic. Vous payez donc pour amener quelqu'un sur votre site ; ce qu'il y trouve décide du reste.",
  },
  { type: "h2", text: "Les situations où Google Ads a du sens" },
  {
    type: "ul",
    items: [
      "Vous démarrez votre activité : votre fiche Google n'a pas encore d'avis et votre site n'apparaît pas encore dans les résultats naturels.",
      "Votre planning a un trou à combler dans les prochaines semaines et vous savez quelle prestation vous voulez vendre.",
      "Vous lancez une prestation nouvelle (pose de borne de recharge, isolation, dressing sur mesure) et vous voulez tester la demande avant d'écrire des pages dessus.",
      "Votre métier suit les saisons : un chauffagiste avant l'hiver, un climaticien avant l'été, un paysagiste au printemps.",
      "Vous voulez travailler dans une ville voisine où personne ne vous connaît encore.",
    ],
  },
  {
    type: "p",
    text: "Dans chacun de ces cas, vous cherchez un résultat rapide sur une période courte. Google Ads se pilote bien dans ce cadre : vous ouvrez la campagne, vous mesurez, vous la coupez quand le besoin disparaît.",
  },
  { type: "h2", text: "Quand vaut-il mieux attendre avant de lancer Google Ads ?" },
  {
    type: "p",
    text: "Attendez si votre site ne montre ni votre numéro en haut de page ni vos prestations, si personne ne peut décrocher pendant vos chantiers, ou si votre planning est déjà plein. Dans ces trois cas, vous payez des clics qui ne deviennent pas des chantiers. Réglez d'abord le site, la fiche Google et la réponse aux appels.",
  },
  {
    type: "p",
    text: "Un quatrième cas mérite votre attention : le budget. Si perdre la somme d'un mois de test vous mettrait en difficulté, ne lancez pas de campagne. Commencez par ce qui ne coûte rien au clic : une [fiche d'établissement Google](https://support.google.com/business/answer/2911778?hl=fr), que Google permet de créer sans frais, des avis clients réguliers et un site clair.",
  },
  { type: "h2", text: "Avant de lancer : la page qui reçoit les clics" },
  {
    type: "p",
    text: "Un clic sur votre annonce amène un visiteur sur une page. Si cette page est l'accueil d'un site qui parle de tout, il repart. Une page par prestation fonctionne mieux : « dépannage chauffe-eau à Orléans » mène vers une page qui parle de chauffe-eau, avec le numéro cliquable, la zone couverte, les délais habituels et, si vous le souhaitez, un prix de départ.",
  },
  {
    type: "p",
    text: "Google mesure aussi cette page. Son aide sur le [classement de l'annonce](https://support.google.com/google-ads/answer/1752122?hl=fr) cite la qualité de l'annonce et de la page de destination parmi les critères qui fixent votre position, à côté de l'enchère. Une page pertinente peut donc vous placer mieux sans payer plus.",
  },
  {
    type: "p",
    text: "Si vous n'avez pas encore de site, [Sitaly](https://app.sitaly.fr) en écrit un à partir d'une phrase qui décrit votre activité, et le publie en une minute environ. Vous le modifiez ensuite en écrivant ce que vous voulez changer. Les modèles par métier, comme celui du [plombier](/modeles/plombier/), montrent ce que l'IA met en place : prestations, zone, appel en un geste sur mobile.",
  },
  { type: "h2", text: "Comment régler une première campagne sans gaspiller ?" },
  {
    type: "p",
    text: "Choisissez une campagne sur le Réseau de Recherche, limitée à votre vraie zone d'intervention, avec quelques mots clés précis, une liste de mots clés à exclure, votre numéro dans l'annonce, des horaires où vous répondez et un suivi des appels. Fixez un budget quotidien que vous acceptez de perdre pendant le test.",
  },
  {
    type: "ul",
    items: [
      "Zone : le [ciblage géographique](https://support.google.com/google-ads/answer/2453995?hl=fr) limite la diffusion aux lieux où vous travaillez. Google prévient que la précision de ses signaux de localisation n'est pas garantie : vérifiez les rapports de zones après quelques jours.",
      "Mots clés : la [requête large](https://support.google.com/google-ads/answer/7478529?hl=fr) est le réglage par défaut et elle couvre le plus de recherches. Pour un premier test, l'expression exacte ou le mot clé exact gardent votre budget sur les recherches proches de votre métier.",
      "Exclusions : les [mots clés à exclure](https://support.google.com/google-ads/answer/2453972?hl=fr) écartent les recherches qui ne vous concernent pas, comme « emploi », « formation » ou « gratuit ».",
      "Appel direct : les [composants Appel](https://support.google.com/google-ads/answer/2453991?hl=fr) ajoutent votre numéro à l'annonce, et le client vous appelle sans passer par le site.",
      "Horaires : le [calendrier de diffusion](https://support.google.com/google-ads/answer/2404244?hl=fr) coupe les annonces quand vous ne pouvez pas décrocher. Sans réglage, Google diffuse toute la journée.",
      "Mesure : le [suivi des conversions](https://support.google.com/google-ads/answer/1722022?hl=fr) relie les appels et les formulaires à vos annonces. Sans lui, vous ne saurez pas quelle annonce rapporte.",
    ],
  },
  {
    type: "p",
    text: "Un point sur le budget quotidien : Google précise qu'une campagne peut [dépenser jusqu'à deux fois son budget quotidien moyen](https://support.google.com/google-ads/answer/1704443?hl=fr) un jour donné, sans dépasser 30,4 fois ce budget sur le mois. Calculez votre plafond mensuel avec ce chiffre, pas avec le budget du jour.",
  },
  { type: "h2", text: "Les erreurs qui vident un budget" },
  {
    type: "ul",
    items: [
      "Laisser tous les mots clés en requête large dès le premier jour.",
      "Ne rien exclure, et payer pour des gens qui cherchent un emploi ou un tutoriel.",
      "Diffuser la nuit et le dimanche alors que personne ne répond.",
      "Envoyer tous les clics vers la page d'accueil.",
      "Lancer sans suivi des conversions, puis juger la campagne au ressenti.",
      "Couvrir tout le département alors que vous refusez les chantiers à plus de vingt minutes de route.",
    ],
  },
  { type: "h2", text: "Combien coûte un clic pour votre métier ?" },
  {
    type: "p",
    text: "Le prix d'un clic dépend du mot clé, de la ville et de la concurrence du moment. Pour obtenir une estimation chez vous, ouvrez l'[outil de planification des mots clés](https://support.google.com/google-ads/answer/7337243?hl=fr) de Google Ads : il donne le nombre de recherches et une fourchette d'enchères pour chaque mot clé. Notre article sur [le coût de Google Ads pour un artisan](/blog/cout-google-ads-artisan-vrais-chiffres/) détaille les autres postes de la facture, dont les frais propres à la France.",
  },
  { type: "h2", text: "Comment savoir si la campagne vous rapporte ?" },
  {
    type: "p",
    text: "Au bout du test, posez trois chiffres sur la table : ce que vous avez dépensé, le nombre de chantiers signés grâce aux annonces, la marge de ces chantiers. Divisez la dépense par le nombre de chantiers : vous obtenez le coût d'un chantier. S'il reste inférieur à la marge que vous acceptez de consacrer à trouver un client, la campagne vous rapporte.",
  },
  {
    type: "p",
    text: "Pour compter les chantiers signés, notez l'origine de chaque demande dès le premier appel. Si vous faites vos devis dans Sitaly, chaque devis accepté rejoint la fiche du client : vous retrouvez en un coup d'œil qui a signé, pour quel montant.",
  },
  { type: "h2", text: "Et le référencement naturel pendant ce temps ?" },
  {
    type: "p",
    text: "Google Ads s'arrête le jour où vous coupez le budget. Google le dit sans détour : il [n'accepte jamais de paiement](https://support.google.com/websearch/answer/7585859?hl=fr) pour améliorer la position d'un contenu dans les résultats naturels. Vos annonces ne font donc pas monter votre site. Pendant la campagne, continuez à travailler votre fiche Google, vos avis et vos pages. Notre comparatif [Google Ads ou SEO](/blog/google-ads-vs-seo-artisan/) vous aide à répartir l'effort.",
  },
  { type: "h2", text: "Questions fréquentes" },
  {
    type: "faq",
    items: [
      {
        q: "Performance Max ou campagne sur le Réseau de Recherche : que choisir pour commencer ?",
        a: "Pour un premier test, le Réseau de Recherche vous montre les recherches qui déclenchent vos annonces et vous laisse choisir vos mots clés. [Performance Max](https://support.google.com/google-ads/answer/10724817?hl=fr) diffuse sur la Recherche, YouTube, Maps, Gmail et Discover, et l'IA de Google répartit le budget entre ces canaux : vous gardez moins de prise. Commencez par ce que vous pouvez lire et corriger.",
      },
      {
        q: "Y a-t-il des frais en plus des clics en France ?",
        a: "Oui. Google ajoute des [coûts d'exploitation liés à la réglementation](https://support.google.com/google-ads/answer/9750227?hl=fr) pour les annonces diffusées en France : 2 % jusqu'au 31 décembre 2026, puis 3 % à partir du 1er janvier 2027. Ils figurent sur une ligne à part de la facture.",
      },
      {
        q: "Puis-je enchérir sur le nom d'un concurrent ?",
        a: "Le [règlement de Google sur les marques](https://support.google.com/adspolicy/answer/6118?hl=fr) ne limite pas une marque utilisée comme mot clé, mais il restreint son usage dans le texte d'une annonce d'un concurrent direct. Pour un artisan local, les recherches « métier + ville » restent plus simples à rentabiliser.",
      },
      {
        q: "Faut-il un site pour faire de la publicité Google ?",
        a: "Une campagne d'appel peut tourner sans site, mais la plupart des clients regardent qui vous êtes avant d'appeler. Un site avec vos prestations, votre zone et votre numéro rassure ceux qui hésitent. Avec Sitaly, vous voyez le vôtre gratuitement, sans compte ni carte, puis vous le mettez en ligne avec Essentiel, à 39 € par mois après 14 jours d'essai gratuit.",
      },
      {
        q: "Que faut-il avoir en place avant de lancer une campagne ?",
        a: "Un site qui dit ce que vous faites, où et comment vous joindre, une fiche Google à jour et une façon simple d'envoyer un devis. Sans cela, vous payez des clics qui ne deviennent pas des appels. L'application Sitaly fournit le site, les devis et les demandes d'avis.",
      },
    ],
  },
  { type: "h2", text: "Commencez par la page qui fait appeler" },
  {
    type: "p",
    text: "Avant de payer le premier clic, vérifiez que la page d'arrivée donne envie de vous appeler. Avec [Sitaly](https://app.sitaly.fr), vous décrivez votre activité en une phrase et votre site est prêt une minute plus tard, en aperçu gratuit. Essentiel, à 39 € / mois après 14 jours d'essai gratuit, le met en ligne avec un nom de domaine en .fr ou en .com et la prise de rendez-vous. Le détail est sur la page [Tarifs](/tarifs/).",
  },
];
