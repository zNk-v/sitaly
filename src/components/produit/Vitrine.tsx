import { avecCampagne } from "@/lib/mesure";
import { departVersAppTiktok } from "@/lib/pixel-tiktok";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUp, Lock } from "lucide-react";
import { lienCreation } from "@/components/produit/Produit";
import { useBoutonCollant } from "@/components/produit/BoutonCollant";

/**
 * Les blocs vivants de l'accueil de sitaly.fr (30 octobre 2026), après l'étude
 * de durable.com : des métiers en action, la barre IA qui suit le visiteur,
 * et les outils que Sitaly remplace. Les fonctions et les retouches ont leur
 * scène plein écran (SceneImmersive.tsx et SceneRetouches.tsx). Chaque animation part quand son bloc entre à l'écran et
 * s'efface si le visiteur a demandé moins d'animations (styles.css, « Vitrine »).
 *
 * Les photos de métiers sont créées par l'IA (FLUX.2 pro, scripts/images-vitrine.ts
 * de sitaly-saas) ; les entreprises montrées sur les petits sites sont inventées.
 */

/** Pose .est-visible quand l'élément entre à l'écran (une seule fois). */
export function useVisible<T extends HTMLElement>(seuil = 0.25) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: seuil },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [seuil, visible]);
  return { ref, visible, classe: visible ? "est-visible" : "" };
}

const reduit = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------------------
   Les métiers en action
   --------------------------------------------------------------------------- */

export interface Metier {
  id: string;
  /** « le site de votre … » */
  activite: string;
  entreprise: string;
  titre: string;
  phrase: string;
  couleur: string;
  accent: string;
  /** Le bouton du mini-site, quand « Demander un devis » ne veut rien dire pour ce métier. */
  bouton?: string;
}

export const METIERS: Metier[] = [
  {
    id: "fleuriste",
    activite: "boutique de fleurs",
    entreprise: "Atelier Pivoine",
    titre: "Des bouquets qui racontent votre histoire",
    phrase: "Fleuriste à Nantes, bouquets de mariage et livraison",
    couleur: "#3d2a33",
    accent: "#e8a0b4",
  },
  {
    id: "plombier",
    activite: "entreprise de plomberie",
    entreprise: "Garnier Plomberie",
    titre: "Votre plombier, chez vous dans l'heure",
    phrase: "Plombier chauffagiste à Arpajon, dépannage rapide",
    couleur: "#0a2540",
    accent: "#f4471c",
  },
  {
    id: "coach",
    activite: "activité de coach sportive",
    entreprise: "Léa Coaching",
    titre: "Bougez mieux, dès la première séance",
    phrase: "Coach sportive à Bordeaux, en plein air et à domicile",
    couleur: "#17302a",
    accent: "#f2c94c",
  },
  {
    id: "boulanger",
    activite: "boulangerie",
    entreprise: "Le Fournil d'Or",
    titre: "Pain au levain, cuit chaque matin",
    phrase: "Boulangerie artisanale à Lyon, pain au levain",
    couleur: "#3d2614",
    accent: "#d9a35b",
  },
  {
    id: "coiffeuse",
    activite: "salon de coiffure",
    entreprise: "Studio Lune",
    titre: "Coupe, couleur et soin, sur rendez-vous",
    phrase: "Salon de coiffure à Lille, coupe et couleur",
    couleur: "#2b323b",
    accent: "#c48b9f",
  },
  {
    id: "paysagiste",
    activite: "entreprise de paysage",
    entreprise: "Vert Cerisier",
    titre: "Des jardins entretenus toute l'année",
    phrase: "Paysagiste en Essonne, création et entretien de jardins",
    couleur: "#2f4a3a",
    accent: "#c9e4a6",
  },
  {
    id: "photographe",
    activite: "activité de photographe",
    entreprise: "Instants Clairs",
    titre: "Vos plus beaux souvenirs, sans pose",
    phrase: "Photographe de mariage en Gironde",
    couleur: "#111111",
    accent: "#e5e5e5",
  },
  {
    id: "osteopathe",
    activite: "cabinet d'ostéopathie",
    entreprise: "Cabinet Morel",
    titre: "Retrouvez votre équilibre, en douceur",
    phrase: "Ostéopathe à Massy, adultes, sportifs et nourrissons",
    couleur: "#3d4d63",
    accent: "#a8c3d9",
  },
  {
    id: "traiteur",
    activite: "activité de traiteur",
    entreprise: "Maison Verrier",
    titre: "Des réceptions dont on se souvient",
    phrase: "Traiteur pour mariages et événements à Bordeaux",
    couleur: "#1f2a37",
    accent: "#e0a458",
  },
];

const sousDomaine = (nom: string) =>
  nom
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Les photos de métiers. Toutes les tailles sont en 16:9, sauf le 160 : celui-là
 * est carré, recadré au centre comme le fait object-cover, pour les vignettes.
 * Fabriquées par scripts/vignettes-webp.mjs du dépôt sitaly-saas.
 */
export const photo = (id: string, taille: 160 | 384 | 768 | 1024 | 1536 = 1536) =>
  `/vitrine/metiers/${id}-${taille}.webp`;

/** Les vignettes : 384 px suffisent jusqu'à 190 px affichés sur un écran Retina. */
const vignette = (id: string) => ({
  src: photo(id, 384),
  srcSet: `${photo(id, 384)} 384w, ${photo(id, 768)} 768w`,
});

/**
 * Un petit site, aux couleurs du métier, qui montre ce que l'IA en a fait.
 *
 * La maquette entière porte `aria-hidden` : son entreprise, son titre et son
 * adresse sont des exemples, et la carte qui l'entoure porte déjà le nom du
 * métier. D'où le seul `alt=""` qui reste dans `src/` (audit SEO du
 * 13 novembre 2026, 1.6) : dans un conteneur masqué, un texte de
 * remplacement ne serait jamais lu. C'est une décoration, pas une image de
 * contenu, et l'audit garde `alt=""` pour la décoration.
 */
export function MiniSite({ m, className = "" }: { m: Metier; className?: string }) {
  return (
    <div
      className={`reste-jour overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-black/[0.06] px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
        <span className="ml-2 flex items-center gap-1 truncate text-[10px] text-black/60">
          <Lock className="h-2.5 w-2.5 text-[#16a34a]" />
          {sousDomaine(m.entreprise)}.sitaly.fr
        </span>
      </div>
      <div className="relative">
        <img
          {...vignette(m.id)}
          sizes="320px"
          alt=""
          width={384}
          height={216}
          className="h-28 w-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${m.couleur}f0 0%, ${m.couleur}b0 55%, transparent 100%)`,
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-center px-4 text-white">
          <div className="text-[9px] font-semibold tracking-wide uppercase opacity-80">
            {m.entreprise}
          </div>
          <div className="mt-1 max-w-[70%] text-[13px] leading-tight font-semibold">{m.titre}</div>
          <span
            className="mt-2 inline-flex w-fit rounded-full px-2.5 py-1 text-[9px] font-semibold"
            style={{ background: m.accent, color: m.couleur }}
          >
            {m.bouton ?? "Demander un devis"}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 p-2.5">
        {["Services", "Avis", "Contact"].map((s) => (
          <div
            key={s}
            className="rounded-md bg-paper-deep py-2 text-center text-[9px] font-medium text-black/60"
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Le carrousel du premier écran : une grande photo de métier en action, le
 * site que l'IA en tire en surimpression. Il avance seul toutes les 4,5 s ;
 * les points permettent de choisir, et le survol le met en pause.
 */
export function Carrousel() {
  const piste = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  /**
   * Le premier contact arrête l'avance automatique, définitivement : une image
   * qui change pendant qu'on la regarde fait perdre le fil, et le visiteur qui
   * balaye vient de dire qu'il choisit lui-même.
   */
  const [pris, setPris] = useState(false);

  /** Amène une diapo au centre, sans bouger la page verticalement. */
  const aller = (k: number) => {
    const el = piste.current;
    const cible = el?.children[k] as HTMLElement | undefined;
    if (!el || !cible) return;
    el.scrollTo({
      left: cible.offsetLeft - (el.clientWidth - cible.clientWidth) / 2,
      behavior: reduit() ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    if (pause || pris || reduit()) return;
    const t = setInterval(() => aller((i + 1) % METIERS.length), 4500);
    return () => clearInterval(t);
  }, [pause, pris, i]);

  /** La diapo courante se lit sur le défilement : au doigt comme au bouton. */
  const suivreDefilement = () => {
    const el = piste.current;
    if (!el) return;
    const centre = el.scrollLeft + el.clientWidth / 2;
    let proche = 0;
    let ecart = Infinity;
    for (let k = 0; k < el.children.length; k++) {
      const c = el.children[k] as HTMLElement;
      const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - centre);
      if (d < ecart) {
        ecart = d;
        proche = k;
      }
    }
    setI(proche);
  };

  return (
    <section
      aria-label="Exemples de métiers"
      className="pt-4 pb-6"
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
    >
      <div className="relative mx-auto max-w-[1600px]">
        <div
          ref={piste}
          onScroll={suivreDefilement}
          onPointerDown={() => setPris(true)}
          onTouchStart={() => setPris(true)}
          onWheel={() => setPris(true)}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-[calc((100%-var(--diapo))/2)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:scroll-auto sm:gap-6"
          style={
            {
              ["--diapo" as string]: "min(86vw, 1180px)",
            } as CSSProperties
          }
        >
          {METIERS.map((m, k) => (
            <figure
              key={m.id}
              className={`reste-jour relative aspect-[4/5] w-[var(--diapo)] shrink-0 snap-center overflow-hidden rounded-[28px] transition-opacity duration-700 sm:aspect-[16/9] ${k === i ? "opacity-100" : "opacity-50"}`}
            >
              <picture>
                <source media="(max-width: 640px)" srcSet={photo(m.id, 768)} />
                <img
                  src={photo(m.id)}
                  alt={`Une personne au travail : ${m.activite}`}
                  className="h-full w-full object-cover"
                  loading={k === 0 ? "eager" : "lazy"}
                  width={1536}
                  height={864}
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
              <figcaption className="absolute bottom-6 left-6 max-w-md text-white sm:bottom-10 sm:left-10">
                <div className="text-2xl leading-tight font-semibold tracking-tight sm:text-4xl">
                  Le site de votre {m.activite}, en une minute.
                </div>
                {/* Toutes les diapos sont atteignables au doigt depuis qu'elles
                    défilent : leur lien reste donc atteignable au clavier. */}
                <a
                  href={lienCreation(m.phrase)}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-black hover:bg-white sm:min-h-0"
                >
                  Essayer avec « {m.phrase.split(",")[0]} »
                  <ArrowRight className="h-4 w-4" />
                </a>
              </figcaption>
              <MiniSite
                m={m}
                className="absolute right-8 bottom-8 hidden w-72 md:block lg:right-12 lg:bottom-12 lg:w-80"
              />
            </figure>
          ))}
        </div>
        {/* Les pastilles mesurent 8 px : c'est le dessin, et un pouce ne les
            attrape pas. Le bouton prend donc 44 px de haut sur téléphone, et la
            pastille n'est plus que ce qu'on voit à l'intérieur (SITA-28). */}
        <div
          className="mt-2 flex flex-wrap justify-center gap-1 sm:mt-6 sm:gap-2"
          role="tablist"
          aria-label="Choisir un métier"
        >
          {METIERS.map((m, k) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-label={m.activite}
              onClick={() => {
                setPris(true);
                aller(k);
              }}
              className="grid h-11 w-6 place-items-center sm:h-2 sm:w-auto"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all ${k === i ? "w-5 bg-black/80 sm:w-7" : "w-2 bg-black/20 hover:bg-black/40"}`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
   La barre IA qui suit le visiteur
   --------------------------------------------------------------------------- */

/**
 * Collée en bas de l'écran pendant le défilement, comme chez Durable, sauf sur
 * téléphone où l'en-tête porte le bouton (15/12/2026). Elle se
 * cache tant qu'une autre boîte IA (attribut data-boite-ia) est visible, et en
 * haut de page.
 */
export function BarreCollante() {
  const [montre, setMontre] = useState(false);
  const [activite, setActivite] = useState("");
  useEffect(() => {
    const boites = Array.from(document.querySelectorAll("[data-boite-ia]"));
    const visibles = new Set<Element>();
    const maj = () => setMontre(window.scrollY > 500 && visibles.size === 0);
    const obs = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (e.isIntersecting) visibles.add(e.target);
        else visibles.delete(e.target);
      }
      maj();
    });
    boites.forEach((b) => obs.observe(b));
    window.addEventListener("scroll", maj, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", maj);
    };
  }, []);
  useBoutonCollant(montre);

  return (
    <div
      /* `hors-ecran` tant que la barre est cachée : sa lueur respirait quand
         même, en haut de page comme sur les pages où elle ne vient jamais. */
      className={`fixed inset-x-0 z-40 hidden justify-center px-3 transition-all sm:flex duration-500 ${montre ? "translate-y-0 opacity-100" : "hors-ecran pointer-events-none translate-y-6 opacity-0"}`}
      style={{ bottom: "calc(var(--bandeau-cookies, 0px) + 1rem)" }}
      aria-hidden={!montre}
    >
      {/* La même pilule que la barre IA du hero depuis le 25/11/2026 : blanche,
          flèche violette, plus de liseré arc-en-ciel. Elle garde une ombre
          neutre, car elle flotte vraiment au-dessus de la page. */}
      <div className="w-full max-w-xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            departVersAppTiktok("formulaire-vitrine");
            window.location.href = avecCampagne(lienCreation(activite.trim()));
          }}
          className="flex w-full items-center gap-2 rounded-full bg-white py-1.5 pr-1.5 pl-5 shadow-[0_12px_30px_-14px_rgba(9,9,11,0.4)] ring-1 ring-black/[0.06]"
        >
          <label className="sr-only" htmlFor="barre-collante">
            Votre activité
          </label>
          <input
            id="barre-collante"
            tabIndex={montre ? 0 : -1}
            value={activite}
            onChange={(e) => setActivite(e.target.value)}
            placeholder="Décrivez votre activité…"
            className="min-h-11 min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-black/40 sm:min-h-10"
          />
          <button
            type="submit"
            tabIndex={montre ? 0 : -1}
            aria-label="Créer mon site"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-violet text-white transition hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)]"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Les familles d'activités
   --------------------------------------------------------------------------- */

const FAMILLES = [
  {
    titre: "Artisans et dépannage",
    exemples: "Plombier, électricien, paysagiste",
    photo: "plombier",
    phrase: "Électricien à Rennes, dépannage et rénovation",
  },
  {
    titre: "Santé et bien-être",
    exemples: "Ostéopathe, coach, sophrologue",
    photo: "osteopathe",
    phrase: "Sophrologue à Paris, gestion du stress",
  },
  {
    titre: "Beauté",
    exemples: "Coiffure, esthétique, onglerie",
    photo: "coiffeuse",
    phrase: "Institut de beauté à Nice, soins du visage",
  },
  {
    titre: "Bouche et réceptions",
    exemples: "Boulangerie, traiteur, restaurant",
    photo: "traiteur",
    phrase: "Restaurant de quartier à Toulouse, cuisine maison",
  },
  {
    titre: "Commerces",
    exemples: "Fleuriste, épicerie fine, boutique",
    photo: "fleuriste",
    phrase: "Épicerie fine à Annecy, produits locaux",
  },
  {
    titre: "Créatifs et conseil",
    exemples: "Photographe, consultant, formateur",
    photo: "photographe",
    phrase: "Consultante RH indépendante à Lyon",
  },
];

/**
 * « Pensé pour toutes les activités » en mosaïque de photos (25/11/2026) :
 * six grandes images de métiers en cases de tailles variées, le nom de la
 * famille posé sur la photo. Au survol, la photo avance un peu et « Créer mon
 * site » apparaît ; un clic lance la création avec un exemple de ce métier.
 * Les artisans prennent la photo du menuisier : Teddy ne veut plus du plombier
 * en grand.
 */
const MOSAIQUE: { photo: string; place: string }[] = [
  { photo: "menuisier", place: "lg:col-span-2 lg:row-span-2" },
  { photo: "osteopathe", place: "" },
  { photo: "coiffeuse", place: "" },
  { photo: "boulanger", place: "lg:col-span-2" },
  { photo: "fleuriste", place: "lg:col-span-2" },
  { photo: "photographe", place: "lg:col-span-2" },
];

export function FamillesMosaique() {
  return (
    <div className="rail-mobile grid gap-4 lg:auto-rows-[230px] lg:grid-cols-4">
      {FAMILLES.map((f, k) => (
        <a
          key={f.titre}
          href={lienCreation(f.phrase)}
          className={`reste-jour group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl p-6 text-white lg:min-h-0 ${MOSAIQUE[k].place}`}
        >
          <img
            src={photo(MOSAIQUE[k].photo, k === 0 ? 1024 : 768)}
            alt=""
            width={k === 0 ? 1024 : 768}
            height={k === 0 ? 576 : 432}
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/45 to-transparent"
          />
          <span
            className={`font-semibold tracking-tight ${k === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}
          >
            {f.titre}
          </span>
          <span className="mt-1 text-sm text-white/75">{f.exemples}</span>
          <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink transition duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
            Créer mon site <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      ))}
    </div>
  );
}

export function Familles() {
  return (
    <div className="rail-mobile grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FAMILLES.map((f) => (
        <a
          key={f.titre}
          href={lienCreation(f.phrase)}
          className="group relative flex items-center gap-4 overflow-hidden rounded-3xl bg-paper-sunk p-3 pr-5 transition hover:bg-paper-deep"
        >
          <img
            src={photo(f.photo, 160)}
            alt={`Photo d'illustration : ${f.titre}`}
            width={80}
            height={80}
            className="h-20 w-20 shrink-0 rounded-2xl object-cover"
            loading="lazy"
          />
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">{f.titre}</span>
            <span className="mt-0.5 block text-sm text-black/60">{f.exemples}</span>
          </span>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white shadow-sm transition group-hover:translate-x-0.5">
            <ArrowRight className="h-4 w-4" />
          </span>
        </a>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Ce que Sitaly remplace
   --------------------------------------------------------------------------- */

/* Gris anthracite depuis le 25/11/2026, et un seul outil en violet : le violet reste à l'action. */
const OUTILS = [
  { nom: "Créateur de site", couleur: "#18181b", x: "4%", rot: "-8deg", chute: "150px" },
  { nom: "Hébergement", couleur: "#3f3f46", x: "30%", rot: "5deg", chute: "170px" },
  { nom: "Rédacteur web", couleur: "#18181b", x: "55%", rot: "-4deg", chute: "140px" },
  { nom: "Banque d'images", couleur: "#3f3f46", x: "86%", rot: "9deg", chute: "165px" },
  { nom: "Outil de référencement", couleur: "#7429c3", x: "12%", rot: "7deg", chute: "205px" },
  { nom: "Formulaire de contact", couleur: "#18181b", x: "47%", rot: "-10deg", chute: "215px" },
  { nom: "Graphiste", couleur: "#3f3f46", x: "78%", rot: "-3deg", chute: "225px" },
];

export function OutilsRemplaces() {
  const { ref, classe } = useVisible<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className={`${classe} relative mx-auto h-72 max-w-3xl`} aria-hidden="true">
      {OUTILS.map((o, k) => (
        <span
          key={o.nom}
          className="vitrine-pastille absolute top-0 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white shadow-lg sm:px-4 sm:py-2 sm:text-sm"
          style={
            {
              // Le recul d'autant de sa propre largeur garde la pastille dans le cadre.
              left: o.x,
              translate: `-${o.x} 0`,
              background: o.couleur,
              "--rotation": o.rot,
              "--chute-bureau": o.chute,
              "--chute-mobile": `${20 + k * 34}px`,
              "--delai": `${k * 0.18}s`,
            } as CSSProperties
          }
        >
          {o.nom}
        </span>
      ))}
    </div>
  );
}
