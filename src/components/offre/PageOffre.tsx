import { IaOffre, MetiersOffre, PiliersOffre } from "@/components/offre/ActiviteOffre";
import {
  EssaiOffre,
  FaqOffre,
  FinOffre,
  PiedOffre,
  PreuvesOffre,
} from "@/components/offre/ConfianceOffre";
import { EnteteOffre } from "@/components/offre/EnteteOffre";
import { FormulesOffre } from "@/components/offre/FormulesOffre";
import { HeroOffre } from "@/components/offre/HeroOffre";
import { CreationOffre, ExemplesOffre } from "@/components/offre/SiteOffre";

/** La page /offre/, de la promesse à l'essai. Ses textes : src/data/offre.ts. */
export function PageOffre() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <EnteteOffre />
      <main className="pt-[var(--entete-hauteur)]">
        <HeroOffre />
        <CreationOffre />
        <ExemplesOffre />
        <PiliersOffre />
        <IaOffre />
        <MetiersOffre />
        <FormulesOffre />

        <EssaiOffre />

        <PreuvesOffre />
        <FaqOffre />
        <FinOffre />
      </main>
      <PiedOffre />
    </div>
  );
}
