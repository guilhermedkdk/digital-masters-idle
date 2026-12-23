---
name: Digital Masters Idle
description: Uma mesa de projeção holográfica, com a batalha num palco de luz, a equipe na mão do jogador e as ferramentas em placas de vidro em volta.
colors:
  void: "#060d18"
  felt: "#0c1a2e"
  felt-deep: "#071121"
  felt-hi: "#13284a"
  well: "rgb(4 11 22 / 0.5)"
  raised: "#14325c"
  raised-hi: "#1a4278"
  raised-lo: "#0c2447"
  screen: "#0a1628"
  glass: "rgb(19 35 58 / 0.82)"
  glass-edge: "#2b4466"
  steel: "#33527a"
  steel-hi: "#3a5a84"
  rim: "rgb(79 216 255 / 0.22)"
  rim-strong: "rgb(79 216 255 / 0.5)"
  cy: "#4fd8ff"
  cy-hi: "#b5f0ff"
  cy-deep: "#1a8fc4"
  ink: "#eaf3ff"
  ink-dim: "#93a9c7"
  stock: "#f7f4ec"
  stock-ink: "#1d2430"
  stock-dim: "#5d6474"
  stock-rule: "#d9d2c0"
  gold: "#f2c230"
  gold-hi: "#ffe07a"
  gold-deep: "#c99a12"
  ink-on-gold: "#1a1405"
  hp: "#4fd98a"
  hp-low: "#ff5f6d"
  xp: "#3d8bfd"
  energy: "#f2c230"
  danger: "#ff6b6b"
  grade-d: "#7d8899"
  grade-c: "#3fae5c"
  grade-b: "#3d8bfd"
  grade-a: "#9358ee"
  grade-s: "#f2c230"
  vaccine: "#1a7f24"
  data: "#0a6fd6"
  virus: "#9a14b2"
  free: "#627390"
  canvas-track: "#0a1628"
  canvas-ink: "#060d18"
  float-damage: "#d7262e"
  float-heal: "#2e9e4f"
  float-shield: "#1e6fd9"
  floor-forest: "#3fbf6a"
  floor-wind: "#4aa8e8"
  floor-earth: "#d99a4a"
  floor-cave: "#9a7ae0"
  floor-default: "#6fa0c8"
typography:
  display:
    fontFamily: "Saira Condensed, Saira, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "0.06em"
  headline:
    fontFamily: "Oxanium, Saira Condensed, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
  title:
    fontFamily: "Saira Condensed, Saira, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
  numeric:
    fontFamily: "Saira Condensed, Saira, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.05
    fontFeature: "tnum"
  button:
    fontFamily: "Saira Condensed, Saira, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.06em"
  label:
    fontFamily: "Oxanium, Saira Condensed, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.18em"
  body:
    fontFamily: "Saira, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: "Saira, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  bar: "1px"
  field: "2px"
  badge: "3px"
  surface: "4px"
  round: "50%"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  gutter: "20px"
  page-inline: "32px"
components:
  button:
    backgroundColor: "#1a2f4f"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    padding: "8px 18px"
    height: "40px"
  button-hover:
    backgroundColor: "#213b62"
    textColor: "{colors.cy-hi}"
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink-on-gold}"
    typography: "{typography.button}"
    padding: "8px 18px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.gold-hi}"
  button-small:
    padding: "4px 12px"
    height: "32px"
  input:
    backgroundColor: "rgb(4 11 22 / 0.6)"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "8px 12px"
    height: "40px"
  chip:
    backgroundColor: "rgb(4 11 22 / 0.4)"
    textColor: "{colors.ink-dim}"
    typography: "{typography.caption}"
    padding: "3px 10px"
  chip-on:
    backgroundColor: "rgb(242 194 48 / 0.12)"
    textColor: "{colors.gold-hi}"
    typography: "{typography.caption}"
    padding: "3px 10px"
  panel:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    padding: "14px"
  panel-title:
    textColor: "{colors.cy}"
    typography: "{typography.label}"
  menu-button:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    padding: "0 10px"
  member:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.stock-ink}"
    padding: "7px"
    width: "176px"
  digimon-tile:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.stock-ink}"
    padding: "8px 6px"
  resource:
    backgroundColor: "rgb(4 11 22 / 0.85)"
    textColor: "{colors.cy-hi}"
    padding: "4px 12px 4px 6px"
  screen:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.ink}"
  grade:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink-on-gold}"
    rounded: "{rounded.badge}"
    padding: "3px 7px"
  bar:
    backgroundColor: "rgb(79 216 255 / 0.1)"
    rounded: "{rounded.bar}"
    height: "8px"
---

# Design System: Digital Masters Idle

## Overview

**Creative North Star: "Holo"**

O jogo é uma mesa de projeção num quarto escuro. A batalha corre num palco de luz no centro (a "Mesa"), que no PC continua 100px por baixo da mão; a equipe em jogo fica na frente do jogador como três retângulos de retrato, cada um sobre um disco de luz; e toda ferramenta (placa do jogador, menu, incubadora, chat) é uma placa de vidro marinho em volta do campo, no desenho da ficha de referência ("Arquivo"), que começa na borda de cima. Do pé do palco se abre um chão projetado, com grade em perspectiva e um horizonte ciano, sem borda visível. Nada se move no fundo. A tela nunca rola: o que o jogador abre flutua numa janela sobre o centro, presa ao botão de onde veio, e a batalha continua rodando por baixo.

A interface é marinho e ciano; o verde é do mundo (mapas e cenário) e não da interface. Os painéis são vidro escuro com os cantos de cima à direita e de baixo à esquerda cortados a 45°, filete de aço e uma aba ciano curta no topo; os botões são placas do mesmo corte, com a aba que se estica no hover. Os objetos que representam Digimon continuam de papel claro, emoldurados pela cor da afinidade. Um único dourado marca a ação principal, o que acabou de ser ganho, os selos e o escolhido. Oxanium dá a voz dos títulos; Saira Condensed fica com botões, portas do menu, nomes e números; Saira com as frases.

O visual anterior, "A Mesa" (feltro de ardósia, cantos macios, só Saira), vive na branch `archive/visual-a-mesa`. O jogo também recusa o vocabulário de jogo de cartas: os retângulos mostram Digimon, e o jogo não é um jogo de cartas.

**Key Characteristics:**
- Fundo marinho do topo (`#081325`) ao `void`, com grade ciano a 3,5% a cada 32px e um brilho ciano no pé, fixo na rolagem.
- Placas de vidro (`glass`, sem desfoque: custava um terço do peso da tela e não se via sobre o fundo parado) com cantos cortados por `clip-path`, filete de aço (`glass-edge`), a linha da diagonal pintada como camada de fundo e a aba ciano de 34 × 3px no topo, à esquerda.
- Ciano para fio, rótulo, foco de campo e luz projetada; dourado só para ação principal, ganho novo, selo e escolha.
- Retângulos de Digimon na moldura pintada da sua afinidade, sobre discos de luz ciano.
- Tela sem rolagem; menus abrem numa janela flutuante ao lado do menu enquanto a batalha segue viva por baixo.
- Sem aura atrás de sprite e sem faixa de cor no topo de ladrilho ou cartão: a cor que identifica algo mora no próprio selo.
- Resultados carimbados ou escritos no Letreiro, que ficam até o jogador seguir.

## Colors

Marinho em degraus tonais, ciano digital para fios e luz, papel claro para os Digimon, um dourado de ação e quatro cores de afinidade que só emolduram.

### Primary
- **Ciano** (`cy`): o fio da interface. Aba de painel, porta, botão, janela e palco, vidro e líquido da incubadora, título de painel, barra acesa de 64 × 3px sob o título da janela, aro do botão no hover, borda do campo de texto em foco (com halo de 3px a 18%), anel de XP da placa, horizonte do fundo. **Ciano Claro** (`cy-hi`): texto de hover, valor dos bits. **Ciano Fundo** (`cy-deep`): reserva para traços sobre fundo claro.
- **Vidro** (`glass`) e **Borda de Vidro** (`glass-edge`, o aço): fundo e filete das placas (painel, porta do menu). **Aço** (`steel`) é o filete do botão; **Aço Claro** (`steel-hi`), o do palco e da janela.

### Secondary
- **Dourado** (`gold`): botão principal (degradê `gold-hi` → `gold`, filete `#fff0b0`, aba `ink-on-gold`), ganho da sessão, selos (grade do ovo, slot de skill, "Em breve" do chat, nível da placa), ponto de novidade do menu (losango de 10px com brilho), porta de menu aberta (filete, aba de 60px e texto dourados sobre o marinho `#1d3354` → `#142641`, com um brilho dourado a 14% subindo do pé; o fundo oliva de antes parecia sujo e gritava na porta larga de Tamers), seleção de texto, `accent-color`, miolo do checkbox. Marca o escolhido por fio ou sublinhado, nunca enchendo a superfície. **Dourado Claro** (`gold-hi`), **Dourado Fundo** (`gold-deep`) e **Tinta no Dourado** (`ink-on-gold`) mantêm os papéis de topo/hover, borda e texto.
- **Afinidades** (`vaccine`, `data`, `virus`, `free`), tiradas das molduras pintadas (`apps/web/public/frames/`) e escurecidas até o branco ler sobre elas: selo de nível, fundo do retrato, moldura e campo do ladrilho, palco da ficha, faixa do tamanho, losango e filtro de afinidade, e nada mais.

### Tertiary
- **Vida** (`hp`, `hp-low` abaixo de 30%), **Experiência** (`xp`), **Energia** (`energy`, mesmo valor do dourado), **Perigo** (`danger`): cada uma no seu papel fixo. Botão de perigo é vinho translúcido com fio `danger` a 60% e texto `#ff9b9b`; o cheio vai de `#e25d5d` a `#c23e3e`.
- **Grades** (`grade-d` a `grade-s`): gema do ovo e faixa de tamanho. Só a S divide o dourado.
- **Verde de mundo:** os chãos dos mapas e o cenário são verdes porque o mundo é; a interface não usa verde fora de `hp` e do interruptor ligado.

### Neutral
- **Vazio** (`void`), **Feltro** (`felt`), **Feltro Fundo** (`felt-deep`) e **Feltro Claro** (`felt-hi`): o quarto e os fundos de tela cheia (radial `felt-hi` → `felt` → `felt-deep`). O nome "feltro" ficou nos tokens; o material agora é marinho.
- **Poço** (`well`): fundo do campo e dos blocos internos, marinho a 50%.
- **Elevado** (`raised`, `raised-hi`, `raised-lo`): abas, contadores e linhas elevadas.
- **Janela** (`screen`): fundo opaco da janela flutuante e dos blocos de vidro opaco.
- **Aro** (`rim`) e **Aro Forte** (`rim-strong`): ciano a 22% e 50%, o traço de 1px de toda linha, chip e campo.
- **Tinta** (`ink`) e **Tinta Apagada** (`ink-dim`): texto principal e secundário, num branco azulado.
- **Papel** (`stock`, `stock-ink`, `stock-dim`, `stock-rule`): o corpo claro dos retângulos de Digimon.

### Canvas da batalha
- **Trilho do Canvas** (`canvas-track`) e **Tinta do Canvas** (`canvas-ink`): poço das barras e contorno dos nomes no PixiJS (placas, Tamer, Hub), em marinho.
- **Números flutuantes** (`float-damage`, `float-heal`, `float-shield`): o contorno de 5px de um número branco em Saira Condensed 800 de 24px.
- **Pisos** (`floor-*`): o tom do campo impresso, uma elipse a 10% e outra interna a 22%, dentro de um anel branco a 16%.

### Named Rules
**The Gold Marks Rule.** O dourado só marca ação principal, ganho novo, selo e a escolha feita. No máximo um botão dourado por painel: o que faz o jogo avançar. Botão secundário nunca é dourado.

**The Cyan Wire Rule.** Ciano é fio e luz: traço, aba, marca, rótulo, foco, projeção. Não enche superfície e não marca escolha; escolha é dourado.

**The World Is Green Rule.** Verde mora nos mapas e no cenário. A interface é marinho e ciano.

**The Affinity Frame Rule.** Retângulo de Digimon é emoldurado pela cor da sua afinidade, sempre. As quatro cores de afinidade não aparecem em botão, painel ou texto da interface.

**The Lit Until Seen Rule.** Ganho novo fica aceso em dourado (fundo e aro dourados no bloco de ganhos, anel interno de 1px a 60% e valor em `gold-hi` na linha do registro) até o jogador abrir o registro.

## Typography

**Display Font:** Oxanium 700 (600 e 800 carregadas), com Saira Condensed e system-ui
**Head Font:** Saira Condensed 700 e 800
**Body Font:** Saira 400 e 600; 900 itálica só no Letreiro

**Character:** Três vozes auto-hospedadas por `@fontsource`. Oxanium, geométrica e digital, é a voz dos títulos: todo h1–h3, título de janela e de painel, apelido e valor dos bits. Saira Condensed, densa, segura botões, portas do menu, nomes de Digimon, números tabulares e tudo que precisa caber num leque de 176px ou numa linha estreita (no celular o nome do mapa volta a ela). Saira normal fica para as frases.

### Hierarchy
- **Display** (Saira Condensed 800, 56px, 0.06em, maiúsculas): o carimbo; 28px no desfecho do ovo.
- **Letreiro** (Saira 900 itálica, maiúsculas): só o resultado de uma batalha sobre o campo.
- **Headline** (Oxanium 700, 26px, 0.04em, maiúsculas): título da janela flutuante; nome do mapa sobre o campo em 28px 800 (Saira Condensed 22px no celular); 22px no chat; 40px no nome da conta e do Tamer.
- **Title** (Saira Condensed 800, 18px, maiúsculas): nome de Digimon e de grupo em lista; Oxanium 700 de 19–22px nos títulos de bloco (`screen-block-head`, cartões).
- **Numeric** (Saira Condensed 800, 24px, tabular): contadores; os bits da placa em Oxanium 700 de 20px `cy-hi` com brilho ciano; apelido em Oxanium 21px.
- **Button** (Saira Condensed 700, 16px, 0.06em, maiúsculas): 14px no pequeno; 16px com 0.04em nas portas do menu (12px no celular).
- **Label** (Oxanium 700, 12px, 0.18em, maiúsculas, `cy`): título de painel; selos em Oxanium 10px.
- **Body** (Saira 400, 15px, 1.4) e **Caption** (Saira 600, 13px): frases, chips, avisos.

### Named Rules
**The Three Voices Rule.** Oxanium para título e rótulo; Saira Condensed para botão, nome e número; Saira para frase. Nenhuma outra família entra. O 900 itálico da Saira é do Letreiro e de mais nada.

**The Tabular Rule.** Todo número que muda (recursos, HP, XP, totais, atributos) usa algarismos tabulares.

## Layout

**Sem rolagem de página.** A mesa ocupa `100dvh` com `overflow: hidden`; só o miolo da janela flutuante rola (`overscroll-behavior: contain`).

**Monitor (1440px ou mais):** grade de três colunas, 260px | flexível | 304px, com 20px de intervalo entre colunas, 16px entre linhas e 20px × 32px de margem. O campo começa na borda de cima. A coluna da esquerda empilha o logo, a placa do jogador, o menu em duas colunas e a incubadora. O centro tem o palco em cima e, embaixo, a faixa de 290px com o leque e a coluna da fila de habilidades. A coluna da direita é o chat, reservado com o selo "Em breve". Não há rótulo "Equipe ativa".

**A Mesa (PC, acima de 1080px):** o palco desce 100px (`--stage-covered`) por baixo da mão; o mapa continua ali, mas a luta, as placas de energia do chefe, os avisos e o Campo parado sobem o mesmo tanto (`coveredOf` lê a variável e `fieldOf(width, height, covered)` mede só a parte à vista). O pé do Campo parado é a exceção: desce para os cantos da faixa coberta, com Voltar a farmar e Escolher outro mapa empilhados sobre a fila de habilidades, na largura dela, e a frase no canto de baixo à esquerda quando o palco tem 1180px ou mais (`@container stage`); mais estreito, a mão chega à borda e a frase sobe para cima dos botões. Uma sombra de pé escurece a faixa coberta. A sombra de pé desce até a borda de baixo do palco, sem degrau. O leque fica centrado no palco enquanto não encosta na fila de habilidades; senão volta para a própria coluna, deixando 16px livres de cada lado (`--overhang`) para a luz dos discos não vazar da mesa. A fila desce com a mesa: começa 16px abaixo do pé do palco. `--stage-covered` mora em `.game-center`, para o palco e a coluna da fila lerem o mesmo valor.

**Fundo (`HoloBackdrop`):** mede o layout e desenha, atrás de tudo e sem receber clique, o chão projetado a partir do pé do palco (brilho ciano, grade em perspectiva de 64 × 40px, horizonte de 2px com brilho). É parado: os fios de dados com pulso, que ligavam as bordas ao palco, saíram em 2026-12-18 a pedido do responsável.

**Janela flutuante:** abrir um menu abre uma janela sobre a área do centro, sempre do mesmo tamanho, que é **projetada** a partir da porta do menu que a abriu, com o bico nela: o conteúdo não desliza, não encolhe e não esmaece, é descoberto por um recorte que corre da porta até as bordas atrás de um quadro de luz ciano, em 220ms (ver "Movimento"). Trocar de menu com a janela aberta não a fecha: a tela nova é projetada por cima da antiga, da porta nova, em 180ms, e o campo nunca aparece no meio. Ao fechar, ela se recolhe para a porta em 150ms e a mesa já aceita clique (`.float-closing`); a view transition de antes travava o clique até acabar. O campo não encolhe e a batalha segue por baixo. Fecha no X, no mesmo botão ou com Esc; não há janela dentro da janela.

**Até 1399px:** some o subtítulo do ganho da sessão. **Até 1439px:** a coluna do chat some; com ela, a janela de 1280px era a mais apertada de todas (612px). **Até 1279px:** a esquerda cai para 240px.

**Janela baixa (PC, até 799px de altura):** o caso do notebook com escala de 125% ou 150% e do navegador reduzido. Logo de 46px, vãos de 10px na coluna da esquerda e portas do menu de 42 a 56px, para a incubadora não sumir; até 699px a cápsula deita ao lado do nome e do tempo. A Mochila mostra tudo e a janela rola; a arena do Altar guarda 336px; "Abrir a ficha" fica preso no pé da prévia da coleção.

**Celular (até 1080px):** uma coluna, na ordem placa, centro, esquerda. O logo some; a placa vira uma linha só. O palco não se estende sob a mão. O centro é o campo, o leque (212px) e a fila de habilidades deitada, sem título. Embaixo, uma faixa fixa marinho a 96% com aro superior: a incubadora em linha e o menu de botões de 58px. Com um menu aberto, a janela cobre o campo e o leque, sem bico. De 700 a 1080px de largura com até 760px de altura, a incubadora divide a linha com o menu e a fila fica de pé ao lado do leque, para o campo guardar a altura.

**Ritmo:** a escala `space-1` a `space-5` (4, 8, 12, 16, 24px) dentro dos painéis; 16px entre blocos de coluna; 8 a 10px entre linhas de lista e botões do menu; 8px no celular.

## Elevation & Depth

Profundidade por luz, não por relevo. As placas são vidro plano, separadas do fundo pelo fio e pelo tom; o que é luz (horizonte, barra acesa da janela, discos da mão, anel de XP, valor dos bits) leva brilho ciano. O que se ergue sobre a mesa (janela, espiada, menu da placa, avisos) leva sombra preta difusa.

### Shadow Vocabulary
- **Janela flutuante** (`0 24px 60px rgb(0 0 0 / 0.55)`); **menu da placa** (`0 18px 40px` a 55%); **espiada** (`0 16px 36px` a 50% mais `0 0 18px` ciano a 12%).
- **Botão** (sem sombra externa nem brilho): só o filete interno de 1px na cor da borda (`--edge`); apertado escurece a face e desce 1px.
- **Brilho ciano** (`box-shadow`/`drop-shadow` de 4 a 18px em `cy`): horizonte, barra acesa sob o título, disco da mão, anel de XP.
- **Objeto na mão** (`0 14px 26px rgb(0 0 0 / 0.45)`) e **ícone pintado** (`drop-shadow(0 3px 2px rgb(0 0 0 / 0.3))`).
- **Sombra no campo** (no canvas): a silhueta do próprio quadro de cada figura (Digimon, Tamer, NPC, ovo), preta a 32%, deitada no chão para cima e à direita, igual na batalha e no Hub; um salto a clareia até a metade.

### Named Rules
**The Light Source Rule.** Brilho colorido só no que emite luz (projeção, fio, ponto de novidade); placa não brilha. Sombra preta, sempre difusa, só no que se ergue sobre a mesa. Nenhuma sombra dura ou deslocada sem desfoque.

## Shapes

Cortes, não curvas. Toda placa da interface tem dois cantos opostos (em cima à direita, embaixo à esquerda) cortados a 45° por `clip-path`, com a diagonal pintada como camada de fundo da cor da borda: 5px em chips e selos, 6px no botão pequeno e nas portas do menu da placa, 7px no encaixe dos bits e no menu do celular, 8px nos botões e nos blocos de dentro das janelas (o grupo `:is(...)` no fim de `layout.css`), 10px em painel e porta do menu, 16px na janela flutuante e no palco. Uma aba ciano de 3px marca o topo, à esquerda: 34px em painel e botão, 60px no palco e na janela; a do botão e a da porta se esticam no hover. A incubadora é uma cápsula de vidro, não uma placa (ver Incubadora). Onde não há corte, o raio caiu para 1px em barras, 2px em campo e checkbox, 3px em selos e etiquetas, 4px em linhas, cartões e placas; redondo só em medalhão e disco de luz. Os retângulos de Digimon da mão e da ficha não têm borda de CSS, a moldura é a imagem pintada; os ladrilhos levam a moldura chanfrada de 3px na cor da afinidade. Espaço vago é tracejado de 2px em `rim-strong`, no contorno do que falta ali: a silhueta da moldura pintada na mão, o ladrilho cortado no trilho. O filete de botão, porta, painel, janela, palco e espiada é pintado em camadas de fundo por baixo da aba: borda ou sombra interna cruzaria a primeira linha dela. Só o carimbo é inclinado, em −6°.

## Components

### Buttons
Placas cortadas com aba, em Saira Condensed caixa alta.
- **Shape:** corte de 8px (`--k`), sem borda de CSS: o filete de 1px é sombra interna e as diagonais do corte são pintadas no fundo. A aba de 34 × 3px fica a 12px da esquerda. Altura mínima de 40px. Borda, face e aba são variáveis (`--edge`, `--face`, `--tab`), e a variante troca só elas.
- **Padrão:** face `#1a2f4f` → `#142641`, filete `steel`, texto `ink`; no hover o filete vira `cy`, a face clareia (`#213b62` → `#1a3153`), o texto vira `cy-hi` e a aba corre a largura toda em 160ms (`--tab-w`, registrada com `@property`); apertado, face `#0f1e34` e desce 1px.
- **Primário:** face `gold-hi` → `gold`, filete `#fff0b0`, aba e texto `ink-on-gold`; hover mais claro (`#fff0b0` → `gold-hi`).
- **Pequeno:** 32px, corte de 6px, 14px, aba de 20px. **Quieto:** marinho a 40% com filete `glass-edge`. **Perigo:** ver Tertiary. **Desabilitado:** 40% de opacidade; o principal desabilitado vira placa dourada vazada (filete e aba `gold` a 50%, fundo `gold` a 8%, texto `gold`, 75% de opacidade), porque o dourado apagado sobre marinho vira lama.
- Nenhum botão leva seta depois do texto ("›", "→"): o botão já diz que vai a algum lugar.
- **Foco:** contorno de 2px em `--focus` (`gold`; `ink-on-gold` no primário), por dentro do botão (−5px).

### Chips
- **Style:** placa cortada de 5px, marinho a 40% com aro `rim`, Caption em `ink-dim`; só para filtro e escolha. Hover acende o aro e o texto em ciano.
- **State:** ativo (`chip-on` ou `aria-pressed`) ganha fundo dourado a 12%, aro `gold` e texto `gold-hi`.

### Cards / Containers
- **Painel:** vidro `glass`, filete `glass-edge`, corte de 10px e a aba ciano de 34px no topo (`--tick: transparent` tira a aba); a pele mora no `::before`, para o que abre do painel não ser cortado. Título em Label ciano.
- **Blocos de janela** (`screen-block`, cartões de mapa, ovo, poção, conta, Tamer, admin, entrada, criação): fundo próprio, raio zero e corte de 8px.
- **Linha de lista:** aro `rim`, raio de 4px, branco a 4%; aro dourado para o escolhido.
- **Ficha:** ver "Equipe e ficha"; mantém o próprio ciano (`#5fd0ff`) e painel `#0e1f3a`.
- **Objetos de papel:** Digimon na moldura pintada da afinidade.

### Inputs / Fields
- **Campo de texto:** marinho a 60%, aro `rim-strong`, raio de 2px, 40px; em foco, borda `cy` e halo ciano de 3px.
- **Checkbox:** 20px, mesmo poço e aro, raio de 2px; marcado mostra um quadrado `gold` de 10px.
- **Range:** tingido pelo `accent-color` dourado.
- **Erro:** todo erro que vem do servidor ou da rede é o `Alert` (`.alert`): placa opaca vinho (`#3b2830`), aro `danger` a 55%, texto `#ffd9d9` e "!" num círculo `danger`. É o mesmo na entrada, no campo (por cima da janela aberta), na criação de conta e na tela de status; quem o usa só diz onde ele fica. Texto `danger` solto fica para avisos de regra (fusão, por exemplo), não para falhas.
- **Lixeira de dois cliques** (`RemoveButton`): para o que não tem volta. O primeiro clique arma a tecla em vermelho cheio e põe o "×" de sair no lugar onde ela estava, então um clique duplo cancela; o segundo clique tira. Olhar para outro lugar desarma. Só ícones, de 40 × 32.

### Navigation
- **Menu:** portas de vidro (`glass`, corte de 10px com diagonais pintadas, aba ciano de 34px), ícone pintado à esquerda do rótulo em Saira Condensed 16px; a última porta, sozinha na linha, ocupa as duas colunas. Hover acende o filete em ciano a 70%, clareia o fundo, estica a aba para 60px e o texto vira `cy-hi`; apertado desce 1px. A aberta ganha filete e aba `gold`, fundo marinho `#1d3354` → `#142641` com brilho dourado no pé e texto `gold-hi`. A porta das Hunts não leva contador de tickets: o saldo fica na própria tela. Novidade é um losango `gold` de 10px com brilho.
- **Opções:** a engrenagem da placa abre o menu (marinho a 97%, borda `rim-strong`, corte de 10px) com Conta, Créditos, Admin (só em desenvolvimento) e Sair; cada porta cortada a 6px acende ciano a 12% com um fio de 2px à esquerda.
- **Abas do painel:** ícone pintado de 30px e nome; a aberta ganha texto `ink` e sublinhado `gold` de 3px.
- **Celular:** a fileira de botões de 58px no rodapé, corte de 7px, ícone sobre o rótulo em Saira Condensed 12px e a aba de 18px centrada (30px no hover e na aberta).

### A mão (leque da equipe)
A assinatura do mundo. Três retângulos retos lado a lado, sem se sobrepor, cada um com até 176px de largura (um terço da faixa menos os vãos de 10px) na proporção da moldura, 975 × 1448, cada um de pé num disco de luz (elipse com fio ciano a 85% e brilho) sob uma coluna ciano desfocada; com o ponteiro ou o foco, o retângulo sobe 12px (180ms, `ease-out` da casa) e o disco fica. Cada retângulo é a moldura pintada da afinidade (`/frames/<afinidade>.webp`, do kit da ficha do game design, com o selo da afinidade no canto de cima à direita e sombra própria) sobre a janela: o fundo radial do branco para a afinidade, o selo de nível na cor da afinidade no canto de cima à esquerda, o retrato de 104px e, numa faixa de papel, os medidores de HP e XP (barras de 6px) com ATK, SKI e DEF embaixo. No pé da moldura, o emblema do elemento no encaixe quadrado e o nome em maiúsculas brancas na placa escura, em até duas linhas. As fontes de dentro crescem com a largura do retângulo. Digimon caído fica cinza a 60%. Espaço vazio é a silhueta da moldura pintada (cantos, degraus e o octógono da afinidade) tracejada num SVG de fundo, marinho a 70%, com "Vago" em `cy` na mesma proporção; com o ponteiro o traço e o texto ficam `gold`. No celular: até 128px de largura, 6px de vão, retrato reduzido a 66% a partir dos pés. A mão se edita ali mesmo, com os controles do trilho da Equipe: a alça em cima, o arrasto (o retângulo erguido inclina 2° e os outros abrem lugar) e duas teclas de 28px sob o selo da afinidade: a de troca, com o ícone pintado, que abre a caixa daquele Digimon e fica em `gold` com ela aberta, e a de menos em `danger`, que tira o Digimon e não existe para o último da equipe. Aparecem com o ponteiro ou o foco e ficam sempre à vista no toque. No celular o retângulo é estreito demais para as duas: fica a de troca, e tirar mora no topo da caixa. Contra o chefe e durante um Altar somem as teclas e as alças.

**A caixa sobre o campo.** A tecla de troca e o espaço vazio abrem a mesma caixa da tela de Equipe (`TeamPicker`), de pé logo acima da mão, que segue à vista: a tecla de outro retângulo leva a caixa para ele. Com menos de 800px de altura o campo não comporta uma fileira, e a caixa desce por cima da mão. No celular ela sobe do pé da tela.

### Fila de habilidades
As habilidades da equipe na ordem em que saem (`SkillQueue`), outra ordem que não a do campo: só na mesa, ao lado da mão (embaixo dela no celular), nunca na tela de Equipe. Cada vez é uma placa cortada com a alça de gaveta, o **mesmo numeral vazado** do trilho (`turn-numeral`, 44px), o ícone do golpe, o nome da habilidade e, embaixo, de quem é. Arrasta-se como a equipe, com o ponteiro, o toque ou o teclado. Com o ponteiro numa habilidade, o retângulo do dono dela acende em `gold`. O formato sai só da largura da fila (`@container skills`): menos de 250px, de pé; de 250 a 519px, três placas altas com o ícone em cima, o numeral no canto e sem o dono; de 520px para cima, três deitadas com "»" entre elas. Travada (chefe e Altar), perde a alça e o arrasto.

### Ladrilho do Digimon
O Digimon que o jogador tem, desenhado do mesmo jeito onde quer que seja listado: coleção, caixa de troca e trilho da equipe (`DigimonTile`). É o irmão pequeno do retângulo da mão. Uma **moldura** de 3px na cor da afinidade, em degradê de luz (clara em cima à esquerda, funda embaixo à direita), com dois cantos chanfrados de 12px e os outros dois de 3px, como as molduras pintadas; projeta sombra de objeto pousado (`drop-shadow(0 5px 6px)` a 32%). Dentro, o **campo**: a afinidade do claro ao fundo em 160°, dois reflexos de vidro em diagonal no alto, uma sombra no pé e o emblema do elemento grande e apagado (30%, na matiz do campo) saindo pelo canto de baixo. Sobre o campo, o Digimon **de perto** (`Closeup`): o desenho enche a largura ou sai pelo pé, até 1,25× a arte e 38% mais alto que o campo, com a cabeça sempre dentro; um contorno claro de 1px (`ink`) o recorta mesmo quando ele é da cor do campo. No canto de cima à esquerda, o selo de nível; à direita, em coluna, os emblemas de afinidade e elemento (22px) e o brasão da grade; a ★ do favorito sob o selo. No pé, a placa escura de 30px com o nome em Condensed 800: 15px, encolhendo pelo comprimento do nome e pela largura do ladrilho até caber inteiro (piso de 8,5px), nunca cortado com reticências. Com o ponteiro o ladrilho clareia 12% e o Digimon anima; **não levanta**. Escolhido: a moldura vira `gold`. Indisponível: cinza, com o motivo numa etiqueta escura sobre o retrato. Caído: retrato cinza a 60%. No celular o nome parte de 13px.

**Selo de nível** (`LevelSeal`): "Nv. 22" em Condensed 800 de 12px, numa etiqueta de cantos de 3px na cor da afinidade escurecida (78% sobre quase preto) com um fio branco interno a 28%, para ler no papel e no próprio campo da afinidade. É o mesmo na mão, na ficha, no ladrilho, na escolha da Jogress e na equipe da Hunt; na mão ele cresce com a largura do retângulo.

### Barras
Trilho de 8px com cantos de 1px (ciano a 10%, ou trilho de papel sobre `stock`); o preenchimento cresce da esquerda em 240ms. O tom diz o que é: HP (`hp`, `hp-low` abaixo de 30%), XP (`xp`), energia e progresso (`energy`). No canvas, o HP flutua sobre cada Digimon numa placa própria (ver Placa do Digimon); a energia do chefe não é do canvas: fica nas placas do show (ver Batalha de chefe).

### Recursos e ganhos
Os bits são o único contador à vista: uma linha da placa do jogador, com a moeda pintada de 30px e o valor Numeric de 20px; cada aumento sobe como "+N" em `gold-hi` e some em 1,8s. Poções e proteções ficam só na Mochila (Itens). O que o farm rendeu fica no cabeçalho do campo (ver Batalha de farm).

### Placa do jogador
O retrato da conta (o Tamer ativo de pé, enquanto o jogador não escolhe outro Tamer ou um Digimon da coleção, que entra em busto) fica animado num medalhão redondo de 84px com o chão do mapa que a equipe farma por trás, escurecido nas bordas. O medalhão é um botão: abre a escolha do retrato na tela da conta, uma grade de medalhões em que o escolhido leva aro `gold`; no hover o anel acende (aro `cy-hi` de 2px e brilho ciano) e o retrato anima, sem crescer. Em volta do medalhão, um anel de 4px em `cy` (com brilho ciano) enche com a experiência da conta, e embaixo dele um selo dourado cortado a 5px (degradê `gold-hi` → `gold`, texto `ink-on-gold`) carimba o nível ("Nv 100"). Ao lado, o apelido (Oxanium 700, 21px), o Tamer com o nível dele e "N% para o nível X", os dois em Caption `ink-dim`; a passiva não se repete aqui, mora na tela de Tamers. Fecha com os bits num encaixe de vidro (marinho a 85%, aro `rim`, corte de 7px): moeda, valor em Oxanium `cy-hi` com brilho e o rótulo "Bits" à direita; o valor sobe contando até o novo total, como os ganhos no topo do campo, sem número flutuando. A engrenagem é só o ícone pintado (30px, com sombra), sem fundo nem aro, no canto de cima; no hover só acende em ciano, sem girar nem crescer, nem quando abre; o menu dela abre sobre a placa (ver Navigation), e cada porta tem o ícone pintado (40px), o nome em Condensed 17px e uma linha em Caption do que faz. Sair fica por último, separado por um filete, em `danger`. No celular o medalhão cai para 46px, sem a frase do Tamer e do XP.

### Incubadora
A incubadora é um objeto, não um cartão: uma cápsula de vidro desenhada em CSS e SVG (`IncubatorPod`), toda em `em`, para um tamanho de fonte só escalar tudo (10px dá 176 × 236). De baixo para cima: o chão de luz, a base marinho com o LED e a fenda dourada que enche com o tempo, o colar, a cúpula com o líquido ciano, as bolhas e o ovo pintado da linha balançando, e a tampa. A fenda é o único marcador de progresso: não há barra nem segundo relógio. Livre, a cúpula guarda um ovo fantasma tracejado com "+" e um feixe que varre. Ao receber um ovo, a tampa sobe, o ovo desce para dentro e um clarão sobe pelo vidro (1,3s). Pronto, vidro e líquido viram dourados e o ovo treme, sem palavra nenhuma. Embaixo, o nome da linha com a gema da grade e o tempo que falta em Condensed. Não há número de incubadora enquanto houver uma só. Na coluna da esquerda a placa é a cápsula, tão grande quanto a altura que sobra (`container-type: size`, até 13px de fonte), com o nome e o tempo; o clique abre os Ovos, e a lista de ovos só abre no clique na cápsula da janela. No celular a cápsula cai para 44px na faixa do rodapé, com o nome e o tempo na mesma linha. Com movimento reduzido nada anima.

### Cartões de mapa
Cada mapa é um cartão com o próprio chão da batalha em `cover`, escurecido em cima e embaixo, com a moldura da porta do menu pintada por cima: filete `glass-edge`, cortes de 8px com as diagonais pintadas e a aba ciano de 34px, que corre até 60px no hover enquanto o filete acende em ciano; o cartão não sai do lugar. Nome Display de 28px e, logo abaixo, a faixa de nível como placa de trilha (um traço `gold` e "Nv. 1–5" em Condensed espaçado, sem pílula). No canto de cima, o que o mapa rende, mostrado como o próprio saque: os frascos de DNA das linhas dos inimigos, ou o chip e a proteção na Caverna. Os inimigos ficam animados de pé sobre sombras e os chefes à direita, cada um com a própria aura roxa contornando o sprite e respirando devagar; não há pílula "Chefe" nem mancha no chão. No PC os cartões dividem a altura da janela. O cartão inteiro é o botão de viagem; o rodapé diz "Clique para levar a equipe" e "Ir para cá" em `gold-hi`, que acende no hover sem andar. Onde a equipe está, filete e aba ficam `gold` (como a porta aberta), com o ponto verde pulsando; bloqueado fica cinza, os Digimon viram silhuetas e o rodapé traz o cadeado e o nível de conta que abre, sem contar quantos faltam. O **Hub** é o primeiro cartão, mas não é mapa e não se parece com um: é um portão. O topo sobe num telhado (o pico no meio, 30px no PC e 22px no celular), o aro é a face do cartão em marfim e dourado (`#f2dfb0` → `#c9a45a`, mais claro no hover) no lugar do filete de aço e da aba ciano, e não há cortes. Dentro, o salão da cidade sobre o chão dela, desenhados como o Hub os desenha (`hub.card` no conteúdo diz qual objeto e o ponto do meio), numa escala que acompanha o tamanho do cartão e sem nunca mostrar além da borda do chão: perto dela, o ponto do meio é que se desloca; "HUB" centrado e, embaixo, o portão em traço e "Área segura" em marfim; os moradores (Elecmon, Jijimon e Leomon) juntos no meio sobre uma luz quente, a 130% no PC e 80% no celular. Nem a equipe nem o Tamer: ninguém ali enfrenta ninguém. O rodapé tem só "Ir ao Hub" centrado, ou o ponto verde e "A equipe está no Hub". Dois por linha no PC, um no celular. Os cartões das Hunts são o mesmo cartão, sobre o chão da caverna: o nome é a afinidade ("Vaccine"), a placa de trilha diz o estágio e o nível ("Rookie · Nv. 20"), o emblema da afinidade fica no canto e a dupla, com a aura dos chefes, fica de pé no meio sobre um brilho na cor da afinidade (que some no bloqueado); sem nomes, ordem das skills nem tamanho, que ficam na entrada. São seis numa grade de três por linha, Rookie em cima e Champion embaixo, sem título de grupo; no PC dividem a altura da janela, no celular um por linha com 220px. No topo, uma placa só com o saldo (o ticket, o número em Display `gold` de 34px e "Tickets de Hunt") e, à direita, "Cada vitória rende" com o saque como ícone e número ("1–5" chips, "33%" proteção); as chances detalhadas ficam na entrada. A tela das Hunts não rola: só a lista de cartões rola, por dentro, quando falta altura. Não há aviso da última Hunt na lista: o relatório abre sozinho quando a Hunt acaba.

**Entrada da Hunt:** cresce do cartão escolhido, como a ficha cresce da prévia (ver "Movimento"); na volta, o cartão assenta. Nela, a tecla "Voltar às Hunts", a arena e, embaixo, a placa de controle. A arena é um cartão de mapa grande (mesma moldura, chão da caverna) que ocupa o resto da janela: a dupla à esquerda, com a aura dos chefes e a 120%, e a equipe à direita, virada para ela, com o Tamer atrás; todos na escala da arte do campo do PC (1,00×), de pé no meio da altura sobre um brilho (afinidade da dupla, ciano da equipe). Em cima de cada lado, a placa de trilha: a afinidade da Hunt com o emblema e "Rookie · Nv. 20" à esquerda; "Sua equipe" e o passivo do Tamer à direita. Entre os dois, o "VS" do corte do chefe, em 10% da largura (44 a 88px). Sob cada lutador só o número da ordem da skill e, na equipe, o selo de nível e a barra de HP ("Caído" em `hp-low`); os nomes ficam para o leitor de tela. Equipe cheia fica a 85%. A cura da entrada (HUNT10) não é aviso: a barra mostra listrado, respirando, o HP com que cada um entra (`Bar` com `ahead`), e logo acima da equipe vai uma `hunt-pill` por poção bebida ("−2") e, se as poções não bastam, a poção apagada com "!" em `danger`; o texto inteiro fica no `title` e no leitor de tela. A placa de controle é uma grade: em cima "Até quando" com os `filter-chip` da coleção ("Vitórias" com o passo ao lado, apagado quando não vale, e "Todos os tickets" com o `filter-count`); embaixo "Cada vitória rende" e o saque; à direita, nas duas linhas, "Entrar na Hunt" em ouro. O custo por vitória não aparece. Sem ticket, o seletor dá lugar ao ticket apagado com a frase em `danger`. Não há Cancelar, a tecla de voltar faz isso. No celular a placa da Hunt fica numa faixa própria no topo, a dupla no alto à esquerda e a equipe embaixo à direita (como as faixas do corte), a 55%, sem a placa "Sua equipe"; as poções vão no canto de cima da equipe, e a placa de controle põe o seletor numa linha e o saque com o botão na outra.

**Relatório da Hunt:** a mesma arena, com a dupla e a equipe de pé (sem nomes) e, por cima, a faixa do desfecho do chefe de farm (`boss-show` com `data-outro="in"`), descida para 19% da altura para não cobrir a placa da Hunt: chapa com o motivo ("Meta cumprida", "A equipe caiu", "Você desistiu") e o Letreiro ("Vitória!", "Derrota", "Impasse", "Fim"). Vitória é a faixa azul com raios e bits, e a equipe pula duas vezes; derrota é a vinho, e a equipe fica cinza; o resto (desistência, conexão, impasse) leva a faixa no aço da mesa, sem raios. Quem perdeu fica cinza e sem aura. Os ganhos vão na chapa do chefe, no pé da arena: vitórias, chips e proteções. Embaixo, duração e tickets restantes em linha e "Repetir" em ouro (a meta repetida no `title`); sem ticket, o ticket apagado com a frase toma o lugar do botão. A última batalha da Hunt não carimba o Letreiro no campo (as do meio, sim): ela termina e o relatório já abre com a faixa. No celular a chapa fica numa linha só e os lutadores a 55%.

### Ovos
Duas metades em blocos rebaixados (`screen-block`: `well`, aro, corte de 8px). No PC a de cima fica com a altura que sobra, nunca menos que o conteúdo; a do DNA, com a do conteúdo até 46% da tela, e a grade dela rola dentro.

**Incubadora e ovos** (em cima), em três colunas: o palco, a bandeja e o cartão do ovo. O **palco** é uma sala rebaixada (grade fina, aba ciano, brilho no chão; aba e brilho dourados com o ovo pronto) com a cápsula (ver Incubadora), que cresce com a coluna (24% do bloco, de 196px para cima, até 15px de fonte), e embaixo "Incubadora" em rótulo ciano, o nome com a gema e o tempo. Livre, a cápsula é o botão: abre ao lado a lista dos filtros da coleção em colunas alinhadas (ovo pintado, nome, gema com o aprimoramento, tempo de choque), da grade mais alta para a mais baixa; escolher um ovo já o encaixa, com a animação. No celular a lista sobe por cima da cápsula. A **bandeja** traz a energia no topo (ícone, número `gold` em Condensed e o rótulo), as teclas e os ovos. As teclas são "Ordenar" (Grade | Nome), a tecla de filtro da coleção com 172px, e a tecla quadrada da lixeira, que liga o modo de reciclar e fica `gold` enquanto ele vale. Cada ovo é um ladrilho de 96px de altura: o ovo pintado (52px) num disco de luz, a gema no canto, a estrela quando é favorito e as dez marcas de aprimoramento; o escolhido ganha aro `gold`. Sem ovos, as teclas ficam no lugar, apagadas, e a bandeja vira uma placa vaga (corte de 8px, contorno tracejado como o das vagas da equipe) com três ovos-holograma tracejados sobre uma luz, o do meio aceso e os das pontas apagados, e "Nenhum ovo" embaixo; a lista da cápsula mostra o mesmo ovo-holograma pequeno ao lado da frase. No modo de reciclar o ladrilho ganha uma caixa no canto, o marcado fica `danger` e o botão dourado "Reciclar N", com a energia que rende, aparece no pé. O **cartão do ovo** usa a moldura da prévia da coleção: o nome em 26px com a estrela do favorito da ficha (a mesma tecla), o ovo (68px) com a gema e "Choca em", "Tamanho ao nascer" (80% e 180% nas pontas, a faixa da grade na cor dela e a faixa em número no meio), "Aprimoramento" com as dez marcas largas e "+N", o risco e o custo numa linha com "Proteção (N)" embaixo, e "Aprimorar" e "Chocar", o único dourado.

Com menos de 700px de janela (`@container eggs`), o palco e a bandeja dividem a linha, o cartão do ovo desce para baixo deles e a tela rola inteira.

**DNA** (embaixo): título e a tecla "Ordenar" (Quantidade | Nome; quantidade por padrão). Cada linha é uma ficha compacta de 188px ou mais: frasco, nome inteiro em cima, barra até 100 e a contagem em Condensed ao lado (azul; dourada quando dá um ovo, com o selo `gold` "×N" ovos no canto). A ficha escolhida abre ao lado (no celular, embaixo, rolando até ele) o painel de conversão, na coluna do cartão do ovo (262px) e com a mesma moldura: duas opções separadas por um filete, sem repetir o nome nem a contagem, que estão na ficha. "Ovo de X" mostra o custo com ícones (100 DNA + 1.000 bits) e o botão dourado "Fazer ovo"; DNA curto só desliga o botão (a barra da ficha já mostra), e só bits curtos ou bandeja cheia ganham frase, em `gold-hi`. "Virar energia" tem um controle deslizante e o número, e o botão comum diz a conta ("Virar 21 em energia").

**Sem rolagem no PC** (de 1440 × 900 para cima): a tela ocupa a altura da janela; a bandeja e as fichas de DNA rolam dentro do próprio bloco quando crescem. Nada de texto explicativo: contagem de ovos, de linhas e notas de regra ficam de fora. No celular a tela rola inteira.

### Itens
O mesmo molde dos Ovos: duas metades em blocos rebaixados, sem rolagem no PC.

**Poções** (em cima): à esquerda, o cartão da poção automática (o ícone pintado de "auto" num nicho de 60px com luz ciano, que gira devagar enquanto ela está ligada; o interruptor verde e, embaixo, "Beber até chegar a N% de HP" com o limite desenhado como a barra de HP que ele vigia, que ganha uma linha só dela com menos de 560px de coluna (`@container potion-main`); desligada, o ícone e o limite esmaecem) e a prateleira das cinco poções numa fileira. Cada poção fica de pé sobre uma luz ciano na grade digital da ficha (24px), com o estoque num selo no canto de cima, a cura em verde (Condensed) e o preço; com o ponteiro ela balança como o ovo. A escolhida ganha aro e luz `gold`. À direita, o cartão da poção escolhida, na moldura da conversão de DNA dos Ovos (grade, aba ciano, corte) e na mesma coluna de 262px: começa na linha do título "Poções" e termina no pé da prateleira. No meio dele a poção grande sobre a luz, com o selo do estoque, o nome e a cura em verde; no pé a quantidade (−, campo, +, +10) e o único botão dourado, "Comprar · total". O preço por unidade fica só na prateleira. A compra não escreve frase: "+N" verde sobe do selo e some, e o selo já mostra o total novo (a frase vai só para o leitor de tela). No celular os ladrilhos estreitos (prateleira abaixo de 380px) cedem as laterais à linha da cura.

**Mochila** (embaixo): título e a tecla "Ordenar" (Quantidade | Nome). Poções (o frasco da prateleira), chips, energia, tickets, proteções e o DNA de cada linha, em fichas compactas de 200px ou mais com o corte das placas (arte de 36px com sombra, nome, contagem em Condensed; dourada no DNA que já dá um ovo). Só aparece o que a conta tem. A grade rola dentro do bloco quando cresce; no celular são duas colunas.

### Trilha de marcos
Cada marco é uma medalha pintada (bronze, prata, ouro e lendária, subindo pela trilha) sobre o nível e a recompensa, sem aro nem disco atrás. Resgatado leva o ✓ verde no canto; disponível brilha em `gold` pulsando e leva o botão dourado "Resgatar" (12px) alinhado ao pé, na largura da coluna até 92px, para dois resgates vizinhos guardarem o vão de 6px entre as colunas. Bloqueado fica cinza. A trilha da conta é um bloco só com o título (o nível da conta já está na placa do jogador); a barra azul de XP passa por trás das medalhas e enche até o nível atual. A trilha nunca rola: com menos de 700px de bloco (70px por marco) ela quebra em duas fileiras de cinco, cada uma com o seu trecho da barra, e as medalhas descem para 40px, as do Tamer, para a segunda fileira custar pouco à ficha. A do Tamer é uma fileira de ladrilhos.

### Tamers
A tela é uma seleção de personagem, em três faixas que cabem na janela do PC sem rolar: a trilha da conta, o palco e a fileira dos oito Tamers. A ficha nunca fica menor que o seu conteúdo: numa janela baixa demais para as três (1280 × 800 com a trilha em duas fileiras), a tela rola inteira em vez de cortar o botão de tornar ativo. O palco mostra o chão do mapa onde a equipe farma (o primeiro mapa quando está no Hub), escurecido para o pé, com um foco de luz no chão; o Tamer escolhido fica ali em tamanho grande, ao lado do Digimon parceiro. A cada escolha o Tamer dá uma volta inteira pelas oito direções da folha e para na pose parada, um anel dourado se abre aos pés e o parceiro entra de lado. À direita do palco, a ficha: nome grande, nível com a barra e os números de XP, a passiva numa placa, o nome do parceiro, os marcos do Tamer e, no pé, o botão dourado "Tornar … ativo" ou a faixa "Na equipe agora". As cabines ficam lisas na ordem do mundo (a dupla de cada grupo lado a lado), oito numa linha; o ativo leva o selo "Ativo" e o escolhido tem aro `gold` e anima. Com o ponteiro, a cabine não sai do lugar e não leva aba: o aro acende em ciano a 70%, uma luz ciano sobe do pé (sombra interna) e o Tamer ganha vida, como o Digimon no ladrilho. É o hover de toda placa de escolha: as cabines da criação, as poções e os ovos. No celular a ficha desce para baixo do palco, as cabines ficam quatro por linha, e tocar numa cabine rola até o palco.

### Equipe e ficha
À esquerda da ficha, a equipe num **trilho** de 160px, centrado na altura da ficha, **na ordem de campo**: cada Digimon no seu ladrilho (ver "Ladrilho do Digimon") de 132 × 168px, sem as marcas e com a vez num **numeral vazado** de 78px (contorno `ink` de 2,5px, miolo escuro a 28%) sobre o canto de baixo do retrato. O trilho não mostra a vida: ela está na ficha e na mão. O escolhido leva a moldura `gold`. Em cima de cada ladrilho, a **alça**: uma aba de 54 × 14px com o risco de puxar de uma gaveta, que diz que ele se arrasta; com o ponteiro no ladrilho, o aro e o risco dela acendem em `gold` e o cursor vira a mão. Não há dica em tooltip. A equipe se edita ali mesmo, sem outra tela: **arrastar** um Digimon pelo trilho muda a vez dele (o arrastado ganha moldura `gold`, sombra funda e 2° de inclinação, os outros abrem espaço quando a borda dele passa do meio deles, os numerais já mostram a ordem nova, e ela é gravada uma vez, ao soltar); pelo teclado, a alça é o botão (Espaço pega, setas movem, Espaço solta, Esc desiste). A mesma tecla de tirar da mão fica no canto de cima de cada ladrilho. Ao lado de cada ladrilho, apontando para a ficha, a **aba de troca** (28 × 62px, com o ícone pintado de troca): abre a caixa para aquele Digimon e fica em `gold` enquanto ela está aberta. O trilho não tem botões próprios: trocar mora na aba e na caixa. Vaga vazia é o ladrilho cortado, do mesmo tamanho, tracejado (um anel de 2px visto por um xadrez de 6px, para o tracejado seguir os cortes), que acende em `gold` com o ponteiro. Com menos de 754px de miolo na janela (`@container team`) o trilho afina para 136px, com ladrilho de 112px, para a ficha manter a coluna lateral. No celular o trilho deita: os três lado a lado, a alça em cima e a aba de troca embaixo de cada um, o arrastar na horizontal (deslizar na vertical continua rolando).

**A caixa ao lado.** A aba de troca e a vaga vazia abrem uma caixa que nasce da borda do trilho, medida na tela, e cobre o lado esquerdo da ficha (606px de largura e a altura dos Digimon que mostra, até a da janela; no material dos menus da mesa, opaca, sem escurecer o resto); não é modal: o trilho continua vivo, a aba de outro Digimon leva a caixa para ele e a mesma aba a fecha. Fecha também no X, com Esc (que não fecha a janela), clicando fora dela ou ao escolher. No topo, "Trocar Agumon" e, ao lado do nome, **Tirar da equipe** em contorno `danger` (nunca o último). Embaixo de um fio, **só os Digimon**: os ladrilhos por nível, os mesmos da coleção, sem abas, filtros, contagem nem dica. Quem repetiria forma fica cinza com "Forma repetida" sobre o retrato. **Um clique troca**: grava na hora, fecha a caixa e abre a ficha de quem entrou; quem entra herda a vaga e a vez de quem saiu, e numa vaga vazia entra por último. No celular a caixa sobe do pé da janela.

A ficha segue a ficha de referência do game design (Alpha 1.5), no vocabulário Holo da casa, mas com o próprio ciano (`#5fd0ff`), painéis `#0e1f3a` chanfrados a 10px e grade fina de fundo. **Ela não rola no PC**: de 1440 × 900 para cima (e em 1536 × 864), e com a janela do navegador estreitada até 1100px numa tela de 1080, cabe inteira na janela, na Equipe e aberta pela Coleção, para as 64 formas, com evolução pronta ou não; o que entrar nela tem de caber nessa conta. À esquerda (214px), o retângulo do Digimon, o mesmo da mão, sem medidores e com o retrato grande (até 1,5× a arte); embaixo, HP e XP, cada um com rótulo e número numa linha e a barra sob os dois, o bloco **Qualidade** e o **Perfil**: o losango dos atributos, quadrado (os quatro eixos do mesmo tamanho; achatado, parecia reduzido) e da largura da coluna (VIT em cima, ATK à direita, DEF embaixo, SKI à esquerda), cada eixo cheio na maior fatia daquele atributo no jogo, com anéis e eixos no ciano da ficha, a forma da espécie preenchida na cor da afinidade com pontos brancos nos vértices, e só os nomes nas pontas (os números estão nos Atributos naturais). Na coluna larga (ficha de 760px ou mais) numa janela baixa (até 917px de altura) ele fica em 144px, senão a ficha rola. Quando a ficha deita a coluna da esquerda no topo (de 400 a 579px), o losango sai, porque não cabe sem rolar; no celular volta, embaixo de tudo. À direita, o nome em 36px (sem etiqueta de estágio nem de equipe: o estágio está na linha evolutiva e a equipe, no trilho) com a estrela do favorito na ponta, um botão quadrado de 36px que acende em `gold`; depois quatro blocos. **Classificação**: afinidade, elemento e subespécie numa faixa só, cada um com o emblema de 42px, o rótulo ciano de 10px e o nome em 19px. **Atributos naturais**: HP, VIT, ATK, SKI e DEF em cinco colunas com divisória, rótulo de 11px e número de 24px, sem caixas nem barras. **Golpes**: três linhas de um painel, Básico, Skill e Passiva, cada uma com o ícone pintado do golpe num encaixe escuro de 52px, o tipo em 11px (cinza, `gold` e verde `hp`), o nome em 17px, a descrição e, à direita, o número principal numa etiqueta da cor do tipo ("100% ATK", "250% SKI", "+10%"); o tempo da skill vai numa linha menor e a regra de quando ela dispara fica no tooltip, sem marcas. **Linha evolutiva** (ver Evolução). Seção leva um rótulo ciano com um quadradinho e um fio que se apaga. A ficha não mostra a reserva de XP nem oferece Liberar.

**Qualidade** junta o que o ovo deixou (grade, aprimoramento e tamanho) e substitui, na ficha, a gema hexagonal: a letra da grade num brasão chanfrado de 46px na cor dela (S, SS e SSS em `gold` com letra escura), "Grade B" por extenso ao lado, o aprimoramento em dez marcas (as ganhas em `gold`) com "+3", e o Tamanho com 80% e 180% nas pontas da trilha, a faixa que a grade permitia na cor dela e um marcador branco. Sem régua das outras grades: só a dele. O mesmo brasão, em 22px, é a grade do Digimon no ladrilho; a prévia da coleção usa a Qualidade inteira, menor. A gema hexagonal fica só nos ovos e na incubadora.

**A largura da própria ficha decide o desenho**, não a tela (`@container`), igual na Equipe, na Coleção e no celular, porque ela não pode crescer em altura. Com 760px ou mais, a coluna da esquerda tem 214px. De 580 a 759px ela encolhe para 160px (o retrato junto) e a do meio fica com o resto. Abaixo de 580px a coluna some: o retrato (96px), HP e XP e a Qualidade deitam numa faixa em cima, e os blocos vêm embaixo na largura toda. Abaixo de 400px (o celular) a faixa dobra em duas, o retrato ao lado das barras e da Qualidade, e rola. Dentro da coluna do meio, a faixa da classificação dá a cada célula só o que o nome dela pede entre 400 e 639px e, abaixo de 400px, empilha emblema, rótulo e nome; no mesmo limite, o número do golpe desce para baixo do texto.

### Coleção
Abre na grade, não na ficha. No topo, três filtros numa linha, **Afinidade**, **Elemento** e **Subespécie**, cada um uma tecla cortada de 46px com o tipo em rótulo ciano de 10px e a escolha embaixo ("Todas" ou o emblema e o nome); a tecla com escolha leva filete `gold`. Ela abre uma lista sob si (vidro opaco, uma aberta por vez, fecha clicando fora ou com Esc, que não fecha a janela) com "Todas" e **todas as opções do jogo**, tenha o jogador um Digimon assim ou não, cada uma com o emblema e quantos dos Digimon deixados pelos outros dois filtros ela tem; a que dá zero fica apagada (`ink-dim`, emblema a 45%) e ainda se escolhe. A mesma tecla e a mesma lista ordenam os Ovos, o DNA e a Mochila (`SortPick`); com `data-columns`, cada linha vira uma linha de grade (`subgrid`) e as colunas se alinham, como na lista de ovos da incubadora. Uma escolha que esvazia a grade mostra "Nenhum Digimon com esses filtros." e o botão "Limpar filtros". Não há filtro de estágio (só o livro tem) nem total de Digimon. Na ponta direita da linha, a **porta do Livro do Conhecimento** usa a mesma tecla, com o livro pintado e "13/64". No celular os três dividem uma linha e a porta fica embaixo. Os ladrilhos (ver "Ladrilho do Digimon") ficam do mais alto nível para o mais baixo, em colunas de 126px ou mais e 162px de altura. Quem está na **equipe** se destaca sem texto: moldura de luz do branco ao ciano, brilho ciano em volta e o emblema da equipe (30px) no canto de baixo do retrato. O escolhido ganha moldura `gold` e anima.

Ao lado, na altura toda da janela, a **prévia é a ficha em miniatura** (37% da largura, de 340 a 452px): o ciano e os painéis da ficha, a grade fina de fundo, filete ciano em volta e a aba no topo. Em cima, o nome em 30px com o estágio em rótulo ciano e a estrela do favorito da ficha; depois o retrato (164px) ao lado da Classificação em três linhas (emblema de 32px, rótulo e nome) e da Qualidade; embaixo, o Perfil (losango de 132px) ao lado de **Digievolui para**: cada forma seguinte na versão compacta da linha evolutiva, silhueta até poder evoluir e dourada quando pode, com os medidores de nível e chips (uma Jogress diz o parceiro embaixo); sem a linha inteira, que fica na ficha. Depois, a **habilidade e a passiva** nas linhas de golpe da ficha, um tamanho menor e sem os tempos. "Abrir a ficha" é o único botão dourado, no pé; ao lado, **Liberar**, em aço, apagado para quem está na equipe, para o favorito e para o único Digimon (o motivo fica no tooltip). A pergunta (`Confirm`, com "É para sempre." e a moeda com "+1.000 bits") abre por cima do pé, sem aumentar a prévia. Abaixo de 400px de prévia (a janela de 1440) as duas colunas ficam, com retrato de 124px e tudo menor, para caber sem rolar em 1440×900; janela mais baixa ou estreita que isso rola a prévia por dentro; não há estágio, tamanho nem "Na equipe" escritos numa linha.

**Abrir a ficha** a faz crescer do lugar da prévia: um recorte (`clip-path`) e um quadro de luz ciano correm do retângulo da prévia até a janela em 360ms (`expandFrom`, em `motion.tsx`, Web Animations); com movimento reduzido ela só aparece. **Escolher outro ladrilho** redesenha a prévia por cima da anterior, da esquerda para a direita, atrás de uma linha de luz, em 170ms (`Projected` com `peek-swap`). **Voltar à coleção** é a tecla de voltar (`BackButton`, a mesma em toda volta dentro de uma janela: Hunts, admin): 38px, uma placa ciano com a seta escura na cabeça, o ícone pintado de para onde ela leva e o texto; na volta, a prévia assenta em 240ms. No celular a prévia desce para baixo da grade e tocar num ladrilho rola até ela.

### Livro do Conhecimento
Abre pela porta da coleção, com a tecla Coleção do menu ainda acesa. No topo, "Voltar à coleção" e quatro filtros, os da coleção com **Estágio** na frente (sem emblema). A grade vira três prateleiras, Rookie, Champion e Ultimate, cada uma com o rótulo ciano `sheet-label` e "7/20"; dentro, na ordem em que as espécies entraram no jogo, o mesmo ladrilho sem nível nem grade. A espécie que falta não aparece, nem em silhueta. Com filtro, a prateleira vazia some. A prévia é a da coleção sem o que é de um Digimon (nível, qualidade, tamanho, favorito, ficha): retrato, classificação na altura do retrato, Perfil, Digievolui para e **Golpes**, com os números no Lv. 100, dito no rótulo. No celular os filtros ficam dois a dois.

### Entrada
A arte com o logo pintado ocupa a tela inteira em `cover`, recortada a 30% da altura: a larga 16:9 (`login-pc.webp`) em telas deitadas, a alta 9:16 (`login-mobile.webp`) da proporção 1:1 para baixo. O logo mora na metade de cima das duas; o título h1 fica só para leitores de tela. Um degradê sobe do `felt-deep` no pé até sumir num terço da altura (quase metade, em pé). A porta, de até 380px, fica no pé e no centro: no PC, no vão entre os dois Tamers; em pé, sobre o rio. Ela leva o cartão na moldura do painel (vidro marinho a 88%, filete `glass-edge`, cortes de 10px e aba ciano) com o selo "Alfa fechado" (o selo `gold` da coluna do chat) e "Entrar com Discord" no azul do próprio Discord (`#5865f2`, 56px, corte de 8px), a única porta do alfa. Com o convidado ligado entram o divisor "ou", "Jogar como convidado" na largura toda e a nota embaixo; o formulário de desenvolvimento (campo e "Entrar no teste" numa linha) só aparece com o login de desenvolvimento ligado. Não há links. O aviso de volta do Discord (o `Alert`) flutua no topo da tela, para não empurrar a porta sobre o logo. Celular deitado (até 520px de altura) divide a tela: a arte à esquerda, com o logo inteiro, e a porta numa coluna `felt-deep` de até 360px à direita, com o aviso dentro dela.

### Tela de status
Carregando e servidor fora do ar são uma tela só (`StatusScreen` em `App.tsx`): o logo pintado no meio exato da janela (de 220 a 360px, 32% da largura) e, embaixo dele, um risco ciano de 160 × 2px onde uma luz corre enquanto há trabalho (com movimento reduzido ele só respira). Não há texto de "Carregando": o logo é imagem e não depende de fonte. O `index.html` desenha a mesma tela, com o CSS de `src/status.css`, antes do script rodar, então o primeiro quadro já é o definitivo. Com erro, o cartão da entrada (`panel entry-card`) é projetado sob o logo com o `Alert` e "Tentar de novo" em ouro na largura toda; o logo não sai do lugar. Sem rede, ela tenta de novo sozinha a cada 5 s, com o risco aceso e o botão apagado durante a tentativa. A primeira tela espera as fontes (Saira, Saira Condensed e Oxanium, teto de 1,5 s), para nenhum texto aparecer antes na fonte do sistema.

### Criação de conta
A primeira tela da conta é a mesa do jogo antes do jogo: uma tela só, sem rolar no PC (o formulário ocupa até 1640 × 940px). À esquerda, o **palco** (corte de 16px, filete de aço e aba ciano de 60px, a moldura do palco do jogo) com o chão do primeiro mapa sob um céu marinho; "Seu começo" em Oxanium no canto de cima e "Primeiro mapa: …" em Condensed à direita. No chão, o Tamer escolhido no centro (dá a volta inteira e abre o anel dourado, como na tela de Tamers) e a dupla escolhida, uma de cada lado, a da direita espelhada para olhar para o Tamer. Sobre cada inicial, no céu, a **linha dele projetada**: as duas formas seguintes em silhueta com fio ciano sobre discos tracejados, ligadas por um fio, o mesmo desenho das formas "ainda por vir" da ficha, com o nome embaixo; um cone de luz ciano, sem lados desenhados, liga o inicial à linha. A cada escolha a dupla entra de lado e as formas se projetam uma depois da outra.

Embaixo do palco, a **mesa**: as quatro duplas lado a lado sobre o chão projetado (`HoloBackdrop` mede o palco da criação), cada uma com o nome do grupo em Condensed e os dois Digimon como o ladrilho do jogo (`SpeciesTile`: a mesma face do `DigimonTile`, com selo "Nv. 5" e emblemas, sem botão próprio), sobre um disco de luz só. A dupla escolhida ganha moldura `gold` nos dois ladrilhos, o nome em `gold-hi`, o disco aceso e a coluna de luz da mão; com o ponteiro, os ladrilhos clareiam e os Digimon animam, sem subir.

À direita (340px), como a coluna esquerda do jogo: o logo, que fica com a sobra de altura; a placa **Tamer** com as duas cabines do grupo (retrato, nome e passiva) e a nota de que no alfa os oito ficam abertos; a **placa do jogador** com o medalhão do Tamer escolhido (o da placa do jogo, "Nv 1") ao lado do apelido, digitado em Oxanium 21px como aparece na placa, a regra do apelido e quem entrou (chip do Discord com "Sair", ou o aviso de aro `gold` com o cadeado para o convidado); e o único botão dourado, "Começar" ("Começar como convidado"), de 60px. Os rótulos são o da ficha (`sheet-label`); não há passos numerados nem frase de instrução.

Até 1279px tudo empilha e a página rola: logo, palco de 400px, mesa, Tamer e placa lado a lado, Começar. Até 899px, uma coluna: palco de 320px com as silhuetas menores e sem nome, as duplas duas a duas, Tamer, placa e Começar; até 480px o retrato do ladrilho encolhe com ele.

### Conta
Janela flutuante aberta pelas Opções, sem rolagem no PC (1440 × 900). Em cima, a faixa do Tamer na moldura do cartão de mapa (filete `glass-edge`, cortes de 8px e aba ciano): o Tamer ativo de pé, a 145% da arte, num disco de luz sobre o chão do mapa que a equipe farma, escurecido para a direita; ao lado o apelido (Display 40px), o Tamer com o nível, "Conta nível N · N% para o nível X" em Caption e a barra de XP, e, num filete no pé, quatro leituras com ícone pintado de 32px, número em Condensed e o nome (Digimon, Ovos, Tamers, Mapas). Depois o bloco **Retrato** (rótulo ciano `sheet-label`, os Tamers e os Digimon da coleção em medalhões redondos de 56px; o escolhido leva aro `gold`, o primeiro, "Ativo", segue o Tamer ativo). Os medalhões usam o hover de toda placa de escolha (aro ciano a 70%, luz subindo do pé, o retrato anima) e não crescem. Embaixo, uma fileira de duas portas de ícone pintado de 44px, só título e botão, sem frase: Sessão (Sair) e, sob um aro tracejado `danger` sobre vinho a 5%, Excluir conta (título em `danger` e botão de contorno `danger`). Excluir abre a confirmação num bloco de aro `danger` por baixo da fileira, que diz quantos Digimon e ovos saem e só libera "Excluir para sempre" (cheio em `danger`) quando o apelido digitado confere. No celular a janela rola e as portas e leituras quebram em colunas.

### Créditos
Janela flutuante aberta pelas Opções, sem rolagem no PC. O palco é a moldura do cartão de mapa sobre o chão da Floresta: o logo (até 280px, com brilho ciano) em cima e, de pé no chão, os Tamers iniciais com os parceiros, animados. Embaixo, o bloco da equipe: rótulo ciano `sheet-label` "Feito pela equipe do projeto" e uma linha por pessoa (Maeno, `@maeno`; dkdencia, `@whoisdk`), cada uma com a marca do Discord de 24px no quadrado cortado de 44px no azul do Discord (`#5865f2`, o da porta de entrada), o nome em Display 30px e o usuário em Condensed `cy-hi`. Por último, as duas placas legais (Projeto de fã e Direitos), de ícone pintado de 44px, título e o texto. Não há frase de abertura nem menção a como o jogo foi feito. Os blocos quebram em uma coluna no celular.

### Admin
Janela flutuante das Opções. O servidor diz o que ela abre: no site hospedado, só **Convidados**, para as contas do responsável, sem a tira de abas; em desenvolvimento, seis abas. Nenhuma leva frase de dica: o título de cada bloco diz o que ele faz. **Relógio** (tudo que faz o tempo passar: o cartão do mapa farmado deitado, o chefe à esquerda e, à direita, "Chamar agora" dourado ao lado do nome e, embaixo, os chips de 10 s a 3 min com o "Chefe em …" que eles ajustam, e de pé no celular; ausência simulada em chips; a cota offline numa barra `energy`; a incubadora com "Chocar agora"), **Conta** (o nível da conta numa caixa de uma linha, Tamers em ladrilhos, os chefes como cartões de mapa, em que o vencido leva aro `gold` e o botão vira "Desmarcar", e a conta de teste por último, noutra caixa de uma linha), **Digimon** (a coleção em ladrilhos com a afinidade no aro de cima e a gema da grade; o escolhido abre ao lado, ou embaixo no celular, com as sete gemas da grade numa linha, o aprimoramento, nível e tamanho em range e a lixeira de dois cliques no canto, apagada para quem está na equipe; "Adicionar" troca os ladrilhos pela busca e por todas as espécies, sem caixa de rolagem, com a escolhida no mesmo editor ao lado), **Ovos** (a mesma divisão da aba Digimon: os guardados e as linhas como ovos pintados à esquerda, com quantos há de cada uma no próprio ovo, e à direita, preso no alto, o editor da linha escolhida com a grade, o aprimoramento, a quantidade e "Gerar …"), **Recursos** (bits, itens e DNA em ladrilhos com contador) e **Convidados** (o campo do `@` ou ID, a nota e "Convidar" dourado numa linha; embaixo, uma placa por pessoa com o `@` em Condensed, a nota em `ink-dim`, só para ler, e, em quem já joga, o apelido em `cy-hi`, que basta para dizer que a pessoa entrou, o retrato e o selo de presença (`Presence`: ponto aceso e "Online" em `hp`, ou "Visto há …" em `ink-dim`), e a lixeira de dois cliques; a placa de quem joga é um botão que troca a lista pela conta dele: "Voltar à lista" e o selo de presença, a placa da janela da conta (`AccountHero`), a faixa com o `@`, o grupo com a data e a nota, e os chips Resumo, Digimon, Ovos, Itens e Histórico, com os ladrilhos do próprio painel sem o hover, porque ali nada é botão. Só a nota muda, pelo lápis da faixa: o campo abre por cima do próprio texto, sem mexer no tamanho nem no lugar de nada (Enter salva, Esc desiste). O Resumo é feito de placas: a da conta, com os números grandes sob o ícone de cada um e a cota offline em barra; a do lugar, com o chão do mapa, os chefes, a barra do chefe e os ganhos da visita; e um cartão de mapa por chefe e por Altar, com aro `gold` no vencido, apagado no que nunca foi tentado e, no Altar, quantas vezes foi feito e o que rendeu somado. O Histórico agrupa por dia: a miniatura do mapa ou o ícone, a frase, os inimigos e a equipe como retratos com a quantidade, o ovo com a gema da grade, e a hora à direita). Em Conta e Recursos a mudança não vale na hora: o ladrilho mudado ganha aro `gold` e uma barra presa ao pé da janela manda tudo de uma vez: cada mudança é o ícone da coisa com o quanto ela sobe ou desce ("+3" em `gold`), até seis e depois "e mais N", com Desfazer e Salvar dourado ao lado. Nada de "antes → depois" em texto. Ação que acontece no campo (chamar chefe, voltar da ausência, chocar agora) fecha a janela e avisa no campo; o resto avisa numa placa com um visto e os ícones do que foi salvo, sem frase, que flutua sobre o pé da janela, acima da barra de salvar, sem ocupar lugar nem receber clique, e some em 4 s ou na troca de aba.

### Movimento
**A Holo projeta, não desliza.** Nada que abre entra escalando, deslizando ou esmaecendo em bloco: o conteúdo já está no lugar e é **descoberto** por um recorte que parte de onde o clique aconteceu, atrás de luz ciano. O que troca é projetado **por cima** do que sai, que fica embaixo até a luz passar; nunca há um quadro vazio entre os dois. O que se abre o tempo todo é rápido; só a chegada ao jogo é encenada, uma vez.

- **Janela do menu:** abre da porta em 220ms, troca em 180ms, recolhe em 150ms. No PC a luz sai da altura da porta, na borda esquerda da janela; no celular, da largura da porta, no pé (`--door-*`, medidas pelo `Game`, viram `--from-*` na `.float`). O quadro de luz (`.float-light`) chega às bordas junto com o conteúdo e apaga em mais metade do tempo.
- **Painel ao lado de uma lista** (prévia da coleção, ovo, DNA, poção): redesenhado da esquerda para a direita atrás de uma linha de luz de 2px, em 170ms (`peek-swap`).
- **Tela que nasce de um cartão** (a ficha, da prévia; a entrada da Hunt, do cartão dela): cresce do retângulo de origem em 360ms com o quadro de luz (`expandFrom` e um filho `.expand-frame`); na volta, a origem assenta em 240ms (`peek-settle`).
- **Caixa de troca da Equipe:** projetada do lado do trilho em 200ms (de baixo, no celular); o recorte deixa folga para a sombra.
- **Chegada ao jogo** ("ligar a mesa", ~800ms, uma vez por entrada, `.game-arriving`): o fundo acende, a logo, a placa desce, o campo abre do meio com o quadro de luz, as portas abrem uma a uma da esquerda, depois o chat, a mão e a incubadora; no celular, de cima para baixo, o menu por último. Vinda da criação de conta, a tela de criação apaga em 180ms antes (`create-leaving`).
- **Lugar novo no campo** (outro mapa, a caverna de um Altar, o Hub): o campo só mostra o lugar com tudo carregado (o chão do trecho, os Digimon e o Tamer). Até lá fica escuro com a linha de busca da tela de status no meio; depois o lugar abre do meio atrás do quadro de luz, como o campo na chegada (380ms, `usePlace` em `motion.tsx`). Batalhas seguidas no mesmo mapa não esperam. Passados 10s, mostra o que já chegou.

Todo movimento da tela anda no relógio de quadros do jogo, a 30 por segundo: o que toca sozinho e o que o jogador dispara. Uma animação ou transição nova entra nele sem marcar nada no elemento (`page-motion.ts`). Desenhe para essa taxa: 100ms são três quadros, então um deslocamento longo precisa de tempo, ou de esmaecer junto, para não pular. Lisa, nunca em `steps()`: só as tiras de sprite andam em passos.

Curvas: `--ease-project` para o que é projetado, `--ease-sweep` para a linha que cruza e para o recolher; `--ease-out` segue nos gestos pequenos. `Projected` (`motion.tsx`) guarda o conteúdo que sai embaixo do que entra e é o único jeito de trocar conteúdo com movimento; `moves()` diz se a página anima. Com movimento reduzido (e nos testes) nada disso roda: corte seco, a janela fecha na hora e a mesa já chega acesa.

A chegada descobre cada parte com `mask`, porque as partes já usam `clip-path` nos cantos cortados. As portas do menu são a exceção: abrem pelo próprio polígono do corte, a partir da esquerda.

### Momentos
O que o jogo conta sem o jogador pedir (escolhidos no mock de 2026-12-21: nascer "B · Na cápsula", nível "B · Carta e campo"). Cada um toca uma vez, no lugar onde a coisa já mora, e não interrompe a batalha. Com movimento reduzido o nível só muda e o palco do nascimento já aparece aberto.

- **Um Digimon nasce:** o vidro da cápsula se enche de luz dourada em 520ms (`pod-burst`) e o painel da incubadora vira um palco pequeno (`IncubatorNest`), que abre do lugar da cápsula atrás do quadro de luz (280ms, a 460ms). O recém-nascido sai do branco para a cor, **no meio do painel** sobre um anel ciano, com o nome e a gema da grade embaixo e a linha "Nv. 1 · Tamanho" em `ink-dim`. Fica lá até o jogador tocar, o que abre a Coleção nele; um ovo novo na incubadora também o tira. Quem entra no jogo com um ovo chocado enquanto esteve fora já encontra o palco aberto, sem o clarão. No celular o palco é a faixa da incubadora: o Digimon na ponta esquerda, o nome ao lado e a linha à direita.
- **Um Digimon sobe de nível**, na carta da mão: a barra de XP corre até o fim, fica branca e recomeça (520ms); o selo vira para o nível novo com um brilho (a 260ms); uma linha de luz desce pela janela; HP, XP e atributos passam a ler o nível novo quando a barra recomeça (420ms), e o que cada atributo ganhou sobe do número em verde. No campo, ao mesmo tempo: um anel abre nos pés, um feixe sobe pelo Digimon e "NV. N" em `gold-hi` fica sobre o nome por 1,4s (canvas, `drawLevelUp`).
- **A conta sobe de nível**, na placa: o anel da medalha corre até fechar sobre um trilho escuro e recomeça (700ms), a medalha solta um clarão, o selo dourado é carimbado de novo com o nível novo (a 420ms, de 180%) e a linha sob o nome é reescrita da esquerda (a 520ms).

O que muda de valor no meio da própria animação espera por `useTurned` (`motion.tsx`): o número antigo fica até a hora da virada, em vez de a tela mostrar o novo antes de o movimento chegar nele.

### Janela flutuante
Vidro opaco `screen` com filete `steel-hi`, corte de 16px com as diagonais pintadas, aba ciano de 60px no topo, grade ciano a 2,5% a cada 32px, sombra funda e o bico na borda esquerda. Cabeçalho com ícone pintado, título Headline, fio ciano a 22% embaixo com 64px aceso sob o título, e botão de fechar de 40px: uma tecla quadrada quieta (filete `glass-edge`, X em `ink-dim`) sem aba em repouso; no hover o filete e o X acendem em ciano e a aba abre do meio até quase a largura toda (a aba das outras teclas, que corre a partir de 12px, ficaria menor no hover que em repouso numa tecla tão estreita); os blocos de dentro levam corte de 8px; o miolo rola.

### Carimbo
O resultado de um relatório é carimbado na mesa: Display em caixa alta dentro de uma borda de 4px da cor do texto, cantos de 10px, inclinado em −6°, entrando de 160% de escala em 220ms. Vitória em `gold`, derrota em `hp-low`, impasse em `ink-dim`. Fica até o jogador seguir. Vale para o desfecho do ovo; o resultado de uma batalha sobre o campo e o relatório da Hunt é o Letreiro.

### Letreiro
O resultado de uma batalha, escrito como o logo do jogo (escolhido no mock de 2026-12-15, no lugar do carimbo amarelo): a palavra em Saira 900 itálica, caixa alta, com a face em degradê de cima para baixo, um contorno escuro que desce 6 unidades sob as letras, um fio claro em volta de tudo e um brilho fino no topo. É um desenho SVG (`OutcomeWord`) que cresce inteiro com o tamanho da palavra; o texto de verdade fica ao lado, só para leitor de tela. Entra como o carimbo, de 160% em 220ms, inclinado em −5°.

- **Vitória** ("Vitória!"): face `#fff7a8` → `#ffc81e` → `#ff7a12`, contorno `#061a4d`, fio `#59d0ff`.
- **Derrota:** face de aço, branco → `#c9d3e0` → `#6f819b`, contorno `#2a0812`, fio `hp-low`.
- **Impasse:** face `ink` → `ink-dim` → `grade-d`, contorno `felt-deep`, fio `free`.

O amarelo do letreiro é o da vitória e só dela; não é o `gold` de ação e não vai para botão nem selo.

### Placa do Digimon
Sobre cada lutador, no canvas (`plates.ts`), em pixels de rótulo que encolhem com o campo estreito: o nome em Condensed 700 de 14px, branco com contorno `#0b1118`; no inimigo, o nível antes dele em 11px `gold-hi`. Embaixo, a barra de 72 × 9px: poço `canvas-track` com aro branco a 22%, a vida em `hp` (aliado), `gold` (inimigo) ou `hp-low` (abaixo de 30%), o que acabou de sair ainda em creme por um instante, brilho fino no topo e três marcas escuras nos quartos. O escudo deita listrado em azul claro (`#6db8ff` e `#bfe3ff`) depois da vida que ele guarda, e o aro da barra fica azul enquanto ele dura.

**Efeitos:** embaixo da barra, um ícone de 18px por efeito em curso, até cinco, com 2px entre eles. A moldura de 1,5px diz o lado: **azul** `#4aa3ff` ajuda quem carrega (aumento de atributo, escudo, cura contínua, Berserk), **vermelho** `hp-low` atrapalha (redução, atordoado, dano contínuo, sangramento, provocado) e **branco** `ink` é imunidade. Dentro, o desenho de 13px diz o quê (`statusArt` em `packages/content`, numa fileira só em `/icons/status.webp`); uma seta no canto de cima diz se o atributo sobe ou desce; o pé de 2px, da cor da moldura, encolhe com o tempo que falta. O mesmo efeito aplicado de novo aparece uma vez, no tempo do que acaba por último. O que não tem relógio fica sem pé: a Camada (moldura azul, o desenho do escudo de resistência, até o impacto que a gasta), o ATK em sequência e a aura Black, que são o ícone de ATK e o de DEF com a seta para cima enquanto valem e, a cada vez que sobem, o mesmo brilho verde de um aumento. Quem recebe algum efeito na batalha tem a placa 21px mais alta do começo ao fim, para o nome não pular quando o ícone entra.

**Vizinhos:** quando o cabeçalho de um chefe ou de uma Hunt empurra as placas de uma fileira para a mesma altura e um nome passaria por cima do vizinho, a placa de baixo desce até ficar livre (`plateDrops`), e fica lá a batalha inteira, mesmo depois que o vizinho cai.

### Batalha de farm
A luta acontece sobre o mapa pintado do bioma, na escala da arte: 1,00× num palco de PC, 0,75× no celular, o mapa e os Digimon sempre juntos. Os inimigos ficam em cima à esquerda, de frente; a equipe embaixo à direita, de costas. Numa parada nenhum objeto em pé cobre um lutador; andando, a equipe passa por trás de árvores e pedras. Uma evolução lê maior que o Rookie dela, sem exagero (no máximo 20% fora da arte). A luta fica no meio da área livre, entre a linha do cabeçalho e a borda de baixo, e nunca tão baixa que as placas de energia de um chefe cubram os pés da equipe; a posição é a mesma no farm, no chefe e na Hunt.

A troca de trecho não tem véu nem clarão: a equipe segue andando por 1,7 s e o trecho novo se dissolve por cima do antigo. O que dá vida é discreto e some com movimento reduzido: o que voa no ar de cada mapa (folhas, névoa, neve, poeira de luz), a sombra de nuvem no chão, a poeira dos passos, o tremor curto e a poeira de cada golpe, o "!" sobre cada inimigo quando a equipe chega, sempre à mesma distância do nome, e o espólio (moedas e DNA de 22px que saltam de onde os inimigos caíram e voam até os contadores do cabeçalho em 0,76 s; o contador só soma o que cada ícone leva quando ele pousa, com um pulso curto).

**Cabeçalho do campo:** uma linha só, no PC e no celular, sem pílula: o nome do mapa (o primeiro a encolher, com reticências, quando falta espaço) e figuras limpas separadas por fios brancos a 28%, em Condensed 800 de 19px (15px no celular) com sombra de texto. São os bits e o DNA que o farm rendeu no mapa, o relógio do chefe ("Chefe em 9 min 18 s"; no celular só "9:18" ao lado do ícone); cheio, vira "Chefe pronto" em `gold-hi`, com o fio inteiro, e ganha ao lado o botão primário pequeno "Enfrentar", na medida do "Desistir" dos Altares (no celular ficam só o ícone, com o fio embaixo dele, e o botão, para o nome do mapa caber). Chamado, o botão sai e o relógio diz "Chefe a seguir" ("A seguir" no celular), no mesmo ouro. Sem nenhuma poção, o botão abre a própria placa de espiada, pendurada nele: o pote cinza, "Sem poções", uma linha e os dois caminhos, "Comprar poções" no secundário e "Enfrentar assim mesmo" no primário; o toque fora fecha. No celular ela ocupa a largura do palco. Fora do mapa, no Hub, ele fica pausado com o que guardou: mais apagado, com a marca de pausa de duas barras depois do ícone, "Pausado · chefe em 3 min 00 s" e o fio em cinza, e a espiada abre dizendo de qual mapa é o relógio e que 10 minutos fora de combate zeram todos; chega a "10 min" quando esses 10 minutos passam. Quando há o que fazer, vem o aviso: um "!" em `gold-hi` de 26px, parado, com um brilho dourado que respira atrás dele (fraco, só opacidade e escala, em 2,4s). Cada figura abre uma espiada: com o mouse, só enquanto ele pousa (o cursor vira mãozinha, mas o clique não fixa nada); no toque, ao tocar, até o próximo toque fora. A espiada do aviso abre centrada sob o "!". Espiada não tem bico: é placa reta, com a aba ciano de 34px no topo, à esquerda (o bico batia na aba). No aviso a espiada diz o que há ("Você tem DNA e bits para um ovo de Palmon") e o clique do mouse leva direto à tela; no toque ela traz o botão "Ir". Na Hunt o cabeçalho leva o progresso, os ganhos (só ícone e número), os tickets e "Desistir"; no celular o progresso vira "3/10".

**Engrenagem do palco:** fecha a linha do cabeçalho, no canto superior direito do campo, como a da placa do jogador: só o ícone pintado (30px; 24px no celular), com sombra, sem fundo nem aro; no hover só acende em ciano, sem girar nem crescer, nem quando abre. Abre para baixo um painel do mesmo material das espiadas do cabeçalho, com dois interruptores verdes, "Impacto" e "Ambiente", cada um com uma linha do que desliga. Some durante o show do chefe.

### Batalha de chefe
Três momentos sobre o campo, todos em HTML por cima do canvas e no relógio do servidor.

**Corte VS** (2,25 s, antes do primeiro golpe): duas faixas inclinadas em 9%, uma sobre a outra, divididas por um fio dourado. Em cima, a do chefe, vinho com fio `ember` (#f0883e); embaixo, a da equipe, azul-marinho com fio `gold`, como ficam no campo. Cada faixa traz os Digimon de corpo inteiro, na proporção que têm no campo (o maior continua o maior), numa escala só por faixa: a maior que cabe na largura e na altura dela, sem passar de 1,5× a da outra faixa. Os desenhos ficam de pé na borda de baixo da faixa (pixels nítidos), o líder na ponta de fora, a 3,4% da largura da borda e a 1,2% um do outro, medidos pelo desenho e não pelo quadro. O texto vai do lado oposto, sem nível: "Chefe · mapa" com os nomes, ou o apelido com os nomes e o rosto e o nome do Tamer. O "VS" em Display inclinado cai com um clarão e um tranco. Nada atravessa o palco: o fio dourado é riscado da esquerda para a direita em 110 ms, as faixas abrem a partir dele (170 ms) com os Digimon em silhueta branca, e o "VS" cai, os Digimon ganham cor, o clarão e o tranco vêm no mesmo quadro, aos 250 ms. Daí até a saída só os Digimon respiram e os riscos correm; nada desliza. Na saída as faixas fecham de volta no fio (140 ms) e o fio se recolhe para a direita. O campo fica escuro (brilho a 36%) e sem lutadores até elas abrirem. Uma Hunt só tem o corte na primeira batalha.

**Placas de energia** (durante a luta, na borda de baixo do campo, no PC e no celular, na faixa que a luta deixa livre): uma por lado, correndo para o meio; a do chefe em `ember`, a da equipe em `gold`. Cada uma tem a barra de 10 gomos de 18px, o número em Condensed 800 e os Digimon na ordem das skills, em quadradinhos de 34px com aro da afinidade. Cada básico manda uma faísca de quem bateu até a ponta da barra, e o ganho acende branco antes de assentar. Cheia, a barra estoura em branco e esvazia; quem está usando a skill cresce e ganha aro, os outros apagam, e o nome da skill aparece numa etiqueta sobre o lutador. No celular a ordem sobe por cima da barra só durante a sequência, mostra só quem está usando e diz o nome da skill na própria placa.

**Desfecho** (na vitória sobre o chefe de farm, 1 s depois do último golpe, por 3 s, e em toda derrota do farm): uma faixa só cruza o palco no terço de cima (de 13% a 45% da altura), com um fio claro de 3px ao longo das duas bordas inclinadas, e o Letreiro cai no centro dela, na inclinação da faixa, sob uma chapa pequena e enviesada que diz o que houve ("Chefe derrotado", "A equipe caiu"). Ela entra como o corte: um risco ao longo do meio, vindo do lado da equipe na vitória e do lado do chefe na derrota (90 ms), que abre na faixa inteira (240 ms no total); o Letreiro cai aos 280 ms, com o tranco, e os bits só aparecem quando ele cai. Sai fechando de volta no risco (170 ms), com o Letreiro e a chapa sumindo em 100 ms. A faixa não leva Digimon: quem venceu continua à vista no campo, logo abaixo dela. Na vitória a faixa é o azul da equipe (`#1f5bb8` → `#0a1d4a`, fio `#59d0ff`), raios azul-claros giram devagar, a palavra solta bits quadrados em ciano, branco e amarelo, a equipe e o Tamer pulam no campo e os ganhos do chefe contam numa chapa única no pé do palco, onde ficavam as placas de energia: enviesada como a do aviso, azul-noite com fio `#59d0ff` em cima, cada ganho com o ícone pintado de 34px, o número em Condensed 24px `gold-hi` e o nome em 11px caixa alta `ink-dim`, separados por filetes inclinados. No celular cada ganho empilha (ícone e número, nome embaixo) e a chapa quebra em duas linhas quando são muitos. Na derrota a faixa é vinho (`#7a1730` → `#2a0812`, fio `#ff8a5c`), o campo perde a cor sob a vinheta vinho, e a faixa fica até o farm recomeçar: a palavra por 1,6 s e, no lugar dela, a contagem de 10 a 1 sob a chapa "Nova batalha em", um número por segundo com o tranco do Letreiro, os três últimos em ouro. Enquanto isso cada carta da equipe volta da cor cinza de baixo para cima, com um fio ciano na altura em que está e o HP subindo junto, um degrau por segundo. As transições são `data-paced`. Na Hunt o resultado de cada batalha é só o Letreiro.

Com movimento reduzido nada desliza nem pisca: as faixas e o Letreiro aparecem e somem, sem faíscas, pulos ou bits.

### Campo parado
Com o farm parado, o campo mostra o próprio mapa escurecido (brilho a 62%) sob uma vinheta, a equipe de pé e curada em retratos de 72px, a frase do estado e dois botões: "Voltar a farmar" (primário, volta ao mesmo mapa num clique) e "Escolher outro mapa". Com um painel aberto, só os botões ficam. No celular o cabeçalho empilha sobre o campo: o conteúdo começa 118px abaixo.

### Aviso no campo
O que uma janela fechada acabou de fazer no campo vira uma placa no pé do campo, centrada: fundo marinho a 92%, aro `gold-deep`, sombra funda, cantos de 4px, texto de 14px. Sobe, fica 3,5s e some; com movimento reduzido ela só aparece e sai.

### Evolução
**A linha.** Fica embaixo dos golpes, num painel do tamanho de um golpe, e o ocupa de ponta a ponta como um **palco do Mundo Digital**, sem cards: um estágio por coluna, e cada forma de corpo inteiro sobre uma plataforma de luz (elipse ciano de 104 × 20px), todas na mesma altura (o corpo cabe inteiro numa caixa de 116 × 92px, então um Rookie e um Ultimate aparecem quase do mesmo tamanho), com o nome em Condensed 800 de 15px e, embaixo, o que importa daquela forma. Um trilho de dados corre no nível das plataformas, de uma forma à outra, com um pulso de luz e a ponta de seta, e toma a largura que sobra; com a ficha larga (690px ou mais) o chão em grade em perspectiva fica sob a linha. As de antes ficam desbotadas, numa plataforma apagada, com o estágio ("Rookie"). A atual fica num **feixe ciano** que sobe da plataforma, com um anel tracejado girando em volta dela, e o nível em ciano. As de depois são silhuetas de luz: preta com um fio ciano, numa plataforma tracejada, **respirando** devagar (a opacidade vai a 72% e volta em 4 s). Nada pisca nem corre por cima: uma versão com varredura e falha de quadro parecia defeito. A forma dois passos à frente fica mais apagada e diz só onde abre ("Nv. 45"): os medidores dela mediriam o Digimon errado. **Jogress** nunca é escrita por extenso nem vira selo: a linha conta a soma. No trilho que leva à forma Jogress, antes da seta, um "+" ciano pequeno e o parceiro de corpo inteiro, miúdo (caixa de 42 × 40px), de pé no trilho; em cor quando o jogador tem um, silhueta com fio ciano quando não. Fica "ExVeemon ─ + Stingmon ─» Paildramon". A frase inteira fica só para o leitor de tela. Numa ficha de 530px ou menos o parceiro encolhe (72%) e a linha com ele estreita as formas (100px, meia altura 146px) para caber. Dois caminhos num estágio (Dracomon, Gotsumon; as duas opções de Salamon, Hawkmon, Gatomon e Aquilamon) ficam em **linhas de meia altura**, a figura de 62px ao lado do nome; cada caminho na sua linha, e o trilho sai de um tronco que se divide. Numa ficha mais estreita (530px ou menos) a figura encolhe para não cobrir o trilho, os medidores de uma linha de meia altura ficam um embaixo do outro, e só a linha com dois caminhos encolhe inteira para caber. Com movimento reduzido nada gira, respira ou corre. Sem rodapé: o Tamer associado e os pais de uma Jogress não aparecem na ficha.

**A forma à frente.** É o botão da evolução. Até cumprir tudo, ela é holograma e, sob o nome, os dois requisitos lado a lado, finos: "NV 27/45" e o chip com "20/90", cada um com um fio de 3px por baixo (em `xp`, verde quando cumprido). Pronta, é a única coisa dourada da ficha: o Digimon em cor e animado num **feixe dourado** que pulsa, plataforma e anel dourados, o nome em `gold-hi`, o trilho até ela vira um traço `gold` correndo, e os requisitos dão lugar a uma placa dourada "Evoluir" com o preço em chips. Jogress é uma forma sem botão: só o nível em medidor; o parceiro está no trilho. O que cada atributo ganha aparece na sequência, não aqui.

**A sequência.** Evoluir toca uma cena de 6,4 s por cima da janela inteira (o campo e as colunas ao lado continuam à vista), no tom Digital e com a gramática da série: (1) a chamada "Agumon evolui para…" sob o Digimon parado numa plataforma, com o chão em grade correndo e fios de dados subindo; (2) aos 0,8 s uma coluna de luz desce, três anéis de código giram em volta dele (inteiros por trás, a metade de perto por cima) e o corpo vira silhueta branca; (3) aos 2,2 s a silhueta pisca entre a forma velha e a nova, cada vez mais rápido, como nos bichinhos virtuais; (4) aos 3,8 s o clarão e a onda de choque; (5) a forma nova aparece em cor, sozinha no meio, com o nome em 88px; (6) aos 6,4 s ela desliza para a esquerda (ou sobe, na janela com menos de 720px), encolhendo um pouco, e no lugar que ela deixou sobe, linha por linha, **O que mudou**: os atributos com o ganho em verde (e a queda, rara, em `danger`), na faixa da ficha, e os golpes nas linhas da ficha, a skill nova ("Skill nova"), o básico só quando um número dele mudou (antes, uma seta ciano, depois), e a passiva quando é outra ("Passiva nova"); uma passiva que a forma nova ainda não tem não aparece. O deslize e a subida reusam o movimento do chefe: 620ms na curva `ease-out` do letreiro e cada linha com a subida do prato de saque, 110ms depois da anterior. Sem título na cena: a janela já diz o que é. A cena é desenhada para 720 × 600 e escala com a janela; as palavras ficam fora da escala e têm tamanho próprio na janela estreita do celular (nome em 60px, "Continuar" de ponta a ponta). Um toque em qualquer lugar (ou Enter, Espaço, Esc) pula para o quadro final; ele espera o "Continuar" dourado. Com movimento reduzido só o quadro final aparece. O servidor já respondeu quando a cena começa: ela só encena, e o aviso de quem saiu da equipe espera ela fechar.

### Ícones
Duas famílias, por papel. **Ícones pintados** (`/icons/*.webp`, de `assets/icones` pelo `pnpm assets`, 96px de origem, `iconArt` em `packages/content`) para menu, recursos, ganhos, ações da mão, incubadora e cabeçalho de painel, sempre decorativos e com sombra suave. Os **ícones de efeito** das placas da batalha saem da mesma arte, numa fileira só (`/icons/status.webp`, células de 26px, `statusArt`). **Ícones de linha** do pixelarticons (voltar, fechar, entrar, sair, menos, mais), em máscara na cor do texto e 20px, só para utilidades. **Emblemas** (`/emblems/<tipo>-<id>.webp`, 96px, `emblemArt`): afinidade, elemento e subespécie, do kit da ficha do game design. **Ícones de golpe** (`/moves/<elemento>-<tipo>.webp`, 64px, `moveArt`): o básico e a skill na arte do elemento da espécie (um alvo, todos os inimigos ou especial); a passiva usa o glifo `trait`.

## Do's and Don'ts

### Do:
- **Do** usar o controle que já existe quando algo se parece com ele em outra tela ou janela (estrela de favorito, X de fechar, tecla, lista): mesmo componente, mesmo CSS, mesmo hover, conferido lado a lado no navegador. Variante nova só com o responsável.
- **Do** manter a mesa em `100dvh` sem rolagem; só o miolo da janela flutuante rola.
- **Do** abrir todo menu na janela flutuante sobre o centro, do mesmo tamanho para toda tela, com o bico no botão de origem.
- **Do** trocar conteúdo com `Projected` e fazer crescer com `expandFrom` (ver "Movimento"): descoberto de onde o clique aconteceu, o novo por cima do antigo.
- **Do** emoldurar todo Digimon mostrado como objeto (mão, coleção, ficha) na cor da afinidade: vaccine, data, virus, free.
- **Do** reservar o dourado para ação principal, ganho novo, selo e a marca do escolhido; um botão dourado por painel ou por linha.
- **Do** usar Oxanium para título e rótulo, Saira Condensed para botão e porta e tabular para nome e número, e Saira para frases.
- **Do** cortar os cantos de toda placa nova a 45° com `clip-path` e a diagonal pintada, no `--k` da escala (5 a 16px); raio, quando houver, até 4px.
- **Do** dar brilho ciano só ao que é luz, e sombra preta difusa só ao que se ergue sobre a mesa.
- **Do** marcar espaço vago com borda tracejada de 2px em `rim-strong`.
- **Do** mostrar a coisa em vez de rotulá-la: o saque como o próprio frasco, o requisito como medidor, a identidade como linha tipográfica. Pílula fica para filtro e escolha.
- **Do** usar ícone pintado para menu, recurso e ação, e ícone de linha do pixelarticons só para voltar, fechar, entrar e sair.
- **Do** zerar transições e animações sob `prefers-reduced-motion`.

### Don't:
- **Don't** escrever "carta", "card" ou "stats" em texto de interface: os retângulos mostram Digimon, e os números são "Atributos".
- **Don't** voltar aos cantos macios de 10 a 22px nem ao feltro de ardósia de "A Mesa"; nem usar magenta fora da encenação do chefe, nem fonte pixel.
- **Don't** encher superfície de ciano nem usar verde na interface: ciano é fio e luz, verde é do mundo.
- **Don't** abrir menu como página nova ou modal que esconde o campo.
- **Don't** pintar botão secundário de dourado nem encher de dourado a superfície de algo escolhido.
- **Don't** usar as cores de afinidade fora dos retângulos de Digimon, das abas da equipe, do tamanho e do filtro de afinidade.
- **Don't** projetar sombra dura ou sem desfoque, nem sombra ou brilho sob painel ou linha de lista.
- **Don't** usar emoji ou caractere Unicode como ícone.
- **Don't** fazer nada crescer nem andar com o ponteiro (engrenagens, medalhões, ladrilhos de escolha): o hover acende em ciano e, onde há figura, ela anima; a engrenagem não gira. Só o leque da mão sobe, por desenho.
- **Don't** soletrar o que a tela já mostra: nada de texto de dica, nem palavra de estado ("Nascendo…", "Livre") onde o visual diz, e um indicador só por valor (um tempo, não barra e relógio).
