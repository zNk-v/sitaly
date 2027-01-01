import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « site-internet-plombier-electricien ». Ses métadonnées vivent dans
    src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "Une fuite sous l'évier un dimanche soir, un disjoncteur qui saute sans arrêt, un chauffe-eau froid au réveil. Votre futur client cherche sur son téléphone, ouvre deux ou trois sites, et appelle le premier qui lui inspire confiance et dont le numéro se trouve sans chercher. Plombiers, électriciens, chauffagistes et serruriers partagent cette réalité : une partie de leurs clients arrive pressée. Le site doit être construit pour ce moment-là, et pour les règles propres au dépannage.",
  },
  { type: "h2", text: "Que doit contenir le site d'un plombier ou d'un électricien ?" },
  {
    type: "p",
    text: "Un numéro cliquable visible sans faire défiler, la liste précise de vos prestations, les communes où vous intervenez, vos horaires réels, vos tarifs de dépannage, votre assurance et vos qualifications, des photos de vos chantiers et un formulaire court. Le reste, histoire de l'entreprise comprise, passe après.",
  },
  { type: "h2", text: "Le numéro d'appel en haut de chaque page" },
  {
    type: "p",
    text: "Sur un site de dépannage, le visiteur ne lit pas votre présentation : il cherche un numéro. Placez-le en haut de chaque page, en gros, sous forme de lien qui lance l'appel d'un doigt sur mobile. Ajoutez à côté ce qui le rassure : « devis gratuit », « intervention le jour même » ou « du lundi au samedi », selon ce que vous faites vraiment. Testez sur votre propre téléphone : si vous devez zoomer ou faire défiler pour trouver le numéro, votre client aussi.",
  },
  {
    type: "p",
    text: "Le mobile compte double, parce que Google indexe et classe les sites à partir de leur version téléphone ([documentation Google](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=fr)). Une version mobile incomplète vous pénalise auprès des clients et auprès de Google.",
  },
  { type: "h2", text: "Dire clairement quand vous intervenez" },
  {
    type: "p",
    text: "Si vous faites de l'urgence, écrivez-le avec vos vraies conditions : jours, horaires, délai habituel, communes couvertes. Si vous ne travaillez qu'en semaine, écrivez-le aussi : vous évitez les appels de nuit inutiles et vous gagnez la confiance de ceux qui lisent. Ne promettez jamais « 24 h/24 » si vous ne décrochez pas à 3 heures du matin : un client déçu laisse un avis, et cet avis reste.",
  },
  {
    type: "h2",
    text: "Faut-il afficher ses tarifs sur le site d'un plombier ou d'un électricien ?",
  },
  {
    type: "p",
    text: "Pour le dépannage, la réparation et l'entretien, c'est une obligation. Un arrêté du 24 janvier 2017 impose aux professionnels de ces prestations, plomberie, électricité et serrurerie comprises, de rendre leurs prix accessibles, y compris sur leur site internet, avec notamment leur taux horaire de main-d'œuvre TTC et le barème de leurs principales prestations.",
  },
  {
    type: "p",
    text: "Le texte est consultable sur [Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000033935513) ; il est entré en vigueur le 1er avril 2017 et vise aussi la maçonnerie, la menuiserie, la peinture et d'autres corps de métier. Au-delà de l'obligation, afficher vos prix filtre les appels : le client qui vous appelle connaît déjà l'ordre de grandeur. Pour vos travaux sur devis, une mention « à partir de » ou « sur devis gratuit » suffit. Votre organisation professionnelle peut vous aider à vérifier ce que votre affichage doit contenir.",
  },
  { type: "h2", text: "Lister vos prestations avec les mots de vos clients" },
  {
    type: "p",
    text: "Un visiteur qui cherche « remplacement chauffe-eau » veut voir ces mots sur votre site. « Tous travaux de plomberie » ne correspond à aucune recherche. Écrivez une liste précise : recherche de fuite, débouchage, remplacement de chauffe-eau, installation de salle de bain, mise aux normes du tableau électrique, installation de borne de recharge, dépannage de chaudière. Une page par prestation importante vous donne une chance d'apparaître sur chacune de ces recherches.",
  },
  { type: "h2", text: "Vos communes d'intervention, nommées une par une" },
  {
    type: "p",
    text: "Google classe les résultats locaux surtout selon la pertinence, la distance et la notoriété ([aide Google sur le classement local](https://support.google.com/business/answer/7091?hl=fr)). Nommer vos communes sur le site aide la pertinence. Pour les communes où vous travaillez le plus, une page dédiée avec vos chantiers sur place, vos délais depuis votre dépôt et les particularités du bâti local fait la différence. Évitez les pages copiées-collées où seul le nom de la ville change : Google les considère comme des pages satellites ([règles anti-spam de Google](https://developers.google.com/search/docs/essentials/spam-policies?hl=fr)). Notre méthode pour les [pages par ville](/blog/seo-local-villes-pages-artisan/) détaille comment faire.",
  },
  { type: "h2", text: "Assurance, qualifications et garanties" },
  {
    type: "p",
    text: "Le client qui laisse entrer un inconnu chez lui veut savoir qu'il est assuré. Si votre métier impose une assurance professionnelle, comme la décennale pour certains travaux du bâtiment, vous devez déjà la mentionner sur chaque devis et chaque facture, avec les coordonnées de l'assureur et la zone couverte ([article L132-1 du Code de l'artisanat](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047362294)). Reprenez ces informations sur votre site.",
  },
  {
    type: "ul",
    items: [
      "Votre assurance professionnelle : assureur, numéro de contrat, zone couverte.",
      "Vos qualifications, avec le nom exact de l'organisme qui les délivre.",
      "Le label RGE si vous l'avez, en vérifiant que vous apparaissez dans l'[annuaire officiel France Rénov'](https://france-renov.gouv.fr/annuaire-rge) : vos clients y vérifient avant de demander une aide.",
      "Votre numéro SIRET et vos mentions légales complètes ([fiche Entreprendre Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351)).",
    ],
  },
  { type: "h2", text: "Un formulaire de devis court, avec photo" },
  {
    type: "p",
    text: "Gardez quatre champs : nom, téléphone, commune, description du problème. Ajoutez la possibilité d'envoyer une photo : pour une fuite, un tableau électrique ou une chaudière, une image vous évite parfois un déplacement et vous permet de chiffrer plus juste. Chaque champ supplémentaire est une raison de plus de renoncer. Répondez vite : le client pressé a souvent envoyé la même demande à vos concurrents.",
  },
  {
    type: "p",
    text: "Une fois la demande reçue, le devis part plus vite s'il est prêt en deux minutes. Avec les [devis et factures Sitaly](/produits/devis-et-factures/), votre client accepte le devis en ligne, peut verser un acompte par carte, et les factures impayées sont relancées à J+1, J+8 et J+15. Si vous voulez simplement un modèle de devis, notre [générateur de devis gratuit](/outils/generateur-devis-gratuit/) le fait sans inscription.",
  },
  { type: "h2", text: "La prise de rendez-vous pour ce qui se planifie" },
  {
    type: "p",
    text: "L'urgence se règle au téléphone. Le reste se planifie : entretien annuel de chaudière, diagnostic, visite pour un devis de rénovation. Pour ces prestations, un module de rendez-vous en ligne évite les allers-retours de messages. Sitaly propose la [prise de rendez-vous](/produits/prise-de-rendez-vous/) dans les formules Essentiel et Pro.",
  },
  { type: "h2", text: "Un site rapide, même en 4G dans une cave" },
  {
    type: "p",
    text: "Votre client cherche parfois depuis un sous-sol inondé, avec une connexion faible. Google recommande que le contenu principal s'affiche en moins de 2,5 secondes, que la page réagisse aux clics en moins de 200 millisecondes et que la mise en page ne saute pas pendant le chargement ([Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals?hl=fr)). Testez votre site sur [PageSpeed Insights](https://pagespeed.web.dev/). Les causes habituelles de lenteur : photos trop lourdes, trop d'extensions, vidéo en fond d'écran.",
  },
  { type: "h2", text: "Plombier ou électricien : ce qui change" },
  {
    type: "table",
    caption: "Points d'attention selon le profil d'activité. À adapter à votre propre activité.",
    headers: [
      "Point",
      "Dépannage (plombier, serrurier)",
      "Installation et rénovation (électricien, chauffagiste)",
    ],
    rows: [
      [
        "Numéro d'appel",
        "En haut de page, toujours visible",
        "En haut de page, avec le formulaire de devis juste en dessous",
      ],
      [
        "Formulaire",
        "Court, avec photo du problème",
        "Plus détaillé : type de logement, surface, projet",
      ],
      [
        "Photos",
        "Interventions, avant et après",
        "Tableaux, installations finies, chantiers de rénovation",
      ],
      [
        "Tarifs",
        "Taux horaire et barème de dépannage, obligatoires",
        "Taux horaire si vous dépannez, « sur devis » pour les projets",
      ],
      ["Horaires", "Vos vrais créneaux d'urgence", "Horaires de bureau et délais de démarrage"],
      [
        "Rendez-vous en ligne",
        "Peu utile pour l'urgence",
        "Utile pour les visites de devis et l'entretien",
      ],
    ],
  },
  { type: "h2", text: "La fiche Google, aussi importante que le site" },
  {
    type: "p",
    text: "Sur une recherche « plombier + ville », la carte Google et ses fiches d'établissement apparaissent souvent avant les sites. Complétez votre fiche d'établissement avec le nom réel de votre entreprise, sans mots-clés ajoutés, une catégorie précise, vos horaires et vos zones. Si vous ne recevez pas de clients chez vous, retirez votre adresse et indiquez jusqu'à 20 zones desservies ([consignes Google](https://support.google.com/business/answer/3038177?hl=fr) et [zones desservies](https://support.google.com/business/answer/9157481?hl=fr)). Demandez un avis après chaque intervention réussie ; Sitaly envoie le lien automatiquement après une facture avec son module [avis Google](/produits/avis-google/).",
  },
  {
    type: "p",
    text: "La page [création de site internet pour plombier](/site-internet-plombier/) détaille les quatre pages à prévoir et leur prix. La page [création de site internet pour électricien](/site-internet-electricien/) fait de même. Si vous ouvrez aussi des portes, regardez la page [site internet de serrurier](/site-internet-serrurier/).",
  },
  { type: "h2", text: "Questions fréquentes" },
  {
    type: "faq",
    items: [
      {
        q: "Faut-il un site séparé pour la plomberie et le chauffage ?",
        a: "Non. Un seul site avec une page par activité principale suffit et concentre vos efforts. Plusieurs sites multiplient les abonnements, les mises à jour et les fiches à tenir.",
      },
      {
        q: "Fixe ou mobile sur le site ?",
        a: "Le numéro où vous décrochez vraiment. Sur un site, n'importe quel numéro devient cliquable s'il est écrit comme un lien d'appel. L'essentiel est qu'un client puisse vous joindre aux horaires annoncés.",
      },
      {
        q: "Dois-je afficher mon taux horaire si je ne fais que de la rénovation sur devis ?",
        a: "L'arrêté du 24 janvier 2017 vise les prestations de dépannage, de réparation et d'entretien. Si vous n'en faites aucune, l'obligation peut ne pas s'appliquer ; vérifiez votre cas auprès de votre organisation professionnelle avant de retirer vos prix.",
      },
      {
        q: "Quels mots viser en priorité ?",
        a: "Votre métier suivi de votre ville et de vos communes principales, puis vos prestations précises suivies de la ville : « remplacement chauffe-eau Melun », « mise aux normes électrique Meaux ».",
      },
      {
        q: "Puis-je avoir un site prêt aujourd'hui ?",
        a: "Oui. Avec Sitaly, vous décrivez votre activité en une phrase et le site est en ligne en une minute environ. Partez du modèle plombier ou électricien pour voir la structure avant de commencer.",
      },
    ],
  },
  { type: "h2", text: "Pour aller plus loin" },
  {
    type: "p",
    text: "Ouvrez le [modèle de site pour plombier](/modeles/plombier/) ou le [modèle de site pour électricien](/modeles/electricien/) pour voir comment ces conseils se traduisent sur une page. Puis créez le vôtre dans [l'application Sitaly](https://app.sitaly.fr), en aperçu gratuit, en indiquant dans votre phrase vos prestations, vos communes, vos horaires et vos tarifs de dépannage.",
  },
];
