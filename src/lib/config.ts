// Lien de prise de rendez-vous (Calendly) utilisé par tous les CTA « Réserver un
// diagnostic de 30 min ». L'URL garde son ancien nom d'événement tant qu'un
// événement « Diagnostic Sitaly (30 min) » n'existe pas (plan SEO, D4).
export const CALENDLY_URL = "https://calendly.com/contact-sitaly/decouverte-de-votre-projet-web";

// URL de l'application SaaS (espace client artisans).
export const APP_URL = "https://app.sitaly.fr";

/**
 * Adresse du site vitrine, racine de toutes les URL canoniques et des données
 * structurées.
 *
 * Elle vit ici, et non dans `@/lib/sitemap`, parce que ce module-là importe les
 * treize fichiers de `src/data/` pour construire le plan du site : 22 modules
 * tiraient 340 ko de données dans le paquet client pour cette seule chaîne de
 * caractères (SITA-31, friction 2 de l'état des lieux du 17 novembre 2026).
 * `@/lib/config` n'importe rien : l'ajouter ici ne coûte rien à personne.
 */
export const BASE_URL = "https://sitaly.fr";

// Fonction Supabase du générateur de noms d'entreprise (outil gratuit, sans compte).
export const NOMS_ENTREPRISE_URL =
  "https://zgigeakspxdzgaigypoq.supabase.co/functions/v1/noms-entreprise";

// Fonction Supabase de la bulle de discussion, en bas à droite de chaque page
// (SITA-22, 16 novembre 2026). Elle lit public/chat-connaissance.md sur le
// site publié : l'IA ne répond qu'avec ce qui est écrit sur sitaly.fr.
export const CHAT_VITRINE_URL =
  "https://zgigeakspxdzgaigypoq.supabase.co/functions/v1/chat-vitrine";

// Téléphone Sitaly : format E.164 pour les liens tel:/sms:, format lisible pour l'affichage.
export const SITALY_PHONE = "+33658683372";
export const SITALY_PHONE_DISPLAY = "06 58 68 33 72";

export const SITALY_EMAIL = "contact@sitaly.fr";

/**
 * Ancrage géographique, au niveau de la ville seulement. Sitaly n'a pas de
 * local à recevoir du public : l'adresse complète reste dans les mentions
 * légales. La ville suffit à relier l'entreprise à son registre (Pappers,
 * Annuaire des entreprises) et à dire aux PME d'Île-de-France que le
 * prestataire est proche.
 */
export const SITALY_VILLE = "Brétigny-sur-Orge";
export const SITALY_CODE_POSTAL = "91220";
export const SITALY_DEPARTEMENT = "Essonne";

/**
 * La ville que Sitaly montre au public : Teddy se présente à Paris (décision
 * du 8 novembre 2026, confirmée le 14 novembre 2026 après l'audit SEO).
 * Elle s'écrit dans les textes lus par un visiteur — pied de page, /a-propos/,
 * llms.txt — et nulle part ailleurs.
 *
 * Décision du 16 novembre 2026 (point 1.1 de l'audit du 13) : les données
 * structurées, elles, portent SITALY_VILLE. Google recoupe le `PostalAddress`
 * du JSON-LD avec le registre (SIREN 833 848 831, Pappers, Annuaire des
 * entreprises), qui dit Brétigny-sur-Orge 91220 ; un écart à cet endroit
 * affaiblit l'entité, alors qu'une ville de présentation dans le texte ne lui
 * coûte rien. L'adresse complète reste dans les mentions légales, les CGV et
 * la politique de confidentialité.
 */
export const SITALY_VILLE_PUBLIQUE = "Paris";

/**
 * Fiche d'établissement Google de Sitaly, par son identifiant Maps (cid).
 * Le cid ne change pas quand le nom, la catégorie ou la description changent.
 */
export const FICHE_GOOGLE_URL = "https://maps.google.com/?cid=13829169604349736835";

/** Un montant en euros, espaces insécables comprises. */
export const euros = (n: number) => `${n.toLocaleString("fr-FR").replace(/\u202f/g, " ")} €`;

/**
 * Relais de formulaires (Worker Cloudflare `sitaly-forms`, dépôt ~/sitaly-forms).
 * Vide tant que l'URL du Worker n'est pas renseignée : les formulaires gardent
 * alors leur comportement d'avant (message pré-rempli dans la messagerie).
 */
export const FORM_ENDPOINT = "https://sitaly-forms.sitaly-forms.workers.dev";
