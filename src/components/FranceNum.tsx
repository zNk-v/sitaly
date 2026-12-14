import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

/**
 * Sitaly est Activateur France Num (inscription validée par la DGE le
 * 10 décembre 2026). Le logo est dans le pied de page, où France Num demande
 * un lien vers la fiche de Sitaly, et dans un encart de l'accueil, entre les
 * tarifs et la FAQ (EncartFranceNum). Essayé aussi sous la barre IA du hero et
 * dans la ligne « Confiance » : retiré des deux le 11/12/2026, il y rendait mal
 * de l'avis de Teddy. Depuis le 13/12/2026, il est aussi en haut de l'accueil au
 * prix (/?offre=prix), en carte blanche et en grand, à sa demande.
 *
 * La formule reste « Activateur France Num » : c'est un référencement, pas une
 * certification ni un label de qualité de l'État. Le logo n'est ni recadré ni
 * recoloré (guide de la marque France Num pour les activateurs).
 *
 * L'adresse de la fiche, transmise par Teddy le 14/12/2026. Remise à null, le
 * logo s'affiche sans lien.
 */
export const FRANCE_NUM_FICHE_URL: string | null = "https://www.francenum.gouv.fr/activateurs/sitaly";

export function LogoFranceNum({
  className = "h-16 w-auto",
  decoratif = false,
}: {
  className?: string;
  /** À côté du texte « Activateur France Num » : le lecteur d'écran ne le lit pas deux fois. */
  decoratif?: boolean;
}) {
  return (
    <img
      src="/images/labels/activateur-france-num.webp"
      alt={decoratif ? "" : "Activateur France Num"}
      width={211}
      height={192}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}

/** Un lien vers la fiche France Num quand elle existe, sinon un simple conteneur. */
export function LienFranceNum({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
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

/**
 * L'encart de l'accueil, posé entre les tarifs et la FAQ : au moment où le
 * visiteur se demande s'il peut faire confiance, avec la seule promesse
 * concrète du référencement, le premier rendez-vous gratuit. Il mène à
 * l'article qui explique ce que veut dire « Activateur France Num ».
 */
export function EncartFranceNum() {
  return (
    <section className="px-4 sm:px-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl border border-black/[0.06] bg-white p-6 text-center sm:flex-row sm:p-8 sm:text-left">
        <LienFranceNum className="shrink-0">
          <LogoFranceNum className="h-24 w-auto sm:h-28" />
        </LienFranceNum>
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[#09090b] sm:text-2xl">
            Sitaly est Activateur France Num
          </h2>
          <p className="mt-2 text-base leading-relaxed text-black/60">
            France Num est l'initiative de l'État pour aider les TPE, les artisans et les
            indépendants à passer au numérique. Sitaly figure dans son annuaire de professionnels,
            avec un premier rendez-vous gratuit pour les entreprises qui nous y trouvent.
          </p>
          <Link
            to="/blog/$slug/"
            params={{ slug: "sitaly-activateur-france-num" }}
            className="mt-3 inline-flex min-h-11 items-center text-base font-semibold text-[#09090b] underline-offset-4 hover:underline sm:min-h-0"
          >
            Ce que ça veut dire pour vous
          </Link>
        </div>
      </div>
    </section>
  );
}
