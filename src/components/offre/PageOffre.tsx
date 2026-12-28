import { PiliersOffre } from "@/components/offre/ActiviteOffre";
import { FaqOffre, FinOffre, PiedOffre } from "@/components/offre/ConfianceOffre";
import { EnteteOffre } from "@/components/offre/EnteteOffre";
import { FormulesOffre } from "@/components/offre/FormulesOffre";
import { HeroOffre } from "@/components/offre/HeroOffre";
import { ExemplesOffre } from "@/components/offre/SiteOffre";

/**
 * La page /offre/, de la promesse à l'essai. Ses textes : src/data/offre.ts.
 *
 * Allégée le 28 décembre 2026, téléphone d'abord : elle faisait 18 écrans et
 * ses preuves arrivaient au 15e. Les étapes de création, le bloc IA et la liste
 * des métiers (23 liens de sortie) sont partis ; l'essai et les preuves sont
 * passés sous les prix. Avant d'y ajouter une section, regarder ce qu'elle répète.
 */
export function PageOffre() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <EnteteOffre />
      <main className="pt-[var(--entete-hauteur)]">
        <HeroOffre />
        <ExemplesOffre />
        <PiliersOffre />
        <FormulesOffre />
        <FaqOffre />
        <FinOffre />
      </main>
      <PiedOffre />
    </div>
  );
}
