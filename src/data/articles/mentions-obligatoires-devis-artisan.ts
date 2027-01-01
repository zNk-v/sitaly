import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « mentions-obligatoires-devis-artisan ». Ses métadonnées vivent dans
    src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page. Sujet réglementaire :
    chaque règle renvoie à sa source officielle. À jour le 14 novembre 2026. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "Un devis bien rempli protège deux fois : votre client sait ce qu'il signe, et vous gardez une preuve si le chantier tourne mal. Un devis incomplet vous expose à une amende. Voici quand le devis est obligatoire, les mentions à y porter et ce que change la signature.",
  },
  {
    type: "p",
    text: "C'est une information générale, à jour le 14 novembre 2026, pas un conseil juridique. Pour un cas précis, interrogez votre chambre de métiers ou un juriste.",
  },
  { type: "h2", text: "Quand un devis est-il obligatoire pour un artisan ?" },
  {
    type: "p",
    text: "Dans le bâtiment et l'équipement de la maison, le devis détaillé est obligatoire avant tout dépannage, toute réparation ou tout entretien, quel que soit le montant. Plomberie, électricité, serrurerie, couverture, chauffage, maçonnerie, peinture : la liste figure dans l'arrêté du 24 janvier 2017. Le déménagement et certains services à la personne imposent aussi un devis.",
  },
  {
    type: "p",
    text: "La liste complète des métiers visés figure en annexe de l'[arrêté du 24 janvier 2017](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000033935513), entré en vigueur le 1er avril 2017 : maçonnerie, génie climatique, ramonage, isolation, menuiserie, serrurerie, couverture, plomberie, plâtrerie, peinture, vitrerie, revêtements des murs et des sols, électricité, débouchage de canalisations, alarmes et vidéosurveillance, ascenseurs privés, désinsectisation, nettoyage des vide-ordures et entretien des extincteurs.",
  },
  {
    type: "p",
    text: "La fiche [Devis obligatoire : activités concernées](https://entreprendre.service-public.gouv.fr/vosdroits/F31144) de Service Public Entreprendre ajoute d'autres cas : services à la personne à partir de 100 € TTC par mois, déménagement, location de voiture, optique, prestations funéraires. Ailleurs, le devis reste facultatif, et il reste votre meilleure preuve.",
  },
  {
    type: "p",
    text: "Attention : vous lirez encore qu'un devis n'est obligatoire qu'au-delà de 150 € dans le bâtiment. L'arrêté de 2017 ne prévoit aucun seuil de montant pour le devis détaillé.",
  },
  { type: "h2", text: "Quelles sont les mentions obligatoires sur un devis d'artisan ?" },
  {
    type: "p",
    text: "Un devis d'artisan doit indiquer votre identité complète, celle du client et le lieu des travaux, le détail chiffré de chaque prestation, le taux horaire, les frais de déplacement, les totaux HT et TTC avec le taux de TVA, la durée de validité, le caractère payant ou gratuit du devis, et votre assurance professionnelle quand elle est obligatoire. Si vos travaux relèvent de la décennale, joignez aussi l'attestation d'assurance.",
  },
  {
    type: "p",
    text: "Pour les mettre en page sans rien oublier, vous pouvez [faire votre devis en ligne gratuitement](/outils/generateur-devis-gratuit/) : les mentions courantes sont déjà dans le modèle, et le PDF sort de votre navigateur.",
  },
  { type: "h3", text: "Votre identité" },
  {
    type: "ul",
    items: [
      "Votre nom ou votre dénomination, l'adresse de votre établissement, votre téléphone et votre adresse e-mail ([article R111-1 du code de la consommation](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032807114/)).",
      "Si vous êtes entrepreneur individuel : votre nom précédé ou suivi de « EI » ou « entrepreneur individuel », comme sur vos [documents commerciaux](https://entreprendre.service-public.gouv.fr/vosdroits/F36008).",
      "Votre numéro SIREN ou SIRET.",
      "Votre immatriculation au Registre national des entreprises « en tant qu'entreprise du secteur des métiers et de l'artisanat » (article R111-2, 3°). Cette mention a remplacé le numéro au répertoire des métiers (RM) au 1er janvier 2023.",
      "Votre numéro de TVA intracommunautaire, si vous êtes assujetti à la TVA.",
      "Les coordonnées du médiateur de la consommation dont vous relevez (article R111-1, 7°).",
    ],
  },
  { type: "h3", text: "Votre assurance professionnelle" },
  {
    type: "p",
    text: "Pour un plombier, un couvreur ou un maçon, l'assurance à justifier est souvent la décennale. L'[article L243-2 du Code des assurances](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031010272) prévoit que vous joigniez l'attestation d'assurance à vos devis et à vos factures. Votre assureur vous la fournit. Écrivez aussi sur le devis le nom de l'assureur, ses coordonnées et la zone couverte : votre client les retrouve sans ouvrir la pièce jointe. Si votre métier impose une autre assurance professionnelle, l'[article L132-1 du code de l'artisanat](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006075116/LEGISCTA000047362292) vous demande d'indiquer ces mêmes informations sur chaque devis et chaque facture. Ces règles valent aussi pour les micro-entrepreneurs.",
  },
  { type: "h3", text: "Le client et le chantier" },
  {
    type: "ul",
    items: [
      "La date du devis.",
      "Le nom du client et le lieu d'exécution des travaux.",
      "La nature exacte des réparations ou des travaux à effectuer.",
      "La date ou le délai d'exécution si les travaux ne commencent pas tout de suite ([article L111-1, 3°](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032220899/)).",
    ],
  },
  { type: "h3", text: "Le prix" },
  {
    type: "ul",
    items: [
      "Le décompte détaillé de chaque prestation et de chaque produit : quantité, prix unitaire et unité (heure de main-d'œuvre, mètre linéaire, mètre carré).",
      "Le taux horaire de main-d'œuvre TTC et la façon de compter le temps.",
      "Les frais de déplacement, s'il y en a.",
      "La somme totale HT et TTC, avec le taux de TVA.",
      "En franchise de TVA : la mention de non-application de la TVA. Depuis le 1er septembre 2026, elle renvoie aux articles L. 223 et suivants du code des impositions sur les biens et services ; « TVA non applicable, art. 293 B du CGI » reste tolérée jusqu'au 31 décembre 2027, selon [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F36008).",
      "Les modalités de paiement : acompte, échéances, moyens de paiement (article R111-1, 2°).",
    ],
  },
  { type: "h3", text: "Les conditions" },
  {
    type: "ul",
    items: [
      "La durée de validité de l'offre.",
      "Le caractère payant ou gratuit du devis.",
      "L'information que le client peut garder les pièces remplacées, selon le modèle de l'annexe 2 de l'arrêté de 2017.",
    ],
  },
  {
    type: "p",
    text: "Les mentions sur le chantier, le prix et les conditions viennent de l'article 4 de l'arrêté du 24 janvier 2017, pour un devis signé dans vos locaux. Si le contrat se conclut chez le client, l'arrêté renvoie au contrat hors établissement du code de la consommation, avec en plus le bordereau de rétractation (voir plus bas).",
  },
  { type: "h2", text: "Un devis peut-il être payant ?" },
  {
    type: "p",
    text: "Oui, dans le bâtiment et l'équipement de la maison, à condition de l'annoncer avant de l'établir. L'arrêté du 24 janvier 2017 vous oblige à informer le client du caractère payant du devis et de son prix, puis à l'écrire sur le devis. Pour les autres activités listées par Service Public Entreprendre, le devis est gratuit.",
  },
  {
    type: "p",
    text: "Un devis payant se justifie pour un déplacement, un diagnostic ou des métrés. Si vous déduisez son prix de la facture en cas de signature, écrivez-le.",
  },
  { type: "h2", text: "Quand un devis signé engage-t-il votre client ?" },
  {
    type: "p",
    text: "Le devis engage l'artisan dès que le client l'accepte. Le client, lui, n'est engagé qu'après l'avoir signé. Pour des travaux, Service Public Entreprendre indique qu'il écrit « bon pour travaux » ou « bon pour accord » au-dessus de sa signature. Le devis signé vaut alors contrat, au prix et dans les conditions écrites.",
  },
  {
    type: "p",
    text: "La signature électronique a la même valeur que la signature manuscrite, à deux conditions posées par le code civil : on peut identifier la personne qui signe, et le document est établi et conservé de façon à garantir son intégrité ([article 1366](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032042461)). La signature doit reposer sur un procédé fiable d'identification ([article 1367](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032042456)). Gardez la trace de l'acceptation : date, heure, nom saisi.",
  },
  {
    type: "p",
    text: "Acompte ou arrhes : le mot compte. Selon la [fiche Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F31144), un acompte engage les deux parties. Des arrhes permettent à chacun de se dédire : le client perd la somme versée, le professionnel rembourse le double. Si le devis ne précise rien, la somme versée compte comme des arrhes. Écrivez donc « acompte » sur le devis.",
  },
  { type: "h2", text: "Votre client peut-il se rétracter après avoir signé le devis ?" },
  {
    type: "p",
    text: "Oui, s'il a signé chez lui ou ailleurs que dans vos locaux, ou à distance. Il dispose alors de 14 jours pour se rétracter sans motif, à compter de la signature pour une prestation de services. S'il a signé dans votre atelier ou votre bureau, le code de la consommation ne lui donne pas ce droit.",
  },
  {
    type: "p",
    text: "Les règles viennent du [code de la consommation](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032221365/), articles L221-18 et suivants. Pour un contrat signé hors établissement, retenez ces points :",
  },
  {
    type: "ul",
    items: [
      "Vous remettez un exemplaire daté du contrat, accompagné du formulaire type de rétractation ([article L221-9](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032221319/)).",
      "Vous ne pouvez recevoir aucun paiement, acompte compris, avant sept jours après la signature (article L221-10).",
      "Si l'information sur la rétractation manque, le délai s'allonge de douze mois (article L221-20).",
      "Si le client demande expressément de commencer avant la fin du délai puis se rétracte, il paie la part du service déjà fournie (article L221-25).",
      "Exception : les travaux d'entretien ou de réparation à réaliser en urgence au domicile du client, à sa demande expresse, échappent au droit de rétractation et à l'interdiction de paiement, dans la limite des pièces et travaux nécessaires à l'urgence (articles L221-28, 8° et L221-10, 4°).",
    ],
  },
  {
    type: "p",
    text: "Un devis accepté en ligne, sans rencontre physique jusqu'à la signature, peut entrer dans la définition du contrat à distance (article L221-1) et ouvrir le même délai de 14 jours. Faites valider votre façon de faire si vous signez beaucoup de devis par lien.",
  },
  { type: "h2", text: "La liste à vérifier avant d'envoyer un devis" },
  {
    type: "table",
    caption: "Mentions obligatoires d'un devis d'artisan du bâtiment, à cocher avant envoi",
    headers: ["Mention", "Obligatoire", "Source"],
    rows: [
      ["Date du devis", "Toujours", "Arrêté du 24 janvier 2017, art. 4"],
      [
        "Nom, adresse, téléphone, e-mail de l'entreprise",
        "Toujours",
        "Code de la consommation, R111-1",
      ],
      ["« EI » après le nom", "Entrepreneur individuel", "Service Public Entreprendre"],
      [
        "SIREN ou SIRET, immatriculation au RNE (secteur des métiers)",
        "Toujours",
        "Code de la consommation, R111-2 ; Service Public Entreprendre",
      ],
      ["Médiateur de la consommation", "Client particulier", "Code de la consommation, R111-1"],
      [
        "Assurance obligatoire : assureur et zone couverte, avec l'attestation jointe pour la décennale",
        "Si votre métier impose une assurance",
        "Code des assurances, L243-2 (décennale) ; code de l'artisanat, L132-1 (autres)",
      ],
      ["Nom du client, lieu des travaux", "Toujours", "Arrêté de 2017, art. 4"],
      ["Nature exacte des travaux", "Toujours", "Arrêté de 2017, art. 4"],
      ["Quantités, prix unitaires, unités", "Toujours", "Arrêté de 2017, art. 4"],
      ["Taux horaire TTC, décompte du temps", "Si main-d'œuvre", "Arrêté de 2017"],
      ["Frais de déplacement", "S'il y en a", "Arrêté de 2017, art. 4"],
      ["Total HT, TVA, total TTC, ou mention de franchise", "Toujours", "Arrêté de 2017, art. 4"],
      ["Date ou délai d'exécution", "Si exécution différée", "Code de la consommation, L111-1"],
      ["Modalités de paiement, acompte", "Toujours", "Code de la consommation, R111-1"],
      ["Durée de validité", "Toujours", "Arrêté de 2017, art. 4"],
      ["Devis payant ou gratuit", "Toujours", "Arrêté de 2017, art. 4"],
      ["Pièces remplacées conservées par le client", "Toujours", "Arrêté de 2017, annexe 2"],
      [
        "Formulaire de rétractation",
        "Signature hors de vos locaux ou à distance",
        "Code de la consommation, L221-9",
      ],
    ],
  },
  {
    type: "p",
    text: "Le [générateur de devis gratuit](/outils/generateur-devis-gratuit/) de Sitaly met ces mentions en page et sort un PDF, sans inscription. Relisez la ligne assurance et la mention de franchise : elles dépendent de votre situation.",
  },
  {
    type: "p",
    text: "Si vous envoyez plusieurs devis par semaine, le module [Devis et factures](/produits/devis-et-factures/) va plus loin : votre client accepte le devis en ligne en écrivant son nom, ce qui vaut bon pour accord, vous êtes prévenu, et le devis devient une facture en un clic. Pour la suite de la chaîne, la facture : [ses mentions obligatoires](/blog/logiciel-devis-artisan-choisir/), et ce que change la [facturation électronique en 2027](/blog/facturation-electronique-artisan-2027/).",
  },
  {
    type: "faq",
    items: [
      {
        q: "Quelle amende si je ne remets pas de devis obligatoire ?",
        a: "Selon [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F31144), une amende administrative pouvant aller jusqu'à 3 000 € pour un entrepreneur individuel et 15 000 € pour une société.",
      },
      {
        q: "Le numéro au répertoire des métiers doit-il encore figurer sur le devis ?",
        a: "Depuis le 1er janvier 2023, le code de la consommation parle d'immatriculation au Registre national des entreprises en tant qu'entreprise du secteur des métiers et de l'artisanat. Indiquez votre SIREN et cette mention.",
      },
      {
        q: "Combien de temps un devis reste-t-il valable ?",
        a: "Le temps que vous fixez. Aucun texte n'impose de durée, mais le devis doit l'indiquer. Passé ce délai, vous pouvez revoir vos prix avant d'accepter la commande.",
      },
      {
        q: "Un micro-entrepreneur doit-il joindre son attestation décennale au devis ?",
        a: "Oui, si ses travaux relèvent de la décennale. L'article L243-2 du Code des assurances prévoit que l'attestation d'assurance est jointe aux devis et aux factures, quel que soit le statut de l'entreprise. Ajoutez sur le devis le nom de l'assureur, ses coordonnées et la zone couverte.",
      },
      {
        q: "Puis-je demander un acompte à la signature d'un devis signé chez le client ?",
        a: "Pas avant sept jours après la signature : l'article L221-10 du code de la consommation interdit tout paiement avant ce délai pour un contrat conclu hors établissement, sauf travaux d'entretien ou de réparation urgents demandés par le client.",
      },
    ],
  },
  {
    type: "p",
    text: "Ce qu'un logiciel doit garantir au-delà des mentions : [comment choisir un logiciel de devis et factures](/logiciel-devis-factures-artisan/).",
  },
];
