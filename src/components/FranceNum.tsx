import type { ReactNode } from "react";

/**
 * Sitaly est Activateur France Num (inscription validée par la DGE le
 * 10 décembre 2026). Le logo apparaît sous la barre IA du hero et dans le pied
 * de page, où France Num demande un lien vers la fiche de Sitaly. Retiré de la
 * ligne « Confiance » le 11/12/2026 : il y rendait mal, de l'avis de Teddy.
 *
 * La formule reste « Activateur France Num » : c'est un référencement, pas une
 * certification ni un label de qualité de l'État. Le logo n'est ni recadré ni
 * recoloré (guide de la marque France Num pour les activateurs).
 *
 * La fiche est en ligne 24 h après la validation : tant que son adresse n'est
 * pas renseignée ici, le logo s'affiche sans lien.
 */
export const FRANCE_NUM_FICHE_URL: string | null = null;

export function LogoFranceNum({
  className = "h-16 w-auto",
  prioritaire = false,
  decoratif = false,
}: {
  className?: string;
  /** À côté du texte « Activateur France Num » : le lecteur d'écran ne le lit pas deux fois. */
  decoratif?: boolean;
  /** Au-dessus de la ligne de flottaison (hero) : chargé tout de suite. */
  prioritaire?: boolean;
}) {
  return (
    <img
      src="/images/labels/activateur-france-num.webp"
      alt={decoratif ? "" : "Activateur France Num"}
      width={211}
      height={192}
      loading={prioritaire ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}

/** Un lien vers la fiche France Num quand elle existe, sinon un simple conteneur. */
export function LienFranceNum({ className, children }: { className?: string; children: ReactNode }) {
  if (!FRANCE_NUM_FICHE_URL) return <span className={className}>{children}</span>;
  return (
    <a
      href={FRANCE_NUM_FICHE_URL}
      target="_blank"
      rel="noopener"
      title="Voir la fiche de Sitaly sur francenum.gouv.fr"
      className={className}
    >
      {children}
    </a>
  );
}
