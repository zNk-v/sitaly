import { ArrowRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { APP_URL } from "@/lib/config";
import { useEcritureAuto } from "@/lib/ecriture-auto";
import { suivreCarte } from "@/lib/suivi-carte";
import { EXEMPLES_ACTIVITE, lienOffre } from "@/data/offre";

/**
 * Le champ de la page /carte. Même départ vers l'app que /offre/ (« #moitie »
 * montre le haut du site, puis propose le compte), avec sa propre origine : les
 * comptes venus des cartes de visite se comptent à part.
 */
function lienCarte(activite: string): string {
  const url = new URL(lienOffre(activite));
  url.searchParams.set("utm_source", "carte-de-visite");
  url.searchParams.set("utm_medium", "qr");
  url.hash = "moitie";
  return url.toString();
}

export function FormulaireCarte() {
  const id = useId();
  const [activite, setActivite] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const champ = useRef<HTMLTextAreaElement>(null);
  useEcritureAuto(champ, EXEMPLES_ACTIVITE);

  // Retour du navigateur depuis l'app : la page peut revenir bouton grisé.
  useEffect(() => {
    const reveiller = () => setEnvoi(false);
    window.addEventListener("pageshow", reveiller);
    return () => window.removeEventListener("pageshow", reveiller);
  }, []);

  function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (activite.trim().length < 3) {
      setErreur("Écrivez votre métier, par exemple : menuisier à Tours.");
      champ.current?.focus();
      return;
    }
    setErreur("");
    setEnvoi(true);
    suivreCarte("carte_creer_site");
    window.location.href = lienCarte(activite);
  }

  return (
    <form action={`${APP_URL}/`} method="get" noValidate onSubmit={envoyer}>
      <label htmlFor={`${id}-a`} className="block text-[15px] font-semibold">
        Décrivez votre activité
      </label>
      <textarea
        id={`${id}-a`}
        ref={champ}
        name="activite"
        rows={2}
        value={activite}
        onChange={(e) => setActivite(e.target.value)}
        maxLength={600}
        placeholder={EXEMPLES_ACTIVITE[0]}
        aria-invalid={Boolean(erreur)}
        aria-describedby={`${id}-e`}
        className="mt-2 block w-full resize-none rounded-xl border border-foreground/35 bg-card px-4 py-3 text-[17px] leading-6 text-foreground outline-none placeholder:text-muted-foreground focus:border-violet focus:ring-2 focus:ring-violet/40"
      />
      <p id={`${id}-e`} role="alert" className="text-sm text-red-ink not-empty:mt-2">
        {erreur}
      </p>
      <button
        type="submit"
        disabled={envoi}
        className="bouton mt-2.5 w-full px-6 py-4 text-base disabled:opacity-70"
      >
        {envoi ? "On y va…" : "Voir mon site"}
        {!envoi && <ArrowRight className="h-5 w-5" aria-hidden="true" />}
      </button>
      <p className="mt-2 text-center text-sm text-muted-foreground">Gratuit, sans carte bancaire</p>
    </form>
  );
}
