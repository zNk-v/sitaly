import { DecisionOffre, EssaiOffre, PiedOffre } from "@/components/offre/ConfianceOffre";
import { EnteteOffre } from "@/components/offre/EnteteOffre";
import { HeroOffre } from "@/components/offre/HeroOffre";

/**
 * La page /offre/ en cinq blocs, demandés par Teddy le 28 décembre 2026 :
 * promesse, formulaire, démonstration (HeroOffre), réassurance (EssaiOffre),
 * décision (DecisionOffre). Sans menu, avec un seul objectif : voir son site.
 * La formule se choisit dans l'app, au moment de publier.
 */
export function PageOffre() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <EnteteOffre />
      <main className="pt-[var(--entete-hauteur)]">
        <HeroOffre />
        <EssaiOffre />
        <DecisionOffre />
      </main>
      <PiedOffre />
    </div>
  );
}
