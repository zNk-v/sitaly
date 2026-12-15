import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowUp,
  CalendarCheck,
  Check,
  ChevronsLeftRight,
  Inbox,
  Lock,
  Search,
  Star,
} from "lucide-react";

/**
 * « Tout pour lancer votre activité en ligne », en scène plein écran
 * (15 décembre 2026, à la place de la grille de six cartes que Teddy trouvait
 * fouillis et peu explicite).
 *
 * Un seul fil : un peintre inventé, l'Atelier Sauge, de sa phrase à ses
 * premières demandes. La photo tient tout l'écran, le défilement fait avancer
 * l'histoire : le site s'écrit, le mur passe d'« avant » à « après », la pièce
 * change de couleur avec le thème, une cliente cherche sur Google, les demandes
 * tombent sur le téléphone. D'après les scènes au défilement d'Airtable et de
 * Mollie (21st.dev, « Sites »).
 *
 * Le défilement n'est jamais retenu : la scène est collée (`sticky`) et lit sa
 * position. Ce qui glisse passe par des variables CSS posées sur la scène, ce
 * qui change d'état par React. Photos : public/vitrine/scene/, fabriquées par
 * scripts/images-scene-accueil.ts du dépôt sitaly-saas.
 */

const PHRASE = "Peintre à Tours, intérieur et façades";
const RECHERCHE = "peintre tours";

const CHAPITRES = [
  {
    nom: "Votre site",
    titre: "Une phrase, et l'IA écrit votre site",
    texte: "Textes, mise en page, couleurs et photo : chaque section est faite pour votre métier.",
  },
  {
    nom: "Vos chantiers",
    titre: "Montrez vos chantiers en avant/après",
    texte: "Ajoutez deux photos. Vos visiteurs font glisser le curseur et voient votre travail.",
  },
  {
    nom: "Votre style",
    titre: "Changez de style en un clic",
    texte: "Dix-neuf thèmes, rangés par métier. Les couleurs changent, vos textes restent.",
  },
  {
    nom: "Google",
    titre: "En ligne, et prêt pour Google",
    texte:
      "Référencement en place dès la publication. Nom de domaine offert avec Essentiel et Pro.",
  },
  {
    nom: "Vos demandes",
    titre: "Les demandes arrivent sur votre téléphone",
    texte: "Devis, rendez-vous, questions : vous recevez tout, avec une réponse prête à relire.",
  },
] as const;

interface ThemeScene {
  nom: string;
  photo: string;
  fond: string;
  encre: string;
  marque: string;
  bouton: string;
  police: string;
  graisse: number;
}

const THEMES: ThemeScene[] = [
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

const borne = (v: number) => Math.max(0, Math.min(1, v));
const doux = (v: number) => v * v * (3 - 2 * v);

/** Ce que l'on voit à un instant de la scène. Arrondi : React ne rend que quand l'image change. */
interface Instant {
  chapitre: number;
  lettres: number;
  sections: number;
  theme: number;
  recherche: number;
  demandes: number;
}

const DEPART: Instant = {
  chapitre: 0,
  lettres: 0,
  sections: 0,
  theme: 0,
  recherche: 0,
  demandes: 0,
};

/** L'état de la scène pour un chapitre et son avancement (0 à 1). */
function instantDe(chapitre: number, q: number, entree: number): Instant {
  const ecrit = borne((q + 0.14 * entree) / 0.36);
  return {
    chapitre,
    lettres: chapitre > 0 ? PHRASE.length : Math.round(ecrit * PHRASE.length),
    sections: chapitre > 0 ? 4 : q < 0.26 ? 0 : Math.min(4, 1 + Math.floor((q - 0.26) / 0.11)),
    theme: chapitre < 2 ? 0 : chapitre > 2 ? 2 : q < 0.3 ? 0 : q < 0.64 ? 1 : 2,
    recherche: chapitre < 3 ? 0 : Math.round(borne(q / 0.3) * RECHERCHE.length),
    demandes: chapitre < 4 ? 0 : q < 0.06 ? 0 : q < 0.24 ? 1 : q < 0.42 ? 2 : 3,
  };
}

export function SceneImmersive() {
  const piste = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [i, setInstant] = useState<Instant>(DEPART);

  useEffect(() => {
    const p = piste.current;
    const s = scene.current;
    if (!p || !s) return;
    let image = 0;
    const lire = () => {
      image = 0;
      const haut = p.getBoundingClientRect().top;
      const vue = s.clientHeight;
      if (!vue) return; // Sous 1024 px, ScenesMobile prend sa place.
      if (haut > vue * 1.2 || haut < -p.clientHeight) return;
      const n = CHAPITRES.length;
      const position = borne(-haut / (p.clientHeight - vue)) * n;
      const chapitre = Math.min(n - 1, Math.floor(position));
      const q = borne(position - chapitre);
      const entree = 1 - borne(haut / (vue * 0.75));
      s.style.setProperty("--entree", entree.toFixed(4));
      s.style.setProperty("--coupe", `${((1 - doux(borne((q - 0.12) / 0.7))) * 100).toFixed(2)}%`);
      s.style.setProperty("--avance", (position / n).toFixed(4));
      s.style.setProperty("--fin", chapitre === n - 1 ? borne((q - 0.45) / 0.5).toFixed(3) : "0");
      const suivant = instantDe(chapitre, q, entree);
      setInstant((a) =>
        (Object.keys(a) as (keyof Instant)[]).every((k) => a[k] === suivant[k]) ? a : suivant,
      );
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
  }, []);

  const aller = (k: number) => {
    const p = piste.current;
    const s = scene.current;
    if (!p || !s) return;
    const haut = p.getBoundingClientRect().top + window.scrollY;
    const course = p.clientHeight - s.clientHeight;
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: haut + ((k + 0.5) / CHAPITRES.length) * course,
      behavior: calme ? "auto" : "smooth",
    });
  };

  const theme = THEMES[i.theme];

  return (
    <div ref={piste} className="scene-piste hidden lg:block">
      <div ref={scene} className="scene reste-jour" data-chapitre={i.chapitre}>
        {/* Les photos, plein écran. Décor : les textes disent la même chose. */}
        <div className="scene-decor" aria-hidden="true">
          <Photo id="peintre" montre={i.chapitre === 0} cadrage="17%" />
          <Photo id="apres" montre={i.chapitre === 1 || i.chapitre === 2} cadrage="74%" />
          <Photo
            id="avant"
            montre={i.chapitre === 1}
            cadrage="74%"
            className="scene-avant"
            immediat={i.chapitre === 2}
          />
          <Photo
            id="apres-terracotta"
            montre={i.chapitre === 2}
            cadrage="74%"
            className={`scene-peinture ${i.chapitre === 2 && i.theme >= 1 ? "est-peint" : ""}`}
          />
          <Photo
            id="apres-nuit"
            montre={i.chapitre === 2}
            cadrage="74%"
            className={`scene-peinture ${i.chapitre === 2 && i.theme >= 2 ? "est-peint" : ""}`}
          />
          <Photo id="cliente" montre={i.chapitre === 3} cadrage="95%" />
          <Photo id="fourgon" montre={i.chapitre === 4} cadrage="19%" />
          <div className="scene-voile" />
          <div className="scene-fondu" />
        </div>

        {/* La ligne de l'avant/après, d'un bord à l'autre de l'écran. */}
        <div className={`scene-ligne ${i.chapitre === 1 ? "est-la" : ""}`} aria-hidden="true">
          <span className="scene-etiquette right-5">Avant</span>
          <span className="scene-etiquette left-5">Après</span>
          <span className="scene-poignee">
            <ChevronsLeftRight className="h-5 w-5" />
          </span>
        </div>

        <div className="scene-plan">
          <div className="scene-objets" aria-hidden="true">
            <Objet montre={i.chapitre === 0 || i.chapitre === 2} className="lg:justify-self-end">
              <Navigateur
                theme={theme}
                sections={i.sections}
                phrase={i.chapitre === 0 ? PHRASE.slice(0, i.lettres) : null}
                themes={i.chapitre === 2 ? i.theme : null}
              />
            </Objet>
            <Objet
              montre={i.chapitre === 1}
              className="hidden lg:mr-[6%] lg:block lg:justify-self-end"
            >
              <TelephoneAvantApres />
            </Objet>
            <Objet
              montre={i.chapitre === 3}
              className="lg:mt-[5vh] lg:ml-[4%] lg:self-start lg:justify-self-start"
            >
              <ResultatGoogle lettres={i.recherche} />
            </Objet>
            <Objet montre={i.chapitre === 4} className="lg:mr-[8%] lg:justify-self-end">
              <Demandes combien={i.demandes} />
            </Objet>
          </div>

          <div className="scene-textes">
            <div className="mb-5 flex gap-1.5" role="group" aria-label="Étapes de la démonstration">
              {CHAPITRES.map((c, k) => (
                <button
                  key={c.nom}
                  type="button"
                  onClick={() => aller(k)}
                  aria-label={c.nom}
                  aria-current={i.chapitre === k ? "step" : undefined}
                  className="scene-etape"
                  style={{ "--k": k } as CSSProperties}
                >
                  <span />
                </button>
              ))}
            </div>
            <div className="grid items-start">
              {CHAPITRES.map((c, k) => (
                <div
                  key={c.nom}
                  className={`scene-texte ${i.chapitre === k ? "est-la" : k < i.chapitre ? "est-passe" : ""}`}
                >
                  <h3 className="titre-produit text-[1.75rem] text-white sm:text-4xl lg:text-[2.9rem]">
                    {c.titre}
                  </h3>
                  <p className="mt-3 max-w-[42ch] leading-7 text-white/85 lg:mt-4 lg:text-lg">
                    {c.texte}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Photo({
  id,
  montre,
  cadrage,
  className = "",
  immediat = false,
}: {
  id: string;
  montre: boolean;
  /** Ce que l'écran d'un téléphone garde de la photo, de gauche (0 %) à droite (100 %). */
  cadrage: string;
  className?: string;
  /** Part sans fondu : la photo était déjà entièrement recouverte. */
  immediat?: boolean;
}) {
  return (
    <img
      src={`/vitrine/scene/${id}-1920.webp`}
      srcSet={`/vitrine/scene/${id}-1280.webp 1280w, /vitrine/scene/${id}-1920.webp 1920w`}
      sizes="(max-width: 1023px) 640px, 100vw"
      alt=""
      width={1920}
      height={1088}
      loading="lazy"
      decoding="async"
      className={`scene-photo ${montre ? "est-la" : ""} ${immediat ? "est-immediat" : ""} ${className}`}
      style={{ "--cadrage": cadrage } as CSSProperties}
    />
  );
}

function Objet({
  montre,
  className = "",
  children,
}: {
  montre: boolean;
  className?: string;
  children: ReactNode;
}) {
  return <div className={`scene-objet ${montre ? "est-la" : ""} ${className}`}>{children}</div>;
}

/* ---------------------------------------------------------------------------
   Le site de l'Atelier Sauge, qui s'écrit puis change de thème
   --------------------------------------------------------------------------- */

const SERVICES = [
  ["Murs et plafonds", "Salon, chambres, cage d'escalier"],
  ["Façades", "Nettoyage, reprise, peinture"],
  ["Boiseries", "Portes, volets, escaliers"],
];

function Navigateur({
  theme,
  sections,
  phrase,
  themes,
}: {
  theme: ThemeScene;
  sections: number;
  phrase: string | null;
  themes: number | null;
}) {
  const la = (n: number) => `scene-bloc ${sections >= n ? "est-la" : ""}`;
  return (
    <div className="w-full lg:w-[min(50vw,46rem)]">
      <div
        className={`scene-fenetre ${sections > 0 ? "est-la" : ""}`}
        style={
          {
            "--s-fond": theme.fond,
            "--s-encre": theme.encre,
            "--s-marque": theme.marque,
            "--s-bouton": theme.bouton,
            "--s-titre": theme.police,
            "--s-graisse": theme.graisse,
          } as CSSProperties
        }
      >
        <div className="flex items-center gap-1.5 border-b border-black/[0.07] bg-white px-4 py-2.5">
          {[0, 1, 2].map((k) => (
            <span key={k} className="h-2 w-2 rounded-full bg-black/15" />
          ))}
          <span className="ml-3 flex items-center gap-1.5 text-xs text-black/60">
            <Lock className="h-3 w-3 text-obtenu" />
            atelier-sauge.sitaly.fr
          </span>
        </div>

        <div className="scene-page">
          <div
            className={`scene-entete flex items-center justify-between px-5 py-3 text-[var(--s-encre)] lg:px-7 ${la(1)}`}
          >
            <span className="scene-nom text-base lg:text-lg">Atelier Sauge</span>
            <span className="hidden gap-5 text-xs sm:flex">
              <span>Prestations</span>
              <span>Chantiers</span>
              <span>Avis</span>
            </span>
            <span className="rounded-full bg-[var(--s-bouton)] px-3 py-1.5 text-[11px] font-semibold text-white">
              Devis gratuit
            </span>
          </div>

          <div
            className={`relative mx-3 overflow-hidden rounded-xl bg-[var(--s-marque)] lg:mx-4 ${la(2)}`}
          >
            <div className="scene-hero relative">
              {THEMES.map((t) => (
                <img
                  key={t.nom}
                  src={`/vitrine/scene/${t.photo}-1280.webp`}
                  alt=""
                  width={1280}
                  height={725}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover object-[70%_60%] transition-opacity duration-700 ${t === theme ? "opacity-100" : "opacity-0"}`}
                />
              ))}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--s-marque)_8%,color-mix(in_oklab,var(--s-marque)_70%,transparent)_48%,transparent_82%)]" />
              <div className="absolute inset-y-0 left-0 flex w-[72%] flex-col items-start justify-center px-4 text-white lg:w-[60%] lg:px-7">
                <p className="scene-nom text-xl leading-[1.08] sm:text-2xl lg:text-[2rem]">
                  Votre intérieur repeint avec soin
                </p>
                <p className="scene-detail mt-2 text-sm leading-5 text-white/85">
                  Peinture intérieure et façades, à Tours et autour.
                </p>
                <span className="mt-3 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--s-marque)]">
                  Demander un devis
                </span>
              </div>
            </div>
          </div>

          <div
            className={`scene-services grid grid-cols-3 gap-2 px-3 pt-3 lg:gap-3 lg:px-4 lg:pt-4 ${la(3)}`}
          >
            {SERVICES.map(([nom, detail]) => (
              <div
                key={nom}
                className="rounded-xl bg-[color-mix(in_oklab,var(--s-marque)_9%,var(--s-fond))] px-3 py-2.5 text-[var(--s-encre)] lg:px-4 lg:py-3.5"
              >
                <p className="scene-nom text-xs leading-tight lg:text-[0.95rem]">{nom}</p>
                <p className="mt-1 hidden text-xs leading-4 opacity-75 lg:block">{detail}</p>
              </div>
            ))}
          </div>

          <div
            className={`scene-avis items-center gap-3 px-7 pt-4 pb-9 text-sm text-[var(--s-encre)] ${la(4)}`}
          >
            <span className="flex gap-0.5">
              {[0, 1, 2, 3, 4].map((k) => (
                <Star key={k} className="h-4 w-4 fill-etoile text-etoile" />
              ))}
            </span>
            <span className="truncate">« Chantier propre, délais tenus. » Claire, Tours</span>
          </div>
          <div className="scene-pied" />
        </div>
      </div>

      {/* Sous la fenêtre : la phrase du client, puis le choix du thème. */}
      <div className="relative z-10 -mt-5 grid justify-items-center">
        <div className={`scene-barre ${phrase === null ? "" : "est-la"}`}>
          <span className="truncate">
            {phrase || (phrase === null ? PHRASE : "")}
            {phrase !== null && <span className="vitrine-curseur text-violet">|</span>}
          </span>
          <span className="ml-auto inline-flex h-9 min-w-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-violet text-sm font-semibold text-white sm:px-4">
            {sections >= 4 ? <Check className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
            <span className="hidden sm:inline">
              {sections >= 4 ? "C'est prêt" : "Créer mon site"}
            </span>
          </span>
        </div>
        <div className={`scene-barre scene-barre--themes ${themes === null ? "" : "est-la"}`}>
          {THEMES.map((t, k) => (
            <span
              key={t.nom}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-300 ${themes === k ? "bg-ink text-white" : "text-black/65"}`}
            >
              <span
                className="h-3.5 w-3.5 rounded-full ring-2 ring-white"
                style={{ background: t.marque }}
              />
              {t.nom}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Le même avant/après, dans le site du peintre, sur téléphone
   --------------------------------------------------------------------------- */

function TelephoneAvantApres() {
  const image = (id: string) => (
    <img
      src={`/vitrine/scene/${id}-1280.webp`}
      alt=""
      width={1280}
      height={725}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover object-[66%_50%]"
    />
  );
  return (
    <div className="scene-telephone bg-[#f7f5ee] text-[#24302a]">
      <div className="flex items-center justify-between px-5 pt-9 pb-3">
        <span className="scene-nom text-base">Atelier Sauge</span>
        <span className="rounded-full bg-[#44594a] px-3 py-1.5 text-[11px] font-semibold text-white">
          Devis
        </span>
      </div>
      <p className="scene-detail scene-nom px-5 text-2xl leading-tight">Avant, après</p>
      <div className="scene-mini relative mx-3 mt-4 overflow-hidden rounded-2xl">
        {image("apres")}
        <div className="scene-avant absolute inset-0">{image("avant")}</div>
        <span className="scene-mini-ligne">
          <span>
            <ChevronsLeftRight className="h-4 w-4" />
          </span>
        </span>
      </div>
      <p className="px-5 pt-3 pb-6 text-sm">
        <strong className="block">Salon, rue Colbert</strong>
        Dépose du papier, enduit, deux couches.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   La cliente cherche, le site sort
   --------------------------------------------------------------------------- */

function ResultatGoogle({ lettres }: { lettres: number }) {
  const ecrit = lettres >= RECHERCHE.length;
  return (
    <div className="w-full lg:w-[27rem]">
      <div className="flex min-h-13 items-center gap-3 rounded-full bg-white px-5 py-3.5 text-ink shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)]">
        <Search className="h-5 w-5 shrink-0 text-black/60" />
        <span className="text-base">
          {RECHERCHE.slice(0, lettres)}
          <span className="vitrine-curseur text-violet">|</span>
        </span>
      </div>
      <div
        className={`scene-bloc mt-3 rounded-3xl bg-white p-5 text-ink shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] lg:p-6 ${ecrit ? "est-la" : ""}`}
      >
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#44594a] text-sm font-semibold text-white">
            A
          </span>
          <span className="min-w-0 text-sm leading-5">
            <span className="block font-medium">Atelier Sauge</span>
            <span className="block truncate text-black/60">https://atelier-sauge.sitaly.fr</span>
          </span>
        </div>
        <p className="mt-3 text-lg leading-6 text-[#1a0dab] lg:text-xl">
          Atelier Sauge, peintre à Tours
        </p>
        <p className="scene-extrait mt-1.5 text-sm leading-6 text-black/70">
          Peinture intérieure et façades, à Tours et autour. Devis gratuit, chantiers en
          avant/après.
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Les demandes qui tombent
   --------------------------------------------------------------------------- */

const DEMANDES = [
  { icone: Inbox, titre: "Nouvelle demande", texte: "Julie, un salon de 25 m² à repeindre" },
  { icone: CalendarCheck, titre: "Rendez-vous pris", texte: "Marc, jeudi à 14 h, pour sa façade" },
  { icone: Inbox, titre: "Nouvelle demande", texte: "Nadia, les volets de sa maison" },
];

function Demandes({ combien }: { combien: number }) {
  return (
    <div className="scene-telephone scene-telephone--nuit">
      <div className="scene-horloge hidden text-center text-white lg:block">
        <div className="text-sm font-medium text-white/85">Mardi 12 mai</div>
        <div className="scene-nom text-6xl leading-none">9:12</div>
      </div>
      <div className="grid gap-2 lg:px-3">
        {DEMANDES.map(({ icone: Icone, titre, texte }, k) => (
          <div
            key={texte}
            className={`scene-demande ${combien > k ? "est-la" : ""}`}
            style={{ order: DEMANDES.length - k }}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet text-white">
              <Icone className="h-5 w-5" />
            </span>
            <span className="min-w-0 text-sm leading-5">
              <span className="block font-semibold">{titre}</span>
              <span className="block text-black/70">{texte}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
