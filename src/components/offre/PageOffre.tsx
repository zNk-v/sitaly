import {
  AtoutsOffre,
  BeneficesOffre,
  FinOffre,
  PiedOffre,
  QuestionsOffre,
} from "@/components/offre/ConfianceOffre";
import { ExempleOffre, HeroOffre } from "@/components/offre/HeroOffre";

/**
 * La page /offre/ (28 décembre 2026) : en clair, sans menu ni bulle de chat. Le
 * violet est réservé à ce qui se clique.
 */
export function PageOffre() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <main>
        <HeroOffre />
        <AtoutsOffre />
        <ExempleOffre />
        <BeneficesOffre />
        <QuestionsOffre />
        <FinOffre />
      </main>
      <PiedOffre />
    </div>
  );
}
