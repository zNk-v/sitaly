import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUp, Check, Lock, Menu, MousePointer2, Star, Undo2 } from "lucide-react";
import { useBoutonCollant } from "@/components/produit/BoutonCollant";

/**
 * « Votre site change quand vous lui parlez », façon présentation de produit
 * (15 décembre 2026, demande de Teddy : « un peu à la Apple »). Remplace la
 * démo d'éditeur RetouchesDemo du 25/11/2026.
 *
 * Sur fond noir, un ordinateur s'ouvre au défilement (un téléphone se redresse,
 * sur mobile). Quatre fois de suite : la demande du client s'allume mot à mot en
 * très grand, tombe dans la barre, part, et la caméra va voir l'endroit du site
 * qui change. À la fin, un clic sur « Annuler » défait la dernière.
 *
 * Tout suit le défilement, dans les deux sens : le script pose des variables CSS
 * sur la scène (une par retouche, --r1 à --r4, de 0 à 1) et le cadrage de la
 * caméra. React ne rend que ce que dit la barre. Studio Lune est inventé, sa
 * photo vient de scripts/images-scene-accueil.ts (dépôt sitaly-saas).
 */

interface Plan {
  /** Le point de l'écran regardé (0 à 1), et l'agrandissement. */
  x: number;
  y: number;
  zoom: number;
}

interface Demande {
  phrase: string;
  fait: string;
  plan: Plan;
  /** Le même regard, sur l'écran en hauteur d'un téléphone. */
  planMobile: Plan;
}

const DEMANDES: Demande[] = [
  {
    phrase: "Mets une photo de mon salon en haut.",
    fait: "Photo mise en place",
    plan: { x: 0.56, y: 0.4, zoom: 1.16 },
    planMobile: { x: 0.5, y: 0.42, zoom: 1.08 },
  },
  {
    phrase: "Ajoute mes tarifs\u00a0: coupe 38\u00a0€, couleur 55\u00a0€.",
    fait: "Tarifs ajoutés",
    plan: { x: 0.5, y: 0.56, zoom: 1.3 },
    planMobile: { x: 0.5, y: 0.54, zoom: 1.08 },
  },
  {
    phrase: "Je veux un style plus doux.",
    fait: "Thème Doux appliqué",
    plan: { x: 0.5, y: 0.5, zoom: 1.04 },
    planMobile: { x: 0.5, y: 0.5, zoom: 1.02 },
  },
  {
    phrase: "Et en anglais, pour mes clients étrangers.",
    fait: "Version anglaise créée",
    plan: { x: 0.36, y: 0.42, zoom: 1.34 },
    planMobile: { x: 0.5, y: 0.44, zoom: 1.12 },
  },
];

/* Le minutage, en « temps » : l'ouverture, quatre demandes, l'annulation. */
const OUVERTURE = 1.1;
const DUREE = 1.25;
const ANNULATION = OUVERTURE + DEMANDES.length * DUREE;
const TEMPS = ANNULATION + 1.3;

const borne = (v: number) => Math.max(0, Math.min(1, v));
const doux = (v: number) => v * v * (3 - 2 * v);
/** Avancement adouci entre deux instants. */
const entre = (t: number, a: number, b: number) => doux(borne((t - a) / (b - a)));
const melange = (a: number, b: number, k: number) => a + (b - a) * k;

/** Ce que montre la barre : rien, la demande, sa réponse, ou l'annulation. */
interface Barre {
  demande: number;
  etat: "cachee" | "envoi" | "fait" | "clic" | "annule";
}

function barreDe(t: number): Barre {
  if (t >= ANNULATION) {
    const q = t - ANNULATION;
    return {
      demande: DEMANDES.length - 1,
      etat: q < 0.34 ? "fait" : q < 0.56 ? "clic" : "annule",
    };
  }
  if (t < OUVERTURE) return { demande: 0, etat: "cachee" };
  const demande = Math.min(DEMANDES.length - 1, Math.floor((t - OUVERTURE) / DUREE));
  const q = (t - OUVERTURE) / DUREE - demande;
  return { demande, etat: q < 0.46 ? "cachee" : q < 0.68 ? "envoi" : "fait" };
}

export function SceneRetouches() {
  const piste = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const camera = useRef<HTMLDivElement>(null);
  const titre = useRef<HTMLDivElement>(null);
  const conclusion = useRef<HTMLDivElement>(null);
  const bas = useRef<HTMLDivElement>(null);
  const [barre, setBarre] = useState<Barre>({ demande: 0, etat: "cachee" });
  // La bulle d'aide monte : sur téléphone, elle couvrait « Annuler ».
  useBoutonCollant(barre.etat !== "cachee", true);

  useEffect(() => {
    const p = piste.current;
    const s = scene.current;
    const c = camera.current;
    const h = titre.current;
    const f = conclusion.current;
    const b = bas.current;
    if (!p || !s || !c || !h || !f || !b) return;
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)");
    let image = 0;
    let actuel: number | null = null;

    const poser = (t: number) => {
      const mobile = window.innerWidth < 1024;
      const pose = (nom: string, v: number) => s.style.setProperty(nom, v.toFixed(4));
      const fin = t - ANNULATION;

      // L'appareil s'ouvre, son écran s'allume, le titre s'efface.
      pose("--ouvre", calme.matches ? 1 : entre(t, -0.5, 0.5));
      pose("--allume", entre(t, -0.1, 0.45));
      pose("--titre", 1 - entre(t, 0.5, 0.85));
      pose("--conclusion", entre(fin, 0.05, 0.35));

      // Chaque demande : les mots s'allument, tombent dans la barre, le site change.
      let voile = 0;
      const faits = DEMANDES.map((_, k) => {
        const q = (t - OUVERTURE) / DUREE - k;
        pose(`--mots${k + 1}`, borne((q - 0.07) / 0.31));
        pose(`--la${k + 1}`, entre(q, 0.03, 0.09) * (1 - entre(q, 0.43, 0.52)));
        pose(`--chute${k + 1}`, calme.matches ? 0 : entre(q, 0.41, 0.55));
        // Le voile est posé avant le premier mot et se lève après le dernier :
        // jamais la demande écrite par-dessus les textes du site.
        voile = Math.max(voile, entre(q, -0.07, 0.04) * (1 - entre(q, 0.51, 0.62)));
        return entre(q, 0.58, 0.82);
      });
      faits[3] *= 1 - entre(fin, 0.52, 0.8);
      faits.forEach((v, k) => pose(`--r${k + 1}`, v));
      pose("--voile", voile);
      // La page descend jusqu'aux tarifs quand ils s'ouvrent, puis remonte.
      const q2 = (t - OUVERTURE) / DUREE - 1;
      pose("--defile", entre(q2, 0.56, 0.74) * (1 - entre(q2, 1.02, 1.3)));

      // La caméra : de loin sous le titre, plein cadre, puis sur chaque retouche.
      const larg = c.offsetWidth;
      const haut = c.offsetHeight;
      // À l'ouverture, la barre n'est pas encore là : l'appareil prend sa place.
      const limite = fin > 0 || calme.matches ? b.offsetTop - 24 : b.offsetTop + b.offsetHeight - 8;
      const texte = fin > 0 ? f : h;
      const sousTitre = texte.offsetTop + texte.offsetHeight + (mobile ? 20 : 36);
      const loin = Math.min(mobile ? 0.82 : 0.74, Math.max(0.34, (limite - sousTitre) / haut));
      const loinY = sousTitre + (haut * loin) / 2 - (c.offsetTop + haut / 2);
      const recul = calme.matches ? 1 : 1 - entre(t, 0.5, 1.12) + entre(fin, 0, 0.36);
      const regard: Plan = { x: 0.5, y: 0.5, zoom: 1 };
      if (!calme.matches) {
        DEMANDES.forEach((d, k) => {
          const q = (t - OUVERTURE) / DUREE - k;
          const va = mobile ? d.planMobile : d.plan;
          const la = entre(q, 0.5, 0.7) * (1 - entre(q, 0.9, 1.06));
          regard.x += (va.x - 0.5) * la;
          regard.y += (va.y - 0.5) * la;
          regard.zoom += (va.zoom - 1) * la;
          // Pendant qu'on lit la demande, l'appareil recule d'un pas.
          regard.zoom -= 0.05 * entre(q, 0, 0.14) * (1 - entre(q, 0.46, 0.6));
        });
      }
      const zoom = melange(regard.zoom, loin, recul);
      const x = (0.5 - regard.x) * larg * zoom * (1 - recul);
      const y = melange((0.5 - regard.y) * haut * zoom, loinY, recul);
      c.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${zoom.toFixed(4)})`;

      const suivant = barreDe(t);
      setBarre((b) => (b.demande === suivant.demande && b.etat === suivant.etat ? b : suivant));
    };

    const avancer = () => {
      image = 0;
      const haut = p.getBoundingClientRect().top;
      const vue = s.clientHeight;
      if (!vue) return; // Sous 1024 px, ScenesMobile prend sa place.
      if (haut > vue * 1.5 || haut < -p.clientHeight - vue * 0.5) {
        actuel = null;
        setBarre((b) => (b.etat === "cachee" ? b : { ...b, etat: "cachee" }));
        return;
      }
      const vise = (-haut / (p.clientHeight - vue)) * TEMPS;
      // Un léger retard sur la molette : le mouvement reste lié, sans à-coups.
      if (actuel === null || calme.matches || Math.abs(vise - actuel) > 2) actuel = vise;
      else actuel += (vise - actuel) * 0.16;
      if (Math.abs(vise - actuel) < 0.0015) actuel = vise;
      poser(Math.max(-1, Math.min(TEMPS, actuel)));
      if (actuel !== vise) image = requestAnimationFrame(avancer);
    };
    const demander = () => {
      image ||= requestAnimationFrame(avancer);
    };
    const remesurer = () => {
      actuel = null;
      demander();
    };
    avancer();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", remesurer);
    document.fonts?.ready.then(remesurer);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", remesurer);
    };
  }, []);

  return (
    /* data-boite-ia : la barre collante de l'accueil se retire pendant toute la
       scène, et revient une fois qu'elle est passée (Teddy, 15/12/2026). */
    <div ref={piste} className="parle-piste hidden lg:block" data-boite-ia>
      <div ref={scene} className="parle">
        <div ref={titre} className="parle-titre">
          <h2 className="titre-produit text-[2.15rem] text-white sm:text-5xl lg:text-6xl">
            Votre site change quand vous lui parlez
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/65 sm:text-lg lg:mt-5">
            Écrivez ce que vous voulez. L'IA s'en charge en quelques secondes.
          </p>
        </div>

        <div ref={camera} className="parle-camera" aria-hidden="true">
          <div className="parle-appareil">
            <div className="parle-ecran">
              <SiteLune doux={false} />
              {/* Le thème Doux part de la barre et recouvre l'écran. */}
              <div className="parle-onde">
                <SiteLune doux />
              </div>
              <div className="parle-nuit" />
            </div>
          </div>
          <div className="parle-socle" />
        </div>

        <div className="parle-voile" aria-hidden="true" />

        {DEMANDES.map((d, k) => {
          const mots = d.phrase.split(" ");
          return (
            <p
              key={d.phrase}
              className="parle-phrase titre-produit"
              style={
                {
                  "--mots": `var(--mots${k + 1})`,
                  "--la": `var(--la${k + 1})`,
                  "--chute": `var(--chute${k + 1})`,
                  "--n": mots.length,
                } as CSSProperties
              }
            >
              {mots.map((m, j) => (
                <span key={j} style={{ "--k": j } as CSSProperties}>
                  {m}{" "}
                </span>
              ))}
            </p>
          );
        })}

        <div ref={conclusion} className="parle-conclusion">
          <h3 className="titre-produit text-[2.15rem] text-white sm:text-5xl lg:text-6xl">
            Un clic annule
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/65 sm:text-lg lg:mt-5">
            Essayez une idée, revenez en arrière, gardez la bonne.
          </p>
        </div>

        <div ref={bas} className="parle-barre-zone" aria-hidden="true">
          <BarreDemande barre={barre} />
        </div>
      </div>
    </div>
  );
}

function BarreDemande({ barre }: { barre: Barre }) {
  const { demande, etat } = barre;
  const fini = etat === "fait" || etat === "clic" || etat === "annule";
  return (
    <div className={`parle-barre ${etat === "cachee" ? "" : "est-la"} ${fini ? "est-faite" : ""}`}>
      {fini ? (
        <>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet text-white">
            {etat === "annule" ? <Undo2 className="h-4 w-4" /> : <Check className="h-4 w-4" />}
          </span>
          <span key={etat === "annule" ? "annule" : demande} className="parle-arrive truncate">
            {etat === "annule" ? "Retour au français" : DEMANDES[demande].fait}
          </span>
          <span
            className={`parle-annuler ${etat === "clic" ? "est-presse" : ""} ${etat === "annule" ? "est-parti" : ""}`}
          >
            Annuler
            <MousePointer2 className="parle-curseur" fill="currentColor" />
          </span>
        </>
      ) : (
        <>
          <span className="truncate">{DEMANDES[demande].phrase}</span>
          <span className="parle-envoi">
            <ArrowUp className="h-5 w-5" />
          </span>
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Le site de Studio Lune. Deux exemplaires superposés, l'un en thème Franc,
   l'autre en Doux, lisent les mêmes variables : ils bougent ensemble.
   --------------------------------------------------------------------------- */

/** Un texte et sa traduction : l'anglais pousse le français vers le haut. */
function Bilingue({ fr, en, rang }: { fr: ReactNode; en: ReactNode; rang: number }) {
  return (
    <span className="lune-bi" style={{ "--rang": rang } as CSSProperties}>
      <span>{fr}</span>
      <span>{en}</span>
    </span>
  );
}

const PRESTATIONS = [
  ["Coupe", "Cut"],
  ["Couleur", "Colour"],
  ["Soin", "Care"],
];

export function SiteLune({ doux }: { doux: boolean }) {
  return (
    <div className={`lune ${doux ? "lune--doux" : ""}`}>
      <div className="lune-onglet">
        <i />
        <i />
        <i />
        <span>
          <Lock />
          studio-lune.sitaly.fr<b>/en</b>
        </span>
      </div>
      <div className="lune-page">
        <div className="lune-nav">
          <strong>Studio Lune</strong>
          <span className="lune-liens">
            <Bilingue fr="Prestations" en="Services" rang={1} />
            <Bilingue fr="Avis" en="Reviews" rang={1.5} />
            <Bilingue fr="Contact" en="Contact" rang={2} />
          </span>
          <Menu className="lune-menu" />
        </div>
        <div className="lune-haut">
          <div className="lune-photo">
            <img
              src="/vitrine/retouches/salon-1920.webp"
              srcSet="/vitrine/retouches/salon-1280.webp 1280w, /vitrine/retouches/salon-1920.webp 1920w"
              sizes="(max-width: 1023px) 640px, 100vw"
              alt=""
              width={1920}
              height={1088}
              loading="lazy"
              decoding="async"
            />
            <div />
          </div>
          <div className="lune-texte">
            <p className="lune-titre">
              <Bilingue fr="Coupe, couleur" en="Cut, colour" rang={0} />
              <Bilingue fr="et soin à Dijon" en="and care in Dijon" rang={1} />
            </p>
            <p className="lune-sous">
              <Bilingue
                fr="Un fauteuil, un café, votre coiffeuse."
                en="One chair, one coffee, your stylist."
                rang={2}
              />
            </p>
            <span className="lune-bouton">
              <Bilingue fr="Prendre rendez-vous" en="Book a visit" rang={3} />
            </span>
          </div>
        </div>
        <div className="lune-tarifs">
          <div>
            <p className="lune-inter">
              <Bilingue fr="Tarifs" en="Prices" rang={3} />
            </p>
            <div className="lune-lignes">
              <p>
                <Bilingue fr="Coupe et brushing" en="Cut and blow-dry" rang={4} />
                <b>38 €</b>
              </p>
              <p>
                <Bilingue fr="Couleur" en="Colour" rang={5} />
                <b>55 €</b>
              </p>
            </div>
          </div>
        </div>
        <div className="lune-cartes">
          {PRESTATIONS.map(([fr, en], k) => (
            <div key={fr}>
              <Bilingue fr={fr} en={en} rang={4 + k * 0.5} />
            </div>
          ))}
        </div>
        <div className="lune-avis">
          <span>
            {[0, 1, 2, 3, 4].map((k) => (
              <Star key={k} />
            ))}
          </span>
          <Bilingue
            fr="« Écoutée, jamais pressée. »"
            en="“She listens, and never rushes.”"
            rang={5}
          />
        </div>
      </div>
    </div>
  );
}
