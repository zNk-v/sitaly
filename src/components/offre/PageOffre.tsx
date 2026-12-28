import {
  BeneficesOffre,
  FinOffre,
  PiedOffre,
  PrixOffre,
  QuestionsOffre,
} from "@/components/offre/ConfianceOffre";
import { EnteteOffre } from "@/components/offre/EnteteOffre";
import { HeroOffre } from "@/components/offre/HeroOffre";

/**
 * La page /offre/, version sobre demandée par Teddy le 28 décembre 2026 : pas de
 * halo, pas de menu, un seul visuel. Le violet est réservé à ce qui se clique.
 */
export function PageOffre() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <EnteteOffre />
      <main>
        <HeroOffre />
        <BeneficesOffre />
        <PrixOffre />
        <QuestionsOffre />
        <FinOffre />
      </main>
      <PiedOffre />
    </div>
  );
}
