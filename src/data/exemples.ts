/**
 * Les modèles qui ont un vrai site d'exemple à ouvrir (28 décembre 2026).
 * Le site et sa capture sortent de scripts/exemples-modeles.mjs ; ces pages
 * statiques vivent dans public/exemples/, hors du routeur et hors de Google :
 * les lier avec <a>, jamais avec <Link>.
 */
export interface Exemple {
  id: string;
  entreprise: string;
  ville: string;
}

/**
 * Dans l'ordre de la galerie : le premier prend toute la largeur, et deux
 * voisins n'ont pas le même premier écran.
 */
export const EXEMPLES: Exemple[] = [
  { id: "menuisier", entreprise: "Menuiserie Delorme", ville: "Annecy" },
  { id: "plombier", entreprise: "Plomberie Hervieux", ville: "Angers" },
  { id: "restaurant", entreprise: "Chez Ninon", ville: "Dijon" },
  { id: "couvreur", entreprise: "Toitures Morvan", ville: "Laval" },
  { id: "coiffeuse", entreprise: "L'Atelier Mèche", ville: "Vannes" },
  { id: "paysagiste", entreprise: "Jardins de Lescar", ville: "Pau" },
  { id: "macon", entreprise: "Maçonnerie Bréhier", ville: "Fougères" },
  { id: "electricien", entreprise: "Kerdal Électricité", ville: "Lorient" },
  { id: "peintre", entreprise: "Castagné Peinture", ville: "Toulouse" },
];

/**
 * Les exemples des métiers qui ont une page /site-internet-<métier>/ sans
 * modèle dans la galerie (1er janvier 2027) : ils ne s'affichent que là.
 */
export const EXEMPLES_SANS_MODELE: Exemple[] = [
  { id: "serrurier", entreprise: "Serrurerie Talvenec", ville: "Quimper" },
  { id: "carreleur", entreprise: "Carrelage Morvillard", ville: "Nancy" },
  { id: "chauffagiste", entreprise: "Chauffage Brévenne", ville: "Chambéry" },
];

export const getExemple = (id: string) =>
  [...EXEMPLES, ...EXEMPLES_SANS_MODELE].find((e) => e.id === id);
export const lienExemple = (id: string) => `/exemples/${id}/`;
export const captureExemple = (id: string, largeur: 384 | 768 | 1280 = 1280) =>
  `/vitrine/exemples/${id}-${largeur}.webp`;
