import { image } from "@/data/offre";

/** Une vraie capture de l'app en largeur de téléphone, en deux définitions. */
export function Capture({
  nom,
  hauteur,
  alt,
  className = "",
}: {
  nom: string;
  hauteur: number;
  alt: string;
  className?: string;
}) {
  return (
    <img
      src={image(nom, 390)}
      srcSet={`${image(nom, 390)} 390w, ${image(nom, 780)} 780w`}
      sizes="(min-width: 1024px) 380px, 78vw"
      width={390}
      height={hauteur}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`h-auto w-full ${className}`}
    />
  );
}

/** Le site d'exemple tel qu'il s'ouvre sur un téléphone. */
export function Telephone({
  id,
  alt,
  className = "",
}: {
  id: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[2rem] border-[5px] border-[#2a2a2e] bg-[#2a2a2e] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ${className}`}
    >
      <img
        src={`${image(`site-${id}-telephone`, 390)}`}
        width={390}
        height={844}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-[1.6rem]"
      />
    </div>
  );
}
