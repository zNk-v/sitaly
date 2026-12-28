import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { PageOffre } from "@/components/offre/PageOffre";
import { CREATEUR_IA as IA, ESSAI, offresStructurees } from "@/data/offres";
import { FAQ_OFFRE, image } from "@/data/offre";
import { BASE_URL, euros } from "@/lib/config";
import { suivreEtapeOffre } from "@/lib/mesure";

/**
 * /offre/ (28 décembre 2026) : la page des annonces ChatGPT. Adresse à donner
 * à la régie :
 *   https://sitaly.fr/offre/?utm_source=chatgpt-ads&utm_medium=cpc&utm_campaign=<nom>
 * Aucune page du site ne la lie, pour que ses chiffres restent ceux des
 * annonces. Elle est au sitemap : elle vise « site internet, devis et factures
 * au même endroit », là où l'accueil vise le créateur de site.
 */
const URL = `${BASE_URL}/offre/`;
const TITRE = "Site internet, devis et factures pour indépendants | Sitaly";
const DESCRIPTION = `Sitaly crée votre site professionnel avec l'IA et réunit clients, devis, factures et rendez-vous. Aperçu gratuit, ${ESSAI.jours} jours d'essai, dès ${euros(IA.essentiel.mensuel)} par mois.`;

export const Route = createFileRoute("/offre")({
  head: () => ({
    meta: [
      { title: TITRE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
    ],
    links: [
      { rel: "canonical", href: URL },
      {
        rel: "preload",
        as: "image",
        href: image("site-paysagiste", 640),
        imageSrcSet: `${image("site-paysagiste", 640)} 640w, ${image("site-paysagiste", 1280)} 1280w`,
        imageSizes: "(min-width: 1280px) 620px, 50vw",
        media: "(min-width: 1024px)",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${URL}#webpage`,
              url: URL,
              name: TITRE,
              description: DESCRIPTION,
              isPartOf: { "@id": "https://sitaly.fr/#website" },
              about: { "@id": "https://sitaly.fr/#app" },
              inLanguage: "fr-FR",
            },
            {
              "@type": "SoftwareApplication",
              "@id": "https://sitaly.fr/#app",
              name: "Sitaly",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              url: "https://app.sitaly.fr/",
              publisher: { "@id": "https://sitaly.fr/#business" },
              offers: offresStructurees(),
            },
            {
              "@type": "FAQPage",
              "@id": `${URL}#faq`,
              mainEntity: FAQ_OFFRE.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: Offre,
});

function Offre() {
  useEffect(() => suivreEtapeOffre("landing_page_view"), []);
  return <PageOffre />;
}
