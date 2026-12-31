/**
 * Le mur de la page /offre/ (30 décembre 2026) : les sites réalisés par Teddy,
 * côte à côte et en diagonale, comme dans sa vidéo. Trois rangées sur téléphone,
 * cinq sur ordinateur, qui glissent en sens contraires (styles.css, .mur-rangee).
 *
 * Captures d'accueil en 16:10, numéros de téléphone floutés. Pour en ajouter
 * une : public/vitrine/mur/<nom>-320.webp et <nom>-640.webp, puis son nom ici.
 */
const RANGEES = [
  [
    "ag-plomberie",
    "home-renovation-14",
    "couvreur-essonne",
    "sacha-osteo",
    "grizzly-depannage",
    "visual-security",
    "rj-raval",
    "pataud",
  ],
  [
    "bst-vtc-91",
    "elagage-jl-91",
    "felicioni",
    "slymm",
    "wm-plomberie",
    "tout-a-fer",
    "mb-equipements",
    "mg-espaces-vert",
  ],
  [
    "yacine-menuiserie",
    "vr-couverture",
    "ks-artisan",
    "entreprise-jd",
    "bl-renov-bati",
    "aikido-bretigny",
    "romain-elagage",
  ],
];

const src = (nom: string, largeur: 320 | 640) => `/vitrine/mur/${nom}-${largeur}.webp`;

/** Les deux rangées du grand écran reprennent les premières, décalées. */
const decaler = (liste: string[], n: number) => [...liste.slice(n), ...liste.slice(0, n)];
const TOUTES = [
  { sites: decaler(RANGEES[0], 3), grandEcran: true },
  { sites: RANGEES[1], grandEcran: false },
  { sites: RANGEES[2], grandEcran: false },
  { sites: RANGEES[0], grandEcran: false },
  { sites: decaler(RANGEES[1], 4), grandEcran: true },
];

/** `surPage` : fond de la page au lieu du fond clair, pour /carte. */
export function MurDeSites({ surPage = false }: { surPage?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden ${surPage ? "bg-background" : "bg-[#e9e8ec]"}`}
    >
      {/* Plus large que l'écran, et ancré à gauche : la rangée le couvre à tout moment. */}
      <div className="absolute inset-x-[-15%] inset-y-0 flex -rotate-9 flex-col justify-center">
        {TOUTES.map(({ sites, grandEcran }, r) => (
          <div
            key={r}
            className={`mur-rangee w-max ${r % 2 ? "mur-rangee-inverse" : ""} ${grandEcran ? "hidden lg:flex" : "flex"}`}
          >
            {/* Deux fois la rangée : à mi-course, la boucle repart sans saut. */}
            {[...sites, ...sites].map((nom, i) => (
              <img
                key={i}
                src={src(nom, 320)}
                srcSet={`${src(nom, 320)} 320w, ${src(nom, 640)} 640w`}
                sizes="(min-width: 1024px) 330px, 128px"
                width={320}
                height={200}
                alt=""
                decoding="async"
                draggable={false}
                className="mr-2 mb-2 h-20 w-32 max-w-none shrink-0 rounded-[7px] object-cover shadow-[0_8px_20px_rgb(30_20_50/0.2)] lg:mr-5 lg:mb-5 lg:h-[206px] lg:w-[330px] lg:rounded-2xl"
              />
            ))}
          </div>
        ))}
      </div>
      {surPage ? (
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-background" />
      ) : (
        /* Le fond clair du logo. */
        <div className="absolute top-0 left-0 h-28 w-64 bg-[radial-gradient(ellipse_at_top_left,rgb(255_255_255/0.98)_48%,transparent_72%)] lg:h-64 lg:w-[34rem]" />
      )}
    </div>
  );
}
