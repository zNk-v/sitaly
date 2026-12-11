const {createRequire}=require('module');const {execSync}=require('child_process');const fs=require('fs');
const r=createRequire(execSync('npm root -g').toString().trim()+'/');const {chromium}=r('playwright');
const F='/home/user/sitaly/fonts/';
const b64=f=>fs.readFileSync(F+f).toString('base64');
const FONTE=`@font-face{font-family:J;src:url(data:font/woff2;base64,${b64('plus-jakarta-sans-latin.woff2')}) format('woff2');font-weight:200 800;unicode-range:U+0000-00FF,U+20AC,U+2019,U+2212,U+2013,U+2014,U+00A0}
@font-face{font-family:J;src:url(data:font/woff2;base64,${b64('plus-jakarta-sans-latinext.woff2')}) format('woff2');font-weight:200 800;unicode-range:U+0100-024F,U+2000-20AB,U+20AD-2211}`;
const LOGO=fs.readFileSync('/home/user/sitaly/favicon.svg','utf8');
const OUT=process.argv[2];
const V='#6932AA';
const css=`${FONTE}*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;background:radial-gradient(900px 700px at 10% 0%,#efe7fb 0%,transparent 60%),radial-gradient(800px 700px at 100% 100%,#fde8ef 0%,transparent 60%),#f7f5fa;font-family:J,sans-serif;color:#14101c;display:flex;flex-direction:column;justify-content:center;padding:0 90px;position:relative}
.sur{align-self:flex-start;font-size:32px;font-weight:700;color:#fff;background:linear-gradient(120deg,#3551d0,#7429c3 50%,#d1085f);padding:12px 26px;border-radius:999px}
h1{margin-top:40px;font-size:92px;line-height:1.03;font-weight:800;letter-spacing:-3px}
p{margin-top:34px;font-size:42px;line-height:1.3;color:#4a4456;font-weight:500}
.note{margin-top:48px;font-size:34px;font-weight:600;color:#6b6478}
.carte{margin-top:40px;background:#fff;border-radius:44px;padding:52px 56px;box-shadow:0 30px 80px -30px rgba(60,20,110,.35),0 0 0 2px rgba(105,50,170,.10)}
.carte.forte{box-shadow:0 30px 80px -30px rgba(60,20,110,.45),0 0 0 5px ${V}}
.nom{font-size:44px;font-weight:800;color:${V};display:flex;align-items:center;justify-content:space-between}
.badge{font-size:28px;font-weight:700;color:#fff;background:${V};padding:8px 20px;border-radius:999px}
.prix{margin-top:10px;font-size:132px;font-weight:800;letter-spacing:-5px;line-height:1}
.prix small{font-size:44px;letter-spacing:-1px;font-weight:700;color:#4a4456}
.sous{margin-top:12px;font-size:34px;font-weight:600;color:#6b6478}
ul{list-style:none;margin-top:36px;display:flex;flex-direction:column;gap:22px}
li{font-size:37px;line-height:1.25;font-weight:600;padding-left:58px;position:relative}
li:before{content:'';position:absolute;left:0;top:4px;width:38px;height:38px;border-radius:50%;background:${V} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center/26px no-repeat}
.plus{margin-top:30px;font-size:36px;font-weight:800;color:#14101c}
.ligne{display:flex;justify-content:space-between;align-items:baseline;padding:30px 0;border-bottom:2px solid #eee8f5}
.ligne:last-child{border-bottom:0}
.ligne b{font-size:46px;font-weight:800}.ligne span{font-size:60px;font-weight:800;color:${V};letter-spacing:-2px}
.ligne i{display:block;font-style:normal;font-size:32px;font-weight:600;color:#6b6478;margin-top:6px}
.q{margin-top:34px}.q b{display:block;font-size:40px;font-weight:800;line-height:1.2}.q span{display:block;margin-top:8px;font-size:36px;font-weight:500;color:#4a4456;line-height:1.3}
.gros{font-size:200px;font-weight:800;letter-spacing:-8px;line-height:.9;color:${V};margin-top:36px}
.lien{margin-top:56px;font-size:40px;font-weight:800;color:#7429c3}
.place{margin-top:26px;height:150px;border:4px dashed rgba(116,41,195,.35);border-radius:40px}
.pied{position:absolute;left:90px;bottom:290px;display:flex;align-items:center;gap:18px;font-size:34px;font-weight:700}
.pied svg{width:56px;height:56px}
.num{position:absolute;right:90px;bottom:300px;font-size:30px;font-weight:700;color:#9a93a8}`;
const ok=l=>`<ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const T=7;
const S=[
['00-intro',`<div class="sur">Tarifs</div><h1>Combien coûte votre site&nbsp;?</h1><p>Toutes les formules Sitaly, avec les vrais prix. Pas de frais cachés, pas d'engagement au mois.</p><div class="note">Touchez à droite pour passer au suivant.</div>`],
['01-apercu',`<div class="sur">D'abord</div><div class="gros">0&nbsp;€</div><h1 style="margin-top:28px">pour voir votre site en entier</h1>${ok(["L'IA l'écrit en une minute : textes, mise en page, photo","Sans compte, sans carte bancaire","Vous payez seulement pour le mettre en ligne"])}`],
['02-essentiel',`<div class="sur">La formule recommandée</div><div class="carte forte"><div class="nom">Essentiel<span class="badge">14 jours gratuits</span></div><div class="prix">39&nbsp;€<small> /mois</small></div><div class="sous">Vous le faites avec l'IA, quand vous voulez.</div>${ok(["Votre site créé par l'IA, mis en ligne","Nom de domaine .fr ou .com offert","Jusqu'à 4 pages","Devis et factures illimités, impayés relancés","Prise de rendez-vous en ligne","Avis Google : une réponse prête à chaque avis","500 crédits IA par mois"])}</div>`],
['03-pro',`<div class="sur">Pour aller plus vite</div><div class="carte"><div class="nom">Pro<span class="badge">14 jours gratuits</span></div><div class="prix">79&nbsp;€<small> /mois</small></div><div class="plus">Tout Essentiel, plus :</div>${ok(["Jusqu'à 8 pages","Notre IA la plus avancée","2 500 crédits IA par mois","Les devis à relancer, avec le SMS écrit par l'IA","Mise en place avec un expert"])}</div>`],
['04-annuel',`<div class="sur">À l'année</div><h1>15&nbsp;% de moins en payant à l'année</h1><div class="carte"><div class="ligne"><div><b>Essentiel</b><i>au lieu de 468 €</i></div><span>398&nbsp;€/an</span></div><div class="ligne"><div><b>Pro</b><i>au lieu de 948 €</i></div><span>806&nbsp;€/an</span></div></div><div class="note">Au mois : sans engagement, vous arrêtez quand vous voulez.</div>`],
['05-presence',`<div class="sur">On le fait pour vous</div><div class="carte"><div class="nom">Présence</div><div class="prix">149&nbsp;€<small> /mois</small></div><div class="sous">+ 290 € de mise en service</div><div class="plus">Pas le temps ? On écrit et on tient votre site.</div>${ok(["5 pages rédigées pour vous","Hébergement, domaine et maintenance","Fiche Google optimisée et gérée","1 modification par mois, faite par nous","Un interlocuteur unique, réponse sous 24 h"])}</div><div class="note">Sans engagement. Pas d'essai gratuit sur cette formule.</div>`],
['06-questions',`<div class="sur">Vos questions</div><h1>Les réponses courtes</h1><div class="q" style="margin-top:56px"><b>Je peux arrêter quand je veux&nbsp;?</b><span>Oui. Au mois, sans engagement.</span></div><div class="q"><b>C'est quoi, un crédit IA&nbsp;?</b><span>Une retouche coûte 1 ou 2 crédits, une photo 5. Créer le site ne coûte rien.</span></div><div class="q"><b>Il y a de la TVA en plus&nbsp;?</b><span>Non. TVA non applicable, art. 293 B du CGI.</span></div><div class="q"><b>Le paiement est sécurisé&nbsp;?</b><span>Oui, par Stripe.</span></div>`],
['07-essai',`<div class="sur">À vous</div><h1>Voyez votre site, gratuitement</h1><p>L'aperçu ne demande ni compte ni carte. Ensuite, 14 jours gratuits pour le mettre en ligne.</p><div class="lien">Touchez le lien ci-dessous</div><div class="place"></div>`],
];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,c] of S){const i=Number(n.slice(0,2));
 await pg.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${c}<div class="pied">${LOGO}<span>Sitaly</span></div>${i>0&&i<T?`<div class="num">${i}/${T-1}</div>`:''}</body></html>`);
 await pg.evaluate(()=>document.fonts.ready);
 const h=await pg.evaluate(()=>{const e=[...document.body.children].filter(x=>!x.matches('.pied,.num'));return [e[0].getBoundingClientRect().top,e.at(-1).getBoundingClientRect().bottom]});
 console.log(n,h.map(Math.round).join('-'));
 await pg.screenshot({path:`${OUT}/${n}.png`});}
// couverture
await pg.setContent(`<html><body style="margin:0;width:1080px;height:1920px;background:${V};display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="560" height="560" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/></svg></body></html>`);
await pg.screenshot({path:`${OUT}/couverture-tarifs.png`});
await b.close()})();
