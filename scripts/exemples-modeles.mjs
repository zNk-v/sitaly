/**
 * Les sites d'exemple de la galerie (28 décembre 2026).
 *
 * De vrais sites, écrits par le générateur de l'application le 26 décembre 2026
 * et gardés dans docs/exemples/<métier>.json. Ajouts à la main : un numéro pris
 * dans les tranches réservées à la fiction, les prix de la carte du restaurant, et
 * le premier écran (theme.charte.ecran) parmi ceux que le générateur tire.
 * Ce script les rend avec le vrai programme des sites (dépôt sitaly-saas,
 * worker-sites), puis en fait des pages autonomes :
 *   public/exemples/<métier>/index.html      le site, à ouvrir en entier
 *   public/exemples/_sitaly/                 feuille de style, polices, photos
 *   public/vitrine/exemples/<métier>-*.webp  la capture de la galerie
 *
 *   SAAS=~/sitaly-saas node scripts/exemples-modeles.mjs
 *   CAPTURES=0 garde les captures déjà faites.
 *
 * Aucune IA, aucune base, aucun client : un faux Supabase tient dans ce fichier.
 * Une page d'exemple reste hors de Google, son formulaire n'envoie rien et une
 * barre dit que l'entreprise est fictive.
 */
import { execFile, spawn } from "node:child_process";
import { createServer } from "node:http";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

// Jamais execFileSync ici : il figerait le faux Supabase, servi par ce même programme.
const lancer = promisify(execFile);
const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SAAS = resolve(process.env.SAAS ?? join(homedir(), "sitaly-saas"));
// sharp est installé dans le dépôt de l'application, pas dans celui de la vitrine.
const sharp = createRequire(join(SAAS, "package.json"))("sharp");
const IMAGES = resolve(process.env.IMAGES ?? join(RACINE, "docs/exemples/images"));
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SORTIE = join(RACINE, "public/exemples");
const CAPTURES = join(RACINE, "public/vitrine/exemples");
const BASE = 9123; // l'adresse écrite dans worker-sites/wrangler.local.toml
const SITES = 8788;
const metiers = readdirSync(join(RACINE, "docs/exemples"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.slice(0, -5));

const base = createServer(async (q, r) => {
  const morceaux = [];
  for await (const m of q) morceaux.push(m);
  const { pathname } = new URL(q.url, "http://x");
  const rendre = (corps, statut = 200, type = "application/json") => {
    r.writeHead(statut, { "content-type": type });
    r.end(type === "application/json" ? JSON.stringify(corps) : corps);
  };
  if (pathname.startsWith("/storage/")) {
    const f = join(IMAGES, basename(pathname));
    return existsSync(f) ? rendre(readFileSync(f), 200, "image/webp") : rendre({}, 404);
  }
  if (pathname === "/rest/v1/rpc/site_publie") {
    const id = JSON.parse(Buffer.concat(morceaux).toString()).p_sous_domaine;
    return rendre(
      metiers.includes(id)
        ? JSON.parse(readFileSync(join(RACINE, "docs/exemples", `${id}.json`), "utf8"))
        : null,
    );
  }
  return rendre(pathname.startsWith("/rest/v1/rpc/") ? null : []);
}).listen(BASE, "127.0.0.1");

const worker = spawn(
  join(SAAS, "node_modules/.bin/wrangler"),
  ["dev", "--config", "worker-sites/wrangler.local.toml", "--port", String(SITES)],
  { cwd: SAAS, env: { ...process.env, CI: "1" }, stdio: "ignore" },
);

/** Ces métiers n'ont pas de modèle : leur exemple ramène à leur page métier. */
const SANS_MODELE = ["serrurier", "carreleur", "chauffagiste"];
const BARRE = (
  id,
) => `<div class="exemple-sitaly"><span>Site d'exemple créé avec Sitaly. Entreprise fictive.</span><a href="/${SANS_MODELE.includes(id) ? `site-internet-${id}` : `modeles/${id}`}/">${SANS_MODELE.includes(id) ? "Retour à la page" : "Retour au modèle"}</a></div>
<style>.exemple-sitaly{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 20px;padding:6px 20px;background:#0b0b0c;color:#fff;font:500 14px/1.4 system-ui,sans-serif}.exemple-sitaly a{display:inline-flex;align-items:center;min-height:36px;color:#fff;text-decoration:underline;text-underline-offset:4px}/* La barre décale la page : le lien d'évitement, rangé au-dessus, se verrait. */.a-saut:not(:focus){clip-path:inset(50%)}.exemple-note{margin:12px 0 0;font-weight:600}</style>`;

/** Sur un exemple, ni appel ni envoi : le visiteur lit pourquoi. */
const SCRIPT = `<script>document.addEventListener("click",function(e){var a=e.target.closest('a[href^="tel:"],a[href^="mailto:"]');if(a){e.preventDefault();alert("Site d'exemple : ce numéro est fictif.")}});document.addEventListener("submit",function(e){e.preventDefault();var f=e.target;if(!f.querySelector(".exemple-note")){var p=document.createElement("p");p.className="exemple-note";p.setAttribute("role","status");p.textContent="Site d'exemple : rien n'est envoyé. Sur votre site, la demande arrive dans votre boîte mail.";f.appendChild(p)}});</script>`;

const images = new Set();
const autonome = (html, id) =>
  html
    .replace(/<script type="application\/ld\+json">.*?<\/script>/gs, "")
    .replace(/<link[^>]+rel="(?:canonical|alternate|manifest)"[^>]*>/g, "")
    .replace(/<meta[^>]+(?:property="og:|name="twitter:|name="robots")[^>]*>/g, "")
    .replace("</title>", '</title><meta name="robots" content="noindex"/>')
    .replace(
      /http:\/\/127\.0\.0\.1:9123\/storage\/[^"\s)]+?\/([^/"\s)]+\.\w+)/g,
      (_, f) => (images.add(f), `/exemples/_sitaly/${f}`),
    )
    .replace(/\/_sitaly\/publie\.css[^"]*/g, "/exemples/_sitaly/publie.css")
    .replace(/action="\/_sitaly\/contact"/g, 'action="#"')
    .replace(/href="\/(#[^"]*)"/g, 'href="$1"')
    .replace(/href="\/"/g, 'href="#"')
    .replace(/href="\/reserver-une-table\/[^"]*"/g, 'href="#contact"')
    // Les pages légales d'une entreprise fictive n'existent pas.
    .replace(/<a [^>]*href="\/(?:confidentialite|mentions-legales)\/"[^>]*>(.*?)<\/a>/gs, "$1")
    .replace(/<body([^>]*)>/, (b) => `${b}${BARRE(id)}`)
    .replace("</body>", `${SCRIPT}</body>`);

try {
  const adresse = (id) => `http://${id}.localhost:${SITES}/`;
  for (let i = 0; ; i++) {
    if (await fetch(`http://127.0.0.1:${SITES}/`).catch(() => null)) break;
    if (i > 60) throw new Error("Le programme des sites ne démarre pas.");
    await new Promise((f) => setTimeout(f, 1000));
  }
  // public/exemples contient aussi ks-artisan et menuiserie, plus anciennes : ne vider
  // que les dossiers écrits ici.
  for (const d of ["_sitaly", ...metiers])
    rmSync(join(SORTIE, d), { recursive: true, force: true });
  mkdirSync(join(SORTIE, "_sitaly/polices"), { recursive: true });
  mkdirSync(CAPTURES, { recursive: true });

  const pages = [];
  const exporter = async (id) => {
    // fetch ne résout pas <nom>.localhost : curl le fait.
    const { stdout } = await lancer("curl", ["-sf", adresse(id)], { maxBuffer: 1e8 });
    const html = autonome(stdout, id);
    const reste = html.match(
      /(?:href|src|action)="(?:http:\/\/(?:127|[\w-]+\.localhost)|\/(?!exemples\/|modeles\/|site-internet-))[^"]*"/g,
    );
    if (reste) throw new Error(`${id} : adresses à réécrire ${[...new Set(reste)].join(" ")}`);
    mkdirSync(join(SORTIE, id), { recursive: true });
    writeFileSync(join(SORTIE, id, "index.html"), html);
    pages.push(html);

    if (process.env.CAPTURES === "0") return;
    // Un profil par capture : deux Chrome ne partagent pas le même.
    const profil = mkdtempSync(join(tmpdir(), "exemple-"));
    const png = join(profil, "capture.png");
    await lancer(
      CHROME,
      [
        "--headless=new",
        "--hide-scrollbars",
        "--window-size=1280,960",
        `--user-data-dir=${profil}`,
        "--virtual-time-budget=5000",
        `--screenshot=${png}`,
        adresse(id),
      ],
      { timeout: 60_000 },
    );
    for (const l of [384, 768, 1280])
      await sharp(png)
        .resize(l)
        .webp({ quality: 82 })
        .toFile(join(CAPTURES, `${id}-${l}.webp`));
    rmSync(profil, { recursive: true, force: true });
    console.log(id);
  };
  for (let i = 0; i < metiers.length; i += 3)
    await Promise.all(metiers.slice(i, i + 3).map(exporter));

  // Seules les polices citées par une page partent en ligne.
  const css = readFileSync(join(SAAS, "worker-sites/public/_sitaly/publie.css"), "utf8").replace(
    /@font-face\s*\{[^}]*\}/g,
    (bloc) => {
      const famille = bloc.match(/font-family:\s*["']?([^;"'}]+)/)[1].trim();
      if (!pages.some((p) => p.includes(famille))) return "";
      return bloc.replace(/url\((["']?)[^)"']*?([^/"')]+\.woff2)\1\)/g, (_, g, f) => {
        cpSync(
          join(SAAS, "worker-sites/public/_sitaly/polices", f),
          join(SORTIE, "_sitaly/polices", f),
        );
        return `url(/exemples/_sitaly/polices/${f})`;
      });
    },
  );
  writeFileSync(join(SORTIE, "_sitaly/publie.css"), css);
  for (const f of images) cpSync(join(IMAGES, f), join(SORTIE, "_sitaly", f));
} finally {
  worker.kill("SIGTERM");
  base.close();
}
process.exit(0);
