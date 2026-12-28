/**
 * Le logo en couleur choisi par Teddy (28 décembre 2026), aux teintes pleines du
 * kit (public/brand). Il a écarté la version aux teintes claires, celle de
 * SitalyLogo sur fond sombre. `nomBlanc` : mêmes chevrons, nom blanc, pour le noir.
 */
export function LogoOffre({
  nomBlanc = false,
  className = "",
}: {
  nomBlanc?: boolean;
  className?: string;
}) {
  return (
    <img
      src={`/brand/sitaly-logo-couleur${nomBlanc ? "-nom-blanc" : ""}.svg`}
      alt="Sitaly"
      width={398}
      height={108}
      className={`h-6 w-auto sm:h-8 ${className}`}
    />
  );
}
