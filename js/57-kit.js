/* 57-kit (24/12-L) · 🧰 KIT — botões prontos, um toque e vai (resultado na pasta Download)
   📚 Juntar tudo em 1 .md · 📦 .zip · 🧪 Checar sintaxe e imports · 🔁 TSX → JS SEM IA (TypeScript de verdade)
   🧱 Modularizar: o que já é JS vira módulo no 📝 Rascunho e a IA faz SÓ o index + moldura (gasta pouco). */
(function(U){'use strict';
let el,conv=null;
const CDN_TS='https://cdn.jsdelivr.net/npm/typescript@5.6.3/lib/typescript.js',CDN_AC='https://cdn.jsdelivr.net/npm/acorn@8.14.0/dist/acorn.js';
function lib(src,ok){return ok()?Promise.resolve(true):new Promise(r=>{const s=document.createElement('script');s.src=src;s.onload=()=>r(!!ok());s.onerror=()=>r(false);document.head.appendChild(s)})}
const arqs=()=>U.proj.arquivos||{},nomeProj=()=>(U.proj.nome||'projeto').replace(/[^\w.-]+/g,'-');
const CODIGO=/\.(m?[jt]sx?|cjs|html?|css|scss|json|md|py|sh|vue|svelte|txt|yml|yaml|toml|sql|env\.example)$/i;
function st(t,ruim){const s=U.$('#kit-st',el);if(s){s.textContent=t;s.style.color=ruim?'var(--ruim,#cf222e)':''}}
/* 📚 juntar */
function juntarMD(soCodigo){const a=arqs(),ks=Object.keys(a).sort().filter(k=>!soCodigo||/\.(m?[jt]sx?|cjs|html?|css|json)$/i.test(k));
 const L=['# 📚 '+(U.proj.nome||'Projeto')+' — tudo junto','','> '+ks.length+' arquivo(s) · juntado no SK Um por Um em '+new Date().toLocaleString('pt-BR'),'','## 🗂 Arquivos','',...ks.map(k=>'- `'+k+'` ('+U.tam(a[k].length)+')'),''];
 ks.forEach(k=>{const t=a[k];L.push('---','','## 📄 '+k,'');if(t.length>400000){L.push('_(grande demais: '+U.tam(t.length)+' — ficou de fora)_','');return}const f=t.includes('```')?'~~~~':'```';L.push(f+(U.ext(k)||''),t,f,'')});
 return L.join('\n')}
/* 🧪 checar */
function equilibrio(t){const st=[],par={')':'(',']':'[','}':'{'};let i=0,n=t.length,l=1,q=null;while(i<n){const c=t[i],nx=t[i+1];if(c==='\n')l++;
 if(q){if(c==='\\'){i+=2;continue}if(c===q)q=null;i++;continue}if(c==='/'&&nx==='/'){while(i<n&&t[i]!=='\n')i++;continue}if(c==='/'&&nx==='*'){i+=2;while(i<n&&!(t[i]==='*'&&t[i+1]==='/')){if(t[i]==='\n')l++;i++}i+=2;continue}
 if(c==='"'||c==="'"||c==='`'){q=c;i++;continue}if('([{'.includes(c))st.push([c,l]);else if(par[c]){const u=st.pop();if(!u||u[0]!==par[c])return{linha:l,msg:'"'+c+'" fechando sem ter aberto'}}i++}
 if(st.length){const u=st[st.length-1];return{linha:u[1],msg:'"'+u[0]+'" aberto e nunca fechado'}}return null}
function checarUm(k,t){try{
 if(/\.(tsx?|jsx)$/i.test(k)){if(!window.ts)return equilibrio(t);const r=ts.transpileModule(t,{fileName:k,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.Preserve,target:ts.ScriptTarget.ES2020}});const d=(r.diagnostics||[])[0];if(!d)return null;const lc=d.file?ts.getLineAndCharacterOfPosition(d.file,d.start):{line:-1};return{linha:lc.line+1,msg:ts.flattenDiagnosticMessageText(d.messageText,' ')}}
 if(/\.(m?js|cjs)$/i.test(k)){if(window.acorn){try{acorn.parse(t,{ecmaVersion:'latest',sourceType:/^\s*(import|export)\b/m.test(t)?'module':'script',allowHashBang:true,allowReturnOutsideFunction:true,allowAwaitOutsideFunction:true});return null}catch(e){return{linha:e.loc?e.loc.line:0,msg:e.message.replace(/\s*\(\d+:\d+\)$/,'')}}}return equilibrio(t)}
 if(/\.json$/i.test(k)){JSON.parse(t);return null}
 if(/\.(css|scss)$/i.test(k))return equilibrio(t);
 }catch(e){return{linha:0,msg:e.message}}return null}
function resolver(base,rel){const pt=(base.includes('/')?base.slice(0,base.lastIndexOf('/')+1):'')+rel;const o=[];pt.split('/').forEach(x=>{if(x==='..')o.pop();else if(x&&x!=='.')o.push(x)});return o.join('/')}
function importsQuebrados(){const a=arqs(),ks=Object.keys(a),set=new Set(ks),alias=['client/src/','src/',''].filter(p=>!p||ks.some(k=>k.startsWith(p))),r=[];
 const existe=c=>['','.ts','.tsx','.js','.jsx','.json','.css','/index.ts','/index.tsx','/index.js','/index.jsx'].some(e=>set.has(c+e));
 ks.filter(k=>/\.(m?[jt]sx?)$/i.test(k)).forEach(k=>{const re=/(?:import[^'"]*?from\s*|import\s*\(\s*|require\(\s*|import\s+)['"]([^'"]+)['"]/g;let m;while((m=re.exec(a[k]))){const s=m[1];let c=null;if(s[0]==='.')c=resolver(k,s);else if(/^[@~]\//.test(s))c=alias.map(p=>p+s.slice(2)).find(existe)||alias[0]+s.slice(2);else continue;if(!existe(c))r.push('⚠️ '+k+' → "'+s+'" (não achei no projeto)')}});return r}
async function checar(){const a=arqs(),ks=Object.keys(a).sort();if(!ks.length)return st('Abra um projeto primeiro (📁).',true);st('🧪 conferindo…');
 const temTS=ks.some(k=>/\.(tsx?|jsx)$/i.test(k));await lib(CDN_AC,()=>window.acorn);if(temTS)await lib(CDN_TS,()=>window.ts);
 const erros=[];let ok=0,n=0;ks.forEach(k=>{if(!/\.(m?[jt]sx?|cjs|json|css|scss)$/i.test(k))return;n++;const e=checarUm(k,a[k]);if(e)erros.push('❌ '+k+(e.linha?' — linha '+e.linha:'')+'\n    '+e.msg);else ok++});
 const imp=importsQuebrados();
 const txt=['🧪 '+(U.proj.nome||'Projeto')+' — '+ok+' de '+n+' arquivo(s) sem erro de escrita'+(window.acorn?'':' (leitor simples: sem internet)'),'',...(erros.length?['ERROS DE ESCRITA:',...erros,'']:[]),...(imp.length?['IMPORTS QUE NÃO EXISTEM NO PROJETO ('+imp.length+'):',...imp.slice(0,60),'']:[]),(!erros.length&&!imp.length?'🎉 Tudo bem escrito e ligado.':''),'ℹ️ Isto vê se está BEM ESCRITO e LIGADO. Se faz a coisa certa, só 👁 Testar mostra.'].join('\n');
 U.$('#kit-saida',el).hidden=false;U.$('#kit-saida pre',el).textContent=txt;st(erros.length?'❌ '+erros.length+' erro(s) de escrita':'✅ conferido')}
/* 🔁 TSX → JS sem IA */
async function tsx2js(modo){const a=arqs(),ks=Object.keys(a);const alvo=ks.filter(k=>/\.(tsx?|mts|cts)$/i.test(k)&&!/\.d\.ts$/i.test(k));if(!alvo.length)return st('Este projeto não tem .ts/.tsx.',true);
 st('⏳ carregando o conversor (TypeScript)…');if(!(await lib(CDN_TS,()=>window.ts)))return st('Precisa de internet na 1ª vez para o conversor.',true);
 const novo={},falhas=[];const jsxOut=modo==='jsx'?ts.JsxEmit.Preserve:ts.JsxEmit.React;
 ks.forEach(k=>{if(/\.d\.ts$/i.test(k))return;if(!alvo.includes(k)){novo[k]=a[k];return}
  try{let out=ts.transpileModule(a[k],{fileName:k,compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020,jsx:jsxOut,jsxFactory:'React.createElement',removeComments:false,verbatimModuleSyntax:false,isolatedModules:true}}).outputText;
   if(modo==='js'&&/\.tsx$/i.test(k)&&!/\bimport\s+(\*\s+as\s+)?React\b/.test(out))out='import React from "react";\n'+out;
   const nk=k.replace(/\.tsx$/i,modo==='jsx'?'.jsx':'.js').replace(/\.(ts|mts|cts)$/i,'.js');novo[nk]=out}catch(e){falhas.push(k+': '+e.message);novo[k]=a[k]}});
 // as referências a .ts/.tsx nos textos (index.html, vite) passam para o novo nome
 Object.keys(novo).forEach(k=>{if(/\.(html|json|m?js|jsx)$/i.test(k))novo[k]=novo[k].replace(/(["'(\/][\w./@-]+)\.tsx(["')?])/g,'$1'+(modo==='jsx'?'.jsx':'.js')+'$2').replace(/(["'(\/][\w./@-]+)\.ts(["')?])/g,'$1.js$2')});
 conv={nome:(U.proj.nome||'projeto')+'-js',arquivos:novo,n:alvo.length,falhas};
 U.$('#kit-conv',el).hidden=false;U.$('#kit-conv-txt',el).textContent='✅ '+alvo.length+' arquivo(s) convertido(s) SEM IA'+(falhas.length?' · ⚠ '+falhas.length+' ficaram como estavam':'')+'. O resto do projeto foi junto, igual.';st('🔁 pronto')}
/* ✂️ separar um HTML grande (ex.: o que sai do ⚛️ TSX → HTML do Caça-Bug) — SEM IA */
function htmlGrande(){const a=arqs();return Object.keys(a).filter(k=>/\.html?$/i.test(k)&&/<script(?![^>]*\ssrc=)[^>]*>[\s\S]{200,}?<\/script>/i.test(a[k])).sort((x,y)=>a[y].length-a[x].length)[0]||null}
function separarHTML(){const a=arqs(),k=htmlGrande();if(!k)return st('Não achei um HTML grande com scripts dentro.',true);
 const h=a[k],pasta=(k.includes('/')?k.slice(0,k.lastIndexOf('/')+1):'')+'separado/';const novo={};let ns=0,nc=0;const ordem=[];
  // 1º os scripts (assim um <style> escrito DENTRO do JavaScript não é confundido com estilo de verdade)
 let corpo=h.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi,(m,at,c)=>{if(/\ssrc=/.test(at)||!c.trim())return m;if(/type=["']?(application\/(ld\+)?json|text\/(template|x-))/i.test(at)){return m}ns++;const n='js/parte-'+String(ns).padStart(2,'0')+'.js';novo[pasta+n]=c.trim()+'\n';ordem.push(n);return '<script src="'+n+'"'+(/type=["']module["']/i.test(at)?' type="module"':'')+'></'+'script>'});
 corpo=corpo.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi,(m,c)=>{nc++;const n='css/estilo-'+nc+'.css';novo[pasta+n]=c.trim()+'\n';return '<link rel="stylesheet" href="'+n+'">'});
 novo[pasta+'index.html']=corpo;
 novo[pasta+'LEIA-SEPARADO.md']='# ✂️ '+k+' separado (sem IA)\n\n- '+ns+' script(s) → js/parte-NN.js (na MESMA ordem do original)\n- '+nc+' estilo(s) → css/estilo-N.css\n- index.html = a tela, chamando os arquivos acima\n\nAbra o index.html (👁 Testar): deve funcionar igual ao original. Depois use 🧱 Modularizar.\n';
 Object.assign(U.proj.arquivos,novo);U.salvar();U.emit('projeto');
 st('✂️ '+k+' → '+ns+' script(s) e '+nc+' estilo(s) em '+pasta+' (o original ficou igual). Teste o '+pasta+'index.html em 📁 e depois 🧱 Modularizar.');}
/* 🧱 modularizar (moldura) */
function assinatura(t){return(String(t).match(/^\s*export\s+(default\s+)?(async\s+)?(function\*?|const|class|let)?\s*\w*/gm)||[]).slice(0,8).map(x=>x.trim()).join(' · ')}
function modularizar(){const a=arqs(),ks=Object.keys(a).filter(k=>/\.(m?jsx?|css|html?)$/i.test(k)&&!/(^|\/)(node_modules|dist|build)\//.test(k)).sort();if(!ks.length)return st('Não tem .js/.jsx no projeto. Use antes 🔁 TSX → JS.',true);
 const M=U.MOLDE||{};let n=0;
 if(!confirm('🧱 Modularizar\n\n1) Põe o MOLDE pronto no 📝 Rascunho (index, CSS, núcleo, 📂 importar que RECEBE projetos) — SEM IA.\n2) Copia os '+ks.length+' arquivo(s) JS/CSS/HTML para o Rascunho em base/ — SEM IA.\n3) Escreve na caixa da IA um pedido CURTO: só os MÓDULOS que ligam a base ao molde (ela recebe a LISTA dos arquivos, não o código inteiro).\n\nContinuar?'))return;
 ks.forEach(k=>{if(U.rascunho&&U.rascunho.guardarBase)n+=U.rascunho.guardarBase('base/'+k,a[k])?1:0});
 // 24/12-M: o MOLDE pronto vai inteiro para o Rascunho (index, css, núcleo, 📂 importar = já RECEBE projeto, iniciar) — sem IA
 let nm=0;if(U.rascunho&&U.rascunho.guardarArquivo)Object.keys(M).forEach(f=>{if(f==='js/20-arquivos.js')return;if(U.rascunho.guardarArquivo(f,M[f]))nm++});
 const lista=ks.map(k=>'- '+k+' ('+U.tam(a[k].length)+')'+(assinatura(a[k])?' → exporta: '+assinatura(a[k]):'')).join('\n');
 const padrao=(M['docs/PADRAO.md']||'').slice(0,6000);
 const pedido='🧱 MODULARIZAR no MOLDE MODULAR SK (jeito do Caça-Bug).\n\nO projeto "'+(U.proj.nome||'')+'" JÁ está em JavaScript (está no meu 📝 Rascunho em base/). NÃO reescreva esses arquivos.\nO MOLDE já está pronto no Rascunho (index.html, css/app.css, js/00-nucleo.js, js/10-importar.js — que já recebe projetos —, js/99-iniciar.js, js/lib/jszip.min.js). NÃO reescreva o molde.\nFaça SÓ isto, UM arquivo por bloco de código, com a 1ª linha /* arquivo: caminho */:\n1. o PLANO: quais abas o app terá e qual arquivo da base vira cada módulo js/NN-nome.js (só a lista);\n2. cada módulo js/NN-nome.js (NN de 30 a 89): registra a aba no APP (como no padrão) e usa as funções do arquivo da base (copie da base SÓ o necessário, sem inventar);\n3. as linhas <script src="js/NN-nome.js"></script> que entram no index.html (só as linhas, entre o 10-importar e o 99-iniciar).\nSe algo da base depender de servidor (/api/...), avise numa lista no fim.\nTermine com TERMINOU.\n\nARQUIVOS DA BASE:\n'+lista+'\n\nPADRÃO (docs/PADRAO.md):\n'+padrao;
 U.abrirAba('ia');setTimeout(()=>{if(U.escreverNaCaixa)U.escreverNaCaixa(pedido);U.aviso('🧱 Molde ('+nm+' arquivos) + '+n+' da base no 📝 Rascunho. O pedido está na caixa (~'+Math.round(pedido.length/4).toLocaleString('pt-BR')+' tokens): revise e toque ➤. Depois use 📝 Guardar todos na resposta.','ok',9000)},250)}
function desenhar(){const ks=Object.keys(arqs());el.innerHTML='<div class="c"><h2>🧰 Kit — um toque e vai</h2><p class="m" style="margin:0 0 8px">'+(ks.length?'Projeto: <b>'+U.esc(U.proj.nome||'')+'</b> · '+ks.length+' arquivos':'Abra um projeto em 📁 Projeto (ou receba do Caça-Bug).')+'. Tudo sem IA, menos o 🧱 (que gasta pouco).</p>'+
 '<div class="lin"><button class="bt" id="kit-md">📚 Juntar tudo em 1 .md</button><button class="bt" id="kit-md2">📚 Só o código em 1 .md</button><button class="bt" id="kit-zip">📦 Baixar .zip</button><button class="bt" id="kit-chk">🧪 Checar sintaxe e imports</button></div>'+
 '<h3 style="margin-top:12px">🔁 TSX → JS (sem IA, sem inventar)</h3><p class="m" style="margin:0 0 6px">Usa o conversor do próprio TypeScript, arquivo por arquivo. Precisa de internet na 1ª vez.</p><div class="lin"><button class="bt f" id="kit-jsx">🔁 Converter mantendo JSX (.jsx)</button><button class="bt" id="kit-js">🔁 Converter para JS puro (.js)</button></div>'+
 '<div id="kit-conv" class="card" hidden style="margin-top:8px"><div id="kit-conv-txt"></div><div class="lin" style="margin-top:6px"><button class="bt f" id="kit-conv-abrir">📂 Abrir o convertido como projeto</button><button class="bt" id="kit-conv-zip">⬇ .zip do convertido</button></div></div>'+
 '<h3 style="margin-top:12px">✂️ Separar um HTML grande (sem IA)</h3><p class="m" style="margin:0 0 6px">Para o que sai do <b>⚛️ TSX → HTML</b> do Caça-Bug (a "prateleira"): os scripts viram js/parte-NN.js (na mesma ordem) e os estilos viram css/. O original fica igual.</p><div class="lin"><button class="bt" id="kit-sep">✂️ Separar o HTML grande</button></div><h3 style="margin-top:12px">🧱 Modularizar (padrão Caça-Bug)</h3><p class="m" style="margin:0 0 6px">O <b>molde pronto</b> (index, CSS, núcleo e o 📂 importar que <b>recebe projetos</b>) e o seu JS vão para o 📝 Rascunho <b>sem IA</b>. A IA faz <b>só os módulos</b> que ligam um ao outro — recebe a lista dos arquivos, não o código inteiro. Depois: 📝 Guardar todos → 📝 Rascunho → ▶ Prévia → ⬇ .zip.</p><div class="lin"><button class="bt f" id="kit-mod">🧱 Modularizar este projeto</button>'+(U.rascunho?'<button class="bt" id="kit-rasc">📝 Abrir o Rascunho</button>':'')+'</div>'+
 '<div id="kit-st" class="m" style="margin-top:8px"></div><div id="kit-saida" class="card" hidden style="margin-top:8px"><pre style="white-space:pre-wrap;margin:0;font-size:12.5px"></pre></div></div>';
 const $=s=>U.$(s,el),precisa=()=>{if(!Object.keys(arqs()).length){st('Abra um projeto primeiro (📁).',true);return false}return true};
 $('#kit-md').onclick=()=>{if(precisa()){U.baixar(nomeProj()+'-junto.md',juntarMD(false));st('📚 Baixado: '+nomeProj()+'-junto.md (pasta Download)')}};
 $('#kit-md2').onclick=()=>{if(precisa()){U.baixar(nomeProj()+'-codigo.md',juntarMD(true));st('📚 Baixado: '+nomeProj()+'-codigo.md')}};
 $('#kit-zip').onclick=async()=>{if(!precisa())return;if(!window.JSZip)return st('Sem o JSZip.',true);const z=new JSZip();Object.entries(arqs()).forEach(([k,t])=>z.file(k,t));U.baixar(nomeProj()+'.zip',await z.generateAsync({type:'blob'}));st('📦 Baixado: '+nomeProj()+'.zip')};
 $('#kit-chk').onclick=checar;$('#kit-jsx').onclick=()=>precisa()&&tsx2js('jsx');$('#kit-js').onclick=()=>precisa()&&tsx2js('js');
 $('#kit-conv-abrir').onclick=()=>{if(!conv)return;if(!confirm('Abrir "'+conv.nome+'" no lugar do projeto atual? (o original continua no GitHub/zip de onde veio)'))return;const nm=conv.nome;U.proj={nome:nm,arquivos:conv.arquivos,origem:'convertido sem IA'};U.conv={};U.salvar();U.emit('projeto');desenhar();st('📂 Aberto: '+nm+'. Agora: 👁 Testar os arquivos em 📁, ou 🧱 Modularizar.')};
 $('#kit-conv-zip').onclick=async()=>{if(!conv||!window.JSZip)return;const z=new JSZip();Object.entries(conv.arquivos).forEach(([k,t])=>z.file(k,t));U.baixar(conv.nome.replace(/[^\w.-]+/g,'-')+'.zip',await z.generateAsync({type:'blob'}));st('⬇ Baixado o convertido.')};
 $('#kit-mod').onclick=()=>precisa()&&modularizar();$('#kit-sep').onclick=()=>precisa()&&separarHTML();if($('#kit-rasc'))$('#kit-rasc').onclick=()=>U.rascunho.abrir();
 if(conv){$('#kit-conv').hidden=false;$('#kit-conv-txt').textContent='✅ '+conv.n+' arquivo(s) convertido(s) SEM IA.'}}
U.kit={montar(e){el=e;desenhar();U.on('projeto',()=>{conv=null;desenhar()})},juntarMD,tsx2js,checar};
})(window.U);
