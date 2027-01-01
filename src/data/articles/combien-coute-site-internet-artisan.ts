import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « combien-coute-site-internet-artisan ». Ses métadonnées vivent dans
    src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "Vous demandez le prix d'un site internet à trois personnes et vous obtenez trois réponses : gratuit, 40 € par mois, 4 000 €. Les trois peuvent être justes, parce qu'elles ne parlent pas du même produit. Cet article sépare ce que vous payez une fois, ce que vous payez chaque année et ce que vous payez en temps, avec des chiffres sourcés et datés, pour que vous compariez des offres comparables.",
  },
  { type: "h2", text: "Combien coûte un site internet pour un artisan ?" },
  {
    type: "p",
    text: "Comptez de zéro à quelques dizaines d'euros par mois si vous utilisez une application ou un éditeur, et de 500 à plusieurs milliers d'euros si vous payez un professionnel. Le bon chiffre à comparer est le coût total sur trois ans : création, abonnement, nom de domaine, maintenance et modifications.",
  },
  {
    type: "p",
    text: "Les prix des autres prestataires évoluent souvent. Ceux cités ici viennent des pages publiques indiquées en lien, à la date indiquée. Vérifiez toujours la page du prestataire le jour où vous décidez.",
  },
  { type: "h2", text: "Les quatre niveaux de prix" },
  { type: "h3", text: "19 à 40 € par mois : les applications d'IA" },
  {
    type: "p",
    text: "Vous décrivez votre activité, l'IA écrit le site et le publie. Chez Sitaly, l'aperçu est gratuit : vous voyez votre site entier sans compte ni carte. Pour le mettre en ligne, la formule Essentiel coûte 39 € par mois après 14 jours d'essai gratuit, ou 398 € par an, et comprend un nom de domaine en .fr ou en .com déposé à votre nom. La formule Pro coûte 79 € par mois ou 806 € par an. Sitaly n'est pas assujetti à la TVA (article 293 B du CGI) : ces montants sont ceux que vous payez. Le détail est sur la page [Tarifs](/tarifs/).",
  },
  { type: "h3", text: "15 à 40 € par mois : les éditeurs à modèles" },
  {
    type: "p",
    text: "Wix, Squarespace ou WordPress.com vous donnent un modèle à remplir. Lors de notre relevé du 30 octobre 2026, le forfait Light de Wix était affiché à 16,80 € par mois TTC en paiement annuel, avec le domaine offert la première année ([tarifs Wix](https://fr.wix.com/pricing)). Le prix en argent reste bas. Le vrai coût est votre temps : écrire chaque texte, choisir les photos, régler les titres pour Google, puis tenir le site à jour.",
  },
  { type: "h3", text: "500 à 2 000 € : le freelance" },
  {
    type: "p",
    text: "Selon la plateforme Codeur.com, un site vitrine simple réalisé par un freelance coûte en moyenne 500 à 2 000 € ([Codeur.com, page modifiée en mars 2025](https://www.codeur.com/pages/prix-site-internet)). La même page cite environ 50 € par an d'hébergement au minimum, 10 à 50 € par an pour le nom de domaine, et 200 à 500 € par an pour un contrat de maintenance. Le freelance personnalise davantage, mais chaque modification après la livraison se négocie.",
  },
  { type: "h3", text: "2 000 € et plus : l'agence web" },
  {
    type: "p",
    text: "HubSpot France situe un site sur mesure entre 2 000 et 10 000 € ([HubSpot, mis à jour le 22 mai 2026](https://blog.hubspot.fr/website/combien-coute-un-site-internet)). Ce budget se justifie pour un projet particulier : plusieurs établissements, un outil métier, une identité visuelle complète. Pour un artisan seul qui veut présenter ses prestations et sa zone, il est rarement nécessaire. Notre page [Sitaly ou une agence web](/comparer/agence/) aide à trancher.",
  },
  { type: "h2", text: "Le coût réel sur trois ans" },
  {
    type: "p",
    text: "Pour comparer, additionnez tout sur trois ans. Le tableau ci-dessous reprend les chiffres sourcés plus haut. Les fourchettes du freelance et de l'agence additionnent la création, trois ans de maintenance et trois ans de domaine selon Codeur.com, hors hébergement quand il n'est pas compris.",
  },
  {
    type: "table",
    caption:
      "Calcul Sitaly à partir des sources citées : grille Sitaly (décembre 2026), Wix (relevé du 30 octobre 2026), Codeur.com (mars 2025), HubSpot France (mai 2026).",
    headers: ["Solution", "Création", "Récurrent", "Total sur 3 ans", "Votre temps"],
    rows: [
      [
        "Sitaly Essentiel au mois",
        "0 €",
        "39 €/mois après 14 jours d'essai gratuit, domaine compris",
        "1 404 €",
        "Une heure pour relire",
      ],
      [
        "Sitaly Essentiel en annuel",
        "0 €",
        "398 €/an, domaine compris",
        "1 194 €",
        "Une heure pour relire",
      ],
      [
        "Wix Light en annuel",
        "0 €",
        "16,80 €/mois TTC",
        "604,80 €, plus le domaine à partir de la 2e année",
        "Plusieurs soirées, puis les mises à jour",
      ],
      [
        "Freelance",
        "500 à 2 000 €",
        "Maintenance 200 à 500 €/an, domaine 10 à 50 €/an",
        "1 130 à 3 650 €, plus l'hébergement",
        "Rendez-vous et relectures",
      ],
      [
        "Agence web",
        "2 000 à 10 000 €",
        "Maintenance 200 à 500 €/an, domaine 10 à 50 €/an",
        "2 630 à 11 650 €, plus l'hébergement",
        "Rendez-vous et relectures",
      ],
    ],
  },
  {
    type: "p",
    text: "Aucun de ces totaux n'est « le bon prix ». Un site à 3 000 € qui vous apporte des chantiers chaque mois coûte moins cher qu'un site gratuit que personne ne trouve. Le tableau sert à comparer à périmètre égal, pas à choisir le moins cher.",
  },
  { type: "h2", text: "Ce qui fait varier le prix d'un site" },
  {
    type: "ul",
    items: [
      "Qui écrit les textes : vous, une IA ou un rédacteur payé.",
      "Le nombre de pages : une page par prestation et par commune coûte plus cher chez un prestataire qui facture à la page.",
      "Les photos : les vôtres, ou un photographe.",
      "Les fonctions : prise de rendez-vous, paiement en ligne, devis en ligne.",
      "La maintenance : comprise dans un abonnement, facturée à part chez beaucoup de prestataires, à votre charge si vous installez WordPress vous-même.",
      "Les modifications : gratuites si vous les faites vous-même, facturées à l'unité ou à l'heure ailleurs.",
    ],
  },
  { type: "h2", text: "Acheter son site ou s'abonner ?" },
  {
    type: "p",
    text: "Acheter un site, c'est payer une grosse somme au départ et en devenir propriétaire. Vous restez libre de changer d'hébergeur, mais chaque évolution vous coûte. S'abonner, c'est payer chaque mois un service qui comprend l'hébergement, la maintenance et souvent le nom de domaine. Vous démarrez sans avance de trésorerie, et vous arrêtez quand vous voulez si la formule est sans engagement.",
  },
  {
    type: "p",
    text: "Surveillez la durée d'engagement. Un contrat de 36 ou 48 mois financé par un organisme tiers, qu'on appelle location financière, vous oblige à payer jusqu'au bout même si le site ne vous apporte rien. Nous détaillons ce mécanisme et les recours dans l'article sur la [résiliation d'un contrat de site en location financière](/blog/resilier-contrat-site-internet-location-financiere/). Chez Sitaly, l'abonnement mensuel est sans engagement.",
  },
  { type: "h2", text: "Ce qui doit être compris dans le prix" },
  {
    type: "ul",
    items: [
      "L'hébergement et le certificat HTTPS, sans quoi les navigateurs affichent « non sécurisé ».",
      "Le nom de domaine, déposé à votre nom et non à celui du prestataire.",
      "Un site lisible sur téléphone : Google classe les sites à partir de leur version mobile ([documentation Google](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=fr)).",
      "Les réglages de base pour Google : un titre et une description par page, vos communes nommées.",
      "Un formulaire de contact ou de demande de devis.",
      "Les mentions légales, obligatoires pour toute entreprise ([fiche Entreprendre Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351)). Notre [générateur de mentions légales](/outils/generateur-mentions-legales/) les rédige gratuitement.",
    ],
  },
  { type: "h2", text: "Les pièges à éviter avant de signer" },
  {
    type: "ul",
    items: [
      "Un domaine au nom du prestataire : vous le perdez en partant, avec vos avis et votre historique.",
      "Un engagement long passé par un organisme de financement.",
      "Des modifications facturées à l'unité, sans tarif écrit.",
      "Une promesse de « première page Google » garantie : Google indique qu'on ne peut pas payer pour obtenir un meilleur classement local ([aide Google](https://support.google.com/business/answer/7091?hl=fr)).",
      "Un prix d'appel la première année, puis un renouvellement plus cher : lisez la ligne « renouvellement ».",
      "Un devis sans détail : demandez une ligne par poste (création, hébergement, domaine, maintenance, modifications).",
    ],
  },
  { type: "h2", text: "Combien de chantiers faut-il pour rembourser un site ?" },
  {
    type: "p",
    text: "Divisez le coût annuel du site par la marge que vous laisse un chantier moyen. Avec un abonnement à 398 € par an et 200 € de marge par chantier, deux chantiers par an remboursent le site. Avec un site à 3 000 € amorti sur trois ans, il en faut cinq la première année. Utilisez vos propres chiffres.",
  },
  {
    type: "p",
    text: "Pour savoir si votre site atteint ce seuil, demandez à chaque nouveau client comment il vous a trouvé et notez la réponse. Au bout de quelques mois, vous comparez le nombre de chantiers venus du site avec ce seuil. L'article sur la [rentabilité d'un site d'artisan](/blog/site-internet-artisan-rentabilite-roi/) détaille la méthode.",
  },
  { type: "h2", text: "Le coût qu'on oublie : votre temps" },
  {
    type: "p",
    text: "Un site gratuit qui vous prend trois week-ends n'est pas gratuit. Comptez les heures que vous passerez à écrire, à choisir des photos, à apprendre l'outil et à corriger. Multipliez-les par ce que vous facturez une heure de chantier. Ce calcul change souvent le classement des offres : une solution qui écrit les textes à votre place peut revenir moins cher qu'un éditeur bon marché que vous remplissez seul.",
  },
  {
    type: "p",
    text: "Le temps compte aussi après la mise en ligne. Un site qui affiche d'anciens horaires ou une prestation que vous ne faites plus envoie de mauvais signaux à vos clients. Choisissez une solution où modifier une ligne vous prend une minute, pas un devis.",
  },
  { type: "h2", text: "Ce que vous obtenez avec Sitaly, pour comparer" },
  {
    type: "p",
    text: "Sitaly écrit votre site à partir d'une phrase, le publie en une minute environ et vous laisse le modifier en écrivant ce que vous voulez changer. Le même abonnement comprend des [devis et factures](/produits/devis-et-factures/) avec acceptation en ligne et relance des impayés, la [prise de rendez-vous](/produits/prise-de-rendez-vous/) en Essentiel et Pro, et le [référencement SEO et GEO](/produits/referencement-seo-geo/). Si vous comparez avec un éditeur, nos pages [Sitaly ou Wix](/comparer/wix/) et [Sitaly ou WordPress](/comparer/wordpress/) mettent les deux côte à côte.",
  },
  {
    type: "p",
    text: "Le prix se lit mieux métier par métier. Nous avons posé les mêmes comparaisons, avec les pages à prévoir, pour la [création d'un site internet de serrurier](/site-internet-serrurier/), de [carreleur](/site-internet-carreleur/), de [peintre en bâtiment](/site-internet-peintre/) et de [plombier](/site-internet-plombier/). Les mêmes repères existent pour un site [de couvreur](/site-internet-couvreur/), [de maçon](/site-internet-macon/), [de menuisier](/site-internet-menuisier/), [de paysagiste](/site-internet-paysagiste/), [de chauffagiste](/site-internet-chauffagiste/), [d'électricien](/site-internet-electricien/).",
  },
  { type: "h2", text: "Questions fréquentes" },
  {
    type: "faq",
    items: [
      {
        q: "Le nom de domaine est-il compris dans le prix ?",
        a: "Pas toujours. Chez Wix, il est offert la première année avec un forfait annuel. Chez Sitaly, il est compris avec Essentiel et Pro et déposé à votre nom. Chez un freelance, il est souvent facturé à part : Codeur.com cite 10 à 50 € par an.",
      },
      {
        q: "Un site internet est-il une charge déductible ?",
        a: "Pour une entreprise, les dépenses liées au site sont en principe des charges professionnelles, mais le traitement dépend de votre statut et du montant. Demandez confirmation à votre expert-comptable.",
      },
      {
        q: "Que se passe-t-il si je veux changer de prestataire ?",
        a: "Si le domaine est à votre nom, vous le reliez au nouveau site. Récupérez aussi vos textes et vos photos. Sur un outil fermé, le site lui-même ne se transfère pas : vous le recréez ailleurs.",
      },
      {
        q: "Un site à zéro euro est-il sérieux ?",
        a: "Il peut l'être s'il présente clairement vos prestations, vos communes et vos coordonnées. Sa limite est souvent l'adresse : un sous-domaine du type votre-nom.sitaly.fr fait moins professionnel qu'un domaine à votre nom.",
      },
      {
        q: "Comment comparer deux devis ?",
        a: "Demandez le détail ligne par ligne : création, hébergement, domaine, maintenance, nombre de modifications comprises, durée d'engagement. Comparez ensuite le total sur trois ans.",
      },
    ],
  },
  { type: "h2", text: "Notre conseil" },
  {
    type: "p",
    text: "Commencez par ce qui ne coûte rien : créez une première version de votre site dans [l'application Sitaly](https://app.sitaly.fr), sans compte ni carte. Vous verrez votre site entier avant de payer quoi que ce soit, et vous saurez si vous avez besoin de plus. Si votre projet demande un vrai sur-mesure, vous aurez au moins une base claire à montrer à un freelance ou à une agence.",
  },
  {
    type: "p",
    text: "Les étapes de la création, les modèles par métier et la grille de prix tiennent sur une page : [créer un site internet d'artisan](/creer-site-internet-artisan/).",
  },
];
