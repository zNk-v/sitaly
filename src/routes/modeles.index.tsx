import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SiteChrome } from "@/components/SiteChrome";
import { BoiteApp, Confiance, TEXTE_GRIS, lienCreation } from "@/components/produit/Produit";
import { photo } from "@/components/produit/Vitrine";
import { CartePilier } from "@/components/pilier/Pilier";
import { PILIER_SITE } from "@/data/piliers";
import { captureExemple, EXEMPLES, getExemple, lienExemple } from "@/data/exemples";
import { METIERS_MODELES } from "@/lib/modeles-metiers";
import { deMetier, MODELES } from "@/data/modeles";
import { BASE_URL } from "@/lib/config";
import { imagePartage } from "@/lib/partage";

/**
 * La liste des modèles de sites (31 octobre 2026), comme la page « Templates »
 * de durable.com : une carte par métier, qui mène à la page du modèle.
 *
 * Depuis le 28 décembre 2026, neuf métiers montrent un vrai site, à ouvrir en
 * entier (src/data/exemples.ts). Les autres gardent leur photo, sans maquette.
 */

const URL = `${BASE_URL}/modeles/`;
const TITRE = "Modèles de sites internet par métier | Sitaly";
const DESCRIPTION =
  "Plombier, électricien, coiffure, esthéticienne, restaurant, VTC… 24 modèles de sites : l'IA de Sitaly adapte le vôtre à votre activité en une minute.";

/**
 * Trois métiers sans modèle dans cette grille, mais avec leur propre page
 * (19 novembre 2026, SITA-81) : serrurier, chauffagiste et carreleur sont
 * servis par `/site-internet-<métier>/`, indexées depuis le 17 novembre. Ces
 * liens restent hors de l'`ItemList` ci-dessus, qui décrit les pages
 * `/modeles/<id>/` et rien d'autre.
 */
const AUTRES_METIERS = [
  { nom: "Serrurier", to: "/site-internet-serrurier/" },
  { nom: "Chauffagiste", to: "/site-internet-chauffagiste/" },
  { nom: "Carreleur", to: "/site-internet-carreleur/" },
] as const;

const nomDe = (id: string) => MODELES.find((m) => m.id === id)?.nom ?? id;

export const Route = createFileRoute("/modeles/")({
  head: () => ({
    meta: [
      { title: TITRE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      // Photos métier en 1536 × 864.
      ...imagePartage(`${BASE_URL}${photo("coiffeuse")}`, 1536, 864, "Modèles de sites Sitaly"),
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${URL}#page`,
          url: URL,
          name: TITRE,
          description: DESCRIPTION,
          inLanguage: "fr-FR",
          isPartOf: { "@id": `${BASE_URL}/#website` },
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Modèles", item: URL },
            ],
          },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: METIERS_MODELES.map((m, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `Site internet pour ${nomDe(m.id)}`,
              url: `${BASE_URL}/modeles/${m.id}/`,
            })),
          },
        }),
      },
    ],
  }),
  component: Modeles,
});

function Modeles() {
  return (
    <div className="page-halo min-h-screen bg-white text-ink">
      <SiteChrome>
        <section className="px-4 pt-16 pb-12 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-sm font-medium text-brand-ink">Modèles</div>
            <h1 className="titre-produit mt-3 text-[2.5rem] sm:text-6xl lg:text-7xl">
              Un modèle pour chaque métier
            </h1>
            <p className={`mt-6 max-w-2xl text-lg leading-7 ${TEXTE_GRIS}`}>
              Ouvrez un site d'exemple et parcourez-le en entier. S'il vous plaît, l'IA crée le
              vôtre avec votre métier, votre ville et vos textes.
            </p>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6">
          <ul className="mx-auto grid max-w-6xl gap-x-6 gap-y-12 md:grid-cols-2">
            {EXEMPLES.map((e, i) => (
              <li key={e.id} className={i ? "" : "md:col-span-2"}>
                <a
                  href={lienExemple(e.id)}
                  className="group block overflow-hidden rounded-3xl bg-paper-sunk ring-1 ring-black/10"
                >
                  <img
                    src={captureExemple(e.id, 768)}
                    srcSet={`${captureExemple(e.id, 384)} 384w, ${captureExemple(e.id, 768)} 768w, ${captureExemple(e.id)} 1280w`}
                    sizes={
                      i
                        ? "(min-width: 1152px) 564px, (min-width: 768px) 50vw, 100vw"
                        : "(min-width: 1152px) 1152px, 100vw"
                    }
                    alt={`Site d'exemple ${deMetier(nomDe(e.id))} : ${e.entreprise}, à ${e.ville}`}
                    loading={i < 2 ? "eager" : "lazy"}
                    width={1280}
                    height={960}
                    className={`aspect-[4/3] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02] ${i ? "" : "md:aspect-[16/9]"}`}
                  />
                </a>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                  <div>
                    <h2 className="text-lg font-semibold first-letter:uppercase">{nomDe(e.id)}</h2>
                    <div className={`text-sm ${TEXTE_GRIS}`}>
                      {e.entreprise}, {e.ville}
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <Link
                      to="/modeles/$id/"
                      params={{ id: e.id }}
                      className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
                    >
                      Le modèle
                    </Link>
                    <a
                      href={lienExemple(e.id)}
                      aria-label={`Ouvrir le site ${e.entreprise}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-ink px-5 text-sm font-semibold text-white transition hover:bg-ink-deep"
                    >
                      Ouvrir le site <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className={`mx-auto mt-10 max-w-6xl text-sm ${TEXTE_GRIS}`}>
            Sites créés avec Sitaly pour des entreprises fictives. Leurs formulaires n'envoient
            rien.
          </p>
        </section>

        <section className="px-4 pb-24 sm:px-6">
          <h2 className="titre-produit mx-auto mb-10 max-w-6xl text-[2.15rem] sm:text-5xl">
            Les autres métiers
          </h2>
          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {METIERS_MODELES.filter((m) => !getExemple(m.id)).map((m) => (
              <Link
                key={m.id}
                to="/modeles/$id/"
                params={{ id: m.id }}
                className="group overflow-hidden rounded-3xl bg-paper-sunk transition hover:bg-paper-deep"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={photo(m.id, 768)}
                    srcSet={`${photo(m.id, 384)} 384w, ${photo(m.id, 768)} 768w`}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    alt={`Photo d'illustration pour un site ${deMetier(nomDe(m.id))}`}
                    loading="lazy"
                    width={768}
                    height={432}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <div className="text-lg font-semibold first-letter:uppercase">{nomDe(m.id)}</div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white transition group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
            <a
              href={lienCreation()}
              className="flex flex-col gap-6 rounded-3xl bg-ink lueur-ink p-7 text-white transition hover:bg-ink-deep sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between lg:p-10"
            >
              <div className="flex items-start gap-5">
                <Sparkles className="mt-1 h-6 w-6 shrink-0 text-violet-on-ink" />
                <div>
                  <div className="titre-produit text-3xl text-white">
                    Votre métier n'est pas là ?
                  </div>
                  <p className="mt-2 max-w-xl text-white/60">
                    Décrivez votre activité en une phrase : l'IA crée un site sur mesure, quel que
                    soit votre métier.
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black lg:self-center">
                Créer mon site <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-3xl bg-paper-sunk p-7 sm:p-9">
            <h2 className="titre-produit text-2xl sm:text-3xl">Trois autres métiers</h2>
            <p className={`mt-3 max-w-2xl ${TEXTE_GRIS}`}>
              Ces métiers n'ont pas encore de modèle dans la grille, mais ils ont leur page, avec
              leurs urgences et leurs mots-clés.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {AUTRES_METIERS.map((m) => (
                <li key={m.to}>
                  <Link
                    to={m.to}
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold transition hover:bg-ink hover:text-white"
                  >
                    Site internet {m.nom.toLowerCase()}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Le guide pilier (16 novembre 2026) : les modèles mènent au guide, le
            guide ramène aux modèles. */}
        <section className="px-4 pb-16 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <CartePilier pilier={PILIER_SITE} />
          </div>
        </section>

        <section className="px-4 pt-8 pb-28 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="titre-produit text-[2.15rem] sm:text-5xl lg:text-6xl">
              Ou décrivez-nous votre activité
            </h2>
            <p className={`mt-5 max-w-xl text-lg ${TEXTE_GRIS}`}>
              Une phrase suffit. L'aperçu est gratuit.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-3xl">
            <BoiteApp idees={false} />
          </div>
          <div className="mx-auto max-w-3xl">
            <Confiance />
          </div>
        </section>
      </SiteChrome>
    </div>
  );
}
