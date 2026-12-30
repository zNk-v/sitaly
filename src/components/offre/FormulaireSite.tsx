import { WandSparkles } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { APP_URL } from "@/lib/config";
import { useEcritureAuto } from "@/lib/ecriture-auto";
import { avecCampagne, suivreEtapeOffre } from "@/lib/mesure";
import { departVersAppTiktok } from "@/lib/pixel-tiktok";
import { EXEMPLES_ACTIVITE, lienOffre } from "@/data/offre";

const CHAMP =
  "w-full rounded-xl border border-black/30 bg-white px-4 text-[17px] text-ink outline-none placeholder:text-black/55 focus:border-violet focus:ring-2 focus:ring-violet/30";
const BOUTON =
  "h-14 w-full rounded-xl bg-violet px-5 text-base font-semibold whitespace-nowrap text-white transition hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)] focus-visible:ring-2 focus-visible:ring-violet/40 focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-70";

/**
 * Une seule question ici, l'activité (choix 3B de Teddy, 30 décembre 2026). L'app
 * demande la ville et le nom, crée le vrai site, en montre le haut, puis propose
 * le compte pour voir le reste. « #moitie » lui dit de le montrer ainsi
 * (src/lib/moitie.ts dans sitaly-saas).
 */
export function FormulaireSite() {
  const id = useId();
  const [activite, setActivite] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const champActivite = useRef<HTMLTextAreaElement>(null);
  useEcritureAuto(champActivite, EXEMPLES_ACTIVITE);

  // Retour du navigateur depuis l'app : la page peut revenir telle quelle, bouton grisé.
  useEffect(() => {
    const reveiller = () => setEnvoi(false);
    window.addEventListener("pageshow", reveiller);
    return () => window.removeEventListener("pageshow", reveiller);
  }, []);

  function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (activite.trim().length < 3) {
      setErreur("Écrivez votre métier, par exemple : menuisier à Tours.");
      champActivite.current?.focus();
      return;
    }
    setErreur("");
    setEnvoi(true);
    suivreEtapeOffre("activity_described");
    departVersAppTiktok("formulaire-offre");
    window.location.href = `${avecCampagne(lienOffre(activite))}#moitie`;
  }

  return (
    <form action={`${APP_URL}/`} method="get" noValidate onSubmit={envoyer} className="w-full">
      <label htmlFor={`${id}-a`} className="block text-[17px] font-semibold text-ink">
        Décrivez votre activité
      </label>
      <textarea
        id={`${id}-a`}
        ref={champActivite}
        name="activite"
        rows={2}
        value={activite}
        onChange={(e) => setActivite(e.target.value)}
        maxLength={600}
        placeholder={EXEMPLES_ACTIVITE[0]}
        aria-invalid={Boolean(erreur)}
        aria-describedby={`${id}-e`}
        className={`${CHAMP} mt-2 block resize-none py-3 leading-6`}
      />
      <p id={`${id}-e`} role="alert" className="text-sm text-red-ink not-empty:mt-2">
        {erreur}
      </p>
      <button type="submit" disabled={envoi} className={`${BOUTON} mt-2`}>
        {envoi ? (
          "On y va…"
        ) : (
          <span className="inline-flex items-center gap-2.5">
            <WandSparkles aria-hidden="true" className="h-[22px] w-[22px]" />
            Essayer gratuitement
          </span>
        )}
      </button>
    </form>
  );
}
