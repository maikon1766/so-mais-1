# ⚡ Comandos do Termux — guia completo

> **O jeito fácil:** no **SK Um por Um**, aba **⌨️ Terminal** → **🔌 Ligar**. Embaixo aparece **⚡ Comandos prontos**: é só **apertar** que roda sozinho. Este guia é o mesmo conteúdo, caso você queira ver ou colar à mão.

---

## Antes de tudo: ligar o terminal no Um por Um

O Um por Um conversa com o Termux por uma "janela" (o `ttyd`). Se o 🔌 Ligar não conectar, veja **❓ Como ligar**, dentro da aba Terminal.

---

## ⚖️ Jurídico no celular, igual ao do computador

No celular, **o Termux faz o papel do .exe**: ele liga o motor (a IA com as regras, a voz do Francisco e o microfone).

### 1️⃣ Dar acesso à pasta Download (só na 1ª vez)
```
termux-setup-storage
```
O Termux pede licença: toque **PERMITIR**.

### 2️⃣ Instalar o jurídico (1ª vez, demora de 10 a 20 minutos)
Antes, baixe o `.zip` do jurídico pelo instalador (ele vai para a pasta Download). O comando **pega sozinho o mais novo**:
```
Z=$(ls -t /sdcard/Download/SK-Juridico-*.zip 2>/dev/null | head -1); if [ -z "$Z" ]; then echo "❌ Não achei SK-Juridico-*.zip na pasta Download."; else echo "📦 Usando: $Z"; pkg install -y nodejs unzip && rm -rf ~/juridico && mkdir -p ~/juridico && unzip -q "$Z" -d ~/juridico && cd ~/juridico/*/ && ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm install && npm run build && echo "✅ Jurídico instalado."; fi
```
- O jurídico vai para **dentro do Termux** (`~/juridico`), porque o Node não funciona direto na pasta Download.
- `ELECTRON_SKIP_BINARY_DOWNLOAD=1` pula o pedaço que só serve para o computador.

### 3️⃣ Ligar o jurídico (todas as vezes)
```
cd ~/juridico/*/ && mkdir -p ~/juridico-dados && termux-wake-lock; LOCAL_DATA_FILE=$HOME/juridico-dados/sk-juridico-local-data.json PORT=8080 LOCAL_MODE=1 npm start
```
- `termux-wake-lock` impede o Android de derrubar o Termux.
- O que o jurídico guarda fica em **`~/juridico-dados`**, fora da pasta dele. Assim, **atualizar nunca apaga** os seus dados.
- Quando ligar, abra no Chrome **`http://localhost:8080`** (ou toque **👁 8080** no Um por Um).
- Para virar app: no Chrome, **⋮ → Instalar app**. Fica igual ao do computador, mas **só responde com o Termux ligado**.

### ⏹ Parar
Aperte **Ctrl+C** no terminal (ou o botão **⏹ Parar** nos Comandos prontos).

### 🔄 Atualizar (quando baixar um .zip novo do jurídico)
```
Z=$(ls -t /sdcard/Download/SK-Juridico-*.zip 2>/dev/null | head -1); [ -n "$Z" ] && rm -rf ~/juridico && mkdir -p ~/juridico && unzip -q "$Z" -d ~/juridico && cd ~/juridico/*/ && ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm install && npm run build && echo "✅ Atualizado."
```
Os seus dados continuam em `~/juridico-dados`.

> **Sem Termux:** o **APK novo** do jurídico (feito do pacote 24-12-L em diante) responde sozinho pelo plano B, só sem a voz e o microfone.

---

## 🧹 Limpar a pasta Download (nada é apagado sem você confirmar)

Tudo o que "limpa" só **move** para `Download/_PARA_APAGAR`. Você confere e só depois apaga.

### Mover as cópias repetidas — "(1)", "(2)"…
```
mkdir -p /sdcard/Download/_PARA_APAGAR; n=0; for f in /sdcard/Download/*\ \([0-9]*\).*; do [ -e "$f" ] || continue; mv -n "$f" /sdcard/Download/_PARA_APAGAR/ && n=$((n+1)); done; echo "✅ $n cópia(s) movida(s)."
```

### Versões velhas (com o 🔎 Comparador de Versões)
1. Abra o **Comparador de Versões** e escolha a pasta Download.
2. Toque **📋 Copiar o comando do Termux**.
3. No Um por Um, toque **🔎 Rodar o comando que o Comparador copiou**. Ele mostra o comando e pergunta antes de rodar.

### Ver o que está em _PARA_APAGAR
```
ls -la /sdcard/Download/_PARA_APAGAR | head -80; du -sh /sdcard/Download/_PARA_APAGAR
```

### Devolver tudo (desfazer)
```
mv -n /sdcard/Download/_PARA_APAGAR/* /sdcard/Download/
```

### Apagar de vez (sem volta)
```
rm -rf /sdcard/Download/_PARA_APAGAR
```
No Um por Um, esse botão **pergunta antes**.

### Ver o espaço livre
```
df -h /sdcard | tail -1
```

---

## Se der erro
- **"Não achei SK-Juridico-*.zip":** baixe o .zip pelo instalador do jurídico primeiro.
- **"Permission denied" na Download:** rode de novo o 1️⃣ `termux-setup-storage`.
- **O Termux fechou sozinho:** abra de novo e toque 3️⃣ Ligar. O `termux-wake-lock` ajuda a não fechar.
- **Outro erro:** no Um por Um, toque **🤖 Mandar para a IA** (o terminal vai junto) ou tire um print e mande para o Claude.
