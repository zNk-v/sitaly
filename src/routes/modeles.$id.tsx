import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { Apparition } from "@/components/Apparition";
import { SiteChrome } from "@/components/SiteChrome";
import { ArticlesALire } from "@/components/ArticlesALire";
import {
  BOUTON_NOIR,
  CARTE,
  Confiance,
  TEXTE_GRIS,
  TitreSection,
  lienCreation,
} from "@/components/produit/Produit";
import { MiniSite, photo } from "@/components/produit/Vitrine";
import { CartePilier } from "@/components/pilier/Pilier";
import { PILIER_SITE } from "@/data/piliers";
import { captureApp, deMetier, getModele, MODELES } from "@/data/modeles";
import { captureExemple, getExemple, lienExemple } from "@/data/exemples";
import { getProduit } from "@/data/produits";
import { METIERS_MODELES, phraseSansVille } from "@/lib/modeles-metiers";
import { BASE_URL, euros } from "@/lib/config";
import { imagePartage } from "@/lib/partage";
import { APP_REF, CREATEUR_IA as IA, ESSAI } from "@/data/offres";

/**
 * Les métiers qui ont leur page /site-internet-<métier>/ (revenues dans
 * l'index le 22 novembre 2026). Leur modèle lie cette page et vise le mot-clé
 * « modèle de site internet », pour ne pas lui disputer « création site internet ».
 */
const PAGE_METIER: Record<string, string> = {
  plombier: "/site-internet-plombier/",
  electricien: "/site-internet-electricien/",
  couvreur: "/site-internet-couvreur/",
  menuisier: "/site-internet-menuisier/",
  macon: "/site-internet-macon/",
  peintre: "/site-internet-peintre/",
  paysagiste: "/site-internet-paysagiste/",
};

/**
 * La page d'un modèle (31 octobre 2026, étoffée le 9 novembre) : le site que
 * l'IA prépare pour un métier. Elle vise la recherche « site internet » suivie
 * du métier, et porte ce qui est propre à ce métier : ce que son client veut
 * savoir, les sections du site, trois conseils, les outils utiles et ses
 * questions. Le bouton ouvre l'application avec le métier déjà écrit.
 */

/**
 * Le bouton qui suit le visiteur sur téléphone (16 novembre 2026). Mesure à
 * 390 px : la page fait 10 943 px, et entre le bouton du héros (y = 413) et le
 * suivant (y = 8 741) il n'y avait rien à toucher pendant dix écrans. Sur
 * ordinateur le bouton de l'en-tête reste visible, donc la barre s'arrête à
 * `md`. Elle garde le lien du héros : la phrase du métier survit au défilement.
 */
function BarreModele({ lien, bouton }: { lien: string; bouton: string }) {
  const [montre, setMontre] = useState(false);
  useEffect(() => {
    const maj = () => setMontre(window.scrollY > 600);
    maj();
    window.addEventListener("scroll", maj, { passive: true });
    return () => window.removeEventListener("scroll", maj);
  }, []);
  return (
    <div
      className={`fixed inset-x-0 z-40 px-3 transition-all duration-300 md:hidden ${montre ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      style={{ bottom: "calc(var(--bandeau-cookies, 0px) + 0.75rem)" }}
      aria-hidden={!montre}
    >
      <a
        href={lien}
        tabIndex={montre ? 0 : -1}
        className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-violet px-5 text-[15px] font-medium text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)] backdrop-blur"
      >
        {bouton}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

/**
 * Une capture de l'application, dans un cadre de téléphone (SITA-88). Les
 * fichiers sortent en 390 × 844 et 780 × 1688 : c'est l'écran réel d'un site
 * généré, pas une maquette.
 */
function CaptureApp({ image, alt }: { image: string; alt: string }) {
  return (
    <img
      src={captureApp(image, 780)}
      srcSet={`${captureApp(image, 390)} 390w, ${captureApp(image, 780)} 780w`}
      sizes="(min-width: 768px) 300px, 70vw"
      alt={alt}
      loading="lazy"
      width={390}
      height={844}
      className="w-[70%] max-w-[300px] rounded-[2rem] border border-black/[0.08] bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)] md:w-full"
    />
  );
}

/**
 * L'aperçu gratuit et les deux formules de l'application, en court (SITA-88,
 * revu le 22 novembre 2026) : les montants viennent de CREATEUR_IA et de
 * ESSAI, jamais recopiés. Le détail reste sur /tarifs/.
 */
const FORMULES_RESTAURANT = [
  {
    nom: "Aperçu",
    prix: "Gratuit",
    texte: "Voyez votre site entier, carte et menu du jour compris, sans compte ni carte.",
  },
  {
    nom: IA.essentiel.nom,
    prix: `${euros(IA.essentiel.mensuel)}/mois`,
    texte: `Après ${ESSAI.jours} jours d'essai gratuit. Votre site en ligne, réservation de table, devis et factures.`,
  },
  {
    nom: IA.pro.nom,
    prix: `${euros(IA.pro.mensuel)}/mois`,
    texte: "Tout l'Essentiel, pour les établissements avec plus de demandes à gérer.",
  },
];

const ETAPES = [
  {
    titre: "Décrivez votre activité",
    texte: "Une phrase suffit : votre métier, votre ville, ce que vous proposez.",
  },
  {
    titre: "L'IA crée votre site",
    texte:
      "Textes, mise en page, couleurs et photo d'accueil, en une minute environ. Vous voyez le résultat avant de créer un compte.",
  },
  {
    titre: "Retouchez et publiez",
    texte: "Vous écrivez ce que vous voulez changer, puis vous publiez d'un clic.",
  },
];

export const Route = createFileRoute("/modeles/$id")({
  loader: ({ params }) => {
    const modele = getModele(params.id);
    const metier = METIERS_MODELES.find((m) => m.id === params.id);
    if (!modele || !metier) throw notFound();
    return { modele, metier };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { modele, metier } = loaderData;
    const url = `${BASE_URL}/modeles/${modele.id}/`;
    // Google coupe un titre au-delà de 60 signes et une description au-delà de 160 : la version longue d'abord, si elle tient.
    // Mots-clés du 22 novembre 2026 (étude OpenSEO, Google France) : le métier
    // qui a sa page /site-internet-<métier>/ lui laisse « création site
    // internet <métier> » et prend « modèle » ; les autres visent la création.
    const titre =
      modele.renfort?.titre ??
      (PAGE_METIER[modele.id]
        ? [
            `Modèle de site internet ${modele.nom}, créé par l'IA | Sitaly`,
            `Modèle de site internet ${modele.nom} | Sitaly`,
          ]
        : [
            `Création site internet ${modele.nom} : en 1 minute avec l'IA`,
            `Création site internet ${modele.nom} avec l'IA | Sitaly`,
            `Création site internet ${modele.nom} | Sitaly`,
          ]
      ).find((t) => t.length <= 60) ??
      `Site internet ${modele.nom} | Sitaly`;
    // La fin de la description varie d'un modèle à l'autre (audit SEO du
    // 14 novembre 2026 : 20 descriptions sur 22 finissaient par la même phrase).
    const rang = MODELES.findIndex((m) => m.id === modele.id);
    const fins = [
      "Créé par l'IA en une minute, aperçu gratuit.",
      "Écrit par l'IA, vu en entier avant de payer.",
      "Aperçu sans compte ni carte, en une minute.",
    ];
    const description =
      modele.renfort?.description ??
      [fins[rang % fins.length], ...fins, "Créé par l'IA."]
        .map((fin) => `${modele.intro} ${fin}`)
        .find((d) => d.length <= 160) ??
      modele.intro;
    const nomAffiche = modele.nom.charAt(0).toUpperCase() + modele.nom.slice(1);
    return {
      meta: [
        { title: titre },
        { name: "description", content: description },
        { property: "og:title", content: titre },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        // Photos métier en 1536 × 864.
        ...imagePartage(
          `${BASE_URL}${photo(metier.id)}`,
          1536,
          864,
          `Modèle de site ${nomAffiche}`,
        ),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Modèles", item: `${BASE_URL}/modeles/` },
              { "@type": "ListItem", position: 3, name: nomAffiche, item: url },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: titre,
            description,
            inLanguage: "fr-FR",
            isPartOf: { "@id": `${BASE_URL}/#website` },
            about: APP_REF,
            primaryImageOfPage: `${BASE_URL}${photo(metier.id)}`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: modele.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PageModele,
});

function PageModele() {
  const { modele, metier } = Route.useLoaderData();
  const nomDe = (id: string) => MODELES.find((x) => x.id === id)?.nom ?? id;
  const familleDe = (id: string) => MODELES.find((x) => x.id === id)?.famille;
  // Les modèles voisins d'abord : la page d'un maçon propose ceux du bâtiment.
  const candidats = METIERS_MODELES.filter((m) => m.id !== metier.id);
  const autres = [
    ...candidats.filter((m) => familleDe(m.id) === modele.famille),
    ...candidats.filter((m) => familleDe(m.id) !== modele.famille),
  ].slice(0, 6);
  const outils = modele.outils.flatMap((id) => {
    const produit = getProduit(id);
    return produit ? [produit] : [];
  });
  // Sans phrase d'exemple (artisan, auto-entrepreneur), le visiteur écrit la sienne dans l'application.
  const lien = metier.phrase ? lienCreation(phraseSansVille(metier.phrase)) : lienCreation();
  const renfort = modele.renfort;
  const exemple = getExemple(modele.id);
  const bouton = renfort?.bouton ?? (metier.phrase ? "Utiliser ce modèle" : "Créer mon site");

  return (
    <div className="page-halo min-h-screen bg-white text-ink">
      <SiteChrome>
        <section className="px-4 pt-10 pb-16 sm:px-6 sm:pt-16">
          <div className="mx-auto max-w-6xl">
            <nav
              aria-label="Fil d'Ariane"
              className={`flex items-center gap-1.5 text-sm ${TEXTE_GRIS}`}
            >
              <Link to="/modeles/" className="hover:text-black">
                Modèles
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-black first-letter:uppercase">{modele.nom}</span>
            </nav>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
              <div>
                <div className="text-sm font-medium text-brand-ink">Modèle de site</div>
                <h1 className="titre-produit mt-3 text-[2.4rem] sm:text-5xl lg:text-6xl">
                  {renfort?.h1 ??
                    (PAGE_METIER[modele.id]
                      ? `Modèle de site internet pour ${modele.nom}`
                      : `Création de site internet pour ${modele.nom}`)}
                </h1>
                <p className={`mt-5 max-w-xl text-lg leading-7 ${TEXTE_GRIS}`}>
                  {renfort?.promesse ?? modele.intro}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a href={lien} className={`${BOUTON_NOIR} px-6 py-3.5 text-base`}>
                    {bouton}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  {renfort && (
                    <a
                      href="#exemple"
                      className="inline-flex min-h-11 items-center text-base font-semibold underline underline-offset-4"
                    >
                      {renfort.lienExemple}
                    </a>
                  )}
                </div>
                <p className={`mt-3 text-base sm:text-sm ${TEXTE_GRIS}`}>
                  Aperçu gratuit, sans compte ni carte. L'IA adapte le modèle à votre activité.
                </p>
                {PAGE_METIER[modele.id] && (
                  <a
                    href={PAGE_METIER[modele.id]}
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-base font-semibold underline underline-offset-4"
                  >
                    Création de site internet {deMetier(modele.nom)} : tout savoir
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>

              {exemple ? (
                <a href={lienExemple(exemple.id)} className="group block">
                  <img
                    src={captureExemple(exemple.id)}
                    srcSet={`${captureExemple(exemple.id, 384)} 384w, ${captureExemple(exemple.id, 768)} 768w, ${captureExemple(exemple.id)} 1280w`}
                    sizes="(min-width: 1024px) 590px, calc(100vw - 32px)"
                    alt={`Site d'exemple ${deMetier(modele.nom)} : ${exemple.entreprise}, à ${exemple.ville}`}
                    width={1280}
                    height={960}
                    fetchPriority="high"
                    className="aspect-[4/3] w-full rounded-[28px] object-cover object-top ring-1 ring-black/10"
                  />
                  <span className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-base font-semibold underline underline-offset-4">
                    Ouvrir ce site d'exemple
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </a>
              ) : (
                <div className="relative">
                  {/* Image du premier écran : chargée en priorité, en 768 px sur
                      téléphone (audit du 14 novembre 2026 : 1 536 px affichés à
                      380 px faisaient monter le LCP mobile à 3,1 s). */}
                  <img
                    src={photo(metier.id)}
                    srcSet={`${photo(metier.id, 768)} 768w, ${photo(metier.id, 1024)} 1024w, ${photo(metier.id)} 1536w`}
                    sizes="(min-width: 1024px) 560px, calc(100vw - 32px)"
                    alt={`Photo d'illustration pour un site ${deMetier(modele.nom)}`}
                    width={1536}
                    height={864}
                    fetchPriority="high"
                    className="aspect-[4/3] w-full rounded-[28px] object-cover"
                  />
                  <MiniSite
                    m={metier}
                    className="absolute -bottom-6 left-4 w-[62%] sm:left-auto sm:right-6 sm:w-[52%]"
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {renfort && (
          <>
            <Apparition>
              <section id="exemple" className="scroll-mt-24 px-4 pt-16 sm:px-6 sm:pt-24">
                <div className="mx-auto max-w-6xl">
                  <TitreSection
                    surtitre="Dans votre site, dès la génération"
                    titre={renfort.atoutsTitre}
                    sousTitre="Les écrans ci-dessous sortent de l'application, tels que vos clients les voient sur leur téléphone."
                  />
                  <div
                    id="carte"
                    className="rail-mobile mt-12 grid gap-8 scroll-mt-24 md:grid-cols-3"
                  >
                    {renfort.atouts.map((a) => (
                      <div key={a.titre} className="flex flex-col items-center text-center">
                        <CaptureApp image={a.image} alt={a.alt} />
                        <div className="mt-6 text-lg font-semibold">{a.titre}</div>
                        <p className={`mt-1 max-w-sm ${TEXTE_GRIS}`}>{a.texte}</p>
                      </div>
                    ))}
                  </div>
                  <p className={`mt-10 ${TEXTE_GRIS}`}>
                    La réservation de table et les rendez-vous sont détaillés sur la page{" "}
                    <Link
                      to="/produits/$id/"
                      params={{ id: "prise-de-rendez-vous" }}
                      className="font-semibold text-black underline underline-offset-4"
                    >
                      Prise de rendez-vous
                    </Link>
                    .
                  </p>
                </div>
              </section>
            </Apparition>

            <Apparition>
              <section className="px-4 py-12 sm:px-6 sm:py-24">
                <div className="mx-auto max-w-6xl">
                  <TitreSection
                    surtitre="Chaque établissement"
                    titre={renfort.variantesTitre}
                    sousTitre={renfort.variantesIntro}
                  />
                  <div className="rail-mobile mt-12 grid gap-8 md:grid-cols-3">
                    {renfort.variantes.map((v) => (
                      <div
                        key={v.ancre}
                        id={v.ancre}
                        className="flex scroll-mt-24 flex-col items-center text-center"
                      >
                        <CaptureApp image={v.image} alt={v.alt} />
                        <h3 className="mt-6 text-lg font-semibold">{v.titre}</h3>
                        <p className={`mt-1 max-w-sm ${TEXTE_GRIS}`}>{v.texte}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </Apparition>
          </>
        )}

        <Apparition>
          <section className="px-4 pt-16 pb-4 sm:px-6 sm:pt-24">
            <div className="mx-auto max-w-6xl">
              <div className="text-sm font-medium text-brand-ink">Avant le premier contact</div>
              <h2 className="titre-produit mt-3 text-[2rem] sm:text-4xl">
                Ce que vos clients veulent savoir
              </h2>
              <p className={`mt-6 max-w-2xl text-lg leading-8 ${TEXTE_GRIS}`}>{modele.attentes}</p>
            </div>
          </section>
        </Apparition>

        <Apparition>
          <section className="px-4 py-12 sm:px-6 sm:py-24">
            <div className="mx-auto max-w-6xl">
              <TitreSection
                surtitre="Ce que contient votre site"
                titre="Les pages de votre site, déjà écrites"
                sousTitre="L'IA prépare ces sections pour votre métier. Vous en ajoutez, en retirez ou les réécrivez en une phrase."
              />
              <div className="rail-mobile mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {modele.sections.map((s) => (
                  <div key={s.titre} className={`${CARTE} p-6`}>
                    <span
                      className="grid h-8 w-8 place-items-center rounded-full"
                      style={{ background: metier.accent, color: metier.couleur }}
                    >
                      <Check className="h-4 w-4" />
                    </span>
                    <div className="mt-4 text-lg font-semibold">{s.titre}</div>
                    <p className={`mt-1 ${TEXTE_GRIS}`}>{s.texte}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Apparition>

        <Apparition>
          <section className="px-4 pb-12 sm:px-6 sm:pb-24">
            <div className="mx-auto max-w-6xl">
              <TitreSection
                surtitre="Comment ça marche"
                titre={
                  renfort?.etapesTitre ?? `Votre site ${deMetier(modele.nom)}, en trois étapes`
                }
              />
              <div
                className={
                  renfort ? "mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]" : "mt-12"
                }
              >
                {renfort && (
                  <img
                    src={captureApp(renfort.etapesImage.image, 780)}
                    srcSet={`${captureApp(renfort.etapesImage.image, 390)} 390w, ${captureApp(renfort.etapesImage.image, 780)} 780w`}
                    sizes="(min-width: 1024px) 380px, calc(100vw - 32px)"
                    alt={renfort.etapesImage.alt}
                    loading="lazy"
                    width={780}
                    height={renfort.etapesImage.hauteur}
                    className="w-full rounded-3xl border border-black/[0.08]"
                  />
                )}
                <ol className="grid gap-4 md:grid-cols-3 lg:grid-cols-1">
                  {(renfort?.etapes ?? ETAPES).map((e, k) => (
                    <li key={e.titre} className={`${CARTE} p-6`}>
                      <div className="text-sm font-semibold text-brand-ink">Étape {k + 1}</div>
                      <div className="mt-3 text-lg font-semibold">{e.titre}</div>
                      <p className={`mt-1 ${TEXTE_GRIS}`}>{e.texte}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        </Apparition>

        {renfort && (
          <Apparition>
            <section id="tarifs" className="scroll-mt-24 px-4 pb-12 sm:px-6 sm:pb-24">
              <div className="mx-auto max-w-6xl">
                <TitreSection
                  surtitre="Tarifs"
                  titre={renfort.tarifsTitre}
                  sousTitre={renfort.tarifsIntro}
                />
                <div className="rail-mobile mt-12 grid gap-4 md:grid-cols-3">
                  {FORMULES_RESTAURANT.map((f) => (
                    <div key={f.nom} className={`${CARTE} p-6`}>
                      <div className="text-lg font-semibold">{f.nom}</div>
                      <div className="mt-3 text-4xl font-semibold tracking-tight">{f.prix}</div>
                      <p className={`mt-3 ${TEXTE_GRIS}`}>{f.texte}</p>
                    </div>
                  ))}
                </div>
                <p className={`mt-8 text-center ${TEXTE_GRIS}`}>
                  <Link
                    to="/tarifs/"
                    className="font-semibold text-black underline underline-offset-4"
                  >
                    Voir le détail des formules
                  </Link>
                </p>
              </div>
            </section>
          </Apparition>
        )}

        <Apparition>
          <section className="px-4 py-12 sm:px-6 sm:py-24" style={{ background: metier.couleur }}>
            <div className="mx-auto max-w-6xl text-white">
              <div className="mx-auto max-w-6xl">
                <div className="text-sm font-medium" style={{ color: metier.accent }}>
                  Conseils
                </div>
                <h2 className="titre-produit mt-3 text-[2.15rem] text-white sm:text-5xl">
                  Un bon site {deMetier(modele.nom)}
                </h2>
              </div>
              <div className="mt-12 grid gap-4 md:grid-cols-3">
                {modele.conseils.map((c, k) => (
                  <div key={c.titre} className="rounded-3xl bg-white/[0.07] p-6">
                    <div className="text-sm font-semibold" style={{ color: metier.accent }}>
                      {String(k + 1).padStart(2, "0")}
                    </div>
                    <div className="mt-3 text-lg font-semibold">{c.titre}</div>
                    <p className="mt-1 text-white/70">{c.texte}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Apparition>

        {outils.length > 0 && (
          <Apparition>
            <section className="px-4 pt-12 sm:px-6 sm:pt-24">
              <div className="mx-auto max-w-6xl">
                <TitreSection
                  surtitre="Avec votre site"
                  titre="Les outils qui vont avec"
                  sousTitre="Ils sont dans la même application que votre site."
                />
                <div className="mt-12 grid gap-4 md:grid-cols-3">
                  {outils.map((p) => (
                    <Link
                      key={p.id}
                      to="/produits/$id/"
                      params={{ id: p.id }}
                      className={`${CARTE} group flex flex-col p-6 transition hover:bg-paper-deep`}
                    >
                      <div className="text-lg font-semibold">{p.nom}</div>
                      <p className={`mt-1 ${TEXTE_GRIS}`}>{p.menuDesc}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold">
                        En savoir plus
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </Apparition>
        )}

        <Apparition>
          <section id="faq" className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-24">
            <div className="mx-auto max-w-3xl">
              <TitreSection
                surtitre="Questions"
                titre={`Vos questions sur un site ${deMetier(modele.nom)}`}
              />
              {/* Le libellé porte le rembourrage, pas la carte : sans cela la
                  zone à toucher ne fait que 24 px de haut sur téléphone, sous le
                  minimum de 44 px (mesure à 390 px, 16 novembre 2026). */}
              <div className="mt-10 space-y-3">
                {modele.faq.map((f) => (
                  <details key={f.q} className={`${CARTE} group`}>
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold marker:content-none">
                      {f.q}
                      <span className="text-xl leading-none transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className={`px-5 pb-5 ${TEXTE_GRIS}`}>{f.a}</p>
                  </details>
                ))}
              </div>
              <p className={`mt-8 text-center ${TEXTE_GRIS}`}>
                Le détail des formules est sur la page{" "}
                <Link
                  to="/tarifs/"
                  className="font-semibold text-black underline underline-offset-4"
                >
                  Tarifs
                </Link>
                .
              </p>
            </div>
          </section>
        </Apparition>

        {/* Les guides du blog pour ce métier (audit SEO du 14 novembre 2026) :
            les modèles renvoient vers le blog, le blog vers les modèles. */}
        <Apparition>
          <section className="px-4 pb-16 sm:px-6">
            <div className="mx-auto max-w-6xl">
              <h2 className="titre-produit text-3xl sm:text-4xl">Guides pour votre métier</h2>
              <div className="mt-8">
                <ArticlesALire
                  slugs={guidesDuMetier(modele.id)}
                  titre=""
                  classeCarte="rounded-3xl bg-paper-sunk p-6 transition hover:bg-paper-deep"
                  classeLien="text-black"
                />
              </div>
              {/* Le guide pilier (16 novembre 2026) : chaque modèle y mène. */}
              <div className="mt-3">
                <CartePilier pilier={PILIER_SITE} />
              </div>
            </div>
          </section>
        </Apparition>

        <Apparition>
          <section className="px-4 pb-12 sm:px-6 sm:pb-24">
            <div className="mx-auto max-w-6xl">
              <div className="flex items-end justify-between gap-4">
                <h2 className="titre-produit text-3xl sm:text-4xl">Autres modèles</h2>
                <Link
                  to="/modeles/"
                  className="inline-flex min-h-11 items-center text-sm font-semibold hover:underline sm:min-h-0"
                >
                  Tous les modèles
                </Link>
              </div>
              <div className="rail-mobile mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {autres.map((m) => (
                  <Link
                    key={m.id}
                    to="/modeles/$id/"
                    params={{ id: m.id }}
                    className="group overflow-hidden rounded-3xl bg-paper-sunk transition hover:bg-paper-deep"
                  >
                    <img
                      src={photo(m.id, 768)}
                      alt={`Photo d'illustration pour un site ${deMetier(nomDe(m.id))}`}
                      loading="lazy"
                      width={768}
                      height={432}
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="flex items-center justify-between p-5">
                      <span className="font-semibold first-letter:uppercase">
                        Site internet pour {nomDe(m.id)}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </Apparition>

        <Apparition>
          <section className="px-4 pt-4 pb-28 sm:px-6">
            <div className={`${CARTE} mx-auto max-w-4xl px-6 py-14`}>
              <h2 className="titre-produit text-[2rem] sm:text-5xl">
                {renfort?.finTitre ?? `Votre site ${deMetier(modele.nom)}, dans une minute`}
              </h2>
              <p className={`mt-4 max-w-xl text-lg ${TEXTE_GRIS}`}>
                {renfort?.finTexte ??
                  "L'IA part de ce modèle et l'écrit pour votre activité, votre ville et vos services."}
              </p>
              <a href={lien} className={`${BOUTON_NOIR} mt-8 px-6 py-3.5 text-base`}>
                {bouton}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Confiance />
            </div>
          </section>
        </Apparition>
      </SiteChrome>
      <BarreModele lien={lien} bouton={bouton} />
    </div>
  );
}

/**
 * Trois guides par modèle : un article propre au métier quand il existe, puis
 * les guides de base pour créer son site et être trouvé.
 */
const GUIDES_PAR_METIER: Record<string, string> = {
  plombier: "site-internet-plombier-electricien",
  electricien: "site-internet-plombier-electricien",
  osteopathe: "trouver-patients-osteopathe",
  coach: "trouver-clients-coach-sportif",
  consultant: "trouver-clients-consultant-independant",
  avocat: "trouver-clients-avocat",
  formateur: "trouver-clients-consultant-independant",
  artisan: "logiciel-devis-artisan-choisir",
  "auto-entrepreneur": "mentions-legales-site-internet",
  couvreur: "logiciel-devis-artisan-choisir",
  macon: "logiciel-devis-artisan-choisir",
  menuisier: "logiciel-devis-artisan-choisir",
  peintre: "logiciel-devis-artisan-choisir",
  paysagiste: "recolter-avis-google-artisan",
  coiffeuse: "prise-rendez-vous-en-ligne-guide",
  estheticienne: "prise-rendez-vous-en-ligne-guide",
  restaurant: "fiche-google-business-profile-artisan",
  boulanger: "fiche-google-business-profile-artisan",
  fleuriste: "fiche-google-business-profile-artisan",
  traiteur: "recolter-avis-google-artisan",
  photographe: "pages-indispensables-site-vitrine",
  vtc: "apparaitre-sur-google",
  nettoyage: "recolter-avis-google-artisan",
};

function guidesDuMetier(id: string): string[] {
  const base = [
    "creation-site-internet-artisan-guide",
    "apparaitre-sur-google",
    "prix-site-internet",
  ];
  const propre = GUIDES_PAR_METIER[id];
  return (propre ? [propre, ...base.filter((s) => s !== propre)] : base).slice(0, 3);
}
