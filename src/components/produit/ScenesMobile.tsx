import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import {
  ArrowUp,
  CalendarCheck,
  Check,
  ChevronsLeftRight,
  Inbox,
  Loader2,
  Search,
  Star,
  Undo2,
} from "lucide-react";
import { SiteLune } from "@/components/produit/SceneRetouches";

/**
 * Les deux scènes de l'accueil, redessinées pour le téléphone et la tablette
 * (15 décembre 2026). Teddy trouvait celles de l'ordinateur « brouillon » sur
 * iPhone : tout s'y superposait.
 *
 * Deux règles : un seul sujet par écran, et jamais un texte posé sur autre
 * chose. Le défilement choisit l'étape ; l'étape joue ensuite son animation
 * seule, à sa vitesse, quel que soit le coup de pouce. SceneImmersive et
 * SceneRetouches prennent le relais à partir de 1024 px.
 */

/** L'étape montrée par une piste collée, ou -1 tant qu'elle n'est pas à l'écran. */
function useEtape(piste: RefObject<HTMLDivElement | null>, total: number) {
  const [etape, setEtape] = useState(-1);
  useEffect(() => {
    let image = 0;
    const lire = () => {
      image = 0;
      const p = piste.current;
      if (!p || !p.clientHeight) return;
      const vue = window.innerHeight;
      const { top, bottom } = p.getBoundingClientRect();
      if (top > vue * 0.3 || bottom < vue * 0.2) return setEtape(-1);
      const avance = Math.max(0, Math.min(1, -top / (p.clientHeight - vue)));
      setEtape(Math.min(total - 1, Math.floor(avance * total)));
    };
    const demander = () => {
      image ||= requestAnimationFrame(lire);
    };
    lire();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
    };
  }, [piste, total]);
  return etape;
}

const calme = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Le nombre de lettres écrites de `texte`, qui repart de zéro à chaque `actif`. */
function useEcriture(texte: string, actif: boolean, pas = 32) {
  const [lettres, setLettres] = useState(0);
  useEffect(() => {
    if (!actif) return setLettres(0);
    if (calme()) return setLettres(texte.length);
    setLettres(0);
    const t = window.setInterval(() => {
      setLettres((n) => {
        if (n + 1 >= texte.length) window.clearInterval(t);
        return Math.min(texte.length, n + 1);
      });
    }, pas);
    return () => window.clearInterval(t);
  }, [texte, actif, pas]);
  return lettres;
}

/* ---------------------------------------------------------------------------
   « Tout pour lancer votre activité en ligne »
   --------------------------------------------------------------------------- */

const ETAPES = [
  { titre: "Dites votre métier", texte: "L'IA écrit votre site en une minute." },
  { titre: "Montrez vos chantiers", texte: "L'avant et l'après, dans la même image." },
  { titre: "Changez de style", texte: "Dix-neuf thèmes, vos textes restent." },
  { titre: "Soyez trouvé sur Google", texte: "Votre référencement est en place d'office." },
  { titre: "Recevez les demandes", texte: "Chacune arrive avec sa réponse prête." },
];

const PHRASE = "Peintre à Tours";
const RECHERCHE = "peintre tours";

const STYLES = [
  {
    nom: "Nature",
    photo: "apres",
    fond: "#f7f5ee",
    encre: "#24302a",
    marque: "#44594a",
    bouton: "#44594a",
    police: "var(--font-display)",
    graisse: 700,
  },
  {
    nom: "Atelier",
    photo: "apres-terracotta",
    fond: "#fbf3ec",
    encre: "#3a2018",
    marque: "#8f3b20",
    bouton: "#8f3b20",
    police: "var(--font-accent)",
    graisse: 400,
  },
  {
    nom: "Franc",
    photo: "apres-nuit",
    fond: "#ffffff",
    encre: "#0b1730",
    marque: "#14234a",
    bouton: "#c93a12",
    police: "var(--font-sans)",
    graisse: 800,
  },
];

export function RecitMobile() {
  const piste = useRef<HTMLDivElement>(null);
  const etape = useEtape(piste, ETAPES.length);
  const vue = Math.max(0, etape);
  return (
    <div ref={piste} className="recit-piste lg:hidden" data-boite-ia data-scene-mobile>
      <div className="recit">
        <div className="recit-textes">
          {ETAPES.map((e, k) => (
            <div key={e.titre} className={`recit-texte ${vue === k ? "est-la" : ""}`}>
              <h3 className="titre-produit">{e.titre}</h3>
              <p>{e.texte}</p>
            </div>
          ))}
        </div>

        <div className="recit-cadre reste-jour" aria-hidden="true">
          <Vue montre={vue === 0}>
            <Naissance actif={etape === 0} />
          </Vue>
          <Vue montre={vue === 1}>
            <AvantApres actif={etape === 1} />
          </Vue>
          <Vue montre={vue === 2}>
            <Styles actif={etape === 2} />
          </Vue>
          <Vue montre={vue === 3}>
            <Recherche actif={etape === 3} />
          </Vue>
          <Vue montre={vue === 4}>
            <Arrivees actif={etape === 4} />
          </Vue>
        </div>

        <div className="recit-reperes" aria-hidden="true">
          {ETAPES.map((e, k) => (
            <span key={e.titre} className={vue === k ? "est-la" : ""} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Vue({ montre, children }: { montre: boolean; children: ReactNode }) {
  return <div className={`recit-vue ${montre ? "est-la" : ""}`}>{children}</div>;
}

function Photo({
  id,
  cadrage,
  className = "",
}: {
  id: string;
  cadrage: string;
  className?: string;
}) {
  return (
    <img
      src={`/vitrine/scene/${id}-1280.webp`}
      alt=""
      width={1280}
      height={725}
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      style={{ objectPosition: cadrage }}
    />
  );
}

/** La phrase s'écrit, part, et le site recouvre la photo. */
function Naissance({ actif }: { actif: boolean }) {
  const lettres = useEcriture(PHRASE, actif, 60);
  const ecrit = lettres >= PHRASE.length;
  return (
    <>
      <Photo id="peintre" cadrage="17% 50%" />
      <div className="recit-barre">
        <span>
          {PHRASE.slice(0, lettres)}
          <span className="vitrine-curseur text-violet">|</span>
        </span>
        <span className="recit-rond">
          <ArrowUp className="h-5 w-5" />
        </span>
      </div>
      <div className={`recit-site-monte ${ecrit ? "est-la" : ""}`}>
        <Site style={STYLES[0]}>
          <span className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((k) => (
              <Star key={k} className="h-4 w-4 fill-etoile text-etoile" />
            ))}
          </span>
          <span>« Délais tenus. » Claire</span>
        </Site>
      </div>
    </>
  );
}

function Site({ style: s, children }: { style: (typeof STYLES)[number]; children: ReactNode }) {
  return (
    <div
      className="recit-site"
      style={
        {
          "--s-fond": s.fond,
          "--s-encre": s.encre,
          "--s-marque": s.marque,
          "--s-bouton": s.bouton,
          "--s-titre": s.police,
          "--s-graisse": s.graisse,
        } as CSSProperties
      }
    >
      <div className="recit-site-tete">
        <span className="scene-nom">Atelier Sauge</span>
        <span>Devis gratuit</span>
      </div>
      <div className="recit-site-photo">
        {STYLES.map((t) => (
          <Photo
            key={t.nom}
            id={t.photo}
            cadrage="72% 60%"
            className={`transition-opacity duration-700 ${t === s ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <p className="recit-site-titre scene-nom">Un intérieur soigné</p>
      <div className="recit-site-pied">{children}</div>
    </div>
  );
}

/** La ligne va et vient seule : elle montre le geste. */
function AvantApres({ actif }: { actif: boolean }) {
  return (
    <div className={`recit-compare ${actif ? "" : "est-fige"}`}>
      <Photo id="apres" cadrage="74% 50%" />
      <div className="recit-avant">
        <Photo id="avant" cadrage="74% 50%" />
      </div>
      <span className="recit-ligne">
        <span>
          <ChevronsLeftRight className="h-5 w-5" />
        </span>
      </span>
      <span className="recit-etiquette left-4">Avant</span>
      <span className="recit-etiquette right-4">Après</span>
    </div>
  );
}

function Styles({ actif }: { actif: boolean }) {
  const [choix, setChoix] = useState(0);
  useEffect(() => {
    if (!actif) return setChoix(0);
    if (calme()) return setChoix(1);
    const t = window.setInterval(() => setChoix((k) => (k + 1) % STYLES.length), 1500);
    return () => window.clearInterval(t);
  }, [actif]);
  return (
    <Site style={STYLES[choix]}>
      <span className="recit-pastilles">
        {STYLES.map((t, k) => (
          <span key={t.nom} className={choix === k ? "est-la" : ""}>
            <i style={{ background: t.marque }} />
            {t.nom}
          </span>
        ))}
      </span>
    </Site>
  );
}

function Recherche({ actif }: { actif: boolean }) {
  const lettres = useEcriture(RECHERCHE, actif, 70);
  return (
    <>
      <Photo id="cliente" cadrage="95% 50%" />
      <div className="absolute inset-x-4 top-4">
        <div className="flex min-h-13 items-center gap-3 rounded-full bg-white px-5 text-[#09090b]">
          <Search className="h-5 w-5 shrink-0 text-black/60" />
          <span>
            {RECHERCHE.slice(0, lettres)}
            <span className="vitrine-curseur text-violet">|</span>
          </span>
        </div>
        <div className={`recit-arrive ${lettres >= RECHERCHE.length ? "est-la" : ""}`}>
          <div className="mt-2.5 rounded-3xl bg-white p-5 text-[#09090b]">
            <p className="text-sm text-black/60">atelier-sauge.sitaly.fr</p>
            <p className="mt-1 text-lg leading-6 text-[#1a0dab]">Atelier Sauge, peintre à Tours</p>
          </div>
        </div>
      </div>
    </>
  );
}

const ARRIVEES = [
  { icone: Inbox, titre: "Nouvelle demande", texte: "Julie, un salon à repeindre" },
  { icone: CalendarCheck, titre: "Rendez-vous pris", texte: "Marc, jeudi à 14 h" },
];

function Arrivees({ actif }: { actif: boolean }) {
  return (
    <>
      <Photo id="fourgon" cadrage="19% 30%" />
      <div className="absolute inset-x-4 bottom-4 grid gap-2.5">
        {ARRIVEES.map(({ icone: Icone, titre, texte }, k) => (
          <div
            key={titre}
            className={`recit-arrive ${actif ? "est-la" : ""}`}
            style={{ "--retard": `${0.45 + k * 0.7}s` } as CSSProperties}
          >
            <div className="flex items-center gap-3.5 rounded-3xl bg-white p-3.5 text-[#09090b]">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-violet text-white">
                <Icone className="h-5 w-5" />
              </span>
              <span className="min-w-0 text-[15px] leading-5">
                <span className="block font-semibold">{titre}</span>
                <span className="block text-black/65">{texte}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------------------------------------------------------------------
   « Votre site change quand vous lui parlez »
   --------------------------------------------------------------------------- */

const RETOUCHES = [
  { phrase: "Mets une photo de mon salon en haut.", fait: "Photo en place" },
  { phrase: "Ajoute mes tarifs : coupe 38 €, couleur 55 €.", fait: "Tarifs ajoutés" },
  { phrase: "Je veux un style plus doux.", fait: "Style changé" },
  { phrase: "Et en anglais, pour mes clients étrangers.", fait: "Site traduit" },
];

type Phase = "ecrit" | "envoi" | "fait" | "clic" | "annule";

export function RetouchesMobile() {
  const piste = useRef<HTMLDivElement>(null);
  // Quatre demandes, puis l'annulation de la dernière.
  const etape = useEtape(piste, RETOUCHES.length + 1);
  const fin = etape === RETOUCHES.length;
  const k = Math.min(RETOUCHES.length - 1, Math.max(0, etape));
  const { phrase, fait } = RETOUCHES[k];
  const lettres = useEcriture(phrase, etape >= 0 && !fin, 26);
  const [phase, setPhase] = useState<Phase>("ecrit");

  // Une étape repart de l'écriture ; la fin, de la dernière demande faite.
  useEffect(() => {
    if (!fin) return setPhase("ecrit");
    setPhase("fait");
    const a = window.setTimeout(() => setPhase("clic"), 900);
    const b = window.setTimeout(() => setPhase("annule"), 1250);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [etape, fin]);
  useEffect(() => {
    if (fin || etape < 0 || lettres < phrase.length) return;
    const a = window.setTimeout(() => setPhase("envoi"), 250);
    const b = window.setTimeout(() => setPhase("fait"), 950);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [lettres, phrase, etape, fin]);

  const r = RETOUCHES.map((_, j) => {
    if (j < k) return 1;
    if (j > k || etape < 0) return 0;
    return fin ? (phase === "annule" ? 0 : 1) : phase === "fait" ? 1 : 0;
  });
  const repondu = phase === "fait" || phase === "clic" || phase === "annule";

  return (
    <div className="parler-fond lg:hidden">
      <div className="px-5 pt-20 text-center">
        <h2 className="titre-produit text-[2.35rem] text-white sm:text-5xl">
          Votre site change quand vous lui parlez
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg leading-7 text-balance text-white/65">
          Écrivez ce que vous voulez, l'IA s'en charge.
        </p>
      </div>

      <div ref={piste} className="parler-piste" data-boite-ia data-scene-mobile>
        <div className="parler" aria-hidden="true">
          <div
            className="parler-telephone"
            style={
              {
                "--r1": r[0],
                "--r2": r[1],
                "--r3": r[2],
                "--r4": r[3],
                "--defile": k === 1 && r[1] ? 1 : 0,
              } as CSSProperties
            }
          >
            <div className="parler-ecran">
              <SiteLune doux={false} />
              <div className="parle-onde">
                <SiteLune doux />
              </div>
            </div>
          </div>

          <div className="parler-carte">
            <p>
              {fin ? phrase : phrase.slice(0, lettres)}
              {!repondu && <span className="vitrine-curseur text-violet">|</span>}
            </p>
            <div className="parler-etat">
              {repondu ? (
                <>
                  <span key={`${k}-${phase === "annule"}`} className="parler-reponse">
                    <span>
                      {phase === "annule" ? (
                        <Undo2 className="h-4 w-4" />
                      ) : (
                        <Check className="h-4 w-4" />
                      )}
                    </span>
                    {phase === "annule" ? "Retour au français" : fait}
                  </span>
                  <span
                    key="annuler"
                    className={`parler-annuler ${phase === "clic" ? "est-presse" : ""} ${phase === "annule" ? "opacity-0" : ""}`}
                  >
                    Annuler
                  </span>
                </>
              ) : (
                <>
                  <span className="text-black/60">
                    {phase === "envoi" ? "L'IA s'en occupe" : "Votre demande"}
                  </span>
                  <span key="envoi" className="parler-envoi">
                    {phase === "envoi" ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <ArrowUp className="h-5 w-5" />
                    )}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only">
        Exemples de demandes : {RETOUCHES.map((d) => d.phrase).join(" ")} Un clic annule la
        dernière.
      </p>
    </div>
  );
}
