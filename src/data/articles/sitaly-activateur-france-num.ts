import type { BlogSection } from "@/data/blog-posts";

/** Le corps de l'article « sitaly-activateur-france-num ». Ses métadonnées vivent
    dans src/data/blog-posts.ts ; ce fichier n'est chargé que sur sa page.

    Écrit le 11/12/2026, au lendemain de la validation de l'inscription. Le mot
    « certification » n'y figure pas : France Num référence, il ne certifie pas. */
export const contenu: BlogSection[] = [
  {
    type: "p",
    text: "Depuis le 10 décembre 2026, Sitaly est référencé Activateur France Num. France Num est l'initiative de l'État pour aider les très petites entreprises, les PME, les artisans et les indépendants à passer au numérique. Voici ce que ce référencement veut dire, ce qu'il ne veut pas dire, et comment vous pouvez vous en servir.",
  },
  { type: "h2", text: "Qu'est-ce que France Num ?" },
  {
    type: "p",
    text: "[France Num](https://www.francenum.gouv.fr/) est le site public dédié à la transformation numérique des TPE et PME, porté par la Direction générale des entreprises du ministère de l'Économie. On y trouve des conseils pratiques pour se lancer sur internet et un annuaire de professionnels du numérique, les Activateurs France Num, répartis partout en France.",
  },
  {
    type: "p",
    text: "Selon le [ministère de l'Économie](https://www.economie.gouv.fr/entreprises/developper-son-entreprise/innover-et-numeriser-son-entreprise/initiez-votre-transformation-numerique-avec-france-num), France Num référence plus de 4 000 professionnels du numérique. La liste complète est publiée en données ouvertes sur [data.gouv.fr](https://www.data.gouv.fr/datasets/activateurs-france-num).",
  },
  { type: "h2", text: "Qu'est-ce qu'un Activateur France Num ?" },
  {
    type: "p",
    text: "Un Activateur est une entreprise, une association ou un organisme public dont le métier est d'aider les petites entreprises dans leur passage au numérique. Pour être référencé, il faut exercer depuis plus de six mois, justifier de références auprès de TPE et PME, puis voir son inscription validée par la Direction générale des entreprises.",
  },
  {
    type: "p",
    text: "Chaque Activateur s'engage aussi à offrir un premier rendez-vous gratuit aux entreprises qui le contactent par le site de France Num. C'est le principal intérêt pour vous : vous pouvez poser vos questions à un professionnel avant de payer quoi que ce soit.",
  },
  { type: "h2", text: "Est-ce une certification de l'État ?" },
  {
    type: "p",
    text: "Non, et il vaut mieux le dire clairement. France Num référence des professionnels qui remplissent ses conditions. Ce n'est ni un label de qualité ni une garantie sur les résultats. Méfiez-vous d'un prestataire qui présenterait ce logo comme une « certification de l'État » : ce n'est pas ce qu'il signifie.",
  },
  {
    type: "p",
    text: "Ce que le référencement dit de Sitaly, c'est que son activité est bien l'accompagnement numérique des petites entreprises, qu'elle exerce depuis assez longtemps et qu'elle s'engage à recevoir gratuitement une première fois les entreprises qui la contactent par France Num.",
  },
  { type: "h2", text: "Pourquoi Sitaly a rejoint France Num" },
  {
    type: "p",
    text: "Sitaly est une application française qui permet aux artisans et aux petites entreprises de créer et de gérer eux-mêmes leur site internet, avec l'aide de l'IA. Notre but est le même que celui de France Num : qu'un plombier, une fleuriste ou un ostéopathe puisse être trouvé sur internet sans dépendre d'une agence ni y passer ses soirées.",
  },
  {
    type: "p",
    text: "Être référencé nous rend visibles auprès des entreprises qui cherchent de l'aide sur le site de l'État. Pour vous, c'est un repère de plus pour savoir à qui vous avez affaire.",
  },
  { type: "h2", text: "Comment profiter du premier rendez-vous gratuit" },
  {
    type: "ul",
    items: [
      "Sur France Num, ouvrez [la fiche de Sitaly](https://www.francenum.gouv.fr/activateurs/sitaly) et contactez-nous depuis cette page.",
      "Ou écrivez-nous directement depuis [notre page de contact](/mon-projet/), en précisant que vous venez de France Num.",
      "Pendant ce rendez-vous, nous regardons votre activité, ce que vous attendez d'un site et si Sitaly vous convient. Si ce n'est pas le cas, nous vous le disons.",
    ],
  },
  {
    type: "p",
    text: "Vous pouvez aussi essayer sans attendre : décrivez votre activité en une phrase et l'IA vous montre un aperçu de votre site, gratuitement et sans créer de compte.",
  },
  {
    type: "faq",
    items: [
      {
        q: "Sitaly est-il certifié par l'État ?",
        a: "Non. Sitaly est référencé Activateur France Num : l'État, par la Direction générale des entreprises, a validé que Sitaly remplit les conditions pour figurer dans l'annuaire. Ce n'est pas une certification de qualité.",
      },
      {
        q: "Le premier rendez-vous est-il vraiment gratuit ?",
        a: "Oui. Tous les Activateurs France Num s'engagent à offrir un premier rendez-vous gratuit aux entreprises qui les contactent par le site francenum.gouv.fr.",
      },
      {
        q: "Faut-il passer par France Num pour utiliser Sitaly ?",
        a: "Non. France Num est un moyen de nous trouver parmi d'autres. Vous pouvez créer votre site directement sur Sitaly, avec un aperçu gratuit et 14 jours d'essai.",
      },
    ],
  },
];
