import { useId, useState, type FormEvent } from "react";
import { APP_URL } from "@/lib/config";
import { avecCampagne, suivreEtapeOffre } from "@/lib/mesure";
import { departVersAppTiktok } from "@/lib/pixel-tiktok";
import { lienOffre } from "@/data/offre";

/**
 * Le vrai générateur de site, ouvert depuis la page : la phrase part vers
 * app.sitaly.fr, qui écrit le site et le montre sans compte ni carte.
 *
 * Même pilule que la barre IA de l'accueil, avec un bouton qui dit ce qu'il
 * fait : un visiteur d'annonce ne connaît pas encore la flèche.
 */
export function FormulaireSite() {
  const id = useId();
  const [activite, setActivite] = useState("");

  function envoyer(e: FormEvent) {
    e.preventDefault();
    suivreEtapeOffre("trial_cta_clicked");
    departVersAppTiktok("formulaire-offre");
    window.location.href = avecCampagne(lienOffre(activite));
  }

  return (
    <form action={`${APP_URL}/`} method="get" onSubmit={envoyer} className="w-full max-w-xl">
      <label htmlFor={id} className="block text-[15px] font-medium text-ink">
        Votre métier et votre ville
      </label>
      <div className="mt-2 flex flex-col gap-2 rounded-[1.75rem] bg-white p-2 ring-1 ring-black/15 focus-within:ring-2 focus-within:ring-violet sm:flex-row sm:rounded-full">
        <input
          id={id}
          name="activite"
          value={activite}
          onChange={(e) => setActivite(e.target.value)}
          maxLength={600}
          autoComplete="off"
          placeholder="Ex. : plombier à Angers"
          className="min-h-12 min-w-0 flex-1 bg-transparent px-4 text-[17px] text-ink outline-none placeholder:text-black/50"
        />
        <button
          type="submit"
          className="min-h-12 shrink-0 rounded-full bg-violet px-5 text-[15px] font-semibold whitespace-nowrap text-white transition hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)] focus-visible:ring-2 focus-visible:ring-violet/40 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Voir mon site gratuitement
        </button>
      </div>
    </form>
  );
}
