/* 47-nuvem (22/12-J) · ☁️ BACKUP DE TUDO + GITHUB
   22/12-J: o backup BAIXADO leva TUDO: conversas, cérebro, ajustes, prontos, rascunho, o projeto, as CONVERSÕES
   e — se você marcar — 🔑 as chaves de IA, o token do GitHub e o código do terminal, TRANCADOS COM SENHA
   (AES-GCM; sem a senha ninguém lê). Na NUVEM (GitHub) os segredos nunca vão.
   💾 Backup completo: conversas, 🧠 cérebro, ajustes, prontos, 📝 rascunho, preferências (e o projeto aberto, se quiser).
   ☁️ GitHub: manda o backup (e cada conversa como .md legível) para um repositório SEU (de preferência PRIVADO) e puxa de volta.
   🔐 As CHAVES de IA e o token NUNCA vão para o backup nem para o GitHub — ficam só neste aparelho.
   Importar SOMA ao que já tem: nada é apagado. */
(function(U){'use strict';
const CHAVES_FORA=['upu-gh'];             // nunca sai do aparelho
const ghTok=()=>{try{return localStorage.getItem('upu-gh')||''}catch(e){return''}};
const repoBk=()=>{try{return localStorage.getItem('upu-nuvem-repo')||''}catch(e){return''}};
const b64=s=>{const u=new TextEncoder().encode(s);let b='';for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(b)};
const deb64=b=>{const s=atob(String(b).replace(/\s+/g,'')),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new TextDecoder().decode(u)};
async function juntar(comProjeto){
  const ls={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^upu-/.test(k)&&!CHAVES_FORA.includes(k))ls[k]=localStorage.getItem(k)}}catch(e){}
  // tira as chaves de IA de dentro dos ajustes
  if(ls['upu-ia']){try{const c=JSON.parse(ls['upu-ia']);delete c.chaves;ls['upu-ia']=JSON.stringify(c)}catch(e){delete ls['upu-ia']}}
  const d={app:'sk-um-por-um',tipo:'backup-completo',versao:U.versao,quando:new Date().toISOString(),preferencias:ls,
    conversas:await U.ler('upu-conversas').catch(()=>null)||{},cerebro:await U.ler('upu-cerebro').catch(()=>null)||[]};
  if(comProjeto&&U.proj&&U.proj.nome)d.projeto=U.proj;
  if(comProjeto&&U.conv&&Object.keys(U.conv).length)d.conversoes=U.conv;   // 22/12-J: as partes já convertidas
  return d}
/* ---------- 🔑 segredos com senha (só no arquivo baixado) ---------- */
const SEG_LS=['upu-gh','sk_term_token'];
function segredosAtuais(){const s={};SEG_LS.forEach(k=>{try{const v=localStorage.getItem(k);if(v)s[k]=v}catch(e){}});try{const c=JSON.parse(localStorage.getItem('upu-ia')||'{}').chaves;if(c&&Object.keys(c).length)s.chavesIA=c}catch(e){}return s}
async function chaveDaSenha(senha,sal){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(senha),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:sal,iterations:200000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
const paraB64=u=>{let b='';u=new Uint8Array(u);for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(b)},deB64u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function trancar(obj,senha){const sal=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const k=await chaveDaSenha(senha,sal);const c=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(obj)));return{como:'AES-GCM+PBKDF2-200000',sal:paraB64(sal),iv:paraB64(iv),dados:paraB64(c),itens:Object.keys(obj)}}
async function destrancar(t,senha){const k=await chaveDaSenha(senha,deB64u(t.sal));const p=await crypto.subtle.decrypt({name:'AES-GCM',iv:deB64u(t.iv)},k,deB64u(t.dados));return JSON.parse(new TextDecoder().decode(p))}
async function aplicarSegredos(t){if(!t||!t.dados)return '';for(let i=0;i<3;i++){const s=prompt((i?'❌ Senha errada. ':'')+'🔑 Este backup tem as chaves e o token trancados. Digite a senha do backup (ou Cancelar para pular as chaves):');if(s==null)return ' (chaves puladas)';
  try{const o=await destrancar(t,s);SEG_LS.forEach(k=>{if(o[k])try{localStorage.setItem(k,o[k])}catch(e){}});if(o.chavesIA){const a=JSON.parse(localStorage.getItem('upu-ia')||'{}');a.chaves=Object.assign({},a.chaves||{},o.chavesIA);localStorage.setItem('upu-ia',JSON.stringify(a))}return ' + 🔑 chaves e token de volta'}catch(e){}}return ' (senha errada: chaves não voltaram)'}
async function aplicar(d){
  if(!d||d.app!=='sk-um-por-um')throw new Error('não é um backup do Um por Um');
  const conv=await U.ler('upu-conversas').catch(()=>null)||{};let nc=0;Object.entries(d.conversas||{}).forEach(([id,c])=>{if(!conv[id]){conv[id]=c;nc++}else if((c.msgs||[]).length>(conv[id].msgs||[]).length){conv[id]=c;nc++}});await U.guardar('upu-conversas',conv);
  const cb=await U.ler('upu-cerebro').catch(()=>null)||[];(d.cerebro||[]).forEach(n=>{if(!cb.find(x=>x.id===n.id))cb.push(n)});await U.guardar('upu-cerebro',cb);
  Object.entries(d.preferencias||{}).forEach(([k,v])=>{if(CHAVES_FORA.includes(k))return;try{if(k==='upu-ia'){const atual=JSON.parse(localStorage.getItem('upu-ia')||'{}'),novo=JSON.parse(v);novo.chaves=atual.chaves||{};localStorage.setItem(k,JSON.stringify(Object.assign(atual,novo)))}else if(k==='upu-rascunho'){const a=JSON.parse(localStorage.getItem(k)||'{}'),n=JSON.parse(v);a.arquivos=Object.assign({},n.arquivos,a.arquivos);a.base=Object.assign({},n.base,a.base);localStorage.setItem(k,JSON.stringify(a))}else if(localStorage.getItem(k)==null)localStorage.setItem(k,v)}catch(e){}});
  if(d.projeto&&d.projeto.nome&&(!U.proj||!U.proj.nome||U.proj.nome===d.projeto.nome||confirm('O backup tem o projeto "'+d.projeto.nome+'". Abrir ele no lugar do atual?'))){U.proj=d.projeto;if(d.conversoes)U.conv=Object.assign({},d.conversoes,U.conv&&U.proj.nome===d.projeto.nome?U.conv:{});await U.guardar('proj',U.proj);await U.guardar('conv',U.conv||{})}
  aplicar.extra=d.segredos?await aplicarSegredos(d.segredos):'';
  return nc}
const baixar=(nome,blob)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nome;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
async function gh(caminho,op){const t=ghTok();if(!t)throw new Error('ponha o token do GitHub em 📁 Projeto (fica só no aparelho)');
  const r=await fetch('https://api.github.com'+caminho,Object.assign({},op,{headers:Object.assign({'Accept':'application/vnd.github+json','Authorization':'Bearer '+t},op&&op.body?{'Content-Type':'application/json'}:{})}));
  if(r.status===404&&(!op||!op.method||op.method==='GET'))return null;
  if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error('GitHub '+r.status+': '+(j.message||'')+(r.status===401?' (token vencido ou errado)':r.status===403?' (o token não tem permissão de escrever)':''))}return r.json()}
async function lerConteudo(repo,f){if(f&&f.content&&f.encoding!=='none')return deb64(f.content.replace(/\n/g,''));const b=await gh('/repos/'+repo+'/git/blobs/'+f.sha);return deb64(b.content.replace(/\n/g,''))}
const totalMsgs=c=>Object.values(c||{}).reduce((a,x)=>a+((x&&x.msgs)||[]).length,0);
async function mandar(repo,caminho,texto,msg){const atual=await gh('/repos/'+repo+'/contents/'+caminho.split('/').map(encodeURIComponent).join('/'));
  return gh('/repos/'+repo+'/contents/'+caminho.split('/').map(encodeURIComponent).join('/'),{method:'PUT',body:JSON.stringify({message:msg,content:b64(texto),sha:atual&&atual.sha||undefined})})}
const slug=s=>String(s||'conversa').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,50)||'conversa';
function convMd(c){return '# '+(c.titulo||'Conversa')+'\n\n_'+new Date(c.quando||Date.now()).toLocaleString('pt-BR')+'_\n\n'+(c.msgs||[]).map(m=>'### '+(m.role==='user'?'🙋 Você':'🤖 IA')+'\n\n'+m.content).join('\n\n')+'\n'}
/* 24/12-N2: o repositório pode ser escrito de QUALQUER jeito: "backup 1", "Maikon/backup 1" ou o link.
   O usuário vem do token; espaço vira traço; se não existir, cria PRIVADO sozinho. */
async function acharRepo(txt){
  let v=String(txt||'').trim().replace(/^https?:\/\/(www\.)?github\.com\//i,'').replace(/\.git$/i,'').replace(/\/+$/,'');
  if(!v)throw new Error('escreva um nome para o repositório (ex.: backup 1)');
  const limpa=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/\s+/g,'-').replace(/[^\w.-]+/g,'').replace(/^-+|-+$/g,'');
  let dono='',nome=v;if(v.indexOf('/')>=0){dono=limpa(v.split('/')[0]);nome=v.split('/').slice(1).join('-')}
  nome=limpa(nome);if(!nome)throw new Error('o nome do repositório ficou vazio — use letras e números');
  const eu=await gh('/user');if(!eu||!eu.login)throw new Error('o token do GitHub não funcionou');
  if(dono&&dono.toLowerCase()!==eu.login.toLowerCase()){const r=await gh('/repos/'+dono+'/'+nome);if(r){if(!r.private)throw new Error(r.full_name+' é PÚBLICO: use um privado');localStorage.setItem('upu-nuvem-repo',r.full_name);return r.full_name}}
  const chave=x=>String(x).toLowerCase().replace(/[^a-z0-9]/g,'');let r=await gh('/repos/'+eu.login+'/'+nome);
  if(!r){for(let pg=1;pg<=4&&!r;pg++){const l=await gh('/user/repos?per_page=100&sort=updated&page='+pg)||[];r=l.find(x=>chave(x.name)===chave(nome))||null;if(l.length<100)break}}
  if(!r){r=await gh('/user/repos',{method:'POST',body:JSON.stringify({name:nome,private:true,auto_init:true,description:'Backup do SK Um por Um'})});await new Promise(ok=>setTimeout(ok,1500))}
  else if(!r.private)throw new Error(r.full_name+' é PÚBLICO: use um repositório privado');
  const final=(r&&r.full_name)||eu.login+'/'+nome;try{localStorage.setItem('upu-nuvem-repo',final)}catch(e){}return final}
function abrir(){let w=document.getElementById('nuvem-painel');if(w)w.remove();
  w=document.createElement('div');w.id='nuvem-painel';w.style.cssText='position:fixed;inset:0;z-index:80;background:var(--p);color:var(--fg);display:flex;flex-direction:column';
  w.innerHTML='<div class="lin" style="padding:8px;justify-content:space-between;border-bottom:1px solid var(--l);margin:0"><b>☁️ Backup de tudo</b><button class="bt mini" data-x>✕</button></div><div style="flex:1;overflow:auto;padding:10px">'+
   '<p class="m" style="margin-top:0">Leva: conversas, 🧠 cérebro, ajustes, prontos, 📝 rascunho, preferências, o projeto aberto e as conversões.</p>'+
   '<label class="m" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="nv-proj" checked style="width:auto"> levar o projeto aberto e as conversões</label>'+
   '<label class="m" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="nv-seg" checked style="width:auto"> 🔑 levar as chaves de IA, o token do GitHub e o código do terminal — <b>trancados com senha</b>, só no arquivo baixado (na nuvem nunca vão)</label>'+
   '<h3>💾 No aparelho</h3><div class="lin"><button class="bt f" data-exp>⬇ Baixar backup completo</button><label class="bt" style="cursor:pointer">📂 Importar backup<input type="file" id="nv-imp" accept=".json" hidden></label></div>'+
   '<h3>☁️ No GitHub</h3><p class="m">Escreva só um nome (ex.: <b>backup 1</b>). Se o repositório não existir, eu crio <b>PRIVADO</b> na sua conta. O token é o mesmo do 📁 Projeto ('+(ghTok()?'✅ guardado':'❌ falta pôr')+').</p>'+
   '<input id="nv-repo" placeholder="nome do backup (ex.: backup 1) — o resto eu faço" value="'+U.esc(repoBk())+'">'+
   '<label class="m" style="display:flex;gap:6px;align-items:center;font-weight:600"><input type="checkbox" id="nv-auto" style="width:auto"'+(autoLigado()?' checked':'')+'> ☁️ Salvar sozinho: depois de cada resposta manda as conversas para o GitHub (sempre no mesmo arquivo — o celular não guarda nada a mais)</label>'+
   '<div class="lin"><button class="bt f" data-up>☁️⬆ Mandar backup</button><button class="bt" data-down>☁️⬇ Puxar backup</button><button class="bt" data-conv>💬⬆ Mandar a conversa aberta (.md)</button></div>'+
   '<div id="nv-lista"></div><p class="m" id="nv-st"></p></div>';
  document.body.appendChild(w);const st=t=>{w.querySelector('#nv-st').textContent=t};
  w.querySelector('#nv-auto').onchange=async e=>{if(!ghTok()){e.target.checked=false;return st('❌ ponha o token do GitHub em 📁 Projeto primeiro')}if(e.target.checked){st('⏳ conferindo o repositório…');try{await repo()}catch(er){e.target.checked=false;return st('❌ '+er.message)}}try{localStorage.setItem('upu-nuvem-auto',e.target.checked?'1':'0')}catch(x){}st(e.target.checked?'✅ Ligado: depois de cada resposta vai sozinho para '+repoBk()+' (sk-um-por-um/ultimo.json).':'Desligado.');if(e.target.checked)agendar(1)};
  const repo=async()=>{const r=await acharRepo(w.querySelector('#nv-repo').value);w.querySelector('#nv-repo').value=r;return r};
  w.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
   try{
    if(b.dataset.x!==undefined)return w.remove();
    if(b.dataset.exp!==undefined){const d=await juntar(w.querySelector('#nv-proj').checked);
      if(w.querySelector('#nv-seg').checked){const seg=segredosAtuais();if(Object.keys(seg).length){const s1=prompt('🔑 Crie uma SENHA para trancar as chaves neste backup (guarde ela! sem a senha as chaves não voltam):');if(!s1)return st('Cancelado. (Para baixar sem as chaves, desmarque o 🔑.)');if(prompt('Repita a senha:')!==s1)return st('❌ As senhas não batem. Tente de novo.');d.segredos=await trancar(seg,s1)}}baixar('um-por-um-backup-'+new Date().toISOString().slice(0,16).replace(/[:T]/g,'-')+'.json',new Blob([JSON.stringify(d,null,1)],{type:'application/json'}));return st('⬇ Backup baixado: '+Object.keys(d.conversas).length+' conversa(s)'+(d.projeto?' + projeto':'')+(d.conversoes?' + conversões':'')+(d.segredos?' + 🔑 chaves trancadas':'')+'.')}
    if(b.dataset.up!==undefined){const r=await repo();st('⏳ mandando…');const d=await juntar(w.querySelector('#nv-proj').checked),txt=JSON.stringify(d,null,1),q=new Date().toISOString().slice(0,16).replace(/[:T]/g,'-');
      await mandar(r,'sk-um-por-um/backup-'+q+'.json',txt,'backup Um por Um '+q);await mandar(r,'sk-um-por-um/ultimo.json',txt,'backup Um por Um (último)');
      return st('✅ Backup no GitHub: sk-um-por-um/backup-'+q+'.json ('+Object.keys(d.conversas).length+' conversa(s)). Chaves NÃO foram.')}
    if(b.dataset.down!==undefined){const r=await repo();st('⏳ procurando backups…');const l=await gh('/repos/'+r+'/contents/sk-um-por-um');if(!l||!l.length)return st('Nenhum backup nesse repositório ainda.');
      const bk=l.filter(x=>/\.json$/.test(x.name)).sort((a,b)=>b.name.localeCompare(a.name));
      let vers=[];try{vers=await gh('/repos/'+r+'/commits?path=sk-um-por-um/ultimo.json&per_page=40')||[]}catch(e){}
      w.querySelector('#nv-lista').innerHTML='<p class="m">Toque no que quer puxar. <b>Puxar SOMA ao que já tem — não apaga nada daqui.</b></p>'+bk.slice(0,30).map(x=>'<div class="lin" style="margin:2px 0"><button class="bt mini" data-puxar="'+U.esc(x.path)+'">☁️⬇ '+U.esc(x.name)+'</button></div>').join('')+
        (vers.length?'<p class="m" style="margin-top:8px"><b>🕘 Versões antigas do "ultimo.json"</b> (o GitHub guarda todas — se algo sumiu, está aqui):</p>'+vers.map(v=>'<div class="lin" style="margin:2px 0"><button class="bt mini" data-ver="'+U.esc(v.sha)+'">🕘 '+U.esc(new Date(v.commit.author.date).toLocaleString('pt-BR'))+' — '+U.esc((v.commit.message||'').slice(0,40))+'</button></div>').join(''):'');return st('')}
    if(b.dataset.ver){const r=await repo();st('⏳ trazendo a versão antiga…');const f=await gh('/repos/'+r+'/contents/sk-um-por-um/ultimo.json?ref='+b.dataset.ver);const d=JSON.parse(await lerConteudo(r,f));const n=await aplicar(d);st('✅ Versão antiga trazida: '+n+' conversa(s) nova(s)/maior(es) ('+totalMsgs(d.conversas)+' mensagens nela). Recarregando…');return setTimeout(()=>location.reload(),1500)}
    if(b.dataset.puxar){const r=await repo();st('⏳ puxando…');const f=await gh('/repos/'+r+'/contents/'+b.dataset.puxar.split('/').map(encodeURIComponent).join('/'));const d=JSON.parse(await lerConteudo(r,f));const n=await aplicar(d);st('✅ Puxado: '+n+' conversa(s) nova(s)/maior(es)'+(aplicar.extra||'')+'. Recarregando…');return setTimeout(()=>location.reload(),1200)}
    if(b.dataset.conv!==undefined){const r=await repo();const c=U.ia&&U.ia.conversaAberta&&U.ia.conversaAberta();if(!c||!(c.msgs||[]).length)return st('Abra uma conversa com mensagens primeiro.');st('⏳ mandando…');const nome='sk-um-por-um/conversas/'+slug(c.titulo)+'.md';await mandar(r,nome,convMd(c),'conversa: '+(c.titulo||''));return st('✅ Conversa no GitHub: '+nome)}
   }catch(er){st('❌ '+(/Failed to fetch/.test(er.message)?'sem internet (confira o Wi-Fi)':er.message))}};
  w.querySelector('#nv-imp').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const n=await aplicar(JSON.parse(await f.text()));st('✅ Importado: '+n+' conversa(s)'+(aplicar.extra||'')+'. Recarregando…');setTimeout(()=>location.reload(),1200)}catch(er){st('❌ '+er.message)}}}
/* ---------- 24/12-N: ☁️ salvar sozinho + trazer tudo num aparelho novo ---------- */
function autoLigado(){try{return localStorage.getItem('upu-nuvem-auto')==='1'}catch(e){return false}}
let timer=null,mandando=false,ultimoTxt='';
function aviso(t){let a=document.getElementById('nv-aviso');if(!a){a=document.createElement('div');a.id='nv-aviso';a.style.cssText='position:fixed;right:8px;bottom:8px;z-index:90;background:#fff;color:#14532d;border:1px solid #16a34a;border-radius:10px;padding:4px 8px;font:12px system-ui;opacity:.92;pointer-events:none';document.body.appendChild(a)}a.textContent=t;clearTimeout(aviso.t);aviso.t=setTimeout(()=>a.remove(),4000)}
function agendar(seg){if(!autoLigado()||!ghTok()||!repoBk())return;clearTimeout(timer);timer=setTimeout(salvarSozinho,(seg||20)*1000)}
async function salvarSozinho(){if(mandando){agendar(15);return}mandando=true;
  try{const d=await juntar(true);const txt=JSON.stringify(d);if(txt===ultimoTxt){mandando=false;return}
    const meus=totalMsgs(d.conversas);if(!meus){mandando=false;return} // aparelho vazio: não manda nada
    const f=await gh('/repos/'+repoBk()+'/contents/sk-um-por-um/ultimo.json');
    if(f){let rem=null;try{rem=JSON.parse(await lerConteudo(repoBk(),f)).conversas}catch(e){}
      const falta=rem?Object.entries(rem).filter(([id,c])=>!d.conversas[id]||((c.msgs||[]).length>((d.conversas[id].msgs)||[]).length)).length:0;
      if(falta){aviso('☁️ NÃO salvei: no GitHub tem '+falta+' conversa(s) que não estão aqui. Abra ☁️ e toque ☁️⬇ Puxar (soma, não apaga).');mandando=false;return}}
    if(txt.length>40e6){aviso('☁️ grande demais para salvar sozinho — use ☁️⬆ Mandar sem o projeto');mandando=false;return}
    await mandar(repoBk(),'sk-um-por-um/ultimo.json',txt,'salvo sozinho '+new Date().toISOString().slice(0,16));ultimoTxt=txt;aviso('☁️ salvo no GitHub')}
  catch(e){aviso('☁️ não salvou: '+(/Failed to fetch/.test(e.message)?'sem internet':e.message).slice(0,80))}
  mandando=false}
// toda vez que as conversas são gravadas, agenda o envio (espera 20 s parado para juntar várias mudanças)
const guardarOrig=U.guardar;U.guardar=async function(k,v){const r=await guardarOrig.apply(this,arguments);if(k==='upu-conversas'||k==='upu-cerebro')agendar(20);return r};
// aparelho novo/vazio: oferece trazer tudo do GitHub
setTimeout(async()=>{try{if(!ghTok()||!repoBk())return;const c=await U.ler('upu-conversas').catch(()=>null);if(c&&Object.values(c).some(x=>(x.msgs||[]).length))return;
  const f=await gh('/repos/'+repoBk()+'/contents/sk-um-por-um/ultimo.json');if(!f)return;
  if(!confirm('☁️ Achei o seu último backup no GitHub ('+repoBk()+'). Trazer TUDO para cá agora (conversas, cérebro, ajustes, projeto)?'))return;
  const txt=await lerConteudo(repoBk(),f);const n=await aplicar(JSON.parse(txt));alert('✅ Trazido: '+n+' conversa(s)'+(aplicar.extra||'')+'. As chaves de IA você põe de novo neste aparelho (elas nunca vão para o GitHub).');location.reload()}catch(e){}},2500);
U.nuvem={abrir,juntar,aplicar,salvarSozinho,agendar};
})(window.U);
