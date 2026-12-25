/* 72-prontos — ⚡ Comandos prontos: aperta e roda sozinho no terminal conectado (Termux).
   Nada é apagado sem você confirmar; "limpar" só MOVE para Download/_PARA_APAGAR. */
(function(U){'use strict';
const DL='/sdcard/Download';
const ZIP='Z=$(ls -t '+DL+'/SK-Juridico-*.zip 2>/dev/null | head -1)';
const P=[
 {g:'⚖️ Jurídico no celular (igual ao do computador)'},
 {n:'1️⃣ Dar acesso à pasta Download (só a 1ª vez)',d:'O Termux pede licença: toque PERMITIR.',c:'termux-setup-storage'},
 {n:'2️⃣ Instalar o jurídico (1ª vez — demora 10 a 20 min)',d:'Pega sozinho o SK-Juridico-*.zip mais novo da Download, instala e monta.',c:ZIP+'; if [ -z "$Z" ]; then echo "❌ Não achei SK-Juridico-*.zip na pasta Download. Abra o instalador do jurídico e baixe o .zip primeiro."; else echo "📦 Usando: $Z"; pkg install -y nodejs unzip && rm -rf ~/juridico && mkdir -p ~/juridico && unzip -q "$Z" -d ~/juridico && cd ~/juridico/*/ && ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm install && npm run build && echo "✅ Jurídico instalado. Agora toque 3️⃣ Ligar o jurídico."; fi'},
 {n:'3️⃣ Ligar o jurídico',d:'Liga o motor. Quando aparecer que ligou, toque 👁 8080 lá em cima (ou abra localhost:8080 no Chrome e ⋮ → Instalar app).',c:'cd ~/juridico/*/ 2>/dev/null || { echo "❌ Ainda não instalado: toque 2️⃣ primeiro."; false; } && mkdir -p ~/juridico-dados && { [ -f sk-juridico-local-data.json ] && [ ! -f ~/juridico-dados/sk-juridico-local-data.json ] && cp sk-juridico-local-data.json ~/juridico-dados/; true; } && termux-wake-lock; echo "⚖️ Ligando… depois abra http://localhost:8080"; LOCAL_DATA_FILE=$HOME/juridico-dados/sk-juridico-local-data.json PORT=8080 LOCAL_MODE=1 npm start'},
 {n:'⏹ Parar o que está rodando (Ctrl+C)',d:'Desliga o jurídico (ou qualquer coisa ligada).',bruto:'\x03'},
 {n:'🔄 Atualizar o jurídico (quando baixar um .zip novo)',d:'Troca pelo .zip mais novo da Download. O que o jurídico guardou fica em ~/juridico-dados e NÃO é apagado.',c:ZIP+'; if [ -z "$Z" ]; then echo "❌ Não achei SK-Juridico-*.zip na Download."; else echo "📦 Usando: $Z"; mkdir -p ~/juridico-dados; for d in ~/juridico/*/; do [ -f "$d/sk-juridico-local-data.json" ] && [ ! -f ~/juridico-dados/sk-juridico-local-data.json ] && cp "$d/sk-juridico-local-data.json" ~/juridico-dados/; done; rm -rf ~/juridico && mkdir -p ~/juridico && unzip -q "$Z" -d ~/juridico && cd ~/juridico/*/ && ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm install && npm run build && echo "✅ Atualizado. Toque 3️⃣ Ligar o jurídico."; fi'},
 {g:'🧹 Limpar a pasta Download (nunca apaga sem perguntar)'},
 {n:'🧹 Mover as cópias repetidas — "(1)", "(2)"…',d:'Só MOVE para Download/_PARA_APAGAR. Nada é apagado.',c:'mkdir -p '+DL+'/_PARA_APAGAR; n=0; for f in '+DL+'/*\\ \\([0-9]*\\).*; do [ -e "$f" ] || continue; mv -n "$f" '+DL+'/_PARA_APAGAR/ && n=$((n+1)); done; echo "✅ $n cópia(s) repetida(s) movida(s) para Download/_PARA_APAGAR (nada foi apagado)."'},
 {n:'🔎 Rodar o comando que o Comparador copiou',d:'No Comparador de Versões toque "📋 Copiar o comando do Termux" e depois aperte aqui: eu mostro o comando e rodo.',cola:true},
 {n:'📂 Ver o que está em _PARA_APAGAR',c:'ls -la '+DL+'/_PARA_APAGAR 2>/dev/null | head -80; du -sh '+DL+'/_PARA_APAGAR 2>/dev/null || echo "(a pasta _PARA_APAGAR está vazia ou não existe)"'},
 {n:'↩ Devolver tudo de _PARA_APAGAR para a Download',c:'mv -n '+DL+'/_PARA_APAGAR/* '+DL+'/ 2>/dev/null; echo "✅ Devolvido para a Download."'},
 {n:'🗑 Apagar DE VEZ a pasta _PARA_APAGAR',d:'Pergunta antes. Depois de apagar não tem volta.',perigo:'Apagar DE VEZ tudo o que está em Download/_PARA_APAGAR? Não tem volta.',c:'du -sh '+DL+'/_PARA_APAGAR 2>/dev/null; rm -rf '+DL+'/_PARA_APAGAR && echo "✅ Apagado. Espaço liberado."'},
 {n:'💾 Ver o espaço livre do celular',c:'df -h /sdcard | tail -1 | awk \'{print "💾 Livre: "$4" de "$2" (usado "$5")"}\''}
];
U.prontos=function(cx){
  if(U.PC){cx.innerHTML='';return} // estes são do Termux (celular)
  cx.innerHTML='<div class="c"><h2>⚡ Comandos prontos <span class="m">(aperta e roda sozinho no terminal)</span></h2>'+
   P.map((p,i)=>p.g?'<h3 style="margin:12px 0 4px">'+U.esc(p.g)+'</h3>':'<div style="margin:6px 0"><button class="bt'+(p.perigo?'':' f')+'" data-pr="'+i+'" style="text-align:left">'+U.esc(p.n)+'</button>'+(p.d?'<div class="m" style="font-size:.85rem;margin:2px 0 0 4px">'+U.esc(p.d)+'</div>':'')+'</div>').join('')+
   '<p class="m" style="margin-top:10px">📖 O guia completo com todos estes comandos está em <b>docs/COMANDOS-TERMUX.md</b> (no 📁 Projeto do Um por Um, ou no pacote).</p></div>';
  cx.onclick=async e=>{const b=e.target.closest('[data-pr]');if(!b)return;const p=P[+b.dataset.pr];
    if(p.perigo&&!confirm('⚠ '+p.perigo))return;
    if(p.bruto){if(U.termBruto)U.termBruto(p.bruto);return}
    if(p.cola){let t='';try{t=await navigator.clipboard.readText()}catch(x){}if(!t||!/_PARA_APAGAR/.test(t)){t=prompt('Cole aqui o comando que o Comparador copiou:')||''}
      if(!t.trim())return;if(/\brm\s+-/.test(t)&&!confirm('Esse comando APAGA arquivos. Rodar mesmo?'))return;
      if(!confirm('Vou rodar no terminal:\n\n'+t.slice(0,600)+(t.length>600?'\n…':'')+'\n\nRodar?'))return;U.termMandar(t.trim().split('\n').join('; '));return}
    U.termMandar(p.c)};
};
})(window.U);
