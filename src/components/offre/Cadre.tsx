import { image } from "@/data/offre";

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
