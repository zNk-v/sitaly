import { articleIndexable } from "@/lib/indexation";
import { DATE_DU_BUILD } from "@/lib/date-du-build";
import { ARTICLES_AGENTS_IA } from "@/data/blog-posts-agents-ia";
import { ARTICLES_VITRINE } from "@/data/vitrine";

export type BlogSection =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { type: "faq"; items: { q: string; a: string }[] };

export { LIEN_DANS_LE_TEXTE, texteBrut } from "@/lib/liens-texte";

/**
 * L'étape suivante proposée en fin d'article. Chaque article pousse vers la
 * page de vente de son sujet, pas vers le catalogue entier.
 */
export type CtaArticle =
  | "agents-ia"
  | "chatgpt-ads"
  | "automatisation"
  | "site"
  | "app"
  | "devis"
  | "rendez-vous"
  | "avis";

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  readingTime: string;
  publishedAt: string; // ISO
  updatedAt?: string;
  author: string;
  keyword: string;
  /** L'appel de fin d'article. Sans valeur, le CTA site d'origine. */
  cta?: CtaArticle;
  /**
   * Illustration propre à l'article, au format 1200×630. Elle s'affiche sous le
   * titre et sert d'aperçu au partage. Jamais d'image de banque (DESIGN.md §7) :
   * un article sans visuel dessiné pour lui n'en a pas.
   */
  image?: {
    /** Chemin sans extension ni largeur : `-1200.webp`, `-2400.webp` et `-og.jpg` existent. */
    src: string;
    alt: string;
  };
}

/**
 * Un article avec son corps. Le corps vit dans src/data/articles/<slug>.ts et
 * n'est chargé que sur la page de l'article (src/data/articles/charger.ts) :
 * le reste du site ne transporte que les métadonnées ci-dessus, et le blog
 * entier ne part plus avec chaque page.
 */
export interface ArticleComplet extends BlogPost {
  content: BlogSection[];
}

/**
 * Tous les articles rédigés, y compris ceux dont la date de publication est à venir.
 * Ne pas consommer directement : utiliser BLOG_POSTS, qui filtre les articles programmés.
 */
const ALL_BLOG_POSTS: BlogPost[] = [
  {
    slug: "creer-site-internet-gratuit",
    title: "Créer un site internet gratuit : ce qui est vraiment gratuit, et ce qui ne l'est pas",
    metaTitle: "Créer un site internet gratuit en 2026 : le guide honnête",
    metaDescription:
      "Ce que donnent vraiment les formules gratuites (Wix, WordPress.com), ce qui reste payant, et comment créer votre site gratuit en 4 étapes.",
    excerpt:
      "Un site sans frais existe bel et bien. Voici ce que vous obtenez sans payer, ce qui reste payant, et comment démarrer sans regretter votre choix six mois plus tard.",
    category: "Créer son site",
    readingTime: "5 min",
    publishedAt: "2026-10-30",
    updatedAt: "2026-11-14",
    author: "Teddy Vidal",
    keyword: "créer un site internet gratuit",
    cta: "app",
  },
  {
    slug: "creer-site-internet-sans-coder",
    title: "Créer un site internet sans savoir coder : la méthode en 5 étapes",
    metaTitle: "Créer un site internet sans coder : la méthode en 5 étapes",
    metaDescription:
      "Pas besoin de savoir coder pour avoir un site professionnel : la méthode en cinq étapes, le bon outil pour vous et les pièges qui font perdre des semaines.",
    excerpt:
      "Vous n'avez pas besoin de savoir coder. Vous avez besoin de savoir ce que vous vendez, à qui et où : le reste, un outil s'en charge.",
    category: "Créer son site",
    readingTime: "5 min",
    publishedAt: "2026-10-30",
    updatedAt: "2026-11-14",
    author: "Teddy Vidal",
    keyword: "créer un site internet sans coder",
    cta: "app",
  },
  {
    slug: "prix-site-internet",
    title: "Combien coûte un site internet en 2026 ? Les vrais prix, poste par poste",
    metaTitle: "Prix d'un site internet en 2026 : le coût réel sur 3 ans",
    metaDescription: "Prix publiés de Wix, Squarespace, WordPress.com et Sitaly, coûts oubliés, solutions pas chères, freelance ou agence : ce que coûte un site sur trois ans.",
    excerpt:
      "De zéro à plusieurs milliers d'euros : pour comparer, il faut séparer ce que vous payez une fois, chaque année, et en temps.",
    category: "Créer son site",
    readingTime: "8 min",
    publishedAt: "2026-10-30",
    author: "Teddy Vidal",
    keyword: "prix site internet",
    cta: "app",
    updatedAt: "2026-11-15",
  },
  {
    slug: "trouver-nom-entreprise",
    title: "Trouver un nom d'entreprise : 7 méthodes et les vérifications à faire",
    metaTitle: "Trouver un nom d'entreprise : 7 méthodes",
    metaDescription:
      "Sept méthodes pour trouver le nom de votre entreprise, puis les vérifications indispensables : marques INPI, entreprises existantes, nom de domaine.",
    excerpt:
      "Le nom de votre entreprise vous suivra partout. Il mérite une heure de réflexion, pas une semaine d'hésitation.",
    category: "Lancer son activité",
    readingTime: "6 min",
    publishedAt: "2026-10-30",
    author: "Teddy Vidal",
    keyword: "trouver un nom d'entreprise",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "choisir-nom-de-domaine",
    title: "Choisir son nom de domaine : .fr ou .com, et 8 règles simples",
    metaTitle: "Choisir son nom de domaine : .fr ou .com et 8 règles simples",
    metaDescription:
      "Comment choisir le nom de domaine de votre site : .fr ou .com, huit règles pour un nom qui se retient, et pourquoi il doit être à votre nom.",
    excerpt:
      "Un bon nom de domaine se retient du premier coup. Voici comment le choisir, et pourquoi le .fr est souvent le meilleur choix en France.",
    category: "Créer son site",
    readingTime: "5 min",
    publishedAt: "2026-10-30",
    author: "Teddy Vidal",
    keyword: "choisir nom de domaine",
    cta: "app",
    updatedAt: "2026-11-15",
  },
  {
    slug: "mentions-legales-site-internet",
    title: "Mentions légales d'un site professionnel : ce qui est obligatoire",
    metaTitle: "Mentions légales site internet : la liste et un générateur",
    metaDescription:
      "La liste des mentions légales d'un site selon votre statut, l'amende prévue par la LCEN, et un générateur gratuit, sans inscription, pour écrire votre page.",
    excerpt:
      "Tout site professionnel doit dire qui l'édite et qui l'héberge. Voici ce que la page doit contenir selon votre statut.",
    category: "Créer son site",
    readingTime: "6 min",
    publishedAt: "2026-10-30",
    author: "Teddy Vidal",
    keyword: "mentions légales site internet",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "pages-indispensables-site-vitrine",
    title: "Les pages indispensables d'un site vitrine, et ce qu'on met dans chacune",
    metaTitle: "Les pages indispensables d'un site vitrine",
    metaDescription:
      "Accueil, prestations, tarifs, avis, à propos, FAQ, contact, mentions légales : les pages d'un site vitrine efficace et ce que chacune doit contenir.",
    excerpt:
      "Un site vitrine n'a pas besoin d'être grand. Il doit répondre, dans l'ordre, aux questions que se pose un client.",
    category: "Créer son site",
    readingTime: "5 min",
    publishedAt: "2026-10-30",
    author: "Teddy Vidal",
    keyword: "pages site vitrine",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "apparaitre-sur-google",
    title: "Apparaître sur Google quand on lance son activité : le plan en 6 étapes",
    metaTitle: "Apparaître sur Google quand on lance son activité : 6 étapes",
    metaDescription: "Fiche Google, site, avis, Search Console : les 6 étapes pour être trouvé sur Google, les délais réels et les règles publiées par Google.",
    excerpt:
      "Être trouvé par les gens du coin ne se fait pas en un jour, mais ne demande pas d'expert. Voici les six étapes, dans l'ordre où elles rapportent.",
    category: "Lancer son activité",
    readingTime: "8 min",
    publishedAt: "2026-10-30",
    updatedAt: "2026-11-14",
    author: "Teddy Vidal",
    keyword: "apparaître sur Google",
    cta: "app",
  },
  {
    slug: "publicite-chatgpt-ads-guide",
    title: "Publicité ChatGPT Ads : faut-il y investir votre budget ?",
    metaTitle: "Publicité ChatGPT Ads : faut-il y investir votre budget ?",
    metaDescription:
      "Comment fonctionne la publicité dans ChatGPT, ce qu'elle change par rapport à Google Ads, et cinq critères pour décider si ce canal mérite votre budget.",
    excerpt:
      "La publicité arrive dans ChatGPT. Voici ce qu'on sait de son fonctionnement, ce que ça change vraiment par rapport à Google Ads, et cinq critères pour décider si ce canal mérite une ligne dans votre budget — ou pas encore.",
    category: "Publicité IA",
    readingTime: "9 min",
    publishedAt: "2026-08-23",
    updatedAt: "2026-09-28",
    author: "Teddy Vidal",
    keyword: "publicité ChatGPT Ads",
    cta: "chatgpt-ads",
  },
  {
    slug: "cout-chatgpt-ads",
    title: "Combien coûte ChatGPT Ads ? Ce qu'on peut dire honnêtement",
    metaTitle: "Coût de ChatGPT Ads : budget de test et prix par lead",
    metaDescription:
      "Ce qui compose le coût de ChatGPT Ads en France, le budget de test à prévoir et le calcul du prix par lead que votre marge supporte, avec un exemple chiffré.",
    excerpt:
      "Aucun tarif de référence n'existe encore sur ce canal en France. Plutôt qu'inventer un chiffre, voici comment se décompose le coût et comment calculer le seuil qui a du sens pour votre entreprise.",
    category: "Publicité IA",
    readingTime: "8 min",
    publishedAt: "2026-08-23",
    updatedAt: "2026-09-28",
    author: "Teddy Vidal",
    keyword: "coût ChatGPT Ads",
    cta: "chatgpt-ads",
  },
  {
    slug: "chatgpt-ads-secteurs-pme",
    title: "ChatGPT Ads : quels secteurs en tirent réellement quelque chose",
    metaTitle: "ChatGPT Ads : quels secteurs et quelles PME en tirent parti",
    metaDescription:
      "SaaS, B2B, immobilier, assurance, formation : les secteurs où la publicité dans ChatGPT a du sens, ceux où elle n'apporte rien, et comment le vérifier.",
    excerpt:
      "Le secteur compte moins que la façon dont vos prospects formulent leur besoin. Voici les activités structurellement avantagées, celles à manier avec prudence, et un test simple pour trancher votre cas.",
    category: "Publicité IA",
    readingTime: "9 min",
    publishedAt: "2026-08-23",
    updatedAt: "2026-09-28",
    author: "Teddy Vidal",
    keyword: "ChatGPT Ads secteurs",
    cta: "chatgpt-ads",
  },
  {
    slug: "logiciel-gestion-artisan-choisir",
    title:
      "Logiciel de gestion pour artisan : lequel choisir pour vraiment développer votre activité ?",
    metaTitle: "Logiciel de gestion pour artisan : lequel choisir en 2026",
    metaDescription: "Facturation, clients, avis Google, rendez-vous : ce que couvre chaque logiciel de gestion pour artisan, les critères pour choisir et leurs limites.",
    excerpt:
      "Vous avez un logiciel de devis, mais le planning ne se remplit pas tout seul. C'est normal : il n'a jamais été conçu pour ça. Voici comment choisir l'outil qui développe votre activité au lieu de seulement l'administrer.",
    category: "Développement commercial",
    readingTime: "10 min",
    publishedAt: "2026-07-10",
    author: "Teddy Vidal",
    keyword: "logiciel de gestion pour artisan",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "recolter-avis-google-artisan",
    title: "Récolter des avis Google quand on est artisan : la méthode complète",
    metaTitle: "Avis Google artisan : comment en obtenir plus (méthode 2026)",
    metaDescription: "La méthode pour obtenir plus d'avis Google quand on est artisan : lien direct, QR code, modèles de SMS, réponses, et les pratiques que Google interdit.",
    excerpt:
      "Les avis Google décident souvent qui décroche le chantier. Voici la méthode pas à pas pour en récolter régulièrement, sans harceler vos clients ni enfreindre les règles de Google.",
    category: "Référencement",
    readingTime: "11 min",
    publishedAt: "2026-07-08",
    author: "Teddy Vidal",
    keyword: "avis google artisan",
    cta: "avis",
    updatedAt: "2026-11-14",
  },
  {
    slug: "creation-site-internet-artisan-guide",
    title: "Création de site internet pour artisan : le guide complet 2026",
    // Balise titre réalignée sur la requête de l'article (« création site
    // internet artisan ») le 16 novembre 2026 : elle reprenait mot pour mot
    // celle de la page pilier /creer-site-internet-artisan/, que SITA-14
    // ajoute au site. Les intertitres communs aux deux pages ont été réécrits
    // le même jour, et l'article garde ses obligations d'affichage, son budget
    // sourcé et sa méthode en sept étapes : le pilier prend l'intention
    // « par où je commence ».
    metaTitle: "Création de site internet pour artisan : guide 2026",
    metaDescription: "Obligations d'affichage, mentions légales, prix relevés chez chaque acteur et délais : le guide 2026 de la création de site internet pour un artisan.",
    excerpt: "Ce que la loi vous oblige à afficher, ce que chaque route coûte en argent et en temps, et la méthode en sept étapes : application d'IA, éditeur ou prestataire.",
    category: "Site internet",
    readingTime: "12 min",
    publishedAt: "2026-06-18",
    author: "Teddy Vidal",
    keyword: "création site internet artisan",
    cta: "app",
    updatedAt: "2026-11-16",
  },
  {
    slug: "comment-attirer-clients-artisan",
    title: "Comment attirer plus de clients quand on est artisan en 2026",
    metaTitle: "Attirer des clients quand on est artisan : 8 leviers",
    metaDescription: "Fiche Google, avis, site, anciens clients, partenaires : 8 leviers concrets pour attirer des clients de façon régulière quand on est artisan.",
    excerpt: "Le téléphone ne sonne pas assez ? Huit leviers concrets pour remplir votre planning sans dépendre du hasard.",
    category: "Développement commercial",
    readingTime: "13 min",
    publishedAt: "2026-06-18",
    author: "Teddy Vidal",
    keyword: "attirer clients artisan",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "referencement-local-google-artisan",
    title: "Référencement local sur Google pour artisan : le guide pratique",
    metaTitle: "Référencement local artisan : la méthode Google pas à pas",
    metaDescription: "Comment Google classe les artisans sur la carte, et ce que vous pouvez faire : fiche d'établissement, avis, site, coordonnées. Méthode sourcée, pas à pas.",
    excerpt: "Pertinence, distance, notoriété : comment Google choisit les artisans qu'il affiche sur « plombier + ville », et les cinq étapes pour travailler ce qui dépend de vous.",
    category: "Référencement",
    readingTime: "11 min",
    publishedAt: "2026-06-18",
    author: "Teddy Vidal",
    keyword: "référencement local artisan",
    cta: "avis",
    updatedAt: "2026-11-14",
  },
  {
    slug: "combien-coute-site-internet-artisan",
    title: "Combien coûte un site internet pour artisan en 2026 ?",
    metaTitle: "Prix d'un site internet d'artisan en 2026 : coût sur 3 ans",
    metaDescription: "De 39 €/mois à plusieurs milliers d'euros : le vrai coût d'un site d'artisan sur trois ans, chiffres sourcés, et les pièges avant de signer.",
    excerpt: "De zéro à plusieurs milliers d'euros : ce que vous payez une fois, chaque année et en temps, avec des prix sourcés pour comparer des offres comparables.",
    category: "Tarifs",
    readingTime: "10 min",
    publishedAt: "2026-06-18",
    author: "Teddy Vidal",
    keyword: "prix site internet artisan",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "fiche-google-business-profile-artisan",
    title: "Fiche Google Business Profile pour artisan : le guide d'optimisation",
    metaTitle: "Fiche Google Business Profile artisan : le guide complet",
    metaDescription: "Créer, valider et remplir votre fiche Google d'artisan : nom, catégorie, zones desservies, description, photos et avis, selon les règles de Google.",
    excerpt: "Votre fiche Google est souvent le premier contact avec un client. Voici comment la remplir selon les règles que Google publie.",
    category: "Référencement",
    readingTime: "12 min",
    publishedAt: "2026-07-02",
    author: "Teddy Vidal",
    keyword: "google business profile artisan",
    cta: "avis",
    updatedAt: "2026-11-14",
  },
  {
    slug: "site-internet-plombier-electricien",
    title: "Site internet pour plombier ou électricien : ce qui fait la différence",
    metaTitle: "Site internet plombier et électricien : l'essentiel en 2026",
    metaDescription: "Numéro visible, tarifs de dépannage affichés en ligne, assurance, zones, formulaire court : ce que doit contenir le site d'un plombier ou électricien.",
    excerpt: "Plombiers, électriciens, chauffagistes : vos clients arrivent souvent pressés, et la loi vous impose d'afficher vos prix de dépannage. Ce que votre site doit contenir.",
    category: "Site internet",
    readingTime: "11 min",
    publishedAt: "2026-06-25",
    author: "Teddy Vidal",
    keyword: "site internet plombier",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "seo-local-villes-pages-artisan",
    title: "Pages par ville pour artisan : la méthode sans pénalité Google",
    metaTitle: "Pages ville pour artisan : la méthode sans pénalité Google",
    metaDescription: "Une page par commune desservie peut aider votre référencement local, ou tomber sous les règles anti-spam de Google. La méthode propre, pas à pas.",
    excerpt: "Une page par commune desservie aide vos clients et Google à savoir où vous travaillez, à condition qu'elle ne soit pas une copie. La méthode propre, et quand s'abstenir.",
    category: "Référencement",
    readingTime: "10 min",
    publishedAt: "2026-06-27",
    author: "Teddy Vidal",
    keyword: "seo local artisan villes",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "site-internet-artisan-rentabilite-roi",
    title: "Site internet d'artisan : comment calculer sa rentabilité ?",
    metaTitle: "Rentabilité d'un site d'artisan : calculez votre seuil",
    metaDescription: "Combien de chantiers faut-il pour rembourser un site d'artisan ? La formule du seuil de rentabilité, deux exemples de calcul et la méthode pour mesurer.",
    excerpt: "Personne ne peut vous garantir un nombre d'appels. Vous pouvez en revanche calculer combien de chantiers remboursent votre site, puis mesurer ce qu'il rapporte.",
    category: "Tarifs",
    readingTime: "10 min",
    publishedAt: "2026-06-30",
    author: "Teddy Vidal",
    keyword: "rentabilité site internet artisan",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "google-ads-artisan-quand-utiliser",
    title: "Google Ads pour artisan : quand l'utiliser et comment régler sa première campagne",
    metaTitle: "Google Ads artisan : quand l'utiliser, comment le régler",
    metaDescription: "Quand Google Ads vaut le coup pour un artisan, quand attendre, et les réglages documentés par Google pour ne pas vider votre budget la première semaine.",
    excerpt: "Google Ads peut amener des appels dès le premier jour, ou vider un budget sans un chantier. Les situations où il a du sens et les réglages qui protègent votre budget.",
    category: "Développement commercial",
    readingTime: "8 min",
    publishedAt: "2026-07-04",
    author: "Teddy Vidal",
    keyword: "google ads artisan",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "refonte-site-artisan-quand-comment",
    title: "Refonte de site internet d'artisan : quand et comment s'y prendre ?",
    metaTitle: "Refonte site artisan : quand et comment, sans perdre Google",
    metaDescription: "Les signes qu'il faut refaire votre site, et la méthode pour garder votre référencement : liste des pages, redirections 301, sitemap et suivi.",
    excerpt: "Votre site a quelques années et vous n'osez plus donner l'adresse ? Comment décider entre corriger et refaire, puis mener la refonte sans perdre vos positions sur Google.",
    category: "Site internet",
    readingTime: "11 min",
    publishedAt: "2026-07-07",
    author: "Teddy Vidal",
    keyword: "refonte site internet artisan",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "google-ads-artisan-pourquoi-investir",
    title: "Google Ads pour artisan : comment savoir si c'est rentable",
    metaTitle: "Google Ads rentable pour un artisan ? La méthode de calcul",
    metaDescription: "Coût d'un clic, part des visiteurs qui appellent, devis signés, marge : la méthode pour savoir si Google Ads est rentable pour votre activité d'artisan.",
    excerpt: "La rentabilité de Google Ads ne se devine pas : elle se calcule avec quatre chiffres que vous pouvez réunir vous-même. La méthode, et les leviers qui baissent le coût d'un chantier.",
    category: "Acquisition payante",
    readingTime: "6 min",
    publishedAt: "2026-06-18",
    author: "Teddy Vidal",
    keyword: "google ads artisan rentable",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "google-ads-vs-seo-artisan",
    title: "Google Ads ou SEO pour un artisan : que choisir ?",
    metaTitle: "Google Ads ou SEO pour un artisan : que choisir ?",
    metaDescription: "Délais, coûts, ce qui reste quand vous arrêtez : Google Ads et référencement naturel comparés avec les sources de Google, et un plan sur douze mois.",
    excerpt: "Payer chaque clic ou construire une visibilité qui reste : la comparaison, et l'ordre dans lequel s'y prendre selon votre situation.",
    category: "Acquisition payante",
    readingTime: "6 min",
    publishedAt: "2026-06-18",
    author: "Teddy Vidal",
    keyword: "google ads vs seo",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "cout-google-ads-artisan-vrais-chiffres",
    title: "Combien coûte Google Ads pour un artisan ? Les chiffres sourcés",
    metaTitle: "Coût de Google Ads pour un artisan : les chiffres sourcés",
    metaDescription: "Prix du clic, frais de 2 % en France (3 % en 2027), TVA, plafond de budget : ce que coûte Google Ads pour un artisan, avec des sources vérifiables.",
    excerpt: "Aucune étude sérieuse ne donne le prix d'un clic par métier en France. Ce qui est vérifiable : la facturation de Google, les frais français et la méthode pour estimer votre budget.",
    category: "Tarifs",
    readingTime: "7 min",
    publishedAt: "2026-06-18",
    author: "Teddy Vidal",
    keyword: "coût google ads artisan",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "relance-automatique-devis",
    title: "Relancer ses devis automatiquement : la méthode pour signer plus en 2026",
    metaTitle: "Relance devis : modèles de mail, SMS et calendrier (2026)",
    metaDescription: "Relancer un devis sans réponse : quand le faire, des modèles de mail et de SMS à copier, une trame d'appel, et les règles du téléphone depuis août 2026.",
    excerpt:
      "La plupart des devis sans réponse ne sont pas refusés : ils sont oubliés. Voici quand relancer, avec quels messages, et comment automatiser la relance sans perdre le ton d'un échange humain.",
    category: "Automatisation",
    readingTime: "8 min",
    publishedAt: "2026-06-22",
    updatedAt: "2026-11-15",
    author: "Teddy Vidal",
    keyword: "relance devis",
    cta: "devis",
  },
  {
    slug: "prise-rendez-vous-en-ligne-guide",
    title: "Prise de rendez-vous en ligne : le guide complet pour PME, TPE et indépendants",
    metaTitle: "Prise de rendez-vous en ligne : le guide complet 2026",
    metaDescription: "Mettre en place la prise de rendez-vous en ligne : métiers concernés, réglages, rappel la veille, choix de l'outil et règles de la CNIL.",
    excerpt:
      "Un appel manqué pendant un rendez-vous, et le prospect appelle ailleurs. La prise de rendez-vous en ligne laisse vos clients réserver seuls, à toute heure. Voici comment la mettre en place.",
    category: "Automatisation",
    readingTime: "9 min",
    publishedAt: "2026-06-22",
    updatedAt: "2026-11-14",
    author: "Teddy Vidal",
    keyword: "prise de rendez-vous en ligne",
    cta: "rendez-vous",
  },
  {
    slug: "automatiser-suivi-client-tpe",
    title:
      "Automatiser son suivi client quand on est seul : 7 automatisations qui font gagner des heures",
    metaTitle: "Automatiser son suivi client en TPE : 7 idées concrètes",
    metaDescription:
      "7 automatisations simples pour une TPE : relances, rappels, réponses automatiques, demandes d'avis. Par où commencer et quoi éviter.",
    excerpt:
      "Quand on gère tout seul, le suivi client passe toujours après. Voici 7 automatisations simples qui travaillent à votre place et vous évitent de laisser filer des clients.",
    category: "Automatisation",
    readingTime: "4 min",
    publishedAt: "2026-06-22",
    updatedAt: "2026-11-14",
    author: "Teddy Vidal",
    keyword: "automatisation TPE suivi client",
    cta: "app",
  },
  {
    slug: "trouver-patients-osteopathe",
    title: "Trouver des patients quand on est ostéopathe : les leviers et les règles",
    metaTitle: "Trouver des patients quand on est ostéopathe",
    metaDescription: "Fiche Google, avis, site, réservation en ligne : comment un ostéopathe se fait trouver par ses patients, dans le respect du décret de 2007 sur sa pratique.",
    excerpt: "Vos futurs patients cherchent un ostéopathe sur leur téléphone. Les leviers qui vous rendent trouvable, et les règles à respecter quand on parle de soin.",
    category: "Acquisition de clients",
    readingTime: "7 min",
    publishedAt: "2026-06-22",
    author: "Teddy Vidal",
    keyword: "trouver des patients ostéopathe",
    cta: "rendez-vous",
    updatedAt: "2026-11-14",
  },
  {
    slug: "site-internet-kinesitherapeute-patients",
    title: "Site internet de kinésithérapeute : ce que le code de déontologie permet",
    metaTitle: "Site internet de kiné : ce que la déontologie permet",
    metaDescription: "Mentions obligatoires, témoignages interdits, pas de Google Ads, spécificités reconnues : les règles du site d'un kinésithérapeute depuis décembre 2020.",
    excerpt: "Depuis décembre 2020, un kiné peut présenter son cabinet en ligne, dans des limites précises. Ce que votre site doit contenir, et ce qu'il ne peut pas contenir.",
    category: "Acquisition de clients",
    readingTime: "6 min",
    publishedAt: "2026-06-22",
    author: "Teddy Vidal",
    keyword: "site internet kinésithérapeute",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "trouver-clients-coach-sportif",
    title: "Trouver des clients quand on est coach sportif : 7 leviers",
    metaTitle: "Trouver des clients coach sportif : 7 leviers concrets",
    metaDescription: "Fiche Google, avis, site, séance découverte en ligne, carte professionnelle : 7 leviers pour remplir votre planning de coach sans dépendre d'Instagram.",
    excerpt: "Instagram fait connaître un coach, il ne remplit pas toujours son planning. Les leviers qui captent les personnes qui cherchent déjà un coach près de chez elles.",
    category: "Acquisition de clients",
    readingTime: "6 min",
    publishedAt: "2026-06-22",
    author: "Teddy Vidal",
    keyword: "trouver des clients coach sportif",
    cta: "rendez-vous",
    updatedAt: "2026-11-14",
  },
  {
    slug: "trouver-clients-consultant-independant",
    title: "Trouver des clients quand on est consultant indépendant",
    metaTitle: "Trouver des clients quand on est consultant indépendant",
    metaDescription: "Offre claire, site avec cas clients, articles, réservation en ligne, prospection conforme à la CNIL : le système qui lisse l'activité d'un consultant.",
    excerpt: "Le réseau rapporte les meilleures missions, mais vous ne décidez pas quand il joue. Les mécanismes qui travaillent pendant que vous êtes en mission.",
    category: "Acquisition de clients",
    readingTime: "6 min",
    publishedAt: "2026-06-22",
    author: "Teddy Vidal",
    keyword: "trouver des clients consultant",
    cta: "rendez-vous",
    updatedAt: "2026-11-14",
  },
  {
    slug: "trouver-clients-avocat",
    title: "Avocat : trouver des clients en ligne dans le respect du RIN",
    metaTitle: "Trouver des clients avocat en ligne : ce que permet le RIN",
    metaDescription: "Site, nom de domaine, Google Ads, avis clients, sollicitation personnalisée : ce que le RIN et le CNB permettent à l'avocat qui développe sa clientèle.",
    excerpt: "Un avocat peut communiquer en ligne, dans un cadre plus strict qu'un commerce. Ce que le RIN permet, ce qu'il interdit, et les leviers qui restent ouverts.",
    category: "Acquisition de clients",
    readingTime: "6 min",
    publishedAt: "2026-06-22",
    author: "Teddy Vidal",
    keyword: "trouver des clients avocat",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "trouver-clients-expert-comptable",
    title: "Trouver des clients quand on est expert-comptable : leviers et déontologie",
    metaTitle: "Trouver des clients expert-comptable : leviers et règles",
    metaDescription: "Site, fiche Google, articles pour créateurs, réservation en ligne : comment un cabinet attire des clients dans le cadre de l'article 152 de sa déontologie.",
    excerpt: "Les créateurs d'entreprise cherchent leur cabinet en ligne. Ce que l'article 152 permet, et les leviers qui vous rendent trouvable sans sortir de la retenue.",
    category: "Acquisition de clients",
    readingTime: "6 min",
    publishedAt: "2026-06-22",
    author: "Teddy Vidal",
    keyword: "trouver des clients expert-comptable",
    cta: "rendez-vous",
    updatedAt: "2026-11-14",
  },
  {
    slug: "trouver-clients-agent-immobilier",
    title: "Agent immobilier : générer des mandats et des acheteurs en ligne en 2026",
    metaTitle: "Trouver des clients agent immobilier (mandats 2026)",
    metaDescription:
      "Plus de mandats et d'acheteurs : le guide acquisition de l'agent immobilier indépendant. Site, estimation en ligne, Google Ads, avis et relances.",
    excerpt:
      "Le nerf de la guerre en immobilier, ce sont les mandats. Voici comment un agent indépendant génère des estimations, des mandats et des acheteurs grâce à une présence en ligne efficace.",
    category: "Acquisition de clients",
    readingTime: "10 min",
    publishedAt: "2026-06-22",
    updatedAt: "2026-09-28",
    author: "Teddy Vidal",
    keyword: "trouver des clients agent immobilier",
    cta: "agents-ia",
  },
  {
    slug: "trouver-des-chantiers-artisan",
    title: "Trouver des chantiers : les 7 canaux qui remplissent vraiment un planning",
    metaTitle: "Trouver des chantiers : 7 canaux comparés pour artisan",
    metaDescription:
      "Fiche Google, site, plateformes, Ads, bouche-à-oreille : ce que chaque canal apporte à un artisan, ce qu'il coûte, et par lequel commencer.",
    excerpt: "Certains canaux s'arrêtent dès que vous cessez de payer, d'autres vous appartiennent. Les sept façons de trouver des chantiers, comparées.",
    category: "Trouver des chantiers",
    readingTime: "11 min",
    publishedAt: "2026-08-13",
    author: "Teddy Vidal",
    keyword: "trouver des chantiers",
    cta: "app",
    updatedAt: "2026-11-14",
  },

  {
    slug: "plateformes-mise-en-relation-artisan-avis",
    title: "Plateformes de mise en relation : ce qu'un chantier vous coûte vraiment",
    metaTitle: "Plateformes de mise en relation artisan : avis et coût réel",
    metaDescription: "Ce qu'une plateforme facture, pourquoi vous payez des contacts injoignables, le calcul du coût réel d'un chantier, et comment bâtir votre propre canal.",
    excerpt:
      "Les plateformes livrent de vraies demandes, personne ne le conteste. La question est ailleurs : combien vous coûte un chantier obtenu ainsi, et que vous reste-t-il le jour où vous arrêtez de payer ?",
    category: "Trouver des chantiers",
    readingTime: "10 min",
    publishedAt: "2026-08-13",
    author: "Teddy Vidal",
    keyword: "travaux.com avis",
    cta: "app",
    updatedAt: "2026-11-14",
  },

  {
    slug: "appels-manques-artisan-permanence-telephonique",
    title: "Appels manqués : combien ça vous coûte, et comment y remédier",
    metaTitle: "Appels manqués artisan : permanence, agent IA ou rendez-vous",
    metaDescription: "Mesurez ce que vous coûtent vos appels manqués, puis comparez répondeur, SMS, permanence téléphonique, agent vocal IA et réservation en ligne.",
    excerpt: "Un appel manqué est souvent un client parti chez le concurrent. La méthode pour chiffrer la perte avec vos chiffres, et les solutions possibles.",
    category: "Trouver des chantiers",
    readingTime: "10 min",
    publishedAt: "2026-08-13",
    author: "Teddy Vidal",
    keyword: "permanence téléphonique",
    cta: "rendez-vous",
    updatedAt: "2026-11-14",
  },

  {
    slug: "crm-artisan-guide",
    title: "CRM pour artisan : à quoi ça sert vraiment quand on est seul sur les chantiers",
    metaTitle: "CRM artisan : lequel choisir et comment s'en servir",
    metaDescription:
      "Un CRM pour artisan sert à ne perdre aucun devis en attente. Ce qu'il faut suivre, les outils possibles, et par quoi commencer quand on est seul.",
    excerpt: "La plupart des artisans suivent leurs clients avec un carnet et leur mémoire. Le jour où les oublis commencent, une simple liste avec un statut par contact évite de perdre des devis.",
    category: "Outils & logiciels",
    readingTime: "10 min",
    publishedAt: "2026-08-18",
    author: "Teddy Vidal",
    keyword: "crm artisan",
    cta: "app",
    updatedAt: "2026-11-14",
  },

  {
    slug: "chatbot-entreprise-tpe-guide",
    title: "Chatbot pour une entreprise : utile, gadget, ou piège à clients ?",
    metaTitle: "Chatbot entreprise : quand ça sert, quand ça fait fuir",
    metaDescription:
      "Ce qu'un chatbot apporte réellement à une TPE, la différence avec un agent IA, les cas où il fait fuir les clients, et combien ça coûte à mettre en place.",
    excerpt:
      "Un chatbot mal réglé fait plus de dégâts que pas de chatbot du tout. Voici les trois situations où il rapporte vraiment, celles où il vous coûte des clients, et ce qui a changé avec l'IA.",
    category: "Outils & logiciels",
    readingTime: "12 min",
    publishedAt: "2026-08-25",
    updatedAt: "2026-09-28",
    author: "Teddy Vidal",
    keyword: "chatbot entreprise",
    cta: "agents-ia",
  },

  // Audit SEO du 14 novembre 2026 : la réforme de la facture électronique et
  // les mentions du devis, deux sujets du module Devis et factures.
  {
    slug: "facturation-electronique-artisan-2027",
    title: "Facturation électronique 2027 : ce qui change pour les artisans et auto-entrepreneurs",
    metaTitle: "Facturation électronique artisan : les dates et les amendes",
    metaDescription:
      "Émission obligatoire au 1er septembre 2027, réception depuis septembre 2026 : plateforme agréée, e-reporting, amendes, et quoi faire d'ici là, date par date.",
    excerpt:
      "Depuis septembre 2026, vous devez pouvoir recevoir des factures électroniques. En septembre 2027, vous devrez en émettre. Calendrier, plateformes agréées, amendes et liste datée.",
    category: "Outils & logiciels",
    readingTime: "10 min",
    publishedAt: "2026-11-13",
    author: "Teddy Vidal",
    keyword: "facturation électronique artisan 2027",
    cta: "devis",
  },
  {
    slug: "logiciel-facturation-auto-entrepreneur-gratuit",
    title: "Logiciel de facturation gratuit pour auto-entrepreneur : 8 offres comparées",
    metaTitle: "Logiciel facturation auto-entrepreneur gratuit : comparatif",
    metaDescription:
      "Abby, Indy, Tiime, Shine, Henrri, VosFactures et Facture.net : ce que donne chaque formule gratuite, Sitaly en repère, et ce qu'il faut vérifier avant 2027.",
    excerpt:
      "Plusieurs logiciels de facturation sont gratuits pour un micro-entrepreneur. Ce que chaque formule retire, et ce que la facturation électronique de 2027 change au choix.",
    category: "Outils & logiciels",
    readingTime: "7 min",
    publishedAt: "2026-11-15",
    author: "Teddy Vidal",
    keyword: "logiciel facturation auto entrepreneur gratuit",
    cta: "devis",
  },
  {
    slug: "mentions-obligatoires-devis-artisan",
    title: "Mentions obligatoires d'un devis d'artisan : la liste complète et vérifiée",
    metaTitle: "Mentions obligatoires d'un devis d'artisan : les 18 à cocher",
    metaDescription:
      "Les 18 mentions obligatoires d'un devis d'artisan, avec le texte officiel de chacune : RNE, décennale, TVA, rétractation. Et un générateur de devis gratuit.",
    excerpt:
      "Identité, RNE, assurance décennale, prix, validité, rétractation : chaque mention obligatoire d'un devis d'artisan, avec sa source et une liste à cocher.",
    category: "Outils & logiciels",
    readingTime: "8 min",
    publishedAt: "2026-11-13",
    author: "Teddy Vidal",
    keyword: "mentions obligatoires devis artisan",
    cta: "devis",
  },
  {
    // Recentré le 16 novembre 2026 (SITA-14) : la requête « logiciel devis
    // facture artisan » et l'intention de choix passent à la page pilier
    // /logiciel-devis-factures-artisan/. L'article garde la conformité des
    // documents, et vise la facture, là où
    // « mentions-obligatoires-devis-artisan » tient le devis seul.
    slug: "logiciel-devis-artisan-choisir",
    title: "Devis et facture d'artisan : les mentions obligatoires, et ce que 2027 ajoute",
    metaTitle: "Mentions obligatoires d'une facture d'artisan, et 2027",
    metaDescription:
      "Les mentions à porter sur une facture et un devis d'artisan, les quatre mentions ajoutées par la réforme de 2027, les sanctions, et les sources officielles.",
    excerpt:
      "Numérotation continue, taux horaire TTC, pénalités de retard, mention 293 B, décennale, et quatre mentions de plus en 2027 : ce que vos devis et vos factures doivent porter, avec la source de chaque ligne.",
    category: "Outils & logiciels",
    readingTime: "11 min",
    publishedAt: "2026-09-01",
    author: "Teddy Vidal",
    keyword: "mentions obligatoires facture artisan",
    cta: "devis",
    updatedAt: "2026-11-16",
  },
  {
    slug: "agent-ia-entreprise-guide",
    title: "Agent IA en entreprise : ce que ça fait, ce que ça coûte, et quand s'en passer",
    metaTitle: "Agent IA en entreprise : ce que ça fait et ce que ça coûte",
    metaDescription:
      "Ce qu'un agent IA fait dans une PME, les tâches où il est rentable, ce qu'il coûte et les cas où une automatisation simple suffit.",
    excerpt:
      "Tout le monde vend des agents IA aux entreprises. Peu de gens disent dans quels cas ils ne servent à rien. Voici les quatre tâches où un agent tient ses promesses dans une petite structure, comment calculer son retour avant de signer, et les trois situations où une automatisation simple fait le même travail.",
    category: "Automatisation",
    readingTime: "10 min",
    publishedAt: "2026-09-04",
    updatedAt: "2026-11-08",
    author: "Teddy Vidal",
    keyword: "agent IA entreprise",
    cta: "agents-ia",
  },
  {
    slug: "comparatif-solutions-site-internet-artisan",
    title: "Site internet d'artisan : application IA, éditeur, agence ou freelance ? Le comparatif",
    metaTitle: "Site internet artisan : quelle solution choisir en 2026 ?",
    metaDescription: "Application d'IA, éditeur, abonnement d'agence, offre avec publicité ou freelance : ce que comprend chaque solution, son prix et pour quel artisan.",
    excerpt: "Gratuit, quelques dizaines d'euros par mois ou plusieurs milliers d'euros : six familles d'offres de site pour artisan, ce qu'elles comprennent et les questions qui départagent.",
    category: "Site internet",
    readingTime: "9 min",
    publishedAt: "2026-09-14",
    author: "Teddy Vidal",
    keyword: "comparatif site internet artisan",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "resilier-contrat-site-internet-location-financiere",
    title: "Résilier un contrat de site internet en location financière : les recours d'un artisan",
    metaTitle: "Résilier un site internet en location financière : 5 recours",
    metaDescription:
      "Contrat de 48 mois signé après un démarchage, loyers prélevés par un financeur : 5 recours pour en sortir, le délai de 14 jours et la reprise de votre domaine.",
    excerpt:
      "Un site vendu lors d'un démarchage, un contrat de 48 mois, un loyer prélevé par une société de financement que vous ne connaissiez pas. Voici comment ces contrats fonctionnent et les pistes pour en sortir.",
    category: "Site internet",
    readingTime: "10 min",
    publishedAt: "2026-09-14",
    author: "Teddy Vidal",
    keyword: "résilier contrat site internet location financière",
    cta: "app",
    updatedAt: "2026-11-14",
  },
  {
    slug: "iphone-duo-site-internet-ecran-pliable",
    title: "iPhone Duo : votre site internet est-il prêt pour l'écran pliable d'Apple ?",
    metaTitle: "iPhone Duo : adapter votre site internet à l'écran pliable",
    metaDescription: "L'iPhone Duo, premier iPhone pliable, affiche votre site sur trois largeurs d'écran et en Split View. Ce qui casse, et comment tester votre site.",
    excerpt: "Apple a présenté l'iPhone Duo le 9 septembre 2026 : 5,4 pouces fermé, 7,6 pouces ouvert, deux apps côte à côte. Ce qui casse sur un site mal adapté, et comment tester le vôtre en deux minutes.",
    category: "Site internet",
    readingTime: "9 min",
    publishedAt: "2026-09-21",
    author: "Teddy Vidal",
    keyword: "iPhone Duo site internet",
    image: {
      src: "/blog-img/iphone-duo-avant-apres",
      alt: "Le même site sur l'écran déplié de l'iPhone Duo. Avant : une colonne étroite au centre, une photo floue et un numéro coupé. Après : une mise en page pleine largeur, une photo nette et un numéro visible.",
    },
    cta: "app",
    updatedAt: "2026-11-14",
  },
  // Ligne Agents IA / PME (26 septembre 2026) : src/data/blog-posts-agents-ia.ts
  ...ARTICLES_AGENTS_IA,
  {
    slug: "sitaly-activateur-france-num",
    title: "Sitaly devient Activateur France Num : ce que ça veut dire pour vous",
    metaTitle: "Sitaly, Activateur France Num : ce que ça veut dire",
    metaDescription:
      "Sitaly est référencé Activateur France Num, l'initiative de l'État pour le numérique des TPE. Ce que ça change, et comment avoir un premier rendez-vous gratuit.",
    excerpt: "Depuis le 10 décembre 2026, Sitaly figure parmi les Activateurs France Num. Ce référencement n'est pas une certification, mais il vous donne droit à un premier rendez-vous gratuit.",
    category: "Lancer son activité",
    readingTime: "4 min",
    publishedAt: "2026-12-11",
    author: "Teddy Vidal",
    keyword: "activateur france num",
    cta: "site",
  },
];
// Les articles écrits depuis le centre de pilotage de l'app (src/data/vitrine.ts).
// Un article du code garde la main si les deux partagent une adresse.
ALL_BLOG_POSTS.push(...ARTICLES_VITRINE.filter((a) => !ALL_BLOG_POSTS.some((p) => p.slug === a.slug)));

/**
 * Publication différée. Un article dont `publishedAt` est dans le futur reste dans le
 * dépôt mais disparaît du blog, du sitemap et du prérendu : il n'existe pas en ligne.
 * Il apparaît au premier déploiement effectué à partir de sa date.
 *
 * Le filtre s'évalue au moment du build. Sans nouveau déploiement, rien ne se publie
 * tout seul : les dates de publication sont doublées de déploiements programmés.
 */
function isPublished(post: BlogPost, today: string): boolean {
  return post.publishedAt <= today;
}

/* La date du build, pas celle du navigateur : sinon un article publié après
   le déploiement apparaîtrait côté client sans exister dans le HTML. */
export const BLOG_POSTS: BlogPost[] = ALL_BLOG_POSTS.filter((p) => isPublished(p, DATE_DU_BUILD));

/** Articles rédigés mais pas encore publiés, pour vérification en local. */
export const SCHEDULED_POSTS: BlogPost[] = ALL_BLOG_POSTS.filter((p) => !BLOG_POSTS.includes(p));

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/**
 * Mots trop courants pour dire quoi que ce soit de la proximité entre deux articles.
 */
const MOTS_VIDES = new Set(
  (
    "le la les un une des du de au aux et ou en pour par sur dans avec sans que qui quoi " +
    "comment pourquoi quand ce cet cette ces son sa ses leur leurs votre vos notre nos " +
    "est sont etre avoir fait faut plus moins tout tous toute toutes vraiment mais donc " +
    "chez vers entre selon apres avant depuis pas ne on se il elle ils elles"
  ).split(" "),
);

/** Les mots retenus d'un article : son mot-clé et son titre, réduits à leur forme nue. */
function motsDArticle(post: BlogPost): Set<string> {
  return new Set(
    `${post.keyword} ${post.title}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((mot) => mot.length > 2 && !MOTS_VIDES.has(mot)),
  );
}

const MOTS_PAR_ARTICLE = new Map(BLOG_POSTS.map((p) => [p.slug, motsDArticle(p)]));

/**
 * Au-delà de deux mots partagés, deux articles sont considérés comme aussi proches l'un
 * que l'autre. Ce plafond est ce qui laisse le nombre de liens déjà reçus départager les
 * candidats : sans lui, la pertinence seule décide et les articles d'une même famille se
 * renvoient la balle en boucle pendant que le reste du blog n'est lié par personne.
 */
const PROXIMITE_MAX = 2;

function proximite(a: BlogPost, b: BlogPost): number {
  const motsB = MOTS_PAR_ARTICLE.get(b.slug);
  const motsA = MOTS_PAR_ARTICLE.get(a.slug);
  if (!motsA || !motsB) return 0;
  let communs = 0;
  for (const mot of motsA) if (motsB.has(mot)) communs++;
  return Math.min(communs, PROXIMITE_MAX);
}

const cartesArticlesLies = new Map<number, Map<string, BlogPost[]>>();

/**
 * Répartit les suggestions sur l'ensemble du blog, une fois pour toutes.
 *
 * La version précédente prenait les premiers articles du tableau. Les liens internes se
 * concentraient donc sur une poignée d'articles — « Publicité ChatGPT Ads » en recevait 22
 * à lui seul — pendant que quatre articles n'en recevaient aucun. Google a lu ce signal
 * comme il fallait s'y attendre et a laissé plusieurs articles hors de son index.
 *
 * Le tri se fait ici en quatre temps : la même rubrique, puis la proximité de sujet, puis
 * le nombre de liens déjà reçus, puis le rang pour rester déterministe d'un build à
 * l'autre. Chaque article reçoit entre deux et quatre liens internes.
 */
function carteArticlesLies(limit: number): Map<string, BlogPost[]> {
  const dejaCalculee = cartesArticlesLies.get(limit);
  if (dejaCalculee) return dejaCalculee;

  const liensRecus = new Map(BLOG_POSTS.map((p) => [p.slug, 0]));
  const carte = new Map<string, BlogPost[]>();

  for (const post of BLOG_POSTS) {
    const choisis = BLOG_POSTS.map((p, rang) => ({ p, rang }))
      // Un article indexé ne renvoie que vers des articles indexés : les liens
      // internes vont aux pages qui doivent se classer (src/lib/indexation.ts).
      .filter(
        (c) => c.p.slug !== post.slug && articleIndexable(c.p.slug) === articleIndexable(post.slug),
      )
      .sort((a, b) => {
        const rubrique =
          Number(b.p.category === post.category) - Number(a.p.category === post.category);
        if (rubrique !== 0) return rubrique;
        const sujet = proximite(post, b.p) - proximite(post, a.p);
        if (sujet !== 0) return sujet;
        const liens = (liensRecus.get(a.p.slug) ?? 0) - (liensRecus.get(b.p.slug) ?? 0);
        if (liens !== 0) return liens;
        return a.rang - b.rang;
      })
      .slice(0, limit)
      .map((c) => c.p);

    for (const choisi of choisis) {
      liensRecus.set(choisi.slug, (liensRecus.get(choisi.slug) ?? 0) + 1);
    }
    carte.set(post.slug, choisis);
  }

  cartesArticlesLies.set(limit, carte);
  return carte;
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  if (!getPostBySlug(slug)) return BLOG_POSTS.slice(0, limit);
  return carteArticlesLies(limit).get(slug) ?? [];
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

export function formatDate(iso: string): string {
  // En UTC : « 2026-09-04 » est minuit UTC, qu'un fuseau américain
  // afficherait « 3 septembre » et React refuserait d'hydrater.
  return new Date(iso).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Les articles mis en avant, sur l'accueil comme en tête du blog.
 *
 * Choix éditorial et non chronologique : le plus récent n'est pas forcément
 * celui qui intéresse le plus de monde. Depuis le 30 octobre 2026, la
 * sélection suit Sitaly App : créer son site et lancer son activité.
 * Modifier cette liste suffit à changer la mise en avant partout.
 */
export const A_LA_UNE = [
  "creer-site-internet-gratuit",
  "prix-site-internet",
  "trouver-nom-entreprise",
] as const;

/** Du plus récent au plus ancien. L'ordre du fichier est celui de la rédaction. */
export const POSTS_RECENTS: BlogPost[] = [...BLOG_POSTS].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

/**
 * La sélection mise en avant, complétée par les articles les plus récents si
 * un slug de `A_LA_UNE` a disparu ou n'est pas encore publié.
 */
export function postsALaUne(limite = 3): BlogPost[] {
  const choisis = A_LA_UNE.map((s) => getPostBySlug(s)).filter((p): p is BlogPost => Boolean(p));
  const complement = POSTS_RECENTS.filter((p) => !choisis.includes(p) && articleIndexable(p.slug));
  return [...choisis, ...complement].slice(0, limite);
}
