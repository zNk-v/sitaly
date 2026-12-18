# Sitaly — note de direction artistique

Refonte 2026. Document de référence : toute décision visuelle du site s'y rattache.

---

## 1. Le problème à résoudre

Sitaly et Linov vendent la même chose au même marché français. Les deux marques sont
violettes. Reprendre la grammaire éditoriale de Linov sans travailler la différenciation
produirait un clone reconnaissable par n'importe qui ayant vu les deux sites.

La grammaire se reprend. La signature chromatique et le rythme, non.

**Ce qu'on emprunte à Linov**
- Titres de section géants, en minuscules, sur deux ou trois lignes cassées.
- Mots-clés accentués à l'intérieur du texte courant.
- Révélations au scroll, section par section.
- Carrousel de réalisations, bloc témoignages nominatifs, blog en page d'accueil.

**Ce qu'on refuse**
- Le fond lavande uniforme. Voir §3.
- Le surlignage coloré des mots-clés. Voir §4.

**Révision du 2 septembre 2026 — le bleu entre dans la palette.** Cette note
excluait le bleu, au motif que Linov s'identifie par son `#0033FF`. Le client a
demandé le contraire : bleu, violet et rose. Il faut le dire clairement, c'est
la triade de Linov. La différenciation chromatique avec eux, qui était le point
de départ de ce document, n'existe donc plus. Ce qui distingue encore les deux
sites tient désormais entièrement à la forme : les mots basculés en serif
italique, la colonne de repères numérotée, le papier chaud contre leur lavande
froid, l'empilement collant des offres, et surtout des réalisations réelles et
vérifiables là où ils montrent des vignettes. Ces leviers suffisent, mais ils
portent seuls.

---

## 2. Les quatre leviers de différenciation

| Levier | Linov | Sitaly |
|---|---|---|
| Fond | Lavande froid uniforme sur toute la page | Papier chaud, voile tricolore dissous en haut de hero |
| Accent des mots | Surlignage violet dans le texte | Bascule en serif italique |
| Couleur secondaire | Aucune, tout est dans le violet-bleu-magenta | Vert signal, réservé à la preuve |
| Grille | Centrée, plaquette d'agence | Ancrée à gauche, colonne de repères |

**Révision du 2 septembre 2026.** La première version de cette note faisait de
l'alternance encre / papier le levier principal. Le client a tranché contre :
trop sombre. Le site passe en clair, et la distinction chromatique repose
désormais sur la température du fond. Linov baigne dans un lavande froid et
uniforme ; Sitaly pose un blanc cassé chaud, avec un voile violet qui se
dissout avant le milieu du hero. Les trois autres leviers, eux, ne bougent pas :
ce sont eux qui portent la différence.

Aucun de ces quatre leviers ne coûte en crédibilité. Ils rendent le site non
superposable au sien, capture d'écran contre capture d'écran.

---

## 3. Palette

Valeurs en OKLCH, cohérentes avec le fichier de tokens existant.

### Fonds

| Token | Valeur | Usage |
|---|---|---|
| `--paper` | `oklch(0.985 0.004 85)` | Fond par défaut. Blanc cassé légèrement chaud, jamais lavande. |
| `--paper-sunk` | `oklch(0.965 0.008 302)` | Sections en léger retrait, qui donnent le rythme vertical. |
| `--ink` | `oklch(0.165 0.045 302)` | Pied de page uniquement. Violet profond, pas un gris neutre. |
| `--ink-deep` | `oklch(0.115 0.032 302)` | Réserve, pour les fonds de carte sur surface sombre. |

| `--wash-from` / `--via` / `--to` | bleu → violet → rose, en très clair | Voile de section, 15:1 avec l'encre |

Le rythme vient de l'alternance papier / papier en retrait / voile, jamais d'un
basculement en sombre. L'encre ne subsiste qu'au pied de page, où elle sert
d'ancre en fin de parcours.

**Le voile plutôt que l'aplat.** Une première tentative posait des sections en
aplat violet saturé. Refusée : trop péremptoire. Le voile la remplace. Il est
assez clair pour porter du texte encre à 15:1, donc il colore la page sans
jamais crier. La saturation qu'il perd est reportée sur les très grandes
tailles, via `brand-gradient-text` : les chiffres et les numéros d'étape
reçoivent le dégradé profond, à près de 8:1 sur blanc. La couleur passe du fond
vers le texte.

**La triade, et rien d'autre.** Trois valeurs gouvernent toute la couleur du
site. Le violet et le rose sont ceux du logo ; le bleu les prolonge d'un cran.

| Token | Valeur | Rôle |
|---|---|---|
| `--blue` | `oklch(0.5 0.19 258)` | Action. 6,2:1 avec le blanc de son libellé. |
| `--violet` | `oklch(0.48 0.22 300)` | Texte d'accent sur papier, 7:1. |
| `--pink` | `oklch(0.52 0.22 350)` | Milieu du dégradé, 5,4:1 sur papier. |
| `--red` | `oklch(0.58 0.22 28)` | **Extrémité de dégradé uniquement**, 4,6:1 sur papier. |

**Le rouge ne sort jamais d'un dégradé.** Jamais en aplat, jamais sur un bouton,
jamais seul. `--destructive` vaut `oklch(0.6 0.22 27)`, c'est-à-dire presque la
même couleur : deux rouges qui se ressemblent dans une interface font perdre au
second son sens d'alerte. Le rouge de marque n'existe qu'en fin de dégradé, où
il n'est jamais confondu avec un message d'erreur.

**Tout dégradé qui traverse le cercle chromatique s'interpole dans oklch.**
En sRGB, un bleu vers rouge donne `#6f3f76` à mi-course, un violet terne dont la
luminance CREUSE sous celle des deux extrémités — c'est la bande boueuse qu'on
voit sur la plupart des dégradés bleu-rouge. En oklch, le chemin court passe par
le magenta et reste vif de bout en bout : `#6d48cf`, `#a335b1`, `#cb207a`. Une
déclaration de repli en sRGB précède systématiquement celle en oklch.

Tout le reste en dérive : le voile de section est cette triade en très clair,
le dégradé de titre la parcourt en pleine saturation, le hero pose un foyer par
couleur. Les trois arrêts passant au-dessus de 5,9:1 sur papier, un dégradé
peut porter du texte sur toute sa longueur — c'est ce qui autorise les titres
en dégradé, impossibles avec une palette moins disciplinée.

L'aplat saturé reste proscrit : refusé une fois, trop péremptoire.

### Marque

**Révision du 14 septembre 2026 — le logo rejoint la triade.** Le double
chevron portait encore les violets de juin (`#c084fc`, `#d946a8`). Il est
redessiné en vecteur : chevrons en dégradé `--blue` → `--violet` → `--red`
interpolé dans oklch, balayé du bas gauche vers le haut droit comme le champ du
hero, et nom en Plus Jakarta Sans 800 vectorisée à `-0.02em`, à l'encre
`--foreground`. Sur fond sombre, les chevrons passent sur les teintes
`*-on-ink` et le nom en blanc. Les tuiles (favicon, icônes, avatar) posent le
chevron blanc sur `--gradient-ruban`.

Le kit complet vit dans `public/brand/` (logo horizontal, empilé, symbole seul,
en couleur, fond sombre, encre et blanc, plus carré, avatar, bannière LinkedIn,
signature email). `scripts/generate-brand.py` le régénère entièrement, image OG
et favicons compris : toute retouche de couleur passe par ce script.

### Signal

| Token | Valeur | Usage |
|---|---|---|
| `--signal` | `oklch(0.72 0.17 165)` | Sur surface sombre : pied de page, badges sur capture |
| `--signal-ink` | `oklch(0.48 0.13 165)` | Sur fond papier, pour les libellés sous 14 px |

Le vert ne décore pas. Il marque ce qui est vérifiable : un site réellement en
ligne, un délai tenu, un client nommé. Cette discipline est ce qui empêche la
palette de virer au dégradé SaaS.

### Interdits

- Toute teinte OKLCH entre 240 et 300. C'est le territoire de Linov.
- Le dégradé violet posé en fond de section pleine largeur. Le dégradé sert au
  texte, aux filets et aux bordures, jamais de nappe.
- Le glassmorphism. Coût GPU réel, aucun gain, et le code actuel s'en passe déjà
  avec un commentaire explicite qui a raison.

---

## 4. Typographie

| Rôle | Police | Note |
|---|---|---|
| Display | Plus Jakarta Sans 800, `letter-spacing: -0.04em` | Déjà auto-hébergée. Resserrée pour les grandes tailles. |
| Courant | Inter 400 / 500 / 600 | Déjà auto-hébergée. Aucun changement. |
| Accent | Instrument Serif Italic | À ajouter. SIL OFL, sous-ensemble latin, un seul fichier. |

### La règle des mots accentués

Linov surligne ses mots-clés en violet. Sitaly les fait basculer en serif italique,
à la même taille optique, sans changement de couleur.

> Plus de clients pour votre activité, *quel que soit votre métier*

L'italique haute-contraste dans un titre en grotesque très gras produit une
tension immédiate, coûte un seul fichier de police, et ne dépend d'aucune couleur.
Elle tient sans réglage sur toutes les surfaces du site.

Un fragment accentué par titre, jamais deux côte à côte.

### Échelle

Le display suit un `clamp()` continu plutôt que des paliers par point de rupture :
`clamp(2rem, 4.6vw, 3.75rem)` pour les titres de section, `clamp(2.5rem, 5.2vw, 4.75rem)`
pour le hero, qui n'occupe qu'une colonne de moitié de largeur à partir de `lg`.
Mesure de lecture plafonnée à 68 caractères.

---

## 4 bis. Le hero

Affirmation centrée, pas argumentaire de conversion. Quatre versions
successives ont échoué parce qu'elles empilaient huit éléments dans une
colonne de gauche : pastille, titre, annotation, ligne défilante, sous-titre,
deux boutons, trois chiffres, une mention. Le visiteur ne savait pas où
regarder.

La règle : **le hero porte une phrase, un objet graphique et un bouton.** Les
chiffres et la preuve descendent dans la page, où ils travaillent mieux. Trois
repères courts sous le bouton font exception : ils lèvent les objections de
départ sans ouvrir de second discours.

Le nom de la marque est l'objet graphique. Il n'est pas posé sur le fond, il
est **découpé dedans** : un trou dans un voile couleur papier, qui grandit au
défilement jusqu'à laisser voir le panneau noir de l'offre. Le mot reprend la
casse et la chasse du logo, une capitale et le reste en bas de casse.

### Le champ derrière

Le premier écran a d'abord été un aplat crème. Il paraissait vide, et la
signature bleu-rouge du site n'apparaissait nulle part sur l'écran qui la
présente. Le champ est un balayage d'arcs concentriques tramés, adapté d'un
hero 21st.dev, et il obéit à trois contraintes qui ne sont pas négociables.

**Les arcs s'éteignent au centre.** Pas par goût : le centre porte le texte,
et il porte surtout le trou du mot, qui donne sur le panneau noir. Tout décor
posé par-dessus ce trou délave le noir en gris.

**Le dégradé est déséquilibré.** Sur un papier crème, violet et rouge à faible
opacité virent tous deux au rose. Un parcours régulier du bleu au rouge donne
un champ rose uni, pas un bleu qui rougit. Le bleu tient donc la première
moitié, le rouge la seule extrémité, et l'axe vise le coin où les bandes sont
denses.

**Le contraste se mesure sur le rendu, pas sur le jeton.** Le fond du texte
n'est plus le papier : c'est le papier plus ce que le champ y dépose. Pire cas
relevé, 5,57:1 contre 6,31:1 sur papier nu.

### Ce qui tient dans l'écran

L'écran collé découpe ce qui dépasse. Deux règles en découlent. Toute mesure
du hero exprimée en `vw` doit être bornée en `vh`, sans quoi elle grossit
pendant que la place diminue. Et sous 700 px de fenêtre, aucun réglage ne fait
tenir la colonne : l'effet ne s'active pas, la scène redevient deux sections.

### Les métiers, sans place pour l'instant

Ils ont été des pastilles encadrées, des mots en display sur deux rangées, un
ruban plein sous trois habillages, une bande sans fond, puis une texture
éparpillée dans le champ du premier écran. Chaque version réglait le défaut de
la précédente en ajoutant du poids à une page qui en avait déjà, et la dernière
salissait le hero.

Ils ne sont nulle part sur l'accueil. C'est un choix d'attente, pas un abandon :
la liste reste juste et sert le positionnement. Les pages métier et le menu
Expertises la portent en attendant qu'un endroit se dégage.

## 5. Grille et rythme

Ancrage à gauche, jamais de section entièrement centrée hors CTA final.

**Le centré tient sur une ligne** (18 décembre 2026, reel « Arrête de centrer
ton texte ») : un titre court, un bouton, une mention d'une ligne. Dès qu'un
texte passe à la ligne, il part à gauche, du même bord que le contenu dessous :
en-têtes de page, titres de section (`.titre-bloc`), notes grises sous les
grilles. Un texte centré sur plusieurs lignes fait chercher à l'œil le début de
chaque ligne.

Dans une carte, rapprocher ce qui va ensemble : le nom avec ce qu'il sert, le
prix avec son bouton. Rien ne s'intercale entre le prix et le bouton.

Le mot coloré des titres de section (`.mot-fort`) est en #7429C3, le violet du
logo, en jour comme en nuit. La nuit, il ne fait que 2,5:1 sur le fond sombre :
Teddy le garde ainsi en connaissance de cause (18 décembre 2026). Ne pas
l'éclaircir.

Chaque section porte une colonne de repères sur sa gauche : numéro de section en
tabulaire (`01`, `02`, `03`), filet vertical d'un pixel, libellé court en capitales
espacées. Le contenu occupe la colonne large. Cette structure vient du rapport
imprimé, pas de la plaquette commerciale, et elle éloigne visuellement du centrage
systématique de Linov.

Rythme vertical : `py-20` sur mobile, `py-28` à partir de `sm`. Une seule valeur,
aucune section qui respire deux fois plus que sa voisine.

---

## 6. Mouvement

Budget assumé : riche à l'œil, léger en octets. Aucune bibliothèque d'animation
n'entre dans le bundle.

| Effet | Implémentation |
|---|---|
| Révélation au scroll | `IntersectionObserver` déjà présent dans `use-reveal-on-scroll.ts`, décalage de 40 ms par enfant |
| Cascade de mots | Découpe par mot des titres, 42 ms de décalage, transition CSS pure |
| Parallaxe, montée, filets | `animation-timeline: view()`, sur le fil de composition |
| Progression de lecture | `animation-timeline: scroll(root)`, aucun écouteur |
| Empilement des offres | `position: sticky` à décalages croissants, bande de titre de même hauteur |
| Halo du hero | Deux variables CSS écrites au rythme de l'écran, pointeur fin |

Règles fermes : `transform` et `opacity` uniquement, 150 à 300 ms sur les
micro-interactions, `prefers-reduced-motion` respecté partout. Les hooks qui
masquent avant de révéler renoncent à l'animation si la hauteur de viewport est
nulle — onglet en arrière-plan, prérendu — plutôt que de laisser du contenu
définitivement invisible.

---

## 7. Visuels

Les illustrations d'offre sont construites en balisage. Les captures de sites
clients sont réelles, prises en headless sur les sites en ligne.

Frontière à ne pas franchir : rien de généré ne représente un chantier, un client,
un local ou une équipe. Les captures des trois sites clients sont réelles et le
restent. Le générateur habille, il ne témoigne pas.

**Révision du 2 septembre 2026.** Les visuels abstraits générés ont été retirés
du site, ainsi que la boucle vidéo du hero. Motif : trop vagues, ils ne disaient
ni « Google Ads » ni « un agent qui répond au téléphone ». Les illustrations
d'offre sont désormais des maquettes construites en balisage, qui montrent le
mécanisme annoncé par le titre en face. Elles ne copient l'interface d'aucun
produit tiers et portent une légende qui dit qu'il s'agit d'un schéma. Là où la
preuve existe, c'est une vraie capture d'un site livré qui sert d'illustration.

---

## 8. Ce que le site ne dit plus

Décision du 2 septembre 2026 : aucun prix sur les pages commerciales.

Sections à démonter sur la page d'accueil : `Pricing`, `BlogOption`, `Options`,
et la mention « Dès 149€ par mois » de la `TrustBar`. La FAQ « Quel est le tarif ? »
est réécrite sans chiffre. La page `/acquisition` perd sa grille.

Les articles de blog conservent leurs chiffres de marché : ce sont des données
sectorielles, pas la grille de Sitaly.

Ce que le prix affiché faisait, il faut le remplacer. Il portait la clarté et
l'absence d'engagement. Ces deux promesses restent, formulées sans montant :
sans engagement, sans frais d'installation, réponse sous 24 heures.

**Révision du 28 septembre 2026 — les prix plancher reviennent, pour deux
offres seulement.** Le plan SEO d'octobre les réaffiche sur les agents IA et
sur ChatGPT Ads : ce sont les montants que les assistants IA reprennent quand
on leur demande ce que coûte un agent IA ou une agence ChatGPT Ads, et une page
qui les tait se fait citer moins souvent qu'une page qui les donne.

- Agents IA : mise en place à partir de 1 200 €, pilotage à partir de 499 €
  par mois. Interrupteur `PRIX_AGENTS_IA` dans `src/lib/config.ts`.
- ChatGPT Ads : à partir de 890 € par mois + 10 % du budget publicitaire,
  budget payé à part. Interrupteur `PRIX_CHATGPT_ADS` ; la page statique
  /chatgpt-ads/ recopie les montants à la main.
- Sites internet : toujours aucun prix.

Ce sont des planchers, pas une grille : le montant exact reste écrit après le
diagnostic. Sur les pages agents IA, « sans frais d'installation » ne s'écrit
plus, puisqu'il y a une mise en place.

**Révision du 18 octobre 2026 — les prix des sites sont publiés.** Sitaly se
recentre sur les sites et la fiche Google, pour des artisans, indépendants et
petits commerces qui décident sur un prix, pas sur un diagnostic. La page
/tarifs/ publie la grille complète : Présence, Présence Pro, Boutique en ligne
(Shopify), Maintenance, options à la carte, conditions de départ et de rachat.

- Source unique des montants : `src/data/offres.ts`. Aucun montant de site
  n'est recopié ailleurs dans le code ; les fichiers texte de public/
  (pricing.md, llms.txt, llms-full.txt) se corrigent à la main.
- Le prix mensuel s'affiche en grand, la mise en service juste dessous, jamais
  cachée. Mention « TVA non applicable, art. 293 B du CGI ».
- « Sans engagement » s'oppose aux contrats de location de site longue durée,
  sans jamais nommer de concurrent.
- Hors grille, toujours sans prix publié sur /tarifs/ : agents IA, Google Ads,
  ChatGPT Ads, accessibles par un lien discret « sur devis ».

**Révision du 23 octobre 2026 : trois grilles de trois offres, sur le modèle de
devmiweb.com.** Le modèle mensuel reste (mise en service basse, mensualité qui
paie un travail visible).

- Sites : Présence, Présence Pro (recommandée), Présence Expert (399 €/mois).
- Boutiques : Boutique en ligne, Boutique Pro (recommandée), Boutique Sur
  Mesure (« dès »), toutes sur Shopify. WooCommerce a été écarté : Sitaly ne
  le maîtrise pas.
- Chaque grille range son contenu par rubrique, avec un pictogramme (le site,
  Google, les IA, le suivi). Une carte affiche toutes les lignes de sa grille,
  comprises (coche) ou non (croix grisée) : la différence avec la carte
  voisine se lit ligne à ligne (`GRILLES` dans `src/data/offres.ts`).
- Agents IA : Agent IA (les planchers de `PRIX_AGENTS_IA`), Agent IA Pro,
  Outil sur mesure. Les agents IA entrent donc dans la grille de /tarifs/.
- Le menu remplace « Services » par trois onglets, Site web, Visibilité et
  Agents IA, avec le prix de chaque offre (`src/data/menu.ts`). Aucun métier ni
  secteur dans le menu : le site parle à toutes les activités.
- Visibilité inchangée, en attente : Google Ads et ChatGPT Ads restent sur
  devis, la page Demandes de chantier n'est pas retouchée.

**Révision du 23 octobre 2026 (suite) : le questionnaire devient le bouton
principal.** Sur le modèle du parcours « Démarrer » de devmiweb.com, raccourci
à cinq écrans : le besoin, deux questions qui désignent l'offre, l'activité et
le délai, puis l'offre conseillée avec son prix (`/mon-projet/`, hors index).

- Trois niveaux d'appel à l'action, plus jamais trois boutons de même poids :
  « Trouver mon offre » en principal (en-tête, premiers écrans, cartes de
  /tarifs/), le téléphone en second, Calendly seulement à la fin du
  questionnaire et sur les pages agents IA (page agents IA, pages secteur,
  expertises de la famille automatisation, fin des articles agents IA).
- Le formulaire « Être rappelé » de /tarifs/ disparaît : il est la dernière
  étape du questionnaire. Chaque carte de /tarifs/ ouvre le questionnaire sur
  son offre (`?offre=`).
- « Être plus visible » et « Je ne sais pas » ne proposent pas d'offre : la
  grille Visibilité est à revoir, le visiteur est rappelé.

---

## 8 bis. L'arborescence des expertises

Décision du 4 septembre 2026, à la demande du client : l'accueil s'allège, les
pages se multiplient.

**Le constat qui la motive.** L'accueil portait dix sections et douze mille
pixels. Il disait tout, donc il ne classait rien : un visiteur cherchant
« site e-commerce » ou « référencement local » ne trouvait ni la page, ni même
le mot. Le menu proposait sept liens, dont deux vers des pages métier.

**La règle.** Une intention de recherche, une page. Le découpage suit trois
familles, et chaque famille tient dans une colonne du menu :

| Famille | Pages |
|---|---|
| Agents IA et automatisation | agents IA, automatisation des tâches, CRM, logiciel métier, application, intégrations et API |
| Acquisition | ChatGPT Ads, Google Ads, référencement naturel, référencement local, référencement IA, publicité sociale |
| Site internet | création de site, vitrine, e-commerce, landing page, événementiel, refonte |

**Révision du 28 septembre 2026 — l'IA en tête.** L'ordre des familles suit
désormais l'offre : les agents IA d'abord, l'acquisition ensuite, le site en
porte d'entrée. La famille automatisation s'appelle « Agents IA et
automatisation ». Le menu garde « Site internet », le terme que les gens
tapent.

`src/data/expertises.ts` est la source unique : le menu de bureau, le menu
mobile, la section Expertises de l'accueil, le pied de page et le sitemap en
dérivent tous. Une expertise ajoutée là apparaît partout, et son fichier de
route fait dix lignes.

**Chaque page porte son propre texte.** Même gabarit, contenus distincts :
un gabarit rempli seize fois avec les mêmes phrases se fait traiter comme du
contenu dupliqué, et aucune des seize ne se classe. C'est la contrainte la plus
coûteuse de cette architecture, et la seule qui la rende utile.

**Quatre blocs par page, pas douze.** Ce que comprend le service, pour quelles
entreprises il est rentable, les questions fréquentes, les pages voisines. Une
page d'expertise ne refait pas le travail de l'accueil : elle répond à une
question et propose l'appel.

**Révision du 28 septembre 2026.** Les intertitres nomment le service
(« Ce que comprend un site vitrine », « Pour quelles entreprises un site
vitrine est rentable », « Questions fréquentes sur un site vitrine ») :
seize pages qui portaient les mêmes trois H2 se ressemblaient trop. Le bloc
des pages voisines reçoit une carte « Étape suivante » vers une autre famille
(un site reçoit des demandes qu'un agent traite, un agent a besoin de demandes
que l'acquisition amène). C'est une carte de plus dans le bloc, pas un
cinquième bloc.

**Compléments du 28 septembre 2026.** Deux sous-parties optionnelles, rangées
dans les blocs existants : les étapes du déroulé sous « Ce que comprend », des
exemples par secteur sous « Pour qui » (champs `etapes` et `exemples` de
`src/data/expertises.ts`). Elles servent les pages trop courtes face au menu et
au pied de page : /automatisation-taches/ était classée « soft 404 » par Google.
Le gabarit enveloppe aussi son contenu dans un `<main>`, comme les pages
secteurs, les articles, l'accueil et /acquisition/.

**L'accueil en sort raccourci d'un sixième.** Disparaissent « Le constat »,
« Notre méthode » et « Compléments », qui énuméraient sans rien rendre
cliquable, ainsi que la grille des métiers, désormais dans le pied de page. Une
section Expertises les remplace : les trois familles, et leurs dix-huit pages
en liens directs.

**Un seul pied de page.** Il en existait six, un par route. Le pied de page est
la carte du site : toute page en atteint toute autre en un clic.

---

## 9. Identité

Sitaly est une entreprise individuelle sans local. Le site parle au nom de la
marque, pas d'un effectif.

**Affiché** : le « nous » de marque, une section fondateur avec la photo et le
prénom de Teddy Vidal, les trois clients nommés avec leurs sites en ligne,
la couverture nationale.

**Jamais affiché** : un effectif, une page équipe, une adresse de rue, une photo
de bureau, une invitation à se rencontrer. Linov peut écrire « rencontrons-nous ».
Sitaly écrit « on s'appelle 30 minutes » : depuis le 28 septembre 2026, la
porte d'entrée est un diagnostic offert de 30 minutes, et cette durée est la
même partout sur le site.

L'avantage se retourne : chez Sitaly, l'interlocuteur est celui qui construit le
site. Aucune agence à effectif ne peut le promettre.

---

## 10. Test de non-transposabilité

Si on remplace le nom et le numéro, ce site pourrait-il servir à une autre agence
web ? Ce qui doit l'en empêcher :

- Le papier chaud, quand le secteur entier travaille en blanc froid ou en lavande.
- Les mots en serif italique à l'intérieur des titres.
- Le vert réservé au vérifiable.
- Les trois réalisations réelles, ouvrables, avec leurs vraies captures.
- Le visage du fondateur à un endroit où les concurrents mettent une photo d'équipe.

---

## 11. Refonte de l'accueil d'après futurdigital.fr

Décision du 5 octobre 2026, à la demande du client : un accueil plus
professionnel et plus humain, calqué sur futurdigital.fr jusque dans le
mouvement. La palette, les trois polices et la bascule en serif italique
restent celles de Sitaly. Les sections vivent dans `src/components/accueil/`.

**Le parcours, section par section**
1. Premier écran sur l'encre : pastille, titre, deux boutons, note Google
   (logo, étoiles, nombre réel d'avis), une photo avec sa carte d'interface,
   un avis, puis le bandeau « Visible là où vos clients vous cherchent » qui
   fait défiler les logos des plateformes (`src/data/plateformes.ts`).
2. Le constat remonte sur l'écran sombre, coins arrondis ; ses trois
   chiffres comptent à l'entrée.
3. La phrase « Sitaly réunit tout » reste épinglée trois écrans pendant que
   des cartes d'interface entrent par groupe et allument leur mot.
4. Les services en deux temps, papier puis encre : photo, carte d'interface
   à cheval sur le coin, glissement à l'apparition.
5. Les avis Google en défilé continu, logo Google sur chaque carte.
6. Le process en trois temps et une feuille de route animée, avec un bouton
   pause.
7. La rubrique Services (« Huit leviers, un seul interlocuteur ») et la
   rubrique Secteurs : neuf cartes photo, sur la liste de futurdigital.fr
   (artisans, BTP, restauration, santé, beauté, immobilier, automobile,
   professions libérales) plus les courtiers. Chaque secteur a sa page
   /agents-ia/<secteur>/ et son propre texte dans `src/data/secteurs.ts`.
8. Réalisations, fondateur, FAQ, journal, puis l'appel final sur l'encre.

**Ce qui défait les règles précédentes**
- §7 : les photos de banque d'images entrent sur l'accueil, à la demande du
  client, dans un style Revolut / Trade Republic (portraits nets, fonds
  colorés, téléphone ou ordinateur en main). Elles viennent d'Unsplash
  (licence Unsplash, usage commercial libre) et vivent dans
  `src/assets/photos/`. Elles illustrent un usage, jamais un témoignage :
  aucune n'est posée à côté d'un avis ou d'un nom de client.
- §2 et §3 : l'encre revient en pleine bande, au premier écran, sur la
  seconde moitié des services et à l'appel final.
- §4 bis : le mot découpé dans le voile (`ZoomIntro`) et l'empilement des
  offres (`StackedOffers`) quittent l'accueil. Les composants restent dans
  le code ; `LEVIERS` alimente toujours le texte des services.
- §9 : une seule photo de Teddy sur l'accueil, dans le bloc fondateur.

**Ce qui ne bouge pas**
- Les avis restent ceux de la fiche, recopiés sans retouche.
- Les cartes d'interface portent « Exemple », et la phrase épinglée dit que
  ses chiffres sont des exemples.
- Les pages Site internet par métier restent hors index (D3) : ni le menu
  Secteurs ni l'accueil ne pointent vers elles.

**Crédits photo (Unsplash)** : Vitaly Gariev (premier écran, agents IA),
Nachristos (ChatGPT Ads), Brooke Cagle (Google Ads), Wright Building Center
(site internet), Md Ishak Rahman (immobilier), Marc Zeman (BTP), Lyubomyr
Reverchuk (courtiers), Centre for Ageing Better (artisans), Andreas Dick
(restauration), Beatriz Mendez (santé), Adam Winger (beauté), Darren
Richardson (automobile), Vitaly Gariev (professions libérales).

---

## 12. La page Premium (/site-premium/)

Révision du 24 octobre 2026. Sitaly Premium, le site sur mesure payé une fois,
a sa propre page, et la page est la démonstration : un cadre reste collé à
l'écran et le site inventé qu'il montre change de métier treize fois, du
plombier au tatoueur. Concept retenu sur quatre propositions par trois
jugements (projection, direction artistique, faisabilité) ; spécification
complète dans `Claude outputs/premium-specification.md`.

**Les marques sont inventées, et la page le dit.** Six endroits : le
sous-titre, la pastille de la barre d'adresse, l'étiquette dans chaque
composition (elle reste sur une capture recadrée), la légende de chaque
figure, le titre de la preuve, la première question. Domaines en `.exemple`,
numéro de fiction (01 99 00 xx xx), `data-nosnippet` sur les maquettes,
aucune marque fictive dans les données structurées. Aucune maquette ne
montre d'avis, de note, d'étoile, d'adresse, de nom de personne, de SIRET ni
de nom de ville réelle.

**§7 tient.** Aucune image, photo ou vidéo : les treize maquettes sont
écrites en HTML, CSS et SVG. Le seul site réel de la page est une
réalisation livrée, présentée comme « un site sur mesure livré par Sitaly ».

**Les couleurs des marques vivent dans le cadre.** Hors du cadre, la page
garde la charte : papier, triade, mot en serif italique, colonne de repères.
`scripts/verifier-premium.mjs` fait échouer le build si une palette entre
dans les teintes de Sitaly (OKLCH 240 à 310 et 330 à 360, chroma au-dessus de
0,06), dans le vert signal (145 à 185), ou si un couple texte et fond passe
sous 4,5:1.

**Aucune police ajoutée.** Les maquettes jouent sur les trois polices du
site et leurs graisses : Inter et Plus Jakarta Sans sont variables, leurs
`@font-face` déclarent désormais une plage (100 à 900, 200 à 800).

**Deux états, un seul DOM.** En mode effet (`.premium-effet` sur `<html>`,
posé avant le premier affichage par un script en tête), la scène est
collée. Sinon (sans script, mouvement réduit, sous 700 px de haut ou 580 px
sur téléphone), la page est une galerie lisible. Le pilote n'écrit qu'une
variable par site, `--t` ; volets, sorties et gestes en découlent en CSS,
en transform et en opacité seulement, sans 3D.

**Tant que les conditions ne sont pas validées**, `PREMIUM_PUBLIE` vaut
`false` dans `src/data/premium.ts` : page en noindex, hors menu, hors
sitemap et sans bandeau sur /tarifs/. Elle est prérendue pour être relue à
son adresse.

## 13. La page du créateur de site IA (/creer-son-site-ia/)

Décision du 29 octobre 2026. Teddy a rejeté la grammaire éditoriale de ce
document pour cette page (titres en minuscules, mot basculé en italique,
colonne de repères) et demandé l'allure de durable.com. La page en sort donc,
et elle seule :

- fond blanc pur, pas le papier chaud ;
- titres centrés en Plus Jakarta Sans gras, casse de phrase, approche serrée
  (utilitaire `titre-produit` dans `src/styles.css`). Un premier essai en
  Instrument Serif droit, plus proche de Durable, a été écarté par Teddy ;
- cartes gris très clair (`bg-black/[0.03]`), coins de 24 px ;
- boutons presque noirs ; le violet ne sert qu'aux surtitres ;
- un champ de saisie dans le premier écran, et un mur de sites d'exemple
  construits en balisage, marques inventées et dites comme telles (§7 tient).

L'en-tête et le pied de page restent ceux du site. Si le créateur IA devient
la page d'accueil (phase 2 de docs/saas/), c'est cette allure qui
s'étendra, et ce document sera à réécrire.

### Couleurs de la vitrine (15 décembre 2026)

Aucune couleur d'interface écrite en dur : tout passe par les jetons de `src/styles.css`.

| Rôle | Jeton |
| --- | --- |
| Fond de page | blanc |
| Cartes, champs, encarts | `bg-paper-sunk`, survol et cases `bg-paper-deep` |
| Surfaces sombres et texte fort | `ink` #141415, un noir neutre (Teddy a écarté le noir violet) |
| Action : boutons, liens, numéros, point actif | `violet` |
| Titre de section | noir, un seul mot en violet (`MOT_FORT` dans `Produit.tsx`) |
| Étoiles d'avis | `etoile` |
| Vert | seulement un état obtenu : accepté, encaissé, confirmé |

Derrière un titre (`TraitsFond`) : un halo violet lumineux qui entre par un bord
de l'écran, d'un côté puis de l'autre. Ni trame ni points. Un seul violet, jamais
le mélange bleu, violet et rose. Le plus vif reste au bord, hors du texte. Sur le
noir : `lueur-ink`. Dégradés radiaux seulement, pas de `filter: blur`.
Les faux sites clients des démonstrations gardent leurs propres couleurs.

### Nuit et jour (15 décembre 2026)

La nuit est l'affichage d'arrivée, le visiteur passe au jour par l'onglet du bord
droit (ordinateur) ou le rond à côté du menu (téléphone). Son choix reste sur son
appareil. Le réglage d'arrivée : `THEME_PAR_DEFAUT` dans `src/lib/theme.ts`.

La classe `nuit` est sur `<html>` ; les couleurs sont en fin de `src/styles.css`.

- Les jetons basculent, un composant ne connaît pas le mode. Fond #0c0c0d, cartes
  #18181a, pilules et champs #2a2a2e, texte violet #bb8af0. Le violet des boutons
  ne change pas.
- Un panneau déjà noir le jour (`bg-ink`, `lueur-ink`, `on-ink`, `activite-scene`)
  garde ses documents blancs : il rétablit les jetons du jour.
- Un faux site de client ou une photo légendée reste en couleurs de jour : classe
  `reste-jour`.
- `--ink` est un fond, `--trait` est la même encre quand elle écrit ou trace un
  filet. Un texte ou une icône en `var(--ink)` disparaît la nuit.
- Une teinte claire ou un état passe par `lavande`, `obtenu`, `obtenu-fond`,
  `alerte`, `alerte-fond`, jamais par un code écrit dans le composant.
- Une section nouvelle se regarde dans les deux modes, la nuit d'abord.

## Téléphone : rien de collé en bas (15 décembre 2026)

Retour de Teddy : « serré », « dérangé par la bulle », « trop long pour un scroll d'iPhone ». Sous 640 px :

- Aucune barre ni bouton collé en bas. « Créer mon site » vit dans l'en-tête dès 500 px de défilement, à la place du bouton jour/nuit, qui revient en haut de page.
- Le bandeau promo s'efface au défilement. La bulle de chat s'efface en descendant et revient en remontant.
- Une démo et le texte qui l'explique tiennent dans le même écran (390 × 664, barres de Safari comprises). Sinon : cartes à glisser (`rail-mobile` + `RepereRail`), jamais l'un sous l'autre.
- Listes longues repliées (fonctions des formules, FAQ, pied de page), le reste au toucher et présent dans le HTML.
- Rubriques de l'accueil : `px-5`, 64 px en haut et en bas.
- Les deux scènes plein écran ont leur version sous 1024 px (`ScenesMobile.tsx`) : un titre court sur le fond de la page, un seul cadre dessous, un seul sujet dans le cadre. Jamais de texte sur une photo, jamais de phrase géante par-dessus le site montré. Le défilement choisit l'étape, l'animation joue seule.
- Les cartes de « Votre site, et tout le reste » se verrouillent à l'écran : le défilement vertical les fait passer de droite à gauche jusqu'à la cinquième. Carte et repère tiennent entre l'en-tête et le bas de l'écran dès 553 px de haut. Rail à glisser si les animations sont réduites.
