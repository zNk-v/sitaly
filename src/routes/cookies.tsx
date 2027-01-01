import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/LegalLayout";
import { TableauEmpile } from "@/components/TableauEmpile";

/**
 * Les traceurs en données plutôt qu'en `<table>` écrit à la main : à quatre
 * colonnes, le tableau cachait 134 px hors écran sur un téléphone (SITA-28).
 * `TableauEmpile` en fait des cartes sous `md`.
 */
const COLONNES_TRACEURS = ["Traceur", "Éditeur", "Finalité", "Durée"] as const;

const TRACEURS_AUDIENCE = [
  ["_ga", "Google Analytics 4", "Distinguer les visiteurs", "13 mois"],
  ["_ga_<ID>", "Google Analytics 4", "Maintenir l'état de la session", "13 mois"],
  [
    "sitaly_cookie_consent_3",
    "Sitaly",
    "Mémoriser votre choix. Enregistré dans le stockage local du navigateur (localStorage), pas sous forme de cookie. Traceur nécessaire.",
    "Jusqu'à effacement par vos soins",
  ],
] as const;

const TRACEURS_TIKTOK = [
  [
    "_ttp, ttcsid, _tt_enable_cookie",
    "TikTok",
    "Relier une visite à une publicité TikTok et mesurer ses résultats",
    "13 mois maximum",
  ],
] as const;

const TRACEURS_OPENAI = [
  [
    "__oppref",
    "OpenAI",
    "Relier une visite, puis une création de compte, à une publicité vue dans ChatGPT",
    "30 jours",
  ],
  ["__obref", "OpenAI", "Reconnaître le navigateur d'une page à l'autre", "12 mois"],
] as const;

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Politique cookies du site sitaly.fr | Sitaly" },
      {
        name: "description",
        content:
          "Les cookies utilisés sur sitaly.fr, leur finalité, leur durée de conservation et la façon de gérer vos préférences, selon les recommandations de la CNIL.",
      },
      { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large" },
      { property: "og:title", content: "Politique cookies du site sitaly.fr | Sitaly" },
      {
        property: "og:description",
        content:
          "Comment Sitaly utilise et gère les cookies, conformément au RGPD et aux recommandations de la CNIL.",
      },
      { property: "og:url", content: "https://sitaly.fr/cookies/" },
    ],
    links: [{ rel: "canonical", href: "https://sitaly.fr/cookies/" }],
  }),
  component: Cookies,
});

function Cookies() {
  return (
    <LegalLayout title="Politique de gestion des cookies" updated="29 décembre 2026">
      <p>
        Cette page décrit l'utilisation des cookies et autres traceurs sur le site Sitaly,
        conformément à la directive ePrivacy, au RGPD et aux recommandations de la CNIL.
      </p>

      <h2>1. Qu'est-ce qu'un cookie ?</h2>
      <p>
        Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, tablette,
        smartphone) lors de la consultation d'un site internet. Il permet notamment de reconnaître
        votre navigateur, de mémoriser vos préférences et de mesurer l'audience d'un site.
      </p>

      <h2>2. Cookies utilisés sur le site</h2>
      <h3>Cookies strictement nécessaires</h3>
      <p>
        Ces cookies sont indispensables au fonctionnement du site (sécurité, équilibrage de charge,
        mémorisation de votre choix concernant les cookies). Ils ne nécessitent pas votre
        consentement.
      </p>
      <h3>Mesure de fréquentation sans cookie</h3>
      <p>
        Sitaly compte aussi ses visites sans cookie ni adresse IP conservée. À chaque page vue,
        notre serveur calcule une empreinte de votre adresse et de votre navigateur, mêlée à une
        valeur aléatoire qui change chaque jour et que nous effaçons le lendemain. Elle sert
        seulement à compter les visiteurs d'une journée : elle ne permet ni de vous identifier, ni
        de relier vos visites d'un jour à l'autre, ni de vous suivre sur d'autres sites. Nous
        conservons ces statistiques 25 mois. Cette mesure, limitée à Sitaly, n'exige pas votre
        consentement selon les règles de la CNIL.
      </p>
      <h3>Chat du site</h3>
      <p>
        La bulle de discussion en bas de page ne pose aucun cookie et aucun traceur publicitaire. Le
        temps de votre onglet, votre navigateur garde seulement un identifiant de conversation, qui
        sert à vous rendre vos propres messages ; il disparaît à la fermeture de l'onglet. Ce que
        devient le contenu de la discussion est détaillé dans la{" "}
        <a href="/politique-confidentialite/">politique de confidentialité</a>.
      </p>
      <h3>Cookies de mesure d'audience</h3>
      <p>
        Le site utilise <strong>Google Analytics 4</strong>, déployé via{" "}
        <strong>Google Tag Manager</strong> (Google Ireland Limited), pour mesurer la fréquentation
        et comprendre quelles pages sont consultées. Ces traceurs ne sont activés qu'après votre
        consentement : tant que vous n'avez pas accepté, le mode Consentement de Google est réglé
        sur « refusé » et aucun cookie de mesure d'audience n'est déposé.
      </p>
      <TableauEmpile entetes={COLONNES_TRACEURS} lignes={TRACEURS_AUDIENCE} classe="mt-4" />
      <h3>Cookies tiers</h3>
      <p>
        Certains contenus intégrés (aperçus de sites clients, module de prise de rendez-vous
        Calendly) peuvent déposer leurs propres cookies, soumis aux politiques de leurs éditeurs
        respectifs.
      </p>
      <h3>Cookies publicitaires</h3>
      <p>
        Le site utilise le <strong>pixel TikTok</strong> (TikTok Technology Limited, Irlande) pour
        mesurer l'efficacité de nos publicités sur TikTok : pages vues et clics vers la création
        d'un site. Ce traceur n'est chargé qu'après votre consentement. Si vous refusez, ou si vous
        n'avez pas encore répondu, aucune donnée ne part vers TikTok.
      </p>
      <TableauEmpile entetes={COLONNES_TRACEURS} lignes={TRACEURS_TIKTOK} classe="mt-4" />
      <p>
        Le site utilise aussi le <strong>pixel d'OpenAI</strong> pour mesurer l'efficacité de nos
        publicités dans ChatGPT : pages vues et création d'un compte. Ce traceur peut transmettre à
        OpenAI une empreinte chiffrée (SHA-256) de l'e-mail ou du téléphone que vous saisissez sur
        sitaly.fr. Il n'est chargé qu'après votre consentement. Si vous refusez, ou si vous n'avez
        pas encore répondu, aucune donnée ne part vers OpenAI.
      </p>
      <TableauEmpile entetes={COLONNES_TRACEURS} lignes={TRACEURS_OPENAI} classe="mt-4" />

      <h2>3. Durée de conservation</h2>
      <p>
        Conformément aux recommandations de la CNIL, la durée de vie des cookies n'excède pas
        <strong> 13 mois</strong>. Votre choix concernant les cookies est conservé pendant la même
        durée.
      </p>

      <h2>4. Gestion de vos préférences</h2>
      <p>
        Vous pouvez à tout moment accepter, refuser ou retirer votre consentement aux cookies non
        essentiels. Vous pouvez également configurer votre navigateur pour bloquer ou supprimer les
        cookies :
      </p>
      <ul>
        <li>
          <a
            href="https://support.google.com/chrome/answer/95647"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Chrome
          </a>
        </li>
        <li>
          <a
            href="https://support.mozilla.org/fr/kb/cookies-informations-sites-enregistrent"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mozilla Firefox
          </a>
        </li>
        <li>
          <a
            href="https://support.apple.com/fr-fr/guide/safari/sfri11471/mac"
            target="_blank"
            rel="noopener noreferrer"
          >
            Safari
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/fr-fr/microsoft-edge"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Edge
          </a>
        </li>
      </ul>

      <h2>5. Pour en savoir plus</h2>
      <p>
        Pour plus d'informations sur les cookies et vos droits, consultez le site de la CNIL :{" "}
        <a
          href="https://www.cnil.fr/fr/cookies-et-autres-traceurs"
          target="_blank"
          rel="noopener noreferrer"
        >
          cnil.fr/fr/cookies-et-autres-traceurs
        </a>
        .
      </p>
    </LegalLayout>
  );
}
