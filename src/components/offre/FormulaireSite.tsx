import { WandSparkles } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { LogoGoogle } from "@/components/accueil/communs";
import { APP_URL } from "@/lib/config";
import { envoyerDemande } from "@/lib/formulaire";
import { avecCampagne, campagneDeVisite, suivreEtapeOffre } from "@/lib/mesure";
import { departVersAppTiktok } from "@/lib/pixel-tiktok";
import { useEcritureAuto } from "@/lib/ecriture-auto";
import { EXEMPLES_ACTIVITE, lienOffre } from "@/data/offre";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CHAMP =
  "w-full rounded-xl border border-black/30 bg-white px-4 text-[17px] text-ink outline-none placeholder:text-black/55 focus:border-violet focus:ring-2 focus:ring-violet/30";
const BOUTON =
  "h-14 w-full rounded-xl bg-violet px-5 text-base font-semibold whitespace-nowrap text-white transition hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)] focus-visible:ring-2 focus-visible:ring-violet/40 focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-70";

/**
 * Deux étapes (demande de Teddy, 28 décembre 2026) : l'activité, puis l'e-mail.
 *
 * Le contact part d'abord au relais des formulaires, qui l'envoie à
 * contact@sitaly.fr : il est gardé même si le visiteur s'arrête dans l'app. Un
 * relais lent ou en panne ne bloque pas le visiteur plus de 2,5 s. L'adresse suit
 * vers l'app après le « # », que le navigateur n'envoie à aucun serveur : elle
 * remplit le compte à créer sans passer dans les journaux ni les mesures.
 */
export function FormulaireSite() {
  const id = useId();
  const [etape, setEtape] = useState<1 | 2>(1);
  const [activite, setActivite] = useState("");
  const [email, setEmail] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const boutonGoogle = useRef<HTMLButtonElement>(null);
  const champActivite = useRef<HTMLTextAreaElement>(null);
  useEcritureAuto(champActivite, EXEMPLES_ACTIVITE);

  useEffect(() => {
    // Pas le champ e-mail : le clavier du téléphone cacherait le bouton Google.
    if (etape === 2) boutonGoogle.current?.focus({ preventScroll: true });
  }, [etape]);
  // Retour du navigateur depuis l'app : la page peut revenir telle quelle, bouton grisé.
  useEffect(() => {
    const reveiller = () => setEnvoi(false);
    window.addEventListener("pageshow", reveiller);
    return () => window.removeEventListener("pageshow", reveiller);
  }, []);

  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (etape === 1) {
      if (activite.trim().length < 3) {
        setErreur("Écrivez votre métier, par exemple : menuisier à Tours.");
        return;
      }
      setErreur("");
      suivreEtapeOffre("activity_described");
      setEtape(2);
      return;
    }
    const adresse = email.trim();
    if (!EMAIL.test(adresse)) {
      setErreur("Cette adresse e-mail ne semble pas valide.");
      return;
    }
    setErreur("");
    setEnvoi(true);
    suivreEtapeOffre("trial_cta_clicked");
    departVersAppTiktok("formulaire-offre");
    const origine = campagneDeVisite(window.location.search, document.referrer);
    await Promise.race([
      envoyerDemande(
        {
          email: adresse,
          subject: "Nouveau contact, page /offre/",
          message: `Activité : ${activite.trim()}\nOrigine : ${origine ? origine.toString() : "directe"}`,
          website: String(new FormData(e.currentTarget).get("website") ?? ""),
        },
        "offre",
      ),
      new Promise((fini) => window.setTimeout(fini, 2500)),
    ]);
    window.location.href = `${avecCampagne(lienOffre(activite))}#email=${encodeURIComponent(adresse)}`;
  }

  /** Le compte s'ouvre chez Google, l'activité part avec : l'app la reprend au retour. */
  function continuerAvecGoogle() {
    setEnvoi(true);
    suivreEtapeOffre("google_chosen");
    departVersAppTiktok("google-offre");
    window.location.href = `${avecCampagne(lienOffre(activite))}#google`;
  }

  return (
    <form
      action={`${APP_URL}/`}
      method="get"
      noValidate
      onSubmit={(e) => void envoyer(e)}
      className="w-full"
    >
      <div
        className={`min-h-6 items-center justify-between text-sm text-black/65 ${etape === 1 ? "hidden" : "flex"}`}
      >
        <p aria-live="polite">Étape {etape} sur 2</p>
        {etape === 2 && (
          <button
            type="button"
            onClick={() => {
              setErreur("");
              setEtape(1);
            }}
            className="-my-3 min-h-11 px-1 underline underline-offset-4 hover:text-black"
          >
            Modifier mon activité
          </button>
        )}
      </div>
      <div className={etape === 1 ? "mt-1" : "hidden"}>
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
          aria-invalid={etape === 1 && Boolean(erreur)}
          aria-describedby={`${id}-e`}
          className={`${CHAMP} mt-2 block resize-none py-3 leading-6`}
        />
      </div>
      {etape === 2 && (
        <div className="mt-1">
          <p className="text-[17px] font-semibold text-ink">Créez votre compte gratuit</p>
          <button
            ref={boutonGoogle}
            type="button"
            disabled={envoi}
            onClick={continuerAvecGoogle}
            className="mt-3 flex h-14 w-full items-center justify-center gap-3 rounded-xl border border-[#747775] bg-[#fff] px-5 text-base font-semibold text-[#1f1f1f] transition hover:bg-[#f2f2f2] focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-70"
          >
            <LogoGoogle className="h-5 w-5" />
            Continuer avec Google
          </button>
          <div className="my-3 flex items-center gap-3 text-sm text-black/60">
            <span className="h-px flex-1 bg-black/15" />
            ou
            <span className="h-px flex-1 bg-black/15" />
          </div>
          <label htmlFor={`${id}-m`} className="block text-[15px] font-medium text-ink">
            Votre e-mail
          </label>
          <input
            id={`${id}-m`}
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={150}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@entreprise.fr"
            aria-invalid={Boolean(erreur)}
            aria-describedby={`${id}-e`}
            className={`${CHAMP} mt-2 h-14`}
          />
          {/* Pot de miel du relais : vide pour un humain. */}
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
        </div>
      )}
      <p id={`${id}-e`} role="alert" className="text-sm text-red-ink not-empty:mt-2">
        {erreur}
      </p>
      <button type="submit" disabled={envoi} className={`${BOUTON} mt-2`}>
        {etape === 1 ? (
          <span className="inline-flex items-center gap-2.5">
            <WandSparkles aria-hidden="true" className="h-[22px] w-[22px]" />
            Essayer gratuitement
          </span>
        ) : envoi ? (
          "Votre site arrive…"
        ) : (
          "Voir mon site gratuitement"
        )}
      </button>
      {etape === 2 && (
        <p className="mt-3 text-[13px] leading-5 text-black/65">
          Sitaly vous écrit au sujet de votre site et de votre compte. Vous pouvez arrêter ces
          messages à tout moment.{" "}
          <a href="/politique-confidentialite/" className="underline underline-offset-2">
            Confidentialité
          </a>
        </p>
      )}
    </form>
  );
}
