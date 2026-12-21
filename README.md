# App de Música Multi-instrumento 🎵

Um app de estudo musical que roda direto no navegador — no celular e no
computador — e pode ser **instalado na tela inicial** como um aplicativo
(PWA), sem loja de aplicativos e sem conta.

São dois modos, num menu simples:

## 📚 Aprender

Sessão de estudo montada pelo seu instrumento (**piano, violão de aço,
violão de nylon, contrabaixo ou bateria**), seu nível e o tempo que você
tem. Cada sessão combina:

- **Técnica** do instrumento
- **Leitura de partitura** (claves de sol e de fá)
- **Campo harmônico** com círculo de quintas interativo
- **Escalas e arpejos**
- **Ritmo** e **metrônomo**
- **Treino de ouvido** (intervalos e acordes)
- **Repertório e revisão**, com progresso salvo no aparelho

## 🎧 Tirar Música

Envie uma música do seu aparelho e ela abre **separada em faixas** —
bateria, guitarra/violão, teclado, baixo, voz e outros — para você
estudar cada instrumento:

- Separação por **IA (HTDemucs, 6 faixas)** rodando **no seu aparelho**,
  identificando cada instrumento pelo timbre. Na primeira separação o
  modelo (cerca de **136 MB**) é baixado uma vez — melhor no Wi-Fi — e
  fica em cache. Se o aparelho não aguentar, entra um **modo espectral
  aproximado**, sempre rotulado na tela com o motivo (e, quando a IA
  roda, a tela mostra se foi via WebGPU ou WASM/CPU).
- **Volume de cada faixa ajustado** ao fim da separação (normalização
  por faixa com teto de pico), para o instrumento isolado ser audível.
- **Mixer** por faixa: volume (até 2×), pan, mute e solo — o **solo
  reforça a faixa** para você ouvir o instrumento isolado
- **Tom e BPM** estimados, **acorde anterior / atual / próximo**
  sincronizados com a reprodução e guiados pelo campo harmônico
  (acorde incerto vem sinalizado, com botão de reanálise)
- **Círculo de quintas interativo** destacando o campo harmônico e o
  acorde que está tocando
- **Cifra editável** no estilo cifra + letra, com acordes sobre as
  sílabas, destaque sincronizado, rolagem automática, colar/editar a
  letra e **transposição**
- **Loop A–B**, controle de **velocidade**, **gravação do seu
  instrumento junto** pelo microfone e **exportação em WAV** da mix ou
  das faixas
- **Biblioteca** das suas músicas, com opção de excluir

## 🔒 Suas músicas ficam no seu aparelho

Não há servidor nem cadastro: biblioteca, cifra, progresso e lições
ficam salvos **só no aparelho de cada pessoa** (IndexedDB do
navegador). Nada é enviado para lugar nenhum. Use arquivos que você tem
direito de usar para estudo.

Depois da primeira visita, o app **abre offline**. A separação por IA
também funciona offline depois que o modelo foi baixado uma vez.

> Em celular fraco, a separação por IA pode demorar alguns minutos —
> o app mostra o progresso trecho a trecho, com estimativa de tempo
> restante, e oferece o modo rápido (espectral) se você preferir não
> esperar. Se a estimativa passar de ~9 minutos, ele cai sozinho para
> o modo espectral e avisa na tela. As faixas separadas não ficam
> salvas: ao reabrir a música em outra sessão, a separação roda de
> novo (o modelo de IA, esse sim, fica em cache).

## 📲 Como instalar

- **Acesso direto no site:** https://schukes.github.io/App_Tirar_Musica/
- **Android / computador (Chrome, Edge):** abra o site e toque no botão
  **“Instalar app”** na tela inicial do app (ou no ícone de instalação
  na barra de endereço).
- **iPhone / iPad (Safari):** toque em **Compartilhar** (quadrado com
  seta) → **Adicionar à Tela de Início**.

Instalado, ele abre pelo ícone, em tela cheia, igual a um aplicativo.

## 🚀 Como publicar no GitHub Pages

1. Crie um repositório novo e público no GitHub (por exemplo,
   `app-de-musica`).
2. Envie **todos os arquivos desta pasta** para a raiz do repositório:
   `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`,
   `icon-512.png`, `apple-touch-icon.png` e este `README.md`
   (**Add file → Upload files → Commit changes**).
3. No repositório, abra **Settings → Pages** e, em *Build and
   deployment*, escolha **Deploy from a branch**, branch `main` e pasta
   `/ (root)`. Salve.
4. Em 1–2 minutos o app estará no ar em
   `https://SEU-USUARIO.github.io/app-de-musica/` — é esse link que você
   divulga. Para atualizar, basta subir os arquivos novos por cima.

O app funciona em subpasta do GitHub Pages (todos os caminhos são
relativos) e não precisa de nenhuma configuração extra.

## 🛠️ Tecnologia

- HTML/CSS/JavaScript em um único `index.html` (sem build para publicar)
- PWA: `manifest.webmanifest` + service worker (casca do app em cache
  para abrir offline; o modelo de IA tem cache próprio)
- Separação de faixas: [HTDemucs](https://github.com/facebookresearch/demucs)
  (modelo de 6 faixas) via
  [ONNX Runtime Web](https://onnxruntime.ai/) — WebGPU quando disponível,
  senão WASM — tudo no aparelho do usuário
- Biblioteca e progresso em IndexedDB/localStorage

## ⚠️ Limitações conhecidas

- A primeira separação baixa ~136 MB (modelo de IA). Sem rede e sem o
  modelo em cache, só o modo espectral aproximado fica disponível.
- A qualidade da separação e dos acordes detectados varia com a música;
  acordes incertos são sinalizados e a cifra é editável justamente para
  você corrigir de ouvido. No modo espectral, vazamentos entre faixas
  são normais — ele não identifica instrumento pelo timbre.
- Sem WebGPU, a IA roda em WASM/CPU e pode ser lenta em celular fraco;
  o GitHub Pages não libera multithread do WASM, então o tempo varia
  muito por aparelho.
- Músicas muito grandes podem ficar só na sessão atual se o aparelho não
  tiver espaço para guardá-las na biblioteca.
- A gravação junto depende da permissão de microfone do navegador.
