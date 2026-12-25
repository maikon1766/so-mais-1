# 🔧 SK Um por Um 24/12-M — versão em pastas (modular)

Mesma coisa do arquivo único **SK-Um-por-Um-20-12-D.html**, só que separado em pedaços, para dar para mexer (ou pedir a uma IA) **um pedaço de cada vez**, sem quebrar o resto.

Abra o **index.html** (pelo navegador, pelo Mini SK, pelo Laboratório ou no APK).

## Onde está cada coisa
| Arquivo | O que faz |
|---|---|
| `index.html` | só a casca: abas e a ordem dos pedaços |
| `css/app.css` | cores, tema claro, tamanhos |
| `js/00-base.js` | o núcleo `U` (avisos, abas, utilidades) — carrega primeiro |
| `js/10-projeto.js` | 📂 importar o projeto (.zip / pasta) |
| `js/20-mapa.js` | 🗺 mapa de arquivos e **rotas** (o que chama o quê) |
| `js/30-fatiar.js` | corta arquivo grande em partes para a IA |
| `js/40-ia.js` | 🤖 chat da IA, chaves, prontos, 🎤 voz, 🙌 conversar falando, backup |
| `js/41-voz-kit.js` | 🗣 o servidorzinho da voz Francisco (instalado no Termux pelo botão) |
| `js/45-rascunho.js` | 📝 Rascunho: montar uma versão nova arquivo por arquivo com a IA |
| `js/46-molde.js` | 🧱 o Molde Modular SK (padrão Caça-Bug) que o Rascunho usa |
| `js/47-nuvem.js` | ☁️ backup de TUDO (aparelho e GitHub) — chaves nunca vão |
| `js/50-converter.js` | 🔁 converter arquivo por arquivo |
| `js/55-previa-viva.js` | 👁 prévia que roda o código (Babel) |
| `js/60-previa.js` | aba Prévia, erros e rotas que faltam |
| `js/70-terminal.js` | ⌨️ terminal (Termux/ttyd e programa do PC), 🤖 mostrar à IA, 🔁 automático |
| `js/99-app.js` | liga tudo no fim — carrega por último |
| `js/lib/jszip.min.js` | leitor de .zip (fica junto, funciona sem internet) |

## Regras para não quebrar
- A ORDEM dos `<script>` no `index.html` importa: `00-base` primeiro, `99-app` por último.
- Cada pedaço conversa com os outros só pelo `U` (ex.: `U.termMandar`, `U.aviso`).
- Quando a rota "quebra": o problema costuma estar em **20-mapa** (como acha as rotas) ou **60-previa** (rotas que faltam). Use também o **🧪 Testador de APIs**.

## 🆕 20/12-F — economia
- **📏 medidor** (na aba 🤖 IA, em cima do ➤ Mandar): mostra quanto vai em cada pedido, separado em regras, 🧠 memória, sua mensagem, 📁 projeto junto e conversa anterior. Quando a IA devolve o número **real**, aparece "entrada → resposta". **👁 Ver exatamente o que foi** mostra o texto inteiro que foi (sem a chave).
- **🔁 revezar se falhar** (ligado): se o Gemini der limite/erro, tenta outros modelos Gemini; depois as outras IAs que têm chave (Claude Haiku, Groq, OpenRouter…). Avisa quem respondeu.
- **Claude**: a chave `sk-ant-…` é reconhecida sozinha e usa o **Haiku** (o mais barato).
- Mensagens de erro antigas (❌) não vão mais junto para a IA.
- As "caixinhas" de código: quando a IA escreve código entre ``` ele vira uma caixa com **📋 Copiar** e **▶ Terminal**. Nada roda sozinho — só se você tocar.

## 🆕 20/12-G — 📝 Rascunho (montar uma versão nova juntando funções de outros códigos)
1. Aba 🤖 IA → **📝 Rascunho** → **📥 Pôr arquivos de base** (ex.: o Chat Leve e o Testar IA — pode ser .zip).
2. **📋 Pedido pronto**: escreve na caixa o jeito certo de pedir e anexa a base. Complete "o que eu quero" e mande.
3. A IA manda primeiro o PLANO (lista de arquivos). Depois, a cada **"próximo"**, um arquivo inteiro, com o nome na 1ª linha.
4. Em cada código toque **📝 Rascunho** (o nome do arquivo já vem certo).
5. No 📝 Rascunho: 👁 ver/editar, 📤 mandar um arquivo de volta para a IA corrigir, **▶ Prévia** (junta index.html + css + js e abre) e **⬇ Baixar .zip**.
- Conserto: nos códigos da IA, as quebras de linha viravam `<br>` (estragava 📋 Copiar e ▶ Terminal). Arrumado.

## 🆕 20/12-H — 🧱 Molde Modular SK (padrão do Caça-Bug)
No 📝 Rascunho, **🧱 Começar do molde** põe uma base pronta: `index.html` (abas sozinhas), `js/00-nucleo.js` (o `APP`: os módulos conversam por ele), `js/10-importar.js` (📂 importar .zip/pasta/arquivos e entregar a TODOS os módulos), `js/20-arquivos.js` (módulo de exemplo), `js/99-iniciar.js`, `css/app.css` (tema claro) e **`docs/PADRAO.md`** — as regras que a IA tem que seguir.
Depois: 📥 a base (os códigos de onde tirar funções) → **📋 Pedido pronto** (já anexa o PADRAO + núcleo + exemplo) → a IA cria só os módulos novos `js/NN-nome.js`. Sempre no mesmo padrão.

## 🆕 22/12-I — sua versão de conversa
- **Texto da IA organizado**: parágrafos, títulos, listas e negrito separados (não embola mais). Código continua em caixinha com 📋 / 📝 / ▶ Terminal.
- **☁️ Backup de tudo** (botão ☁️ na aba 🤖 IA, ou 📤 Exportar): conversas, 🧠 cérebro, ajustes, prontos, 📝 rascunho e preferências — e o projeto aberto, se quiser.
  - **No aparelho**: ⬇ baixar e 📂 importar.
  - **No GitHub** (repositório seu, PRIVADO): ☁️⬆ mandar backup, ☁️⬇ puxar backup, 💬⬆ mandar a conversa aberta como .md legível.
  - Importar/puxar **soma** ao que já tem; nada é apagado.
  - 🔐 **As chaves de IA e o token NUNCA vão** para backup nem GitHub: ficam só no aparelho.
- **🦙 Ollama** (botão na aba 🤖 IA): liga o Ollama pelo terminal (1ª vez instala) e passa a usar ele — grátis, no aparelho. Toque de novo para voltar à IA de antes.
- Voz: 🔊 liga/desliga a leitura; ⚙️ → 🗣 Ligar a voz pelo terminal (Francisco).


## 🆕 22/12-J — backup de TUDO
- ☁️ → **⬇ Baixar backup completo** leva: conversas, 🧠 cérebro, ajustes, prontos, 📝 rascunho, preferências, **o projeto aberto e as conversões**.
- 🔑 Marcado: leva também **as chaves de IA, o token do GitHub e o código do terminal**, **trancados com uma senha** (AES-GCM). Sem a senha, ninguém lê.
- **📂 Importar backup** pede a senha e põe tudo de volta (3 tentativas; Cancelar pula só as chaves).
- ☁️ No **GitHub** vai tudo **menos** os segredos (chaves e token nunca vão para a nuvem).

## 🆕 24/12-K — mais econômico e com teste
- 💬 **Caixas de código da IA:** além de 📋 / 📝 / ▶ Terminal, agora **👁 Testar** (roda aqui: HTML/CSS/JS na hora; JSX/TSX vira tela, precisa de internet) e **⬇** (baixa com a extensão certa).
- 💰 **Economia:** **🧠 lembrar 2/6/10/tudo** (quantas mensagens a IA recebe de volta), **✂️ códigos antigos** (código grande de mensagens antigas vira aviso curto) e **🗜 Resumir conversa** (a IA resume UMA vez; depois recebe só o resumo + as novas). O resumo aparece na conversa, dá para ✏️ editar ou 🗑 tirar. O 📏 medidor mostra tudo o que vai.
- 📁 **Projeto:** puxa por **🔗 link público** do GitHub (de qualquer conta, até `…/tree/ramo/pasta`); se o seu token for de outra conta, o repositório público abre sem ele. Cada arquivo tem **👁 Testar**, **⬇ Baixar** e, nos manuais `.md`, **📖 Ler** (com ▶ Terminal nos comandos).
- ⌨️ **Terminal:** **👁 Ver o que o terminal ligou** — o endereço do `npm run dev` vira botão (✨) e abre o projeto **aqui dentro**, com 📋 copiar endereço e ↗ abrir fora.

## 🆕 24/12-L — 🧰 Kit (um toque e vai)
Aba **🧰 Kit** (resultado na pasta Download):
- **📚 Juntar tudo em 1 .md** (ou só o código) · **📦 Baixar .zip** · **🧪 Checar sintaxe e imports** (linha do erro e imports que não existem).
- **🔁 TSX → JS SEM IA**: usa o conversor do próprio TypeScript (não inventa). "Mantendo JSX" (.jsx) ou "JS puro" (.js). Depois: **📂 Abrir o convertido como projeto** ou **⬇ .zip**.
- **🧱 Modularizar (padrão Caça-Bug)**: os arquivos JS vão para o 📝 Rascunho em `base/` (sem IA) e a caixa da IA recebe um pedido CURTO — só o index, o núcleo e a moldura (ela recebe a LISTA dos arquivos, não o código inteiro). Na resposta, **📝 Guardar todos (N)** guarda cada arquivo no Rascunho → **▶ Prévia** → **⬇ .zip**.
- Caminho completo: **Caça-Bug (recebe o projeto) → 🔁 TSX → JS → 🧱 Modularizar → 📝 Guardar todos → ▶ Prévia → sobe para o GitHub.**
- No programa do PC o 📝 Rascunho não travava mais no nome do arquivo (antes usava uma janelinha que o PC não tem).

## 🆕 24/12-M — da "prateleira" para um app modular que RECEBE
- **✂️ Separar um HTML grande (sem IA):** para o que sai do ⚛️ TSX → HTML do Caça-Bug ou do 🧩 Modularizar do Mini SK. Os scripts viram `separado/js/parte-NN.js` (na mesma ordem) e os estilos `separado/css/`. O original fica igual. Teste o `separado/index.html` com 👁 Testar: tem que funcionar igual.
- **🧱 Modularizar** agora põe o **MOLDE pronto** no 📝 Rascunho, sem IA: `index.html`, `css/app.css`, `js/00-nucleo.js`, **`js/10-importar.js` (o 📂 Importar — o app já RECEBE projetos)**, `js/99-iniciar.js`, `js/lib/jszip.min.js` e `docs/PADRAO.md`. A IA faz **só os módulos** `js/NN-nome.js` e as linhas `<script>` do index.
- Caminho: **⚛️ TSX → HTML (Caça-Bug) → "Guardar como projeto" → 🔁 Um por Um → 🧰 Kit → ✂️ Separar → 🧱 Modularizar → 📝 Guardar todos → 📝 Rascunho → ▶ Prévia → ⬇ .zip.**
