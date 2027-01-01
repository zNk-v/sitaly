import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « creation-site-internet-artisan-guide ». Ses métadonnées vivent dans
    src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page.

    Recentré le 16 novembre 2026 (SITA-14) : la page pilier
    /creer-site-internet-artisan/ prend l'intention « par où je commence », et
    l'article garde ce qu'il est seul à porter, sources à l'appui — les
    obligations d'affichage, le budget relevé chez chaque acteur et la méthode
    en sept étapes. Les intertitres qui reprenaient mot pour mot ceux du pilier
    ont été réécrits ; aucune section n'a été supprimée. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "Un client vous appelle sur recommandation. Avant de composer votre numéro, il tape le nom de votre entreprise sur son téléphone. S'il trouve un site clair, avec vos chantiers, votre zone et un numéro qui s'appelle d'un doigt, il vous appelle. S'il ne trouve rien, il appelle peut-être le suivant de la liste. Ce guide détaille ce que la loi vous oblige à afficher, ce que chaque route coûte en argent et en temps d'après des sources datées, et la méthode en sept étapes. Si votre question est plutôt par où commencer, la page [créer un site internet d'artisan](/creer-site-internet-artisan/) y répond en une page.",
  },
  {
    type: "p",
    text: "Il s'adresse aux plombiers, électriciens, couvreurs, menuisiers, peintres, maçons, paysagistes et à tous les artisans qui travaillent sur une zone. Les exemples parlent de chantiers, mais la méthode vaut aussi pour un commerce ou un indépendant.",
  },
  { type: "h2", text: "Faut-il vraiment un site internet quand on est artisan ?" },
  {
    type: "p",
    text: "Oui, si vous voulez des clients qui ne vous connaissent pas encore. Une fiche Google suffit pour afficher un numéro et des avis. Le site, lui, montre vos réalisations, vos prestations et vos communes, et vous appartient. Il rassure le client recommandé et donne à Google de quoi vous classer sur « métier + ville ».",
  },
  {
    type: "p",
    text: "Un site ne remplace pas le bouche-à-oreille, il le prolonge. Le voisin qui vous recommande donne votre nom ; le site confirme que vous existez, que vous faites ce type de travaux et que vous intervenez dans sa commune. Pour le client qui cherche sans recommandation, le site et la fiche Google sont souvent les seuls éléments qu'il voit de vous avant d'appeler.",
  },
  {
    type: "p",
    text: "Google le dit lui-même : les résultats locaux sont classés surtout selon la pertinence, la distance et la notoriété, et la notoriété tient compte des sites qui parlent de vous et de vos avis ([aide Google sur le classement local](https://support.google.com/business/answer/7091?hl=fr)). Un site bien rempli nourrit la pertinence : il dit à Google ce que vous faites et où.",
  },
  { type: "h2", text: "Ce que le client cherche, et ce que la loi vous oblige à afficher" },
  {
    type: "p",
    text: "Un site d'artisan n'a pas besoin de dizaines de pages. Il doit répondre vite aux questions que se pose un client avant d'appeler : faites-vous ce travail, venez-vous chez moi, êtes-vous sérieux, comment vous joindre.",
  },
  {
    type: "ul",
    items: [
      "Votre numéro de téléphone en haut de chaque page, cliquable sur mobile.",
      "La liste précise de vos prestations, avec les mots que vos clients utilisent : « remplacement de chauffe-eau » plutôt que « tous travaux de plomberie ».",
      "Les communes où vous intervenez, écrites en toutes lettres.",
      "Des photos de vos propres chantiers, avant et après si possible.",
      "Vos avis clients, ou un lien vers votre fiche Google.",
      "Un formulaire de demande de devis court : nom, téléphone, commune, besoin.",
      "Vos qualifications et votre assurance, si votre métier en exige une.",
      "Les mentions légales et la politique de confidentialité.",
    ],
  },
  { type: "h3", text: "Les mentions légales obligatoires" },
  {
    type: "p",
    text: "Le site d'une entreprise, société ou entreprise individuelle, doit afficher des mentions obligatoires. Pour un artisan en entreprise individuelle, la fiche officielle cite notamment vos nom et prénom suivis de « entrepreneur individuel » ou « EI », l'adresse, un e-mail et un téléphone, le numéro d'immatriculation au registre national des entreprises, le numéro de TVA s'il s'applique, et le nom, l'adresse et le téléphone de l'hébergeur ([fiche Entreprendre Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351)). La même fiche indique jusqu'à 75 000 € d'amende pour une entreprise individuelle qui ne les affiche pas.",
  },
  {
    type: "p",
    text: "Si votre site collecte des données (formulaire de contact) ou dépose des cookies de mesure d'audience ou de publicité, ajoutez une politique de confidentialité et, quand le consentement est requis, un bandeau qui permet d'accepter ou de refuser aussi facilement ([règles de la CNIL sur les cookies](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies)). Pour rédiger la page sans erreur, utilisez le [générateur de mentions légales](/outils/generateur-mentions-legales/).",
  },
  { type: "h3", text: "Les obligations propres aux métiers du bâtiment" },
  {
    type: "ul",
    items: [
      "Assurance : si votre métier relève de la décennale, vous joignez l'attestation d'assurance à vos devis et à vos factures ([article L243-2 du Code des assurances](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031010272)). Pour une autre assurance professionnelle obligatoire, vous indiquez sur ces documents l'assurance, les coordonnées de l'assureur et la zone couverte ([article L132-1 du Code de l'artisanat](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047362294)). L'afficher aussi sur le site rassure le client.",
      "Dépannage, réparation, entretien : un arrêté du 24 janvier 2017 oblige les professionnels de ces prestations (plomberie, électricité, serrurerie, menuiserie, peinture, entre autres) à rendre leurs prix accessibles, y compris sur leur site internet, avec le taux horaire de main-d'œuvre TTC ([arrêté sur Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000033935513)).",
      "Label RGE : si vous l'avez, affichez-le et vérifiez que votre entreprise apparaît dans l'[annuaire officiel France Rénov'](https://france-renov.gouv.fr/annuaire-rge), où vos clients le contrôlent.",
    ],
  },
  { type: "h2", text: "Combien coûte un site internet pour un artisan ?" },
  {
    type: "p",
    text: "Tout dépend de qui fait le travail. Avec une application d'IA comme Sitaly, l'aperçu du site est gratuit, puis la mise en ligne coûte 39 € par mois après 14 jours d'essai gratuit, nom de domaine compris. Un éditeur comme Wix démarre autour de 17 € par mois. Un freelance demande en général 500 à 2 000 € pour un site vitrine simple, une agence davantage.",
  },
  {
    type: "p",
    text: "Ces montants viennent de sources datées. Pour Sitaly, la grille est sur la page [Tarifs](/tarifs/). Pour Wix, le forfait Light était affiché à 16,80 € par mois TTC en paiement annuel lors de notre relevé du 2 janvier 2027 sur la [page tarifs de Wix](https://fr.wix.com/pricing). Pour un freelance, la plateforme Codeur.com indique qu'un site vitrine simple coûte en moyenne 500 à 2 000 € ([Codeur.com, page modifiée en mars 2025](https://www.codeur.com/pages/prix-site-internet)). Pour un site sur mesure confié à une agence, HubSpot France cite 2 000 à 10 000 € ([HubSpot, mis à jour le 22 mai 2026](https://blog.hubspot.fr/website/combien-coute-un-site-internet)).",
  },
  {
    type: "p",
    text: "Ajoutez les frais qui reviennent chaque année. Codeur.com cite 10 à 50 € par an pour un nom de domaine et 200 à 500 € par an pour un contrat de maintenance chez un prestataire. Avec un abonnement tout compris, ces frais sont déjà dans la mensualité : lisez la ligne qui le confirme avant de signer.",
  },
  { type: "h2", text: "Application d'IA, éditeur ou prestataire : qui fait le travail" },
  {
    type: "p",
    text: "Vous avez trois routes : une application d'IA qui écrit le site pour vous, un éditeur où vous le construisez vous-même, ou un professionnel (freelance ou agence) que vous payez pour le faire. Aucune n'est la bonne pour tout le monde. Le tableau ci-dessous compare le coût, le temps et ce qui reste à votre charge.",
  },
  {
    type: "table",
    caption:
      "Sources : grille Sitaly (janvier 2027), page tarifs Wix relevée le 2 janvier 2027, Codeur.com (mars 2025), HubSpot France (mai 2026). Les délais sont des ordres de grandeur.",
    headers: [
      "Route",
      "Coût",
      "Temps avant d'être en ligne",
      "Ce que vous faites",
      "Ce qui reste à votre charge",
    ],
    rows: [
      [
        "Application d'IA (Sitaly)",
        "Aperçu gratuit, puis 14 jours d'essai gratuit, puis 39 €/mois, ou 398 €/an (Essentiel), domaine compris",
        "Environ une minute pour la première version",
        "Décrire votre activité en une phrase, relire, ajouter vos photos",
        "Vos photos et vos retouches, que vous écrivez à l'IA",
      ],
      [
        "Éditeur à modèles (Wix)",
        "À partir de 16,80 €/mois TTC en annuel (forfait Light)",
        "De quelques soirées à plusieurs jours selon le nombre de pages",
        "Choisir un modèle, écrire chaque texte, placer chaque bloc",
        "Les textes, le référencement, les mises à jour de contenu",
      ],
      [
        "Freelance",
        "500 à 2 000 € en moyenne pour un site vitrine simple, plus hébergement et maintenance",
        "Plusieurs semaines : échanges, maquette, relectures",
        "Fournir textes, photos, validations",
        "Les modifications après livraison, souvent facturées",
      ],
      [
        "Agence web",
        "2 000 à 10 000 € pour un site sur mesure, plus maintenance",
        "Plusieurs semaines à plusieurs mois",
        "Rendez-vous, validations",
        "Le budget, et la dépendance à l'agence pour chaque changement",
      ],
    ],
  },
  { type: "h3", text: "Route 1 : une application d'IA comme Sitaly" },
  {
    type: "p",
    text: "Vous écrivez une phrase sur votre activité, par exemple « plombier chauffagiste à Melun, dépannage et salles de bain ». L'IA écrit le site complet, le publie en une minute environ sur votre-nom.sitaly.fr, et vous le modifiez ensuite en écrivant ce que vous voulez changer : « ajoute une section sur les pompes à chaleur », « mets ma photo de camion en haut ». Avec les formules Essentiel et Pro, un nom de domaine en .fr ou en .com est compris et déposé à votre nom.",
  },
  {
    type: "p",
    text: "Ce qui joue pour : le prix, le délai, et le fait de garder la main sans apprendre un logiciel. Sitaly réunit aussi au même endroit les [devis et factures](/produits/devis-et-factures/) avec relance des impayés, la [prise de rendez-vous](/produits/prise-de-rendez-vous/) en Essentiel et Pro, et la gestion de vos [avis Google](/produits/avis-google/). Ce qui joue contre : Sitaly fait des sites vitrines, pas de boutique en ligne, et la mise en page suit des thèmes adaptés à votre métier au lieu d'un dessin entièrement libre. Le détail face aux autres outils est sur nos pages [Sitaly ou Wix](/comparer/wix/), [Sitaly ou WordPress](/comparer/wordpress/) et [Sitaly ou Squarespace](/comparer/squarespace/).",
  },
  { type: "h3", text: "Route 2 : un éditeur à faire soi-même (Wix, WordPress, Squarespace)" },
  {
    type: "p",
    text: "Vous choisissez un modèle et vous remplissez chaque page. Ces outils sont complets : boutique, réservations, centaines de modèles. Le coût en argent reste modéré ; le coût en temps est le vôtre. Il faut écrire tous les textes, trouver les mots que tapent vos clients, régler les titres de pages pour Google, puis tenir le site à jour. Avec WordPress installé chez un hébergeur, s'ajoutent les mises à jour des extensions et la sécurité.",
  },
  {
    type: "p",
    text: "Cette route convient si vous aimez construire, si vous avez du temps l'hiver ou si votre projet demande une fonction précise, comme une boutique. Elle convient moins si votre site risque de rester à moitié fini parce que les chantiers passent avant.",
  },
  { type: "h3", text: "Route 3 : un freelance ou une agence" },
  {
    type: "p",
    text: "Vous déléguez la conception. Un bon professionnel vous pose les bonnes questions, rédige, photographie parfois, et vous livre un site fait pour vous. C'est la route la plus personnalisée, et la plus chère. Le coût réel apparaît après la livraison : hébergement, maintenance, et chaque modification passe par le prestataire. Notre page [Sitaly ou une agence web](/comparer/agence/) détaille quand chaque option se justifie.",
  },
  {
    type: "p",
    text: "Avant de signer, demandez par écrit : à qui appartient le nom de domaine, quelle est la durée d'engagement, combien coûte une modification, et ce qui se passe si vous arrêtez. Méfiez-vous des contrats de 36 ou 48 mois financés par un organisme tiers : nous expliquons pourquoi dans l'article sur la [résiliation d'un contrat de site en location financière](/blog/resilier-contrat-site-internet-location-financiere/).",
  },
  { type: "h3", text: "Quelle route pour quel artisan ?" },
  {
    type: "ul",
    items: [
      "Vous voulez être en ligne cette semaine, pour un budget mensuel modeste, et modifier le site vous-même : une application d'IA.",
      "Vous aimez construire et vous avez besoin d'une fonction précise, comme une boutique : un éditeur.",
      "Vous avez un budget de plusieurs milliers d'euros, un projet particulier et l'envie de tout déléguer : un freelance ou une agence.",
    ],
  },
  { type: "h2", text: "Combien de temps faut-il pour créer un site d'artisan ?" },
  {
    type: "p",
    text: "Avec une application d'IA, la première version est en ligne en une minute environ ; comptez ensuite une heure pour relire et ajouter vos photos. Avec un éditeur, prévoyez plusieurs soirées. Avec un freelance ou une agence, le projet prend plusieurs semaines, le temps des échanges, de la maquette et des relectures.",
  },
  {
    type: "p",
    text: "Le délai qui compte le plus est souvent le vôtre : rassembler les photos de chantier, choisir les prestations à mettre en avant, écrire la liste des communes. Préparez ces éléments avant de commencer, quelle que soit la route choisie.",
  },
  { type: "h2", text: "Créer votre site d'artisan en sept étapes" },
  { type: "h3", text: "1. Choisir votre nom et votre nom de domaine" },
  {
    type: "p",
    text: "Le nom de domaine est votre adresse sur internet, par exemple martin-plomberie.fr. Gardez-le court, sans tiret inutile, proche du nom de votre entreprise. Vérifiez sa disponibilité avec notre outil [vérifier un nom de domaine](/outils/verifier-nom-de-domaine/). Si vous créez votre entreprise, le [générateur de nom d'entreprise](/outils/generateur-nom-entreprise/) vous donne des idées. Quel que soit votre prestataire, exigez que le domaine soit déposé à votre nom : c'est lui qui porte votre réputation en ligne.",
  },
  { type: "h3", text: "2. Lister vos prestations et vos communes" },
  {
    type: "p",
    text: "Écrivez sur une feuille vos cinq à dix prestations principales, avec les mots de vos clients. Puis la liste des communes où vous acceptez d'intervenir. Cette liste sert deux fois : sur le site, et dans votre fiche Google, qui accepte jusqu'à 20 zones desservies ([aide Google sur les zones desservies](https://support.google.com/business/answer/9157481?hl=fr)).",
  },
  { type: "h3", text: "3. Rassembler vos photos" },
  {
    type: "p",
    text: "Vos propres photos valent mieux que des images de banque : le client reconnaît un vrai chantier. Prenez l'habitude de photographier avant et après chaque intervention, à la lumière du jour, en format horizontal. Une dizaine de bonnes photos suffit pour démarrer.",
  },
  { type: "h3", text: "4. Créer le site" },
  {
    type: "p",
    text: "Avec Sitaly, ouvrez [l'application](https://app.sitaly.fr), décrivez votre activité en une phrase, et l'IA écrit le site. Partez d'un [modèle par métier](/modeles/) si vous voulez voir le résultat avant. Avec un éditeur, choisissez un modèle sobre et remplissez chaque page. Avec un prestataire, transmettez votre liste de prestations, vos communes et vos photos dès le premier rendez-vous.",
  },
  { type: "h3", text: "5. Ajouter les mentions légales et vérifier le mobile" },
  {
    type: "p",
    text: "Ajoutez la page de mentions légales, puis ouvrez votre site sur votre téléphone. Le numéro s'appelle-t-il d'un doigt ? Le formulaire se remplit-il sans zoomer ? Google indexe et classe les sites à partir de leur version mobile ([documentation Google sur l'indexation mobile](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=fr)) : la version téléphone compte plus que la version ordinateur.",
  },
  { type: "h3", text: "6. Relier votre fiche Google" },
  {
    type: "p",
    text: "Créez ou complétez votre fiche d'établissement Google, avec le lien vers votre site. Google demande d'utiliser votre vrai nom d'entreprise, sans ajouter de mots-clés ni de ville, et de choisir le moins de catégories possible ([consignes Google](https://support.google.com/business/answer/3038177?hl=fr)). Si vous travaillez chez vos clients sans les recevoir, retirez l'adresse et indiquez vos zones desservies. Notre outil [audit de fiche Google](/outils/audit-fiche-google/) liste ce qui manque.",
  },
  { type: "h3", text: "7. Demander des avis et suivre les résultats" },
  {
    type: "p",
    text: "Après chaque chantier réussi, envoyez à votre client le lien vers votre fiche Google. Google autorise à demander des avis, mais interdit d'offrir une remise ou un cadeau en échange ([conseils Google pour obtenir des avis](https://support.google.com/business/answer/3474122?hl=fr)). Ensuite, demandez à chaque nouveau client comment il vous a trouvé, et notez la réponse : au bout de trois mois, vous saurez ce que le site vous apporte.",
  },
  { type: "h2", text: "Par où commencer selon votre métier" },
  {
    type: "p",
    text: "Chaque métier a ses questions. Un plombier doit montrer qu'il intervient vite ; un couvreur, qu'il est assuré et qu'il sait monter sur un toit en sécurité ; un paysagiste, de belles photos de jardins. Les [modèles Sitaly](/modeles/) partent de ces différences. Vous pouvez en ouvrir un, voir la structure, puis créer votre propre site à partir de votre phrase.",
  },
  {
    type: "ul",
    items: [
      "[Modèle de site pour plombier](/modeles/plombier/) : urgence, zones, prestations de dépannage.",
      "[Modèle de site pour électricien](/modeles/electricien/) : mise aux normes, dépannage, bornes de recharge.",
      "[Modèle de site pour couvreur](/modeles/couvreur/) : réfection, zinguerie, photos de toitures.",
      "[Modèle de site pour menuisier](/modeles/menuisier/) : fabrication, pose, réalisations sur mesure.",
      "[Modèle de site pour peintre](/modeles/peintre/) : intérieur, façade, avant et après.",
      "[Modèle de site pour maçon](/modeles/macon/) : extension, rénovation, gros œuvre.",
      "[Modèle de site pour paysagiste](/modeles/paysagiste/) : création et entretien de jardins.",
      "[Modèle de site pour artisan](/modeles/artisan/) : la base pour les autres métiers.",
    ],
  },
  { type: "h2", text: "Être trouvé sur Google : les bases à régler dès le départ" },
  {
    type: "p",
    text: "Un site en ligne n'est pas encore un site trouvé. Pour apparaître sur « électricien + votre ville », trois éléments pèsent : votre fiche Google, le contenu de votre site et vos avis. Notre article sur le [référencement local pour artisan](/blog/referencement-local-google-artisan/) détaille la méthode ; voici les réglages à faire dès la création.",
  },
  {
    type: "ul",
    items: [
      "Un titre de page par prestation, qui contient le métier et la ville : « Électricien à Meaux, dépannage et mise aux normes ».",
      "Le nom, l'adresse et le téléphone identiques sur le site, la fiche Google et les annuaires.",
      "Un site rapide sur mobile. Google recommande un affichage du contenu principal en moins de 2,5 secondes, une réaction aux clics en moins de 200 millisecondes et une mise en page qui ne saute pas ([Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals?hl=fr)). Testez votre site sur [PageSpeed Insights](https://pagespeed.web.dev/).",
      "Des données structurées qui décrivent votre entreprise à Google ([documentation LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=fr)). Sitaly les ajoute à chaque page, avec le [référencement SEO et GEO](/produits/referencement-seo-geo/) compris dans toutes les formules.",
      "Si vous intervenez dans plusieurs communes, des pages ou des contenus propres à chacune, jamais copiés-collés : lisez notre méthode pour les [pages par ville](/blog/seo-local-villes-pages-artisan/).",
    ],
  },
  {
    type: "p",
    text: "Personne ne peut vous promettre la première place sur Google. Méfiez-vous d'un vendeur qui la garantit : Google affirme qu'on ne peut pas payer pour obtenir un meilleur classement local.",
  },
  { type: "h2", text: "Les erreurs qui coûtent des clients" },
  {
    type: "ul",
    items: [
      "Un numéro de téléphone caché en bas de page, ou non cliquable sur mobile.",
      "Des photos de banque d'images à la place de vos chantiers.",
      "Des prestations vagues : « tous travaux » ne correspond à aucune recherche.",
      "Aucune commune citée : Google ne sait pas où vous travaillez.",
      "Un nom de domaine déposé au nom du prestataire, que vous perdez en partant.",
      "Un contrat long et irrévocable, signé dans l'urgence après un démarchage.",
      "Un site jamais mis à jour : horaires faux, ancien numéro, prestations arrêtées.",
    ],
  },
  { type: "h2", text: "Combien un site doit-il vous rapporter ?" },
  {
    type: "p",
    text: "Personne ne peut vous donner un nombre d'appels garanti : il dépend de votre métier, de votre ville et de vos concurrents. Le calcul utile se fait avec vos propres chiffres : combien de chantiers par an faut-il pour couvrir le coût du site ? Avec un abonnement à 398 € par an et une marge de 300 € par chantier, deux chantiers suffisent. Notre article sur la [rentabilité d'un site d'artisan](/blog/site-internet-artisan-rentabilite-roi/) vous donne la méthode pas à pas.",
  },
  {
    type: "p",
    text: "Chaque métier a ses pages utiles. Voyez lesquelles prévoir pour un [site internet de plombier](/site-internet-plombier/), un [site internet de peintre en bâtiment](/site-internet-peintre/), un [site internet de carreleur](/site-internet-carreleur/) ou un [site internet de serrurier](/site-internet-serrurier/). Le même plan existe pour [couvreur](/site-internet-couvreur/), [maçon](/site-internet-macon/), [menuisier](/site-internet-menuisier/), [paysagiste](/site-internet-paysagiste/), [chauffagiste](/site-internet-chauffagiste/), [électricien](/site-internet-electricien/).",
  },
  { type: "h2", text: "Questions fréquentes" },
  {
    type: "faq",
    items: [
      {
        q: "Combien de pages doit avoir le site d'un artisan ?",
        a: "Une page d'accueil, une page par prestation principale, une page de réalisations, une page contact et les mentions légales suffisent pour démarrer. Ajoutez ensuite des pages ou des articles quand vous avez du contenu réel à montrer, comme un chantier dans une nouvelle commune.",
      },
      {
        q: "Dois-je afficher mes prix sur mon site ?",
        a: "Si vous faites du dépannage, de la réparation ou de l'entretien dans le bâtiment, oui : l'arrêté du 24 janvier 2017 vous oblige à rendre vos prix accessibles, y compris sur votre site internet, avec le taux horaire de main-d'œuvre TTC. Pour les autres prestations, aucun texte ne l'impose, et un ordre de grandeur rassure quand même le client qui hésite à appeler.",
      },
      {
        q: "Une fiche Google ne suffit-elle pas ?",
        a: "Elle suffit pour afficher un numéro et des avis. Le site ajoute vos prestations détaillées, vos réalisations et vos communes, que la fiche ne peut pas contenir avec autant de détails, et c'est une adresse qui vous appartient.",
      },
      {
        q: "Le nom de domaine doit-il être à mon nom ?",
        a: "Oui. S'il est au nom du prestataire, vous risquez de le perdre en changeant de solution. Vous pouvez vérifier le titulaire d'un .fr avec le service Whois de l'Afnic. Avec Sitaly, le domaine compris dans Essentiel et Pro est déposé à votre nom.",
      },
      {
        q: "Combien de temps pour apparaître sur Google après la mise en ligne ?",
        a: "Cela dépend de la concurrence locale et de l'état de votre fiche Google. Déclarez votre site dans la Search Console de Google pour suivre son indexation, et comptez plusieurs semaines avant de juger les premiers résultats sur « métier + ville ».",
      },
      {
        q: "Puis-je passer d'un autre outil à Sitaly ?",
        a: "Oui. Décrivez votre activité, l'IA crée un nouveau site, puis vous reprenez vos textes et vos photos. Vous reliez votre nom de domaine quand le site vous convient.",
      },
    ],
  },
  { type: "h2", text: "Pour démarrer aujourd'hui" },
  {
    type: "p",
    text: "Rassemblez dix photos de chantiers, la liste de vos prestations et celle de vos communes. Puis ouvrez [l'application Sitaly](https://app.sitaly.fr) : vous verrez votre site entier gratuitement, sans compte ni carte, avant d'avoir à décider quoi que ce soit. Pour le mettre en ligne, les formules Essentiel et Pro, avec nom de domaine, sont détaillées sur la page [Tarifs](/tarifs/).",
  },
  {
    type: "p",
    text: "Pour voir la marche à suivre en une page, avec les modèles par métier et la grille de prix : [créer un site internet d'artisan](/creer-site-internet-artisan/).",
  },
];
