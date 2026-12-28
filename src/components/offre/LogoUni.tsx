/**
 * Le logo d'une seule couleur, celui des vidéos de Teddy : il a écarté le
 * chevron en dégradé sur cette page (28 décembre 2026). Fichiers du kit, public/brand.
 */
export function LogoUni({
  variant = "blanc",
  className = "",
}: {
  variant?: "blanc" | "encre";
  className?: string;
}) {
  return (
    <img
      src={`/brand/sitaly-logo-${variant}.svg`}
      alt="Sitaly"
      width={398}
      height={108}
      className={`h-6 w-auto sm:h-7 ${className}`}
    />
  );
}
