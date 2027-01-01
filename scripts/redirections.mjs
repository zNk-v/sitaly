/**
 * Les redirections de sitaly.fr. Une seule liste : src/data/redirections.json
 * (ancienne adresse -> nouvelle). Ce script en tire deux choses.
 *
 * 1. Au postbuild, une page par ancienne adresse dans dist/client. GitHub Pages
 *    ne sait pas répondre 301 : la page envoie aussitôt le visiteur ailleurs
 *    (meta refresh à 0 seconde, que Google lit comme une redirection
 *    permanente), garde les paramètres de campagne et porte l'adresse canonique
 *    de la cible.
 * 2. docs/redirections-cloudflare.csv, à importer dans les redirections en masse
 *    de Cloudflare (Bulk Redirects) pour de vraies 301, le jour où le trafic de
 *    sitaly.fr passe par leur proxy.
 *
 * Le script arrête le build si une cible n'existe pas, si une cible redirige
 * elle-même, ou si une page du site occupe encore l'ancienne adresse.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const racine = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DOMAINE = "https://sitaly.fr";
const MARQUE = "<!-- redirection -->";
const liste = Object.entries(
  JSON.parse(readFileSync(join(racine, "src/data/redirections.json"), "utf8")),
);
const dist = join(racine, "dist/client");
const fichierDe = (chemin) => join(dist, chemin, "index.html");
const anciennes = new Set(liste.map(([de]) => de));
const erreurs = [];

for (const [de, vers] of liste) {
  if (!/^\/.+\/$/.test(de)) erreurs.push(`${de} : doit commencer et finir par /`);
  if (anciennes.has(vers)) erreurs.push(`${de} -> ${vers} : la cible redirige elle-même`);
  if (!existsSync(fichierDe(vers))) erreurs.push(`${de} -> ${vers} : cible absente du build`);
  const fichier = fichierDe(de);
  if (existsSync(fichier) && !readFileSync(fichier, "utf8").includes(MARQUE)) {
    erreurs.push(`${de} : une page du site occupe encore cette adresse`);
  }
}
if (erreurs.length) {
  console.error(`redirections : ${erreurs.length} erreur(s)\n  ${erreurs.join("\n  ")}`);
  process.exit(1);
}

for (const [de, vers] of liste) {
  const cible = `${DOMAINE}${vers}`;
  const html = `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    ${MARQUE}
    <title>Cette page a déménagé | Sitaly</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="canonical" href="${cible}" />
    <script>
      location.replace(${JSON.stringify(vers)} + location.search + location.hash);
    </script>
    <meta http-equiv="refresh" content="0; url=${vers}" />
  </head>
  <body>
    <p>Cette page a déménagé : <a href="${vers}">continuer sur Sitaly</a>.</p>
  </body>
</html>
`;
  mkdirSync(dirname(fichierDe(de)), { recursive: true });
  writeFileSync(fichierDe(de), html);
}

// Colonnes de l'import Cloudflare : source, cible, code, garder les paramètres,
// sous-domaines, sous-chemins, garder la fin du chemin. Avec et sans slash final.
const lignes = liste.flatMap(([de, vers]) =>
  [de, de.slice(0, -1)].map((s) => `sitaly.fr${s},${DOMAINE}${vers},301,TRUE,FALSE,FALSE,FALSE`),
);
writeFileSync(join(racine, "docs/redirections-cloudflare.csv"), `${lignes.join("\n")}\n`);
console.log(
  `redirections : ${liste.length} adresses vers ${new Set(liste.map((l) => l[1])).size} pages`,
);
