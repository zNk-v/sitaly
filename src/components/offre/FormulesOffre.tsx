import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { TableauFormules, TitreSection } from "@/components/produit/Produit";
import { ESSAI, MENTION_TVA } from "@/data/offres";
import { CARTES, lienOffre, type Formule, type Periode } from "@/data/offre";
import { EssaiOffre, PreuvesOffre } from "@/components/offre/ConfianceOffre";
import { euros } from "@/lib/config";
import { suivreEtapeOffre } from "@/lib/mesure";

/** Une formule choisie : l'intention se compte, l'inscription se compte dans l'app. */
function choisir(formule: Formule, periode: Periode) {
  suivreEtapeOffre(formule === "pro" ? "plan_selected_pro" : "plan_selected_essential", {
    periode,
  });
  suivreEtapeOffre("trial_cta_clicked", { formule, periode });
}

function Carte({ id, periode }: { id: Formule; periode: Periode }) {
  const c = CARTES[id];
  const an = periode === "an";
  const parMois = Math.round((c.annuel / 12) * 100) / 100;
  return (
    <article
      className={`flex flex-col rounded-3xl p-6 sm:p-8 ${c.mention ? "border-2 border-violet bg-white" : "border border-black/15 bg-white"}`}
    >
      <div className="flex min-h-8 items-center justify-between gap-3">
        <h3 className="text-2xl font-semibold tracking-tight text-ink">{c.nom}</h3>
        {c.mention && (
          <span className="rounded-full bg-violet px-3 py-1 text-[13px] font-semibold text-white">
            {c.mention}
          </span>
        )}
      </div>
      <p className="mt-2 text-base leading-7 text-black/70 lg:min-h-14">{c.pour}</p>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2 text-ink">
        <span className="text-5xl font-bold tracking-tight tabular-nums">
          {euros(an ? c.annuel : c.mensuel)}
        </span>
        <span className="text-lg text-black/70">{an ? "par an" : "par mois"}</span>
      </p>
      <p className="mt-1 text-[15px] text-black/70">
        {an
          ? `Soit ${euros(parMois)} par mois, payés en une fois après ${ESSAI.jours} jours gratuits`
          : `Après ${ESSAI.jours} jours gratuits, sans engagement`}
      </p>
      <a
        href={lienOffre({ formule: id, periode })}
        onClick={() => choisir(id, periode)}
        className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-full px-5 text-base font-semibold transition focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:outline-none ${
          c.mention
            ? "bg-violet text-white hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)]"
            : "bg-paper-deep text-ink ring-1 ring-black/15 hover:ring-black/40"
        }`}
      >
        {c.bouton}
      </a>
      <p className="mt-3 text-center text-sm text-black/60">
        D'abord votre site, ensuite la carte.
      </p>
      {c.intro && <p className="mt-6 font-semibold text-ink">{c.intro}</p>}
      <ul className={`space-y-3 text-base leading-6 text-black/80 ${c.intro ? "mt-4" : "mt-6"}`}>
        {c.points.map((p) => (
          <li key={p} className="flex gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function FormulesOffre() {
  const [periode, setPeriode] = useState<Periode>("mois");
  const [detail, setDetail] = useState(false);
  const section = useRef<HTMLDivElement>(null);

  // pricing_section_view : le haut des cartes a passé le bas de l'écran d'un
  // tiers. Une part visible ne conviendrait pas : sur téléphone, les deux
  // cartes empilées sont plus hautes que l'écran.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        suivreEtapeOffre("pricing_section_view");
        obs.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="formules" className="scroll-mt-20 px-5 py-12 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <TitreSection
          surtitre="Formules"
          titre="Choisissez selon vos besoins"
          sousTitre="Les deux contiennent le site, les devis, les factures, les clients et les rendez-vous."
        />
        <div
          role="radiogroup"
          aria-label="Période de paiement"
          className="mt-10 inline-flex rounded-full bg-paper-deep p-1 text-[15px] font-medium sm:mt-14"
        >
          {(
            [
              ["mois", "Mensuel"],
              ["an", "Annuel, environ −15 %"],
            ] as const
          ).map(([v, libelle]) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={periode === v}
              onClick={() => setPeriode(v)}
              className={`min-h-11 rounded-full px-5 transition-colors focus-visible:ring-2 focus-visible:ring-violet focus-visible:outline-none ${periode === v ? "bg-white text-ink shadow-sm" : "text-black/70 hover:text-black"}`}
            >
              {libelle}
            </button>
          ))}
        </div>
        <div ref={section} className="mt-6 grid gap-5 lg:grid-cols-2">
          <Carte id="essentiel" periode={periode} />
          <Carte id="pro" periode={periode} />
        </div>
        <EssaiOffre periode={periode} />
        <PreuvesOffre />
        <p className="mt-6 max-w-3xl text-sm leading-6 text-black/60">
          Prix affichés tels que vous les payez : {MENTION_TVA}. L'essai vaut pour le premier
          abonnement d'un compte. Le nom de domaine offert se réserve après le premier paiement.
        </p>

        {/* Replié partout : le tableau fait quatre écrans. Il reste dans la page
            pour Google et les assistants. */}
        <button
          type="button"
          aria-expanded={detail}
          aria-controls="comparer"
          onClick={() => setDetail((v) => !v)}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-paper-deep px-6 text-base font-semibold text-ink ring-1 ring-black/15 hover:ring-black/40 sm:w-auto"
        >
          {detail ? "Refermer le comparatif" : "Comparer les deux formules"}
        </button>
        <div id="comparer" className={detail ? "mt-10" : "hidden"}>
          <TableauFormules
            vedette={1}
            lien={(formule) => lienOffre({ formule, periode })}
            surChoix={(formule) => choisir(formule, periode)}
          />
        </div>
      </div>
    </section>
  );
}
