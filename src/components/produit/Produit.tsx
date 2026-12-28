import { phrasePourApp } from "@/data/metiers-annonce";
import { avecCampagne } from "@/lib/mesure";
import { departVersAppTiktok } from "@/lib/pixel-tiktok";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUp, Check, Clock, Eye, Lock, ShieldCheck, Star } from "lucide-react";
import { APP_URL, euros, SITALY_PHONE, SITALY_PHONE_DISPLAY } from "@/lib/config";
import {
  BLACK_FRIDAY,
  blackFridayActif,
  CREATEUR_IA as IA,
  ligneDepart,
  lignesIncluses,
  MENTION_TVA,
  offre,
  PHRASE_APERCU,
  ESSAI,
  PHRASE_ESSAI,
} from "@/data/offres";
import { FICHE_GOOGLE_URL, NOTE_GOOGLE } from "@/data/avis-google";
import { FAQ_PRODUIT } from "@/data/faq-produit";
import { RepereRail } from "@/components/RepereRail";
import { TraitsFond } from "@/components/TraitsFond";

/**
 * Les blocs de la vitrine de Sitaly App (30 octobre 2026), partagés par
 * l'accueil et /tarifs/. Allure de durable.com (DESIGN.md §13) : fond blanc,
 * titres à gauche `titre-produit` (DESIGN.md §5), cartes gris très clair, boutons presque
 * noirs, couleur réservée aux surtitres.
 *
 * Tout ce qui est promis ici existe dans l'application. Ce qui n'existe pas
 * encore porte « Bientôt ».
 */

export const CARTE = "rounded-3xl bg-paper-sunk";
/* Le bouton principal est violet depuis le 25/11/2026 (le violet du badge
   « −15 % », seul sur l'action) ; le nom BOUTON_NOIR reste pour ne pas
   toucher à tous les appels. Le secondaire garde son contour, en pilule. */
export const BOUTON_NOIR =
  "inline-flex items-center justify-center gap-2 rounded-full bg-violet px-5 py-3 text-sm font-semibold text-white transition hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/40 focus-visible:ring-offset-2 disabled:opacity-60";
export const BOUTON_CLAIR =
  "inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-black/85 transition hover:border-black/25";
export const TEXTE_GRIS = "text-black/60";

/** L'adresse de l'application, avec la phrase du visiteur : elle remplit la création après l'inscription. */
/**
 * Sans phrase, le lien va droit à la première question de l'app (/creer) :
 * l'accueil de l'app répète celui de sitaly.fr, le visiteur le verrait deux fois.
 */
export const lienCreation = (activite?: string) =>
  activite
    ? `${APP_URL}/?activite=${encodeURIComponent(activite.slice(0, 600))}`
    : `${APP_URL}/creer`;

/** Le mot en violet de chaque titre : un seul, celui qui porte la promesse. */
const MOT_FORT: Record<string, string> = {
  "Voyez Sitaly travailler": "travailler",
  "Pensé pour toutes les activités": "toutes",
  "Tout pour lancer votre activité en ligne": "en ligne",
  "Votre site, et tout le reste": "tout le reste",
  "Deux formules, un aperçu gratuit": "gratuit",
  "Questions fréquentes": "fréquentes",
  "Votre site, dans une minute": "une minute",
  "Toutes les fonctions, formule par formule": "formule par formule",
  "Un lien, et c'est parti": "c'est parti",
  "Les pages de votre site, déjà écrites": "déjà écrites",
  "Les outils qui vont avec": "vont avec",
  "Un bon nom d'entreprise": "bon nom",
  "Trois étapes, quelques minutes": "quelques minutes",
  "Ce que chaque formule comprend": "comprend",
  "Pour aller plus loin": "plus loin",
  "Les mentions obligatoires d'un devis": "obligatoires",
  "Les huit outils côte à côte": "côte à côte",
  // La page /offre/ (28 décembre 2026).
  "Votre site professionnel créé en une minute": "une minute",
  "Bien plus qu'un modèle de site internet": "Bien plus",
  "Votre site travaille. Sitaly vous aide à gérer la suite.": "la suite",
  "Vous travaillez. L'IA vous aide à avancer.": "avancer",
  "Votre métier, notre point de départ": "Votre métier",
  "Choisissez selon vos besoins": "vos besoins",
  "Essayez avant de vous engager": "Essayez",
  "À qui vous confiez votre site": "À qui",
  "Vos questions, nos réponses": "nos réponses",
};

export function TitreFort({ titre }: { titre: string }) {
  const mot = MOT_FORT[titre];
  if (!mot) return <>{titre}</>;
  const [avant, apres] = titre.split(mot);
  return (
    <>
      {avant}
      <span className="mot-fort">{mot}</span>
      {apres}
    </>
  );
}

export function TitreSection({
  surtitre,
  titre,
  sousTitre,
}: {
  surtitre: string;
  titre: string;
  sousTitre?: string;
}) {
  return (
    <div className="titre-bloc">
      <TraitsFond />
      <div className="titre-surtitre">{surtitre}</div>
      <h2 className="titre-produit mt-4 text-[2.35rem] sm:text-5xl lg:mt-0 lg:pt-4 lg:text-7xl">
        <TitreFort titre={titre} />
      </h2>
      {/* Espace insécable : jamais de « : » seul en début de ligne. */}
      {sousTitre && <p>{sousTitre.replace(/ ([:;?!])/g, "\u00a0$1")}</p>}
    </div>
  );
}

/**
 * La note Google avec son nombre d'avis, menant à la fiche.
 *
 * Le 30 octobre 2026, Teddy avait retiré le compte pour ne pas afficher « 3 ».
 * L'audit SEO du 13 novembre 2026 (1.2) le remet : un « 5/5 » sans compte ni
 * date se lit comme une note inventée, et trois avis nommés valent mieux
 * qu'un chiffre que personne ne peut situer. À rediscuter avec Teddy.
 *
 * Rediscuté le 3 décembre 2026 : Teddy a retiré le nombre d'avis et le mois du
 * dernier, trop longs. Le lien vers la fiche reste, c'est lui qui prouve la note.
 */
export function NoteGoogle({ clair = false }: { clair?: boolean }) {
  return (
    <a
      href={FICHE_GOOGLE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 hover:underline ${clair ? "text-white/80" : ""}`}
    >
      <span className="inline-flex text-etoile" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
      </span>
      Noté {NOTE_GOOGLE.note}/5 sur Google
    </a>
  );
}

export function Confiance() {
  return (
    <p
      className={`mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base sm:text-sm ${TEXTE_GRIS}`}
    >
      <span>Aperçu gratuit, sans compte ni carte</span>
      <span aria-hidden="true" className="hidden sm:inline">
        •
      </span>
      <NoteGoogle />
      <span aria-hidden="true" className="hidden sm:inline">
        •
      </span>
      <span>Entreprise française</span>
    </p>
  );
}

const IDEES = [
  "Ostéopathe à Lyon",
  "Plombier chauffagiste à Arpajon",
  "Fleuriste à Nantes",
  "Coach sportive à Bordeaux",
];

/**
 * Les exemples qui s'écrivent seuls dans la barre IA tant qu'elle est vide :
 * une lettre après l'autre, une pause, puis ils s'effacent pour le suivant
 * (25/11/2026). Pour qui a demandé moins d'animations, le premier reste
 * affiché, immobile.
 */
const EXEMPLES_TAPES = [
  "Plombier chauffagiste à Arpajon, dépannage 7 j/7",
  "Fleuriste à Nantes, bouquets de mariage et livraison",
  "Ostéopathe à Lyon, je soigne aussi les nourrissons",
  "Boulangerie au levain à Bordeaux, commandes en ligne",
  "Coach sportive à Lille, séances à domicile",
];

function useExempleTape() {
  const [texte, setTexte] = useState("Décrivez votre activité…");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTexte(EXEMPLES_TAPES[0]);
      return;
    }
    let exemple = 0;
    let n = 0;
    let efface = false;
    let minuteur: ReturnType<typeof setTimeout>;
    const pas = () => {
      const phrase = EXEMPLES_TAPES[exemple];
      if (!efface) {
        n += 1;
        setTexte(phrase.slice(0, n));
        if (n >= phrase.length) {
          efface = true;
          minuteur = setTimeout(pas, 1800);
          return;
        }
        minuteur = setTimeout(pas, 45);
      } else {
        n -= 2;
        setTexte(phrase.slice(0, Math.max(n, 0)));
        if (n <= 0) {
          efface = false;
          n = 0;
          exemple = (exemple + 1) % EXEMPLES_TAPES.length;
          minuteur = setTimeout(pas, 350);
          return;
        }
        minuteur = setTimeout(pas, 22);
      }
    };
    minuteur = setTimeout(pas, 900);
    return () => clearTimeout(minuteur);
  }, []);
  return texte;
}

/**
 * La barre IA de Sitaly, la même partout depuis le 25/11/2026 : une pilule
 * blanche, des exemples qui s'écrivent seuls, et la flèche violette du badge
 * « −15 % ». La phrase part dans l'adresse (?activite=) ; l'application la
 * garde pendant l'inscription et en remplit la page de création.
 *
 * data-boite-ia : la barre collante se cache tant qu'une de ces barres est à
 * l'écran.
 */
export function BarreIA({
  activite,
  setActivite,
}: {
  activite: string;
  setActivite: (v: string) => void;
}) {
  const id = useId();
  const exemple = useExempleTape();

  function envoyer(e: FormEvent) {
    e.preventDefault();
    departVersAppTiktok("formulaire-produit");
    window.location.href = avecCampagne(lienCreation(phrasePourApp(activite)));
  }

  return (
    <form
      data-boite-ia
      // Avant que le JavaScript soit prêt (4 s sur un téléphone lent), la
      // flèche part quand même vers l'application au lieu de recharger la page.
      action={`${APP_URL}/`}
      method="get"
      onSubmit={envoyer}
      className="flex items-center gap-2 rounded-full bg-white py-2 pr-2 pl-6 text-left shadow-[0_10px_40px_-18px_rgba(9,9,11,0.35)] ring-1 ring-black/[0.06]"
    >
      <label htmlFor={id} className="sr-only">
        Votre activité
      </label>
      <span id={`${id}-aide`} className="sr-only">
        Par exemple : {EXEMPLES_TAPES[0]}
      </span>
      <input
        id={id}
        name="activite"
        value={activite}
        onChange={(e) => setActivite(e.target.value)}
        maxLength={600}
        placeholder={exemple}
        aria-describedby={`${id}-aide`}
        className="min-h-11 w-full bg-transparent text-[17px] text-ink outline-none placeholder:text-black/40"
      />
      <button
        type="submit"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-violet text-white transition hover:-translate-y-0.5 hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)] active:translate-y-0"
      >
        <ArrowUp className="barre-ia-fleche h-5 w-5" aria-hidden="true" />
        <span className="barre-ia-nom sr-only">Créer mon site</span>
        {/* Sur /?offre=prix seulement (src/data/metiers-annonce.ts). */}
        <span className="barre-ia-prix">Voir mon site gratuitement</span>
      </button>
    </form>
  );
}

/**
 * La barre IA avec, au besoin, des idées d'activité en dessous. Utilisée en
 * bas de l'accueil et sur /tarifs/. Le bouton « Inspire-moi » a disparu le
 * 25/11/2026 : les exemples s'écrivent désormais seuls dans la barre.
 */
export function BoiteApp({ idees = true }: { idees?: boolean }) {
  const [activite, setActivite] = useState("");
  return (
    <div className="mx-auto max-w-xl">
      <BarreIA activite={activite} setActivite={setActivite} />
      {idees && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {IDEES.map((idee, k) => (
            <button
              key={idee}
              type="button"
              onClick={() => setActivite(idee)}
              className={`min-h-11 items-center rounded-full bg-paper-deep px-3.5 py-1.5 text-sm text-black/65 transition hover:bg-paper-deep sm:min-h-0 ${k >= 2 ? "hidden sm:inline-flex" : "inline-flex"}`}
            >
              {idee}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Le mur d'exemples
   --------------------------------------------------------------------------- */

/** Marques inventées, domaines en `.exemple` (RFC 2606) : la légende du mur le dit. */
const EXEMPLES = [
  {
    nom: "Toitures Dumont",
    domaine: "toitures-dumont.exemple",
    titre: "Votre toiture refaite, sans mauvaise surprise",
    services: ["Réfection", "Zinguerie", "Fuites"],
    fond: "#1f2a37",
    texte: "#ffffff",
    accent: "#e0a458",
  },
  {
    nom: "Atelier Lune",
    domaine: "atelier-lune.exemple",
    titre: "Coupe, couleur et soin, sur rendez-vous",
    services: ["Coupe", "Couleur", "Soin"],
    fond: "#f3e9e2",
    texte: "#3b2a22",
    accent: "#b5651d",
  },
  {
    nom: "Vert Cerisier",
    domaine: "vert-cerisier.exemple",
    titre: "Des jardins entretenus toute l'année",
    services: ["Tonte", "Taille", "Création"],
    fond: "#2f4a3a",
    texte: "#ffffff",
    accent: "#c9e4a6",
  },
  {
    nom: "Le Fournil d'Or",
    domaine: "fournil-dor.exemple",
    titre: "Pain au levain cuit chaque matin",
    services: ["Pains", "Viennoiseries", "Commandes"],
    fond: "#f6efe3",
    texte: "#3d2614",
    accent: "#8a4b1e",
  },
  {
    nom: "Clé Minute",
    domaine: "cle-minute.exemple",
    titre: "Porte claquée ? On arrive en 30 minutes",
    services: ["Ouverture", "Serrures", "Blindage"],
    fond: "#ffffff",
    texte: "#111111",
    accent: "#d62828",
  },
];

export function MurDExemples() {
  const decalages = ["lg:mt-16", "lg:mt-4", "lg:mt-0", "lg:mt-8", "lg:mt-20"];
  const visibilite = ["", "", "hidden md:block", "hidden lg:block", "hidden lg:block"];
  return (
    <figure className="mx-auto max-w-7xl">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {EXEMPLES.map((s, i) => (
          <div key={s.domaine} className={`${decalages[i]} ${visibilite[i]}`}>
            <MiniSite site={s} />
          </div>
        ))}
      </div>
      <figcaption className={`mt-8 text-center text-sm ${TEXTE_GRIS}`}>
        Exemples de sites : les entreprises sont inventées.
      </figcaption>
    </figure>
  );
}

function MiniSite({ site }: { site: (typeof EXEMPLES)[number] }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_12px_40px_-12px_rgba(0,0,0,0.18)]"
      data-nosnippet
    >
      <div className="flex items-center gap-1.5 border-b border-black/[0.06] px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
        <span className="ml-2 truncate text-[10px] text-black/60">{site.domaine}</span>
      </div>
      <div style={{ background: site.fond, color: site.texte }} className="px-4 pt-4 pb-6">
        <div className="flex items-center justify-between gap-2 text-[10px] font-semibold">
          <span className="truncate">{site.nom}</span>
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-[9px]"
            style={{ background: site.accent, color: site.fond === "#ffffff" ? "#fff" : site.fond }}
          >
            Devis
          </span>
        </div>
        <div className="mt-6 text-[15px] leading-tight font-semibold">{site.titre}</div>
        <div
          className="mt-3 h-1.5 w-4/5 rounded-full opacity-30"
          style={{ background: site.texte }}
        />
        <div
          className="mt-1.5 h-1.5 w-3/5 rounded-full opacity-30"
          style={{ background: site.texte }}
        />
      </div>
      <div className="grid grid-cols-3 gap-1.5 p-3">
        {site.services.map((s) => (
          <div
            key={s}
            className="truncate rounded-md bg-paper-deep px-1.5 py-2 text-center text-[9px] font-medium text-black/70"
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

/** L'adresse d'un site publié, cadenas compris. */
export function BarreAdresse({ adresse }: { adresse: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm shadow-sm">
      <Lock className="h-3.5 w-3.5 text-[#16a34a]" aria-hidden="true" />
      <span className="font-medium">{adresse}</span>
      <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-black/60">
        <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
        En ligne
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Les formules
   --------------------------------------------------------------------------- */

interface Fonction {
  titre: string;
  texte: string;
  bientot?: boolean;
  /** Affichée sur la carte de prix ; les autres restent dans le tableau comparatif (reel du 2 décembre 2026). */
  cle?: boolean;
}

interface Formule {
  nom: string;
  mensuel: number;
  annuel: number;
  /** Prix barré du Black Friday, et prix d'un an pendant la fenêtre. */
  blackFriday: { an: number; barre: number };
  pour: string;
  bouton: string;
  intro?: string;
  fonctions: Fonction[];
  badge?: string;
}

/**
 * Le nom de domaine offert, dit une seule fois dans le code : la carte
 * Essentiel, le bloc de passage de l'accueil et le comparatif reprennent cette
 * phrase au lieu d'en écrire chacun une version.
 */
export const DOMAINE_OFFERT = {
  titre: "Votre nom de domaine, offert",
  texte:
    "Un .fr ou un .com enregistré à votre nom, branché sur votre site et renouvelé tant que votre abonnement court.",
} as const;

/**
 * Les deux formules de l'application (décision de Ted du 22 novembre 2026 :
 * plus de publication gratuite), source unique de leurs prix et de leurs
 * phrases. La grille de `/` et de `/tarifs/` les rend en entier ; les pages
 * métier (MetierLanding) n'en reprennent que le nom, le prix et les titres de
 * fonctions, pour ne pas en écrire une deuxième version. L'aperçu gratuit
 * n'est pas une formule : `EtapeApercu` le montre au-dessus des cartes.
 */
export const FORMULES: Formule[] = [
  {
    ...IA.essentiel,
    blackFriday: { an: BLACK_FRIDAY.essentielAn, barre: BLACK_FRIDAY.essentielAnBarre },
    pour: "Votre site en ligne à votre nom, que vous retouchez quand vous voulez.",
    bouton: `Essayez ${ESSAI.jours} jours`,
    badge: "Recommandé",
    fonctions: [
      {
        cle: true,
        titre: "Votre site créé par l'IA, mis en ligne",
        texte:
          "Textes, mise en page et photo écrits pour votre activité, publiés en un clic avec le cadenas HTTPS.",
      },
      { ...DOMAINE_OFFERT, cle: true },
      {
        cle: true,
        titre: "Jusqu'à quatre pages",
        texte: "Accueil, prestations, à propos, contact.",
      },
      {
        titre: `${IA.essentiel.credits.toLocaleString("fr-FR")} crédits IA par mois`,
        texte: "Réécrire une section, ajouter des tarifs, changer le ton, créer des photos.",
      },
      {
        titre: "Articles de blog écrits par l'IA",
        texte:
          "L'agent choisit un sujet que vos clients cherchent, écrit l'article, vous le relisez.",
      },
      {
        cle: true,
        titre: "L'agent qui répond aux demandes de votre site",
        texte:
          "Chaque message arrive avec sa réponse déjà rédigée, dans votre ton. Rien ne part sans vous.",
      },
      {
        cle: true,
        titre: "Devis et factures illimités, impayés relancés",
        texte:
          "Payables par carte ou virement. Vos retards relancés automatiquement à J+1, J+8 et J+15.",
      },
      { titre: "Assistance par e-mail", texte: "Une vraie personne vous répond, en français." },
      {
        titre: "Mention Sitaly discrète et retirable",
        texte:
          "Votre site affiche « Site réalisé avec Sitaly » en petit, et vous la retirez d'un clic si vous préférez.",
      },
      {
        titre: "Prise de rendez-vous en ligne",
        texte: "Vos clients réservent un créneau depuis votre site.",
      },
      {
        titre: "Vos avis Google",
        texte:
          "Chaque nouvel avis arrive avec sa réponse prête, publiée d'un clic. Vos clients reçoivent la demande d'avis.",
      },
    ],
  },
  {
    ...IA.pro,
    blackFriday: { an: BLACK_FRIDAY.proAn, barre: BLACK_FRIDAY.proAnBarre },
    pour: "L'IA la plus avancée et un expert pour démarrer vite.",
    bouton: `Essayez ${ESSAI.jours} jours`,
    intro: `Tout ${IA.essentiel.nom}, plus :`,
    fonctions: [
      {
        cle: true,
        titre: "Jusqu'à huit pages",
        texte: "Une page par prestation, détaillée, avec ses photos et ses tarifs.",
      },
      {
        cle: true,
        titre: "Les devis à relancer",
        texte: "Chaque jour, les devis restés sans réponse, avec le SMS de relance écrit par l'IA.",
      },
      {
        cle: true,
        titre: "Notre IA la plus avancée",
        texte: "Les textes de votre site écrits par le meilleur modèle d'IA du moment.",
      },
      {
        cle: true,
        titre: `${IA.pro.credits.toLocaleString("fr-FR")} crédits IA par mois`,
        texte: "Cinq fois plus de retouches et de photos.",
      },
      {
        cle: true,
        titre: "Mise en place avec un expert",
        texte: "Un rendez-vous avec l'équipe Sitaly pour régler votre site avec vous.",
      },
      {
        titre: "Votre site en deux langues",
        texte: "Une deuxième langue, avec un sélecteur pour vos visiteurs.",
        bientot: true,
      },
    ],
  },
];

/**
 * Le Black Friday, vu du navigateur : le rendu serveur ne connaît pas l'heure
 * du visiteur, la page prérendue part donc sans rien et le navigateur revérifie
 * la date. Hors de la fenêtre, rien ne s'affiche.
 */
export function useBlackFriday() {
  const [actif, setActif] = useState(false);
  useEffect(() => setActif(blackFridayActif()), []);
  return actif;
}

/** Ce qui se passe au clic, en petit, sous un bouton de prix (la garantie de 30 jours a pris fin le 2 décembre 2026). */
export function LigneGarantie({ clair = false }: { clair?: boolean }) {
  return (
    <p
      className={`mt-3 flex items-center justify-center gap-1.5 text-sm ${clair ? "text-white/60" : TEXTE_GRIS}`}
    >
      Aperçu sans carte · 0 € pendant {ESSAI.jours} jours
    </p>
  );
}

/** L'aperçu gratuit, l'étape avant les formules. */
export function EtapeApercu() {
  return (
    <div
      className={`${CARTE} mx-auto flex max-w-4xl flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7`}
    >
      <div className="flex gap-3">
        <Eye className="mt-0.5 h-5 w-5 shrink-0 text-black/70" aria-hidden="true" />
        <div>
          <div className="text-[15px] font-semibold">D'abord, l'aperçu gratuit</div>
          <p className={`mt-1 text-base leading-6 sm:text-sm ${TEXTE_GRIS}`}>{PHRASE_APERCU}</p>
        </div>
      </div>
      <a href={lienCreation()} className={`${BOUTON_CLAIR} shrink-0`}>
        Voir mon site
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

/** Les deux formules, au mois ou à l'année (−15 %), sous l'étape de l'aperçu. */
export function GrilleTarifs({
  prixAnime = false,
  compact = false,
  avecPresence = false,
}: {
  prixAnime?: boolean;
  compact?: boolean;
  /**
   * /tarifs/ seulement (2 décembre 2026, décision de Ted) : Présence en
   * troisième colonne, dans un bloc à part « On le fait pour vous », pour ne
   * pas la comparer ligne à ligne avec les deux formules de l'application.
   */
  avecPresence?: boolean;
}) {
  const [annuel, setAnnuel] = useState(false);
  const blackFriday = useBlackFriday();
  const rail = useRef<HTMLDivElement>(null);
  return (
    <div>
      <EtapeApercu />
      <div className="mt-10 flex justify-center">
        <div
          role="radiogroup"
          aria-label="Période de paiement"
          className="inline-flex rounded-full bg-paper-deep p-1 text-sm font-medium"
        >
          {[
            [false, "Mensuel"],
            [true, "Annuel"],
          ].map(([valeur, libelle]) => (
            <button
              key={String(libelle)}
              type="button"
              role="radio"
              aria-checked={annuel === valeur}
              onClick={() => setAnnuel(valeur as boolean)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 transition sm:min-h-10 ${annuel === valeur ? "bg-white shadow-sm" : "text-black/60 hover:text-black/80"}`}
            >
              {libelle as string}
              {valeur && (
                <span className="rounded-full bg-brand-ink px-2 py-0.5 text-[11px] font-semibold text-white">
                  {blackFriday ? "Black Friday" : "−15 %"}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      {!blackFriday && (
        <p className="mt-3 text-center text-sm font-medium text-violet">
          {annuel
            ? `Vous économisez ${euros(economieAnnuelle(FORMULES[0]))} par an avec ${FORMULES[0].nom}, ${euros(economieAnnuelle(FORMULES[1]))} avec ${FORMULES[1].nom}.`
            : `À l'année, jusqu'à ${euros(Math.max(...FORMULES.map(economieAnnuelle)))} d'économie.`}
        </p>
      )}
      <div
        className={
          // minmax(0, …) : sans lui, le rail défilant du téléphone élargit la
          // grille au-delà de l'écran (carte Présence à 468 px sur 375).
          avecPresence
            ? "mx-auto mt-10 grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-5"
            : ""
        }
      >
        <div className="min-w-0">
          {avecPresence && <SurtitreColonne>Vous le faites avec l'IA</SurtitreColonne>}
          {/* Rail à arrêts sous 640 px (SITA-31, friction 3). */}
          <div
            ref={rail}
            className={`rail-mobile rail-deux mx-auto grid gap-5 pt-4 lg:grid-cols-2 ${avecPresence ? "" : "mt-6 max-w-4xl"}`}
          >
            {FORMULES.map((f) =>
              compact ? (
                <CartePrixCompacte
                  key={f.nom}
                  formule={f}
                  annuel={annuel}
                  blackFriday={blackFriday}
                  prixAnime={prixAnime}
                />
              ) : (
                <CartePrix
                  key={f.nom}
                  formule={f}
                  annuel={annuel}
                  blackFriday={blackFriday}
                  prixAnime={prixAnime}
                />
              ),
            )}
          </div>
          <RepereRail rail={rail} total={FORMULES.length} />
        </div>
        {avecPresence && (
          <div className="min-w-0">
            <SurtitreColonne>On le fait pour vous</SurtitreColonne>
            <div className="pt-4">
              <CartePresence />
            </div>
          </div>
        )}
      </div>
      {!compact && <ReassuranceTarifs />}
      {compact && (
        <p className="mt-8 text-center">
          <a
            href="/tarifs/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-black/80 hover:text-black"
          >
            Le détail de chaque fonction
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </p>
      )}
      <p className={`mt-6 max-w-2xl text-sm ${TEXTE_GRIS}`}>
        {MENTION_TVA}. Sans engagement au mois ; l'annuel se paie pour un an. L'essai gratuit de{" "}
        {ESSAI.jours} jours vaut pour le premier abonnement d'un compte, au mois comme à l'année. « Bientôt » : fonctions en préparation, ajoutées à
        votre formule dès leur ouverture. Une retouche coûte 1 ou 2 crédits, une photo créée par
        l'IA 5.
        {avecPresence &&
          " Présence : au mois, sans engagement, sans essai gratuit ; la mise en service se paie à la signature et n'est plus remboursable une fois le travail lancé."}
      </p>
    </div>
  );
}

function CartePrix({
  formule,
  annuel,
  blackFriday,
  prixAnime = false,
}: {
  formule: Formule;
  annuel: boolean;
  blackFriday: boolean;
  prixAnime?: boolean;
}) {
  const { nom, mensuel, pour, intro, fonctions, bouton, badge } = formule;
  // À l'année, le prix se lit au mois, le prix mensuel barré à côté, et le
  // montant facturé dessous (reel du 2 décembre 2026, comme dans l'app).
  const auMois = Math.round((formule.annuel / 12) * 100) / 100;
  const prix = annuel ? auMois : mensuel;
  return (
    <div
      className={`relative flex flex-col rounded-3xl bg-white p-8 ${badge ? "border-2 border-violet shadow-[0_24px_60px_-30px_rgba(91,33,182,0.45)] lg:py-10" : "border border-black/[0.08]"}`}
    >
      {/* Le badge posé sur le bord : la formule à choisir se voit avant d'être lue. */}
      {badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-violet px-3.5 py-1 text-xs font-semibold whitespace-nowrap text-white">
          {badge}
        </span>
      )}
      <h3 className="text-lg font-semibold">{nom}</h3>
      {/* Le nom avec ce qu'il sert, le prix avec le bouton (reel du 18 décembre
          2026) : la description passe au-dessus du prix, rien ne les sépare plus. */}
      <p className={`mt-2 min-h-14 ${TEXTE_GRIS}`}>{pour}</p>
      <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        {annuel && (
          <s className={`text-lg ${TEXTE_GRIS}`} aria-label={`au lieu de ${euros(mensuel)} par mois`}>
            {euros(mensuel)}
          </s>
        )}
        <span className="text-5xl font-bold tracking-tight whitespace-nowrap tabular-nums">
          {prixAnime ? <PrixQuiGlisse valeur={prix} /> : euros(prix)}
        </span>
        <span className={TEXTE_GRIS}>/mois</span>
      </div>
      <p className={`mt-1 min-h-5 text-sm ${TEXTE_GRIS}`}>
        {annuel ? (
          <>
            Facturé {euros(formule.annuel)} par an ·{" "}
            <span className="font-semibold text-violet">{euros(economieAnnuelle(formule))} économisés</span>
          </>
        ) : (
          `après ${ESSAI.jours} jours d'essai gratuit`
        )}
      </p>
      {annuel && blackFriday && (
        <p className="mt-3 rounded-xl bg-paper-deep px-3 py-2 text-sm font-medium">
          Black Friday : 1 an à {euros(formule.blackFriday.an)} au lieu de{" "}
          <s>{euros(formule.blackFriday.barre)}</s>, jusqu'au 30 novembre
        </p>
      )}
      <a href={lienCreation()} className={`${badge ? BOUTON_NOIR : BOUTON_CLAIR} mt-5`}>
        {bouton}
      </a>
      {/* Ce qui se passe au clic : l'aperçu d'abord, la carte à la mise en ligne. */}
      <LigneGarantie />
      {intro && (
        <p className="mt-8 border-t border-black/[0.06] pt-8 text-sm font-medium">{intro}</p>
      )}
      {/* Les fonctions clés seulement : le reste est dans le tableau comparatif. */}
      <ul className={`space-y-3.5 ${intro ? "mt-5" : "mt-8 border-t border-black/[0.06] pt-8"}`}>
        {fonctions
          .filter((f) => f.cle)
          .map((f) => (
            <li key={f.titre} className="flex gap-3 text-[15px] leading-6">
              <Check className="mt-1 h-4 w-4 shrink-0 text-black/75" aria-hidden="true" />
              {f.titre}
            </li>
          ))}
      </ul>
      <a
        href="/tarifs/#comparer"
        className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-black/80 hover:text-black"
      >
        Toutes les fonctions
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

/** Ce que l'annuel fait gagner par rapport à douze mois payés au mois. */
function economieAnnuelle(f: Formule) {
  return f.mensuel * 12 - f.annuel;
}

/** La réassurance sous les cartes, au moment de choisir (reel du 2 décembre 2026). */
function ReassuranceTarifs() {
  return (
    <ul
      className={`mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-base sm:text-sm ${TEXTE_GRIS}`}
    >
      <li className="inline-flex items-center gap-1.5">
        <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
        Paiement sécurisé par Stripe
      </li>
      <li className="inline-flex items-center gap-1.5">
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        {ESSAI.jours} jours d'essai gratuit
      </li>
      <li className="inline-flex items-center gap-1.5">
        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
        Sans engagement
      </li>
      <li>
        <NoteGoogle />
      </li>
    </ul>
  );
}

/** Le titre au-dessus d'un bloc de cartes, sur /tarifs/ quand Présence s'y ajoute. */
function SurtitreColonne({ children }: { children: string }) {
  return <div className="mb-4 text-center text-sm font-medium text-brand-ink lg:text-left">{children}</div>;
}

/**
 * Présence, l'offre de l'agence où Sitaly fait le site à la place du client
 * (2 décembre 2026). Les montants et les lignes viennent de OFFRES et GRILLES
 * (src/data/offres.ts) : rien n'est recopié ici. Pas d'annuel, et pas de
 * essai gratuit : la mise en service se paie à la signature.
 */
function CartePresence() {
  const o = offre("presence");
  return (
    <div id="presence" className="flex flex-col rounded-3xl bg-paper-sunk p-8">
      <h3 className="text-lg font-semibold">{o.nom}</h3>
      <p className={`mt-2 min-h-14 ${TEXTE_GRIS}`}>{o.pour}</p>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="text-5xl font-semibold tracking-tight tabular-nums">{euros(o.mensuel ?? 0)}</span>
        <span className={TEXTE_GRIS}>/mois</span>
      </div>
      <p className={`mt-1 min-h-5 text-sm ${TEXTE_GRIS}`}>{ligneDepart(o)}</p>
      <a href={o.page} className={`${BOUTON_CLAIR} mt-5`}>
        Être rappelé
      </a>
      <p className={`mt-3 text-sm ${TEXTE_GRIS}`}>Un appel de 30 minutes, puis on s'occupe de tout.</p>
      <ul className="mt-8 space-y-4 border-t border-black/[0.06] pt-8">
        {lignesIncluses(o).map((ligne) => (
          <li key={ligne} className="flex gap-3 text-[15px] leading-6">
            <Check className="mt-1 h-4 w-4 shrink-0 text-black/75" aria-hidden="true" />
            {ligne}
          </li>
        ))}
      </ul>
      <div className="mt-8 space-y-2 border-t border-black/[0.06] pt-6 text-sm">
        <a href="/realisations/" className="flex items-center gap-1.5 font-semibold text-black/80 hover:text-black">
          Les sites que nous avons faits
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a href="/offres/presence-pro/" className="flex items-center gap-1.5 font-semibold text-black/80 hover:text-black">
          Plus de pages et de suivi : Présence Pro
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/**
 * La carte de prix en version courte (essai du 25/11/2026, case 9 du panneau
 * d'effets) : la formule recommandée en sombre pour ressortir d'un coup
 * d'œil, les fonctions en titres seuls. Les phrases de chaque fonction
 * restent sur /tarifs/, un lien sous les cartes y mène.
 */
function CartePrixCompacte({
  formule,
  annuel,
  blackFriday,
  prixAnime = false,
}: {
  formule: Formule;
  annuel: boolean;
  blackFriday: boolean;
  prixAnime?: boolean;
}) {
  const { nom, mensuel, pour, intro, fonctions, bouton, badge } = formule;
  const prix = annuel ? formule.annuel : mensuel;
  const sombre = Boolean(badge);
  // Téléphone (15/12/2026) : cinq fonctions, les autres au toucher.
  const [deplie, setDeplie] = useState(false);
  const tout = deplie || fonctions.length <= 6;
  const gris = sombre ? "text-white/60" : TEXTE_GRIS;
  return (
    <div
      className={`flex flex-col rounded-3xl p-6 sm:p-10 ${sombre ? "bg-ink lueur-ink text-white" : "bg-white ring-1 ring-black/[0.08]"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">{nom}</h3>
        {badge && (
          <span className="rounded-full bg-violet px-3 py-1 text-xs font-medium text-white">
            {badge}
          </span>
        )}
      </div>
      <p className={`mt-2 min-h-12 text-[15px] leading-6 ${gris}`}>{pour}</p>
      <div className="mt-8 flex items-baseline gap-1">
        <span className="text-6xl font-semibold tracking-tight tabular-nums">
          {prixAnime ? <PrixQuiGlisse valeur={prix} /> : euros(prix)}
        </span>
        <span className={gris}>{annuel ? "/an" : "/mois"}</span>
      </div>
      <p className={`mt-1 min-h-5 text-sm ${gris}`}>
        {annuel
          ? `soit ${euros(Math.round((formule.annuel / 12) * 100) / 100)} par mois, au lieu de ${euros(mensuel)}`
          : `après ${ESSAI.jours} jours d'essai gratuit`}
      </p>
      {annuel && blackFriday && (
        <p
          className={`mt-3 rounded-xl px-3 py-2 text-sm font-medium ${sombre ? "bg-white/10" : "bg-paper-deep"}`}
        >
          Black Friday : 1 an à {euros(formule.blackFriday.an)} au lieu de{" "}
          <s>{euros(formule.blackFriday.barre)}</s>, jusqu'au 30 novembre
        </p>
      )}
      <a href={lienCreation()} className={`${sombre ? BOUTON_NOIR : BOUTON_CLAIR} mt-8 w-full`}>
        {bouton}
      </a>
      <LigneGarantie clair={sombre} />
      <p
        className={`mt-8 border-t pt-7 text-sm font-medium ${sombre ? "border-white/10 text-white/80" : "border-black/[0.06] text-black/80"}`}
      >
        {intro ?? "Tout compris :"}
      </p>
      <ul className="mt-4 space-y-3">
        {fonctions.map((f, k) => (
          <li
            key={f.titre}
            className={`flex items-start gap-2.5 text-[15px] leading-6 ${!tout && k >= 5 ? "max-sm:hidden" : ""}`}
          >
            {f.bientot ? (
              <Clock
                className={`mt-1 h-4 w-4 shrink-0 ${sombre ? "text-white/35" : "text-black/35"}`}
                aria-hidden="true"
              />
            ) : (
              <Check
                className={`mt-1 h-4 w-4 shrink-0 ${sombre ? "text-white/70" : "text-black/70"}`}
                aria-hidden="true"
              />
            )}
            <span className={f.bientot ? (sombre ? "text-white/50" : "text-black/60") : ""}>
              {f.titre}
              {f.bientot && (
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-medium ${sombre ? "bg-white/10 text-white/60" : "bg-paper-deep text-black/60"}`}
                >
                  Bientôt
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
      {!tout && (
        <button
          type="button"
          onClick={() => setDeplie(true)}
          className={`mt-3 flex min-h-11 items-center text-left text-[15px] font-semibold sm:hidden ${sombre ? "text-white" : "text-violet"}`}
        >
          Voir les {fonctions.length - 5} autres fonctions
        </button>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   De l'aperçu à la mise en ligne (22 novembre 2026)
   --------------------------------------------------------------------------- */

/** Ce que l'aperçu gratuit donne, avant tout paiement. */
const DANS_L_APERCU = [
  "Votre site entier, écrit par l'IA en une minute",
  "Vu avant de créer un compte, sans carte",
  "Votre compte créé gratuitement, pour retoucher le site dans l'éditeur",
];

/**
 * Ce que la mise en ligne avec Essentiel apporte le jour même. Chaque ligne se
 * vérifie dans sitaly-saas.
 */
const OUVERT_PAR_ESSENTIEL: { titre: string; texte: string }[] = [
  {
    titre: "Votre site en ligne",
    texte: "Publié en un clic, avec le cadenas HTTPS, sur téléphone et ordinateur.",
  },
  { ...DOMAINE_OFFERT },
  {
    titre: "Une mention Sitaly discrète, que vous retirez",
    texte: "« Site réalisé avec Sitaly » en petit au pied du site, et un clic la retire.",
  },
  {
    titre: "Devis et factures illimités, impayés relancés",
    texte: "Vos retards de paiement relancés par e-mail à J+1, J+8 et J+15.",
  },
  {
    titre: "Rendez-vous et avis Google",
    texte:
      "Vos clients réservent un créneau depuis votre site ; vos avis Google arrivent avec leur réponse prête.",
  },
];

/**
 * Le passage de l'aperçu gratuit à la mise en ligne, sur l'accueil. Avant le
 * 22 novembre 2026, ce bloc opposait la formule gratuite Découverte à
 * Essentiel ; la publication gratuite a disparu, l'aperçu reste.
 */
export function PassageEssentiel() {
  return (
    <div className="rail-mobile rail-deux grid gap-5 lg:grid-cols-2">
      <div className={`${CARTE} flex flex-col p-8 sm:p-10`}>
        <div className="flex items-baseline gap-2">
          <h3 className="text-lg font-semibold">L'aperçu</h3>
          <span className={`text-sm ${TEXTE_GRIS}`}>gratuit, sans compte ni carte</span>
        </div>
        <p className="mt-4 text-[17px] leading-7">{PHRASE_APERCU}</p>
        <ul className="mt-8 space-y-4">
          {DANS_L_APERCU.map((t) => (
            <li key={t} className="flex gap-3">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-black/75" aria-hidden="true" />
              <span className="text-[15px] leading-6">{t}</span>
            </li>
          ))}
        </ul>
        <a href={lienCreation()} className={`${BOUTON_CLAIR} mt-auto self-start`}>
          Voir mon site
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div className="flex flex-col rounded-3xl bg-ink lueur-ink p-8 text-white sm:p-10">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <h3 className="text-lg font-semibold">{IA.essentiel.nom}</h3>
          <span className="text-sm text-white/60">{PHRASE_ESSAI}, sans engagement</span>
        </div>
        <p className="mt-4 text-[17px] leading-7 text-white/80">
          Vous publiez quand votre site vous plaît. Ce qui change le jour même :
        </p>
        <ul className="mt-8 space-y-5">
          {OUVERT_PAR_ESSENTIEL.map((f) => (
            <li key={f.titre} className="flex gap-3">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
              <div>
                <div className="text-[15px] font-semibold">{f.titre}</div>
                <p className="mt-1 text-base leading-6 text-white/60 sm:text-sm">{f.texte}</p>
              </div>
            </li>
          ))}
        </ul>
        <a
          href={lienCreation()}
          className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-violet px-5 py-3 text-sm font-semibold text-white transition hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)]"
        >
          Créer mon site
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <LigneGarantie clair />
        <p className="mt-1 text-center text-sm text-white/55">
          {MENTION_TVA}. Le détail formule par formule est sur la page Tarifs.
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Le tableau comparatif des formules (30 octobre 2026), comme « Compare plans »
   chez durable.com : sous les cartes de prix, ligne par ligne. Il reprend les
   mêmes chiffres (CREATEUR_IA) ; une valeur « bientot » s'affiche grisée.
   Deux colonnes depuis le 22 novembre 2026 : Essentiel et Pro.
   --------------------------------------------------------------------------- */

type Valeur = boolean | string | { bientot: string };

interface LigneComparee {
  libelle: string;
  aide?: string;
  valeurs: [Valeur, Valeur];
}

const GROUPES_COMPARES: { titre: string; lignes: LigneComparee[] }[] = [
  {
    titre: "Votre site",
    lignes: [
      { libelle: "Site complet écrit par l'IA", valeurs: [true, true] },
      {
        libelle: "Modèle d'IA pour la rédaction",
        valeurs: ["Avancé", "Le plus avancé"],
      },
      {
        libelle: "Pages de votre site",
        aide: "Une page par prestation : autant de portes d'entrée depuis Google.",
        valeurs: ["4", "8"],
      },
      { libelle: "Dix-neuf thèmes, changement en un clic", valeurs: [true, true] },
      { libelle: "Retouches à la main dans l'éditeur", valeurs: [true, true] },
      { libelle: "Formulaire de contact", valeurs: [true, true] },
    ],
  },
  {
    titre: "Intelligence artificielle",
    lignes: [
      {
        libelle: "Crédits IA",
        aide: "Une retouche coûte 1 ou 2 crédits, une photo 5.",
        valeurs: [
          `${IA.essentiel.credits.toLocaleString("fr-FR")} par mois`,
          `${IA.pro.credits.toLocaleString("fr-FR")} par mois`,
        ],
      },
      { libelle: "Retouches en une phrase", valeurs: [true, true] },
      { libelle: "Photos créées par l'IA", valeurs: [true, true] },
      {
        libelle: "Articles de blog écrits par l'IA",
        aide: "1 crédit les idées, 6 crédits l'article.",
        valeurs: [true, true],
      },
      { libelle: "Logo et identité de marque", valeurs: [true, true] },
      {
        libelle: "Agent IA : réponses aux demandes du site",
        aide: "1 crédit par réponse rédigée, envoyée après votre accord.",
        valeurs: [true, true],
      },
      {
        libelle: "Agent IA : avis Google",
        aide: "Fiche connectée : avis relevés chaque matin, réponse prête, publiée sur Google après votre clic. 1 crédit par réponse.",
        valeurs: [true, true],
      },
    ],
  },
  {
    titre: "En ligne",
    lignes: [
      { libelle: "Mise en ligne avec le cadenas HTTPS", valeurs: [true, true] },
      {
        libelle: "Prêt pour Google : titres, descriptions, plan du site",
        valeurs: [true, true],
      },
      {
        libelle: DOMAINE_OFFERT.titre,
        aide: "Enregistré à votre nom, renouvelé tant que l'abonnement court.",
        valeurs: [true, true],
      },
      {
        libelle: "Mention Sitaly retirable",
        aide: "Une mention discrète « Site réalisé avec Sitaly », que vous retirez d'un clic.",
        valeurs: [true, true],
      },
      { libelle: "Score de visibilité SEO et GEO, fichier llms.txt", valeurs: [true, true] },
      { libelle: "Site en deux langues", valeurs: [false, { bientot: "Bientôt" }] },
    ],
  },
  {
    titre: "Gérer votre activité",
    lignes: [
      {
        libelle: "Carnet de clients",
        aide: "Les fiches de vos clients, avec leurs devis et leurs factures.",
        valeurs: ["Illimité", "Illimité"],
      },
      { libelle: "Devis acceptés en ligne", valeurs: [true, true] },
      {
        libelle: "Devis dicté à la voix",
        aide: "2 crédits le devis, relu par vous avant l'envoi.",
        valeurs: [true, true],
      },
      { libelle: "Factures conformes", valeurs: ["Illimitées", "Illimitées"] },
      {
        libelle: "Paiement des factures par carte",
        aide: "Sans commission Sitaly : seuls les frais Stripe s'appliquent.",
        valeurs: [true, true],
      },
      { libelle: "Relances automatiques des impayés", valeurs: [true, true] },
      {
        libelle: "Devis à relancer",
        aide: "Chaque jour, les devis restés sans réponse depuis 3 jours, avec le SMS de relance écrit par l'IA.",
        valeurs: [false, true],
      },
      { libelle: "Prise de rendez-vous en ligne", valeurs: [true, true] },
      {
        libelle: "Demandes d'avis à vos clients",
        aide: "Par e-mail, SMS ou QR code, ou envoyées seules après une facture payée ou un rendez-vous.",
        valeurs: [true, true],
      },
      { libelle: "Vos avis Google sur votre site", valeurs: [true, true] },
    ],
  },
  {
    titre: "Accompagnement",
    lignes: [
      { libelle: "Assistance par e-mail, en français", valeurs: [true, true] },
      { libelle: "Mise en place avec un expert", valeurs: [false, true] },
    ],
  },
];

const NOMS_COMPARES = [IA.essentiel.nom, IA.pro.nom] as const;
const PRIX_COMPARES = [
  `${euros(IA.essentiel.mensuel)}/mois après ${ESSAI.jours} jours d'essai gratuit`,
  `${euros(IA.pro.mensuel)}/mois après ${ESSAI.jours} jours d'essai gratuit`,
] as const;

function CelluleValeur({ v }: { v: Valeur }) {
  if (v === true) return <Check className="mx-auto h-5 w-5 text-black/80" aria-label="Compris" />;
  if (v === false)
    return (
      <span className="text-black/25" aria-label="Non compris">
        —
      </span>
    );
  if (typeof v === "string") return <span className="text-[15px] font-medium">{v}</span>;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-paper-deep px-2.5 py-0.5 text-xs font-medium text-black/60">
      <Clock className="h-3 w-3" aria-hidden="true" />
      {v.bientot}
    </span>
  );
}

/** Les deux formules ligne par ligne : un tableau sur ordinateur, une formule à la fois sur téléphone. */
/**
 * `vedette` : la colonne mise en avant (0 Essentiel, 1 Pro). `lien` et `surChoix` :
 * /offre/ envoie la formule choisie jusqu'au paiement ; ailleurs, rien ne change.
 */
export function TableauFormules({
  vedette = 0,
  lien = () => lienCreation(),
  surChoix,
}: {
  vedette?: 0 | 1;
  lien?: (formule: "essentiel" | "pro") => string;
  surChoix?: (formule: "essentiel" | "pro") => void;
} = {}) {
  const [choix, setChoix] = useState<number>(vedette);
  const id = (k: number) => (k === 0 ? "essentiel" : "pro") as "essentiel" | "pro";
  return (
    <div>
      {/* Ordinateur */}
      <div className="hidden md:block">
        <table className="w-full table-fixed text-left">
          <caption className="sr-only">Comparatif des formules Sitaly</caption>
          <thead>
            <tr className="align-bottom">
              <th scope="col" className="w-[40%] pb-6" />
              {NOMS_COMPARES.map((nom, k) => (
                <th key={nom} scope="col" className="px-3 pb-6 text-center font-normal">
                  <div
                    className={`rounded-3xl p-5 ${k === vedette ? "bg-ink lueur-ink text-white" : "bg-paper-sunk"}`}
                  >
                    <div className="text-lg font-semibold">{nom}</div>
                    <div className={`mt-1 text-sm ${k === vedette ? "text-white/60" : TEXTE_GRIS}`}>
                      {PRIX_COMPARES[k]}
                    </div>
                    <a
                      href={lien(id(k))}
                      onClick={() => surChoix?.(id(k))}
                      className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-violet px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[color-mix(in_oklab,var(--violet)_85%,black)]"
                    >
                      Essayez {ESSAI.jours} jours
                    </a>
                    <LigneGarantie clair={k === vedette} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          {GROUPES_COMPARES.map((g) => (
            <tbody key={g.titre}>
              <tr>
                <th
                  colSpan={3}
                  scope="colgroup"
                  className="pt-8 pb-3 text-sm font-semibold text-black/60"
                >
                  {g.titre}
                </th>
              </tr>
              {g.lignes.map((l) => (
                <tr key={l.libelle} className="border-t border-black/[0.06]">
                  <th scope="row" className="py-4 pr-6 align-top font-normal">
                    <div className="text-[15px] font-medium">{l.libelle}</div>
                    {l.aide && <div className={`mt-0.5 text-sm ${TEXTE_GRIS}`}>{l.aide}</div>}
                  </th>
                  {l.valeurs.map((v, k) => (
                    <td
                      key={k}
                      className={`px-3 py-4 text-center align-top ${k === vedette ? "bg-paper-sunk" : ""}`}
                    >
                      <CelluleValeur v={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>

      {/* Téléphone : une formule à la fois */}
      <div className="md:hidden">
        <div
          role="tablist"
          aria-label="Formule à comparer"
          className="sticky top-[calc(var(--entete-hauteur)+0.5rem)] z-10 grid grid-cols-2 rounded-full bg-paper-deep p-1 text-sm font-medium backdrop-blur"
        >
          {NOMS_COMPARES.map((nom, k) => (
            <button
              key={nom}
              type="button"
              role="tab"
              aria-selected={choix === k}
              onClick={() => setChoix(k)}
              className={`min-h-11 rounded-full transition sm:min-h-10 ${choix === k ? "bg-white shadow-sm" : "text-black/60"}`}
            >
              {nom}
            </button>
          ))}
        </div>
        <p className={`mt-4 text-center text-sm ${TEXTE_GRIS}`}>{PRIX_COMPARES[choix]}</p>
        {GROUPES_COMPARES.map((g) => (
          <div key={g.titre} className="mt-6">
            <div className="text-sm font-semibold text-black/60">{g.titre}</div>
            <ul className="mt-2">
              {g.lignes.map((l) => (
                <li
                  key={l.libelle}
                  className="flex items-start justify-between gap-4 border-t border-black/[0.06] py-3.5"
                >
                  <div>
                    <div className="text-[15px] font-medium">{l.libelle}</div>
                    {l.aide && <div className={`mt-0.5 text-sm ${TEXTE_GRIS}`}>{l.aide}</div>}
                  </div>
                  <div className="shrink-0 text-right">
                    <CelluleValeur v={l.valeurs[choix]} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <a
          href={lien(id(choix))}
          onClick={() => surChoix?.(id(choix))}
          className={`${BOUTON_NOIR} mt-6 w-full`}
        >
          Essayez {NOMS_COMPARES[choix]} {ESSAI.jours} jours
        </a>
        <LigneGarantie />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Les questions fréquentes
   --------------------------------------------------------------------------- */

// Les questions fréquentes vivent dans src/data/faq-produit.ts depuis le
// 16 novembre 2026 : le chat du site les lit par un script Node, qui ne peut
// pas importer ce fichier. Réexportées ici, où l'accueil et /tarifs/ les prennent.
export { FAQ_PRODUIT };

/** Sur téléphone, les premières questions suffisent : les autres au toucher (15/12/2026). */
const QUESTIONS_MOBILE = 5;

export function Faq() {
  const [toutes, setToutes] = useState(false);
  return (
    <div className="space-y-3">
      {FAQ_PRODUIT.map((f, k) => (
        <details
          key={f.q}
          className={`group rounded-2xl bg-paper-sunk ${!toutes && k >= QUESTIONS_MOBILE ? "max-sm:hidden" : ""}`}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left font-medium marker:content-none">
            {f.q}
            <span
              aria-hidden="true"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white transition-transform group-open:rotate-45"
            >
              <svg
                viewBox="0 0 12 12"
                className="h-3 w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M6 1.5v9M1.5 6h9" />
              </svg>
            </span>
          </summary>
          <p className={`px-6 pb-6 leading-7 ${TEXTE_GRIS}`}>{f.a}</p>
        </details>
      ))}
      {!toutes && FAQ_PRODUIT.length > QUESTIONS_MOBILE && (
        <button
          type="button"
          onClick={() => setToutes(true)}
          className="flex min-h-12 w-full items-center justify-center text-[15px] font-semibold text-violet sm:hidden"
        >
          Voir les {FAQ_PRODUIT.length - QUESTIONS_MOBILE} autres questions
        </button>
      )}
      <p className={`pt-5 text-sm ${TEXTE_GRIS}`}>
        Une autre question ?{" "}
        <a href={`tel:${SITALY_PHONE}`} className="font-medium text-black/85 underline">
          {SITALY_PHONE_DISPLAY}
        </a>
      </p>
    </div>
  );
}

/**
 * Le prix qui défile d'une valeur à l'autre au passage Mensuel/Annuel
 * (25/11/2026, inspiré de Vengeance UI « Animated Number »). Le texte lu par
 * les lecteurs d'écran est la valeur finale, sans les étapes intermédiaires.
 */
function PrixQuiGlisse({ valeur }: { valeur: number }) {
  const [affiche, setAffiche] = useState(valeur);
  const depuis = useRef(valeur);
  useEffect(() => {
    const de = depuis.current;
    depuis.current = valeur;
    if (de === valeur || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAffiche(valeur);
      return;
    }
    const debut = performance.now();
    let id = 0;
    const pas = (t: number) => {
      const p = Math.min((t - debut) / 600, 1);
      const doux = 1 - Math.pow(1 - p, 3);
      // Arrondi pendant le défilement, valeur exacte à l'arrivée (un prix peut avoir des centimes).
      setAffiche(p < 1 ? Math.round(de + (valeur - de) * doux) : valeur);
      if (p < 1) id = requestAnimationFrame(pas);
    };
    id = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(id);
  }, [valeur]);
  return (
    <>
      <span aria-hidden="true">{euros(affiche)}</span>
      <span className="sr-only">{euros(valeur)}</span>
    </>
  );
}
