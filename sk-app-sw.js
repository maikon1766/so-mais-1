/* app instalável — guarda TODOS os arquivos do app para abrir sem internet */
const CACHE='app-my2js29n';
const TUDO=["./","./index.html","./css/app.css","./docs/LEIA-ME.md","./docs/COMANDOS-TERMUX.md","./js/10-projeto.js","./js/72-prontos.js","./js/45-rascunho.js","./js/20-mapa.js","./js/30-fatiar.js","./js/99-app.js","./js/46-molde.js","./js/47-nuvem.js","./js/00-base.js","./js/55-previa-viva.js","./js/70-terminal.js","./js/56-testar.js","./js/lib/jszip.min.js","./js/57-kit.js","./js/40-ia.js","./js/41-voz-kit.js","./js/60-previa.js","./js/50-converter.js","./sk-app.webmanifest","./sk-icone-192.png","./sk-icone-512.png"];
const INICIO='./index.html';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(TUDO.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('app-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/api/')>=0)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match(INICIO).then(x=>x||caches.match('./')):Response.error()))))});
