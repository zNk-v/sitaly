import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « google-ads-artisan-pourquoi-investir ». Ses métadonnées vivent dans
    src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "« Est-ce que Google Ads marche pour un artisan ? » Vous trouverez des réponses enthousiastes et des réponses amères, souvent sans aucun chiffre vérifiable derrière. La vérité est moins spectaculaire : la rentabilité d'une campagne se calcule, avec vos propres chiffres, et ce calcul tient sur une feuille. Cet article vous donne la méthode, les données à relever et les leviers qui font baisser le coût d'un chantier signé.",
  },
  { type: "h2", text: "Google Ads est-il rentable pour un artisan ?" },
  {
    type: "p",
    text: "Il l'est quand un chantier signé grâce aux annonces vous coûte moins cher en publicité que la part de marge que vous acceptez d'y consacrer. Trois chiffres décident : le prix d'un clic dans votre ville, la part des visiteurs qui vous contactent et la part des contacts qui signent. Sans eux, toute promesse de rentabilité reste une supposition.",
  },
  {
    type: "p",
    text: "Cette réponse déçoit ceux qui attendaient un pourcentage. Elle a un avantage : vous pouvez la vérifier vous-même en quelques semaines, sans dépendre de l'avis d'un vendeur de publicité, ni du nôtre.",
  },
  { type: "h2", text: "Ce que vous payez vraiment" },
  {
    type: "ul",
    items: [
      "Les clics. Google facture [chaque clic](https://support.google.com/google-ads/answer/116495?hl=fr) sur votre annonce. Le prix réel dépend de l'enchère, de la concurrence et de la qualité de votre annonce, et reste souvent sous votre enchère maximale.",
      "Les frais liés à la réglementation française. Google ajoute aux annonces diffusées en France des [coûts d'exploitation](https://support.google.com/google-ads/answer/9750227?hl=fr) de 2 %, qui passent à 3 % au 1er janvier 2027.",
      "La TVA. Son traitement dépend du statut fiscal de votre compte, et Google renvoie vers votre administration fiscale dans sa page [Taxes dans votre pays](https://support.google.com/google-ads/answer/2375370?hl=fr). Posez la question à votre comptable avant le premier mois.",
      "Votre temps : écrire les annonces, lire les recherches qui ont déclenché vos annonces, ajouter des exclusions chaque semaine.",
      "Un prestataire, si vous en prenez un. Son prix s'ajoute au budget versé à Google.",
    ],
  },
  { type: "h2", text: "Le calcul en quatre chiffres" },
  {
    type: "p",
    text: "Tout part d'une chaîne simple : un clic amène un visiteur, une partie des visiteurs vous contacte, une partie des contacts signe un devis. Le coût d'un chantier signé se calcule ainsi : prix moyen d'un clic, divisé par la part des visiteurs qui vous contactent, divisé par la part des contacts qui signent. Comparez le résultat à votre marge sur un chantier type.",
  },
  {
    type: "table",
    caption: "Les données à réunir avant de juger une campagne",
    headers: ["Donnée", "Où la trouver", "Pourquoi elle compte"],
    rows: [
      [
        "Prix moyen d'un clic",
        "Estimation de l'outil de planification des mots clés, puis le CPC réel dans votre compte",
        "C'est le prix d'entrée de chaque visite",
      ],
      [
        "Part des visiteurs qui vous contactent",
        "Suivi des conversions : appels, formulaires, réservations",
        "Elle dépend surtout de votre site",
      ],
      [
        "Part des contacts qui signent",
        "Votre cahier de devis ou votre logiciel de devis",
        "Elle dépend de votre réactivité et de vos prix",
      ],
      [
        "Marge sur un chantier type",
        "Vos devis et vos achats de matériel",
        "Elle fixe le plafond de ce que vous pouvez payer",
      ],
    ],
  },
  {
    type: "p",
    text: "Pour le prix du clic, l'[outil de planification des mots clés](https://support.google.com/google-ads/answer/7337243?hl=fr) de Google donne une estimation par mot clé avant de dépenser un euro. Pour la part des visiteurs qui vous contactent, il faut le [suivi des conversions](https://support.google.com/google-ads/answer/1722022?hl=fr), qui relie les appels et les formulaires aux annonces. Pour la part des devis signés, vos propres dossiers suffisent. Dans [Sitaly](/produits/devis-et-factures/), un devis accepté en ligne passe le contact en « client » : vous comptez les signatures sans tableur.",
  },
  { type: "h2", text: "Quel coût par chantier pouvez-vous accepter ?" },
  {
    type: "p",
    text: "Partez de la marge d'un chantier type, pas de son prix. Décidez quelle part de cette marge vous voulez bien consacrer à trouver un client, comme vous le faites pour un salon ou un flyer. Si le coût d'un chantier signé via Google dépasse cette part pendant plusieurs mois, corrigez la campagne ou arrêtez-la.",
  },
  {
    type: "p",
    text: "Pensez aussi à ce que vaut un client après le premier chantier. Un client satisfait rappelle pour l'entretien, laisse un avis, vous recommande à son voisin. Ce n'est pas une raison pour accepter n'importe quel coût, mais un chantier de dépannage qui ouvre un contrat d'entretien ne se juge pas comme un dépannage isolé.",
  },
  { type: "h2", text: "Ce qui fait baisser le coût d'un chantier" },
  {
    type: "p",
    text: "Chaque maillon de la chaîne se travaille. Le plus souvent, le maillon faible n'est pas l'annonce : c'est la page qui reçoit le clic ou le téléphone qui sonne dans le vide.",
  },
  {
    type: "ul",
    items: [
      "Une page par prestation, qui reprend les mots de la recherche, montre le numéro en haut et dit quelle zone vous couvrez. Google compte la qualité de la page de destination parmi les critères du [classement de l'annonce](https://support.google.com/google-ads/answer/1752122?hl=fr), ce qui peut vous placer mieux sans payer plus.",
      "Une zone resserrée sur les communes où vous intervenez vraiment, avec le [ciblage géographique](https://support.google.com/google-ads/answer/2453995?hl=fr).",
      "Des exclusions tenues à jour : chaque recherche hors sujet que vous ajoutez aux [mots clés à exclure](https://support.google.com/google-ads/answer/2453972?hl=fr) ne vous coûtera plus rien.",
      "Des horaires de diffusion calés sur vos heures de réponse, avec le [calendrier de diffusion](https://support.google.com/google-ads/answer/2404244?hl=fr).",
      "Une réponse rapide aux demandes : un client qui attend votre devis a le temps d'en demander un autre ailleurs.",
      "Des avis Google récents, qui rassurent le client entre l'annonce et l'appel.",
    ],
  },
  { type: "h2", text: "Pourquoi un mois de test peut vous tromper" },
  {
    type: "p",
    text: "Sur un petit budget, les volumes restent faibles. Avec une poignée de contacts dans le mois, un seul chantier signé de plus ou de moins change tout le calcul. Ne tirez pas de conclusion définitive d'un mois, dans un sens comme dans l'autre. Regardez plutôt la tendance sur plusieurs mois, et surtout la qualité des recherches qui déclenchent vos annonces : si elles ressemblent à vos vrais clients, le volume suivra le budget.",
  },
  {
    type: "p",
    text: "Gardez en tête le fonctionnement du budget : Google peut [dépenser jusqu'à deux fois votre budget quotidien moyen](https://support.google.com/google-ads/answer/1704443?hl=fr) un jour donné, sans dépasser 30,4 fois ce budget sur le mois. Faites vos calculs sur le mois entier.",
  },
  { type: "h2", text: "Faut-il gérer ses annonces seul ou déléguer ?" },
  {
    type: "p",
    text: "Si vous avez une heure par semaine pour lire les recherches, ajouter des exclusions et vérifier les appels, une petite campagne locale se gère seul. Si vous n'avez pas ce temps, un prestataire peut s'en charger, à condition qu'il vous montre les recherches, les appels et le coût par contact, et que le compte reste à votre nom.",
  },
  {
    type: "p",
    text: "Sitaly gère aussi des campagnes Google Ads, à 299 € par mois hors budget publicitaire, en dehors de l'abonnement à l'application. Quelle que soit votre décision, gardez la main sur deux choses : la propriété de votre compte Google Ads et l'accès à vos chiffres.",
  },
  { type: "h2", text: "Questions fréquentes" },
  {
    type: "faq",
    items: [
      {
        q: "Combien de temps faut-il pour savoir si Google Ads est rentable pour moi ?",
        a: "Le temps de réunir assez de contacts pour que le calcul ait un sens. Avec un petit budget et un métier où les demandes sont rares, cela prend plusieurs mois. Suivez dès le premier jour l'origine de chaque appel et de chaque devis signé.",
      },
      {
        q: "Mes annonces aident-elles mon référencement naturel ?",
        a: "Non. Google indique qu'il [n'accepte jamais de paiement](https://support.google.com/websearch/answer/7585859?hl=fr) pour améliorer la position d'un contenu dans les résultats de recherche. Le référencement naturel se travaille à part : site, fiche Google, avis, contenu.",
      },
      {
        q: "Le prix des clics peut-il changer d'un mois à l'autre ?",
        a: "Oui. Google recalcule le classement de l'annonce à chaque recherche, selon les enchères des concurrents présents à ce moment. Surveillez le CPC réel dans votre compte plutôt qu'une estimation ancienne.",
      },
      {
        q: "Puis-je arrêter une campagne quand je veux ?",
        a: "Oui. Vous pouvez mettre une campagne en veille ou modifier son budget à tout moment depuis votre compte. Les annonces cessent alors de s'afficher, et les appels qu'elles apportaient s'arrêtent avec elles.",
      },
      {
        q: "De quoi ai-je besoin avant de lancer une campagne ?",
        a: "D'une page claire pour chaque prestation que vous voulez vendre, d'un numéro joignable aux heures de diffusion, d'une fiche Google à jour et d'un moyen de compter les devis signés. Le reste se règle dans le compte Google Ads.",
      },
    ],
  },
  { type: "h2", text: "Préparez le terrain avant de payer le premier clic" },
  {
    type: "p",
    text: "La page qui reçoit les clics pèse lourd dans le calcul. Avec [Sitaly](https://app.sitaly.fr), vous décrivez votre métier en une phrase, l'IA écrit votre site et le met en ligne en une minute environ ; vous le corrigez ensuite en écrivant ce qu'il faut changer. Le modèle d'[électricien](/modeles/electricien/) vous montre le résultat pour un artisan. L'aperçu est gratuit, sans compte ni carte ; Essentiel et Pro mettent le site en ligne avec un domaine en .fr ou en .com, la prise de rendez-vous et l'envoi des demandes d'avis. Pour le détail des postes de dépense publicitaire, lisez notre article sur [le coût de Google Ads](/blog/cout-google-ads-artisan-vrais-chiffres/).",
  },
];
