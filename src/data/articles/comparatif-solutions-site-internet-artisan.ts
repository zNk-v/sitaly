import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « comparatif-solutions-site-internet-artisan ». Ses métadonnées vivent dans
    src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "Tapez « site internet couvreur » ou « site internet plombier » sur Google : vous tombez sur des offres gratuites, à quelques dizaines d'euros par mois, à plusieurs centaines par mois avec de la publicité, ou à plusieurs milliers d'euros en une fois. Le mot « site » recouvre des produits qui n'ont presque rien en commun. Cet article range ces offres en six familles, dit ce que chacune comprend, ce qu'elle coûte quand une source publique le permet, et pour quel artisan elle convient.",
  },
  {
    type: "p",
    text: "Une précision avant de commencer : Sitaly fait partie de ce comparatif, dans la famille des applications d'IA. Nous indiquons aussi les cas où une autre famille vous conviendra mieux.",
  },
  { type: "h2", text: "Quelle est la meilleure solution pour créer un site d'artisan ?" },
  {
    type: "p",
    text: "Celle qui correspond à votre temps et à votre budget. Pour être en ligne vite et modifier vous-même, une application d'IA suffit. Pour une fonction précise comme une boutique, un éditeur. Pour tout déléguer avec un budget de plusieurs milliers d'euros, un freelance ou une agence. Évitez dans tous les cas les engagements longs.",
  },
  { type: "h2", text: "Les six familles d'offres" },
  {
    type: "table",
    caption:
      "Prix publics aux dates indiquées : Sitaly (novembre 2026), Wix (relevé du 30 octobre 2026), Codeur.com (mars 2025), HubSpot France (mai 2026). Sans source publique, nous n'indiquons pas de prix.",
    headers: ["Famille", "Prix", "Délai", "Ce qui manque le plus souvent"],
    rows: [
      [
        "Application d'IA (Sitaly)",
        "Aperçu gratuit, puis 14 jours d'essai gratuit, puis 39 €/mois, ou 398 €/an avec domaine",
        "Environ une minute",
        "Boutique en ligne, mise en page entièrement libre",
      ],
      [
        "Éditeur à modèles (Wix, Squarespace, WordPress.com)",
        "À partir de 16,80 €/mois TTC en annuel chez Wix",
        "Plusieurs soirées",
        "Les textes, le référencement, votre temps",
      ],
      [
        "Abonnement d'agence spécialisée",
        "Variable selon le prestataire, sur devis",
        "Quelques jours à quelques semaines",
        "La propriété du domaine, la liberté de partir",
      ],
      [
        "Offre tout compris avec publicité",
        "Variable, budget publicitaire inclus ou non",
        "Quelques semaines",
        "La part réelle de budget versée à Google",
      ],
      [
        "Création à l'achat (freelance)",
        "500 à 2 000 € en moyenne pour un site vitrine simple",
        "Plusieurs semaines",
        "La maintenance et les modifications après livraison",
      ],
      [
        "Création à l'achat (agence)",
        "2 000 à 10 000 € pour un site sur mesure",
        "Plusieurs semaines à plusieurs mois",
        "La maintenance et les modifications après livraison",
      ],
    ],
  },
  {
    type: "p",
    text: "Sources des prix : la page [Tarifs](/tarifs/) de Sitaly, la [page tarifs de Wix](https://fr.wix.com/pricing) relevée le 30 octobre 2026, [Codeur.com](https://www.codeur.com/pages/prix-site-internet) pour le freelance et [HubSpot France](https://blog.hubspot.fr/website/combien-coute-un-site-internet) pour l'agence.",
  },
  { type: "h2", text: "L'application d'IA : rapide, et vous gardez la main" },
  {
    type: "p",
    text: "Vous décrivez votre activité en une phrase, l'IA écrit le site complet et le publie. Chez Sitaly, la première version est en ligne en une minute environ, et vous la modifiez en écrivant ce que vous voulez changer. L'aperçu est gratuit : vous voyez votre site entier sans compte ni carte. Pour le mettre en ligne, Essentiel (39 € par mois après 14 jours d'essai gratuit, ou 398 € par an) et Pro (79 € par mois ou 806 € par an) comprennent un nom de domaine en .fr ou en .com déposé à votre nom. L'abonnement mensuel est sans engagement.",
  },
  {
    type: "p",
    text: "La limite tient au principe : l'IA écrit à partir de ce que vous lui donnez. Si vous décrivez « plombier », vous obtenez un site de plombier correct. Si vous décrivez vos vraies prestations, vos communes, vos qualifications et ajoutez vos photos de chantier, vous obtenez votre site. Sitaly fait des sites vitrines : pour vendre des produits en ligne, un éditeur avec boutique conviendra mieux.",
  },
  { type: "h2", text: "L'éditeur à modèles : complet, mais c'est vous qui construisez" },
  {
    type: "p",
    text: "Wix, Squarespace ou WordPress.com vous donnent des modèles et un éditeur par blocs. Ces outils savent tout faire, boutique et réservations comprises. Ils ne rédigent pas à votre place, ne choisissent pas vos mots-clés et ne travaillent pas votre fiche Google. Pour un artisan qui a du temps l'hiver et le goût de l'écriture, c'est une option honnête. Pour les autres, le site reste souvent inachevé. Comparez avec nos pages [Sitaly ou Wix](/comparer/wix/) et [Sitaly ou Squarespace](/comparer/squarespace/).",
  },
  { type: "h2", text: "L'abonnement d'agence spécialisée : lire le périmètre, pas le prix" },
  {
    type: "p",
    text: "Une agence construit le site, l'héberge, le maintient et fait les modifications contre une mensualité. Deux offres au même prix peuvent aller d'un site de cinq pages sans suivi à un site découpé en prestations et en communes, avec fiche Google travaillée. Le prix mensuel ne suffit pas à comparer.",
  },
  { type: "h3", text: "Les quatre questions à poser par écrit" },
  {
    type: "ul",
    items: [
      "Le nom de domaine est-il déposé à mon nom, et le récupérerai-je si j'arrête ? Vous pouvez vérifier le titulaire d'un .fr avec le [service Whois de l'Afnic](https://www.afnic.fr/noms-de-domaine/tout-savoir/whois-trouver-un-nom-de-domaine/).",
      "Y a-t-il une durée d'engagement, un organisme de financement, et quel est le préavis exact ?",
      "Combien de pages sont prévues, et combien de modifications sont comprises chaque mois ?",
      "Qui gère la fiche Google, et à quel compte est-elle rattachée ?",
    ],
  },
  { type: "h2", text: "L'offre tout compris avec publicité : mesurer avant de signer" },
  {
    type: "p",
    text: "Certaines offres regroupent le site, le référencement et des campagnes Google Ads dans une mensualité. L'intérêt : des appels dès les premières semaines, pendant que le référencement naturel se met en place. Le point à vérifier : la part de la mensualité réellement versée à Google en publicité, et l'accès à votre compte publicitaire pour la contrôler.",
  },
  {
    type: "p",
    text: "Pour estimer ce qu'un budget produit sur votre métier et votre zone, utilisez le [calculateur de budget Google Ads pour artisan](/outils/budget-google-ads-artisan/) avant de signer. Si le budget publicitaire n'est pas écrit noir sur blanc dans le contrat, demandez-le.",
  },
  { type: "h2", text: "La création à l'achat : vous êtes propriétaire, et seul ensuite" },
  {
    type: "p",
    text: "Un freelance ou une agence conçoit le site, vous le payez une fois, il vous appartient. C'est la solution la plus personnalisable. Selon Codeur.com, un site vitrine simple fait par un freelance coûte en moyenne 500 à 2 000 €, et un contrat de maintenance 200 à 500 € par an. HubSpot France situe un site sur mesure d'agence entre 2 000 et 10 000 €. Le coût réel apparaît après la livraison : hébergement, mises à jour de sécurité, modifications facturées. Notre page [Sitaly ou une agence web](/comparer/agence/) détaille quand cette route se justifie.",
  },
  { type: "h2", text: "Faire soi-même sur WordPress : gratuit en licence, cher en temps" },
  {
    type: "p",
    text: "WordPress installé chez un hébergeur ne coûte presque rien en licence. Vous payez l'hébergement, parfois un thème et des extensions, et surtout votre temps : installation, mises à jour, sauvegardes, sécurité. C'est la route la plus libre et la plus exigeante. Elle convient à un artisan qui aime l'informatique ou qui a un proche pour s'en occuper. Le comparatif [Sitaly ou WordPress](/comparer/wordpress/) détaille ce que vous gérez vous-même.",
  },
  { type: "h2", text: "Le piège commun à toutes les familles : l'engagement long" },
  {
    type: "p",
    text: "Quelle que soit la famille, méfiez-vous des contrats de 36 ou 48 mois qui passent par un organisme de financement distinct du prestataire. On parle de location financière. Le loyer reste dû même si le site ne vous apporte rien, et la sortie anticipée coûte en général tous les loyers restants. Nous détaillons les recours, dont le droit de rétractation des petites entreprises démarchées, dans l'article sur la [résiliation d'un contrat de site en location financière](/blog/resilier-contrat-site-internet-location-financiere/).",
  },
  { type: "h2", text: "Comment comparer deux offres de site au même prix ?" },
  {
    type: "p",
    text: "Comparez le périmètre écrit, pas le montant. Notez pour chaque offre : propriété du domaine, durée d'engagement, nombre de pages, modifications comprises, fiche Google, hébergement et maintenance. Calculez ensuite le total sur trois ans. L'offre la moins chère sur le papier devient souvent la plus chère quand une ligne manque.",
  },
  {
    type: "p",
    text: "Une méthode simple : faites un tableau avec une colonne par offre et une ligne par question ci-dessus. Remplissez-le à partir des documents écrits, pas de ce qu'a dit le commercial. Une case vide est une réponse : ce point n'est pas compris.",
  },
  { type: "h2", text: "Quelle solution pour quel artisan ?" },
  {
    type: "ul",
    items: [
      "Vous travaillez surtout au bouche-à-oreille et voulez être trouvable sur votre nom : une application d'IA en formule d'entrée de gamme suffit.",
      "Vous voulez des demandes régulières sur votre zone et gérer vos devis au même endroit : une application d'IA avec domaine, [devis et factures](/produits/devis-et-factures/) et [avis Google](/produits/avis-google/).",
      "Vous aimez construire et voulez une boutique : un éditeur à modèles.",
      "Vous avez besoin d'appels tout de suite : ajoutez de la publicité Google Ads, avec un budget séparé et visible.",
      "Vous voulez un site très personnalisé et avez le budget pour le faire maintenir : un freelance ou une agence.",
    ],
  },
  {
    type: "p",
    text: "Pour voir à quoi ressemble un site fait pour votre métier, ouvrez un modèle : [couvreur](/modeles/couvreur/), [plombier](/modeles/plombier/), [électricien](/modeles/electricien/) ou la liste complète des [modèles par métier](/modeles/).",
  },
  {
    type: "p",
    text: "Le bon choix dépend aussi du métier. Les pages [création de site pour plombier](/site-internet-plombier/), [pour serrurier](/site-internet-serrurier/), [pour carreleur](/site-internet-carreleur/) et [pour peintre en bâtiment](/site-internet-peintre/) comparent agence, freelance, outil à modèles et IA.",
  },
  { type: "h2", text: "Questions fréquentes" },
  {
    type: "faq",
    items: [
      {
        q: "Un site à petit prix peut-il se classer sur Google ?",
        a: "Google indique qu'on ne peut pas payer pour obtenir un meilleur classement local, et qu'il classe les résultats surtout selon la pertinence, la distance et la notoriété ([aide Google](https://support.google.com/business/answer/7091?hl=fr)). Un site peu cher qui nomme vos prestations et vos communes, relié à une fiche Google avec des avis, peut passer devant un site cher et vide.",
      },
      {
        q: "Faut-il choisir une agence spécialisée dans mon métier ?",
        a: "La spécialisation aide si elle se traduit par des pages et des arguments propres à votre métier. Demandez à voir des sites livrés pour des artisans de votre secteur, en ligne, et vérifiez qu'ils ne se ressemblent pas tous.",
      },
      {
        q: "Peut-on changer de famille plus tard ?",
        a: "Oui, si le nom de domaine est à votre nom. Vous créez le nouveau site, vous reprenez vos textes et photos, puis vous reliez le domaine. Lisez notre article sur la [refonte d'un site d'artisan](/blog/refonte-site-artisan-quand-comment/) pour ne pas perdre votre référencement.",
      },
      {
        q: "Où se situe Sitaly dans ce comparatif ?",
        a: "Dans la famille des applications d'IA : site écrit à partir d'une phrase et aperçu gratuit, puis en ligne à 39 € par mois après 14 jours d'essai gratuit, avec le domaine à votre nom, sans engagement au mois. Sitaly ne fait pas de boutique en ligne.",
      },
    ],
  },
  {
    type: "p",
    text: "Le plus simple pour comparer reste d'essayer : créez une première version de votre site dans [l'application Sitaly](https://app.sitaly.fr), gratuitement, et mettez-la à côté des autres offres que vous avez reçues.",
  },
  {
    type: "p",
    text: "Une fois votre famille d'outils choisie, la méthode pas à pas : [créer un site internet d'artisan](/creer-site-internet-artisan/).",
  },
];
