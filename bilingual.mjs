// Static English edition. Run after Astro has rendered the French site.
import { readFileSync as read, writeFileSync as write, mkdirSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';
const dict = JSON.parse(read('english.json','utf8'));
const root = 'dist/';
const paths = readdirSync(root,{recursive:true}).map(s=>s.replaceAll('\\','/'));
const routes = new Set(paths.filter(s=>s.endsWith('.html') && !s.startsWith('en/')).map(s=>'/'+s.replace(/index\.html$/,'')));
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const decode = s => s.replace(/&(?:amp|apos|quot|gt|lt|nbsp|#39|#x27|#34);/gi, x=>({'&amp;':'&','&apos;':"'",'&quot;':'"','&gt;':'>','&lt;':'<','&nbsp;':' ','&#39;':"'",'&#x27;':"'",'&#34;':'"'}[x.toLowerCase()]??x));
const months = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ');
const names = 'January February March April May June July August September October November December'.split(' ');
function translate(s){
 const key=decode(s.trim()).replace(/\s+/g,' ');
 if(!key)return s;
 let v=Object.hasOwn(dict,key)?dict[key]:null;
 if(key.endsWith(' ·') && dict[key.slice(0,-2)])v=dict[key.slice(0,-2)]+' ·';
 if(/^\d{1,2} \p{L}+\.? \d{4}$/u.test(key)){
  const [day,month,year]=key.split(' ');
  const idx=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'].indexOf(month);
  if(idx>=0)v=day+' '+names[idx].slice(0,3)+' '+year;
 }
 if(!v && key.endsWith(' · Timothy Valentin'))v=translate(key.slice(0,-' · Timothy Valentin'.length))+' · Timothy Valentin';
 const label=key.match(/^(En formation|En entreprise|Projet personnel) — (.*)$/);
 if(label)v=dict[label[1]]+' — '+translate(label[2]);
 if(key.startsWith('dernière collecte le '))v=key.replace('dernière collecte le ','Last collected on ').replace(' à ',' at ').replace(/(\d+) (\p{L}+) (\d{4})/u,(_,d,m,y)=>d+' '+names[months.indexOf(m)]+' '+y);
 if(key.includes('Page imprimée depuis'))v='Timothy Valentin — Systems and networks · Printed from '+key.split('depuis ')[1].replace('.github.io/','.github.io/en/');
 if(!v)return s;
 return s.match(/^\s*/)[0]+esc(decode(v))+s.match(/\s*$/)[0];
}
function localise(html){
 // Keep inline JS, syntax examples, URLs and CSS intact. Translate text and accessible names.
 return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]*>|[^<]+/gi, part=>{
  if(!part.startsWith('<'))return translate(part);
  if(/^<(script|style|!)/i.test(part))return part;
  return part.replace(/ (title|aria-label|alt|content)="([^"]*)"/g,(_,a,t)=>' '+a+'="'+translate(t)+'"')
   .replace(/ (href|src)="([^"]*)"/g,(match,a,t)=>{
    const dest=t.split(/[?#]/)[0];
    if(dest==='/cv-timothy-valentin.pdf')return ' href="/cv-timothy-valentin-en.pdf"';
    if(dest==='/en/')return ' href="/en/profile/"';
    if(routes.has(dest))return ' '+a+'="/en'+t+'"';
    if(dest.startsWith('/_astro/')&&dest.endsWith('.svg'))return ' '+a+'="/en'+t+'"';
    return match;
   })
 }).replace('<html lang="fr">','<html lang="en">').replace('content="fr_FR"','content="en_GB"');
}
const css='<style>.locale{display:inline-flex;align-items:center;gap:2px;border-radius:12px;padding:3px;background:var(--bg-soft);border:1px solid var(--line);font-size:12px;font-weight:700;line-height:1}.locale a{border-radius:8px;display:grid;place-items:center;min-width:32px;height:31px;color:var(--text)}.locale a[aria-current]{background:var(--brand);color:var(--on-brand)}.locale a:hover{text-decoration:underline}@media(max-width:1050px){body>header nav.hidden{display:none}body>header details{display:block}body>header .container-page>div{margin-left:auto}}@media(max-width:540px){body>header .container-page{gap:4px;padding-inline:12px}body>header .container-page>div{gap:4px}body>header .leading-tight span{display:none}body>header .leading-tight{font-size:14px}}@media(max-width:364px){body>header .leading-tight{display:none}}@media print{.locale{display:none}}</style>';
const navigation=`<style>
body>header details nav{max-height:calc(100vh - 5rem);max-height:calc(100dvh - 5rem);overflow-y:auto;overscroll-behavior:contain}
body>header summary{cursor:pointer}
body>header .locale a{min-width:36px;height:36px}
@media(max-width:540px){body>header .container-page>a{min-width:0}body>header .leading-tight{line-height:1.15}}

@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
@media(forced-colors:active){[aria-current=page],[aria-pressed=true]{border:2px solid ButtonText}}
</style>
<script>
(()=>{
 const menu=document.querySelector('body>header details');
 if(menu){
   document.addEventListener('keydown',e=>{
     if(e.key==='Escape' && menu.open){
       menu.open=false;
       menu.querySelector('summary').focus();
     }
   });
   const close=e=>{if(menu.open&&!menu.contains(e.target))menu.open=false};
   document.addEventListener('click',close);
   document.addEventListener('focusin',close);
 }
 const theme=document.getElementById('theme-toggle');
 if(theme){
   const sync=()=>theme.setAttribute('aria-pressed',String(document.documentElement.classList.contains('dark')));
   sync();
   new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 }
})();
</script>`;
const script='<script>(()=>{const sync=()=>document.querySelectorAll(".locale a").forEach(a=>{a.search=location.search;a.hash=location.hash});sync();addEventListener("hashchange",sync)})();</script>';
const urlFor=(p)=>root+p.slice(1)+(p.endsWith('/')?'index.html':'');
function publish(source,route,en=false,profile=false){
 const english=profile?'/en/profile/':'/en'+route;
 const target=en?english:route;
 const canonical=source.match(/<link rel="canonical" href="([^"]+)"/)[1];
 const origin=new URL(canonical).origin;
 let html=en?localise(source):source;
 const locale='<nav class="locale" aria-label="'+(en?'Language':'Langue')+'"><a lang="fr" hreflang="fr" aria-label="Français" href="'+route+'"'+(!en?' aria-current="page"':'')+'>FR</a><a lang="en" hreflang="en" aria-label="English" href="'+english+'"'+(en?' aria-current="page"':'')+'>EN</a></nav>';
 const alternates=profile?'':['fr','en','x-default'].map(lang=>'<link rel="alternate" hreflang="'+lang+'" href="'+origin+(lang==='en'?english:route)+'">').join('');
 html=html.replace('</head>',css+'</head>').replace('<button type="button" id="theme-toggle"',locale+'<button type="button" id="theme-toggle"').replace('</body>',navigation+script+'</body>');
 if(route==='/404.html')html=html.replace('</head>','<meta name="robots" content="noindex"></head>');
 if(en||route==='/404.html'){
  html=html.replaceAll('="'+canonical+'"','="'+origin+target+'"').replace('lang="fr" href="/en/"','lang="en" href="/en/"');
 }
 if(en){
  // French punctuation and elisions leave different spaces around inline emphasis.
  html=html.replace(/<article\b[\s\S]*?<\/article>/g,article=>article
   .replace(/(<\/(?:strong|a|code|em)>)(?=[a-zA-Z])/g,'$1 ')
   .replace(/([a-zA-Z])(?=<(?:strong|a|code|em)\b)/g,'$1 ')
   .replace(/\s+([.,:;])(?=[\s<])/g,'$1')
   .replace('and a</li>','and</li>')
   .replace('a <strong>exit code','An <strong>exit code')
   .replace('the <strong>password manager','A <strong>password manager')
   .replace('the <strong>multi-factor authentication','<strong>Multi-factor authentication')
   .replace('the <strong>administrator accounts','<strong>Administrator accounts'));
 }
 html=html.replace('</head>',alternates+'</head>')
   .replace('<main id="contenu"', '<main tabindex="-1" id="contenu"')
   .replace(/(<header[^>]*>\s*<div[^>]*>\s*<a )/, '$1aria-label="'+(en?'Timothy Valentin — Home':'Timothy Valentin — Accueil')+'" ')
   .replace(/(<summary [^>]*aria-label=")[^"]+"/,'$1Menu"')
   .replace(/(id="theme-toggle"[^>]*aria-label=")[^"]+"/,'$1'+(en?'Dark mode':'Mode sombre')+'"');
 if(!html.includes('class="locale"'))throw Error('Missing language switch on '+target);
 const file=urlFor(target);
 mkdirSync(dirname(file),{recursive:true});write(file,html);
}
mkdirSync(root+'en/_astro',{recursive:true});
for(const f of paths.filter(f=>f.startsWith('_astro/')&&f.endsWith('.svg')))write(root+'en/'+f,localise(read(root+f,'utf8')));
publish(read(root+'en/index.html','utf8'),'/',true,true);
for(const route of routes){
 const source=read(urlFor(route),'utf8');
 publish(source,route);publish(source,route,true);
}
const map=root+'sitemap-0.xml';
const site=read(map,'utf8');
const origin=new URL(site.match(/<loc>(.*?)<\/loc>/)[1]).origin;
const extra=[...routes,'/profile/'].filter(p=>p!=='/'&&p!=='/404.html').map(p=>'<url><loc>'+origin+'/en'+p+'</loc></url>').join('');
write(map,site.replace('</urlset>',extra+'</urlset>'));
console.log('Bilingual pages:',routes.size*2+1);



// Guard the generated site before GitHub Pages receives the artifact.
import { gzipSync } from 'node:zlib';
const issues = [];
let maxBytes=0;
const reports = new Set();
const documents = new Map();
const allFiles = new Set(readdirSync(root,{recursive:true}).map(s=>'/'+s.replaceAll('\\','/')));
for (const path of allFiles) {
  if (!path.endsWith('.html')) continue;
  const page=read(root+path.slice(1),'utf8').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
  const ids=[...page.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  documents.set(path,{page,ids:new Set(ids)});
}
let linksChecked=0;
for(const [path,{page,ids}] of documents){
  const check=(ok,what)=>{if(!ok) issues.push(path+' — '+what)};
  const en=path.startsWith('/en/');
  const route=path.replace(/index[.]html$/,'');
  const frenchRoute=en?route.slice(3):route;
  check(page.includes('rel="canonical" href="'+origin+route+'"'),'canonical URL');
  if(route!=='/en/profile/'){
    for(const lang of ['fr','en','x-default']){
      const dest=(lang==='en'?'/en':'')+frenchRoute;
      check(page.includes('rel="alternate" hreflang="'+lang+'" href="'+origin+dest+'"'),'alternate '+lang);
    }
  }
  check(page.includes('href="#contenu"') && page.includes('<main tabindex="-1" id="contenu"'),'skip navigation');
  for(const [img] of page.matchAll(/<img\b[^>]*>/g))check(/ width="\d+"/.test(img)&&/ height="\d+"/.test(img),'missing image dimensions');
  const resources=[...page.matchAll(/<link rel="stylesheet" href="(\/[^"]+)"/g)];
  const bytes=[path,...resources.map(m=>m[1])].reduce((sum,f)=>sum+gzipSync(read(root+f.slice(1))).length,0);
  maxBytes=Math.max(maxBytes,bytes);
  check(bytes<65536,'HTML and CSS exceed 64 KiB gzip');
  check(page.includes('<html lang="'+(en?'en':'fr')+'"'),'document language');
  check((page.match(/<h1\b/g)||[]).length===1,'expected one H1');
  check(/<title>[^<]+<\/title>/.test(page),'missing title');
  check(/<meta name="description" content="[^"]+"/.test(page),'missing description');
  check(!page.includes('\uFFFD'),'text encoding');
  check(!/-----BEGIN (?:OPENSSH |RSA |EC |PGP )?PRIVATE KEY/.test(page),'possible private key');
  check(/<nav class="locale"[^>]*>[^]*?hreflang="fr"[^]*?hreflang="en"/.test(page),'language switch');
  for(const image of page.matchAll(/<img\b[^>]*>/g))check(/\salt="/.test(image[0]),'missing image alternative');
  for(const ref of page.matchAll(/\saria-(?:labelledby|controls)="([^"]+)"/g)){
    for(const id of ref[1].split(' ')) check(ids.has(id),'missing accessible target '+id);
  }
  for(const [,value] of page.matchAll(/(?:href|src)="([/#][^"]*)"/g)){
    if(value.startsWith('//')) continue;
    const link=new URL(value,'https://portfolio.invalid'+path);
    const file=decodeURIComponent(link.pathname)+(link.pathname.endsWith('/')?'index.html':'');
    check(allFiles.has(file),'missing '+file);
    if(link.hash && documents.has(file))check(documents.get(file).ids.has(decodeURIComponent(link.hash.slice(1))),'missing target '+value);
    if(file.includes('cv-timothy-valentin'))check(file.endsWith(en?'-en.pdf':'valentin.pdf'),'wrong CV language');
    linksChecked++;
  }
  if(en && !path.includes('/actualites/')){
    const fr=documents.get(path.slice(3));
    if(!fr)continue;
    const french=new Set(fr.page.split(/<[^>]+>/).map(t=>decode(t.trim()).replace(/\s+/g,' ')));
    for(const part of page.split(/<[^>]+>/)){
      const text=decode(part.trim()).replace(/\s+/g,' ');
      if(text.length>35 && french.has(text) && /[éèàçêô]|\b(les|des|pour|une|dans|avec|sur)\b/i.test(text) && !text.includes('Lycée Henri Matisse')) reports.add(path+' '+text.slice(0,90));
    }
  }
}
for(const warning of reports) console.warn('::warning::Review translation '+warning);
if(issues.length)throw Error(issues.slice(0,20).join('\n'));
console.log('Quality checks passed:',documents.size,'pages,',linksChecked,'internal references.');


console.log('Largest HTML + CSS estimate (gzip):',maxBytes,'bytes');
