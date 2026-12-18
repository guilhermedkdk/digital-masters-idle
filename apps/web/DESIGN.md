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
- Placas de vidro (`glass`, desfoque de 5px) com cantos cortados por `clip-path`, filete de aço (`glass-edge`), a linha da diagonal pintada como camada de fundo e a aba ciano de 34 × 3px no topo, à esquerda.
- Ciano para fio, rótulo, foco de campo e luz projetada; dourado só para ação principal, ganho novo, selo e escolha.
- Retângulos de Digimon na moldura pintada da sua afinidade, sobre discos de luz ciano.
- Tela sem rolagem; menus abrem numa janela flutuante ao lado do menu enquanto a batalha segue viva por baixo.
- Sem aura atrás de sprite e sem faixa de cor no topo de ladrilho ou cartão: a cor que identifica algo mora no próprio selo.
- Resultados carimbados ou escritos no Letreiro, que ficam até o jogador seguir.

## Colors

Marinho em degraus tonais, ciano digital para fios e luz, papel claro para os Digimon, um dourado de ação e quatro cores de afinidade que só emolduram.

### Primary
- **Ciano** (`cy`): o fio da interface. Aba de painel, porta, botão, janela e palco, marcas de registro da incubadora, título de painel, barra acesa de 64 × 3px sob o título da janela, aro do botão no hover, borda do campo de texto em foco (com halo de 3px a 18%), anel de XP da placa, horizonte do fundo. **Ciano Claro** (`cy-hi`): texto de hover, valor dos bits. **Ciano Fundo** (`cy-deep`): reserva para traços sobre fundo claro.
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
- **Papel** (`stock`, `stock-ink`, `stock-dim`, `stock-rule`): o corpo claro dos retângulos de Digimon e das escolhas da criação de conta.

### Canvas da batalha
- **Trilho do Canvas** (`canvas-track`) e **Tinta do Canvas** (`canvas-ink`): poço das barras e contorno dos nomes no PixiJS (placas, Tamer, Hub), em marinho.
- **Números flutuantes** (`float-damage`, `float-heal`, `float-shield`): o contorno de 5px de um número branco em Saira Condensed 800 de 24px.
- **Pisos** (`floor-*`): o tom do campo impresso, uma elipse a 10% e outra interna a 22%, dentro de um anel branco a 16%.

### Named Rules
**The Gold Marks Rule.** O dourado só marca ação principal, ganho novo, selo e a escolha feita. No máximo um botão dourado por painel: o que faz o jogo avançar (Editar na mão; Trocar é secundário). Botão secundário nunca é dourado.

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
- **Button** (Saira Condensed 700, 16px, 0.06em, maiúsculas): 14px no pequeno; 16px com 0.04em nas portas do menu (12px no celular); 19px com 0.08em em Editar e Trocar (16px no celular).
- **Label** (Oxanium 700, 12px, 0.18em, maiúsculas, `cy`): título de painel; selos em Oxanium 10px.
- **Body** (Saira 400, 15px, 1.4) e **Caption** (Saira 600, 13px): frases, chips, avisos.

### Named Rules
**The Three Voices Rule.** Oxanium para título e rótulo; Saira Condensed para botão, nome e número; Saira para frase. Nenhuma outra família entra. O 900 itálico da Saira é do Letreiro e de mais nada.

**The Tabular Rule.** Todo número que muda (recursos, HP, XP, totais, atributos) usa algarismos tabulares.

## Layout

**Sem rolagem de página.** A mesa ocupa `100dvh` com `overflow: hidden`; só o miolo da janela flutuante rola (`overscroll-behavior: contain`).

**Monitor (acima de 1280px):** grade de três colunas, 260px | flexível | 304px, com 20px de intervalo entre colunas, 16px entre linhas e 20px × 32px de margem. O campo começa na borda de cima. A coluna da esquerda empilha o logo, a placa do jogador, o menu em duas colunas e a incubadora. O centro tem o palco em cima e, embaixo, a faixa de 290px com o leque e a coluna de Editar e Trocar. A coluna da direita é o chat, reservado com o selo "Em breve". Não há rótulo "Equipe ativa".

**A Mesa (PC, acima de 1080px):** o palco desce 100px (`--stage-covered`) por baixo da mão; o mapa continua ali, mas a luta, as placas de energia do chefe, os avisos e o Campo parado sobem o mesmo tanto (`coveredOf` lê a variável e `fieldOf(width, height, covered)` mede só a parte à vista). O pé do Campo parado é a exceção: desce para os cantos da faixa coberta, com Voltar a farmar e Escolher outro mapa empilhados sobre Editar e Trocar, na largura deles, e a frase no canto de baixo à esquerda quando o palco tem 1180px ou mais (`@container stage`); mais estreito, a mão chega à borda e a frase sobe para cima dos botões. Uma sombra de pé escurece a faixa coberta. A sombra de pé desce até a borda de baixo do palco, sem degrau. O leque fica centrado no palco enquanto não encosta em Editar e Trocar; senão volta para a própria coluna, deixando 16px livres de cada lado (`--overhang`) para a luz dos discos não vazar da mesa. Editar e Trocar descem com a mesa: começam 16px abaixo do pé do palco. `--stage-covered` mora em `.game-center`, para o palco e a coluna de Editar e Trocar lerem o mesmo valor.

**Fundo (`HoloBackdrop`):** mede o layout e desenha, atrás de tudo e sem receber clique, o chão projetado a partir do pé do palco (brilho ciano, grade em perspectiva de 64 × 40px, horizonte de 2px com brilho). É parado: os fios de dados com pulso, que ligavam as bordas ao palco, saíram em 2026-12-18 a pedido do responsável.

**Janela flutuante:** abrir um menu abre uma janela sobre a área do centro, sempre do mesmo tamanho, que entra deslizando 14px da esquerda em 200ms, com o bico no botão de origem. Ao fechar, encolhe de volta para o menu em 140ms, com `ease-out`, e a mesa já aceita clique (`.float-closing`); a view transition de antes travava o clique até acabar. O campo não encolhe e a batalha segue por baixo. Fecha no X, no mesmo botão ou com Esc; não há janela dentro da janela.

**Até 1399px:** some o subtítulo do ganho da sessão. **Até 1279px:** a coluna do chat some e a esquerda cai para 240px.

**Celular (até 1080px):** uma coluna, na ordem placa, centro, esquerda. O logo some; a placa vira uma linha só. O palco não se estende sob a mão. O centro é o campo, o leque (212px) e Editar e Trocar lado a lado. Embaixo, uma faixa fixa marinho a 96% com aro superior: a incubadora em linha e o menu de botões de 58px. Com um menu aberto, a janela cobre o campo e o leque, sem bico.

**Ritmo:** a escala `space-1` a `space-5` (4, 8, 12, 16, 24px) dentro dos painéis; 16px entre blocos de coluna; 8 a 10px entre linhas de lista e botões do menu; 8px no celular.

## Elevation & Depth

Profundidade por luz, não por relevo. As placas são vidro plano, separadas do fundo pelo fio e pelo desfoque; o que é luz (horizonte, barra acesa da janela, discos da mão, anel de XP, valor dos bits) leva brilho ciano. O que se ergue sobre a mesa (janela, espiada, menu da placa, avisos) leva sombra preta difusa.

### Shadow Vocabulary
- **Janela flutuante** (`0 24px 60px rgb(0 0 0 / 0.55)`); **menu da placa** (`0 18px 40px` a 55%); **espiada** (`0 16px 36px` a 50% mais `0 0 18px` ciano a 12%).
- **Botão** (sem sombra externa nem brilho): só o filete interno de 1px na cor da borda (`--edge`); apertado escurece a face e desce 1px.
- **Brilho ciano** (`box-shadow`/`drop-shadow` de 4 a 18px em `cy`): horizonte, barra acesa sob o título, disco da mão, anel de XP.
- **Objeto na mão** (`0 14px 26px rgb(0 0 0 / 0.45)`) e **ícone pintado** (`drop-shadow(0 3px 2px rgb(0 0 0 / 0.3))`).
- **Sombra no campo** (no canvas): a sombra do artista de cada Digimon, preta a 60%, e uma elipse a 50% sob os pés.

### Named Rules
**The Light Source Rule.** Brilho colorido só no que emite luz (projeção, fio, ponto de novidade); placa não brilha. Sombra preta, sempre difusa, só no que se ergue sobre a mesa. Nenhuma sombra dura ou deslocada sem desfoque.

## Shapes

Cortes, não curvas. Toda placa da interface tem dois cantos opostos (em cima à direita, embaixo à esquerda) cortados a 45° por `clip-path`, com a diagonal pintada como camada de fundo da cor da borda: 5px em chips e selos, 6px no botão pequeno e nas portas do menu da placa, 7px no encaixe dos bits e no menu do celular, 8px nos botões e nos blocos de dentro das janelas (o grupo `:is(...)` no fim de `layout.css`), 10px em painel, porta do menu e Editar e Trocar, 16px na janela flutuante e no palco. Uma aba ciano de 3px marca o topo, à esquerda: 34px em painel e botão, 60px no palco e na janela; a do botão e a da porta se esticam no hover. A incubadora marca o ovo com quatro cantos de registro de 18px. Onde não há corte, o raio caiu para 1px em barras, 2px em campo e checkbox, 3px em selos e etiquetas, 4px em linhas, cartões e placas; redondo só em medalhão e disco de luz. Os retângulos de Digimon da mão e da ficha não têm borda de CSS, a moldura é a imagem pintada; os ladrilhos levam a moldura chanfrada de 3px na cor da afinidade. Espaço vago é tracejado de 2px em `rim-strong`, no contorno do que falta ali: a silhueta da moldura pintada na mão, o ladrilho cortado no trilho. O filete de botão, porta, painel, janela, palco e espiada é pintado em camadas de fundo por baixo da aba: borda ou sombra interna cruzaria a primeira linha dela. Só o carimbo é inclinado, em −6°.

## Components

### Buttons
Placas cortadas com aba, em Saira Condensed caixa alta.
- **Shape:** corte de 8px (`--k`), sem borda de CSS: o filete de 1px é sombra interna e as diagonais do corte são pintadas no fundo. A aba de 34 × 3px fica a 12px da esquerda. Altura mínima de 40px. Borda, face e aba são variáveis (`--edge`, `--face`, `--tab`), e a variante troca só elas.
- **Padrão:** face `#1a2f4f` → `#142641`, filete `steel`, texto `ink`; no hover o filete vira `cy`, a face clareia (`#213b62` → `#1a3153`), o texto vira `cy-hi` e a aba corre a largura toda em 160ms (`--tab-w`, registrada com `@property`); apertado, face `#0f1e34` e desce 1px.
- **Primário:** face `gold-hi` → `gold`, filete `#fff0b0`, aba e texto `ink-on-gold`; hover mais claro (`#fff0b0` → `gold-hi`).
- **Pequeno:** 32px, corte de 6px, 14px, aba de 20px. **Quieto:** marinho a 40% com filete `glass-edge`. **Perigo:** ver Tertiary. **Desabilitado:** 40% de opacidade; o principal desabilitado vira placa dourada vazada (filete e aba `gold` a 50%, fundo `gold` a 8%, texto `gold`, 75% de opacidade), porque o dourado apagado sobre marinho vira lama.
- **Ações da mão:** Editar é primário (dourado) e Trocar secundário; 60px (44px no celular), corte de 10px (8px no celular), o ícone pintado de 36px solto e um "›" de 24px no fim, em `cy` ou `ink-on-gold`.
- **Foco:** contorno de 2px em `--focus` (`gold`; `ink-on-gold` no primário), por dentro do botão (−5px).

### Chips
- **Style:** placa cortada de 5px, marinho a 40% com aro `rim`, Caption em `ink-dim`; só para filtro e escolha. Hover acende o aro e o texto em ciano.
- **State:** ativo (`chip-on` ou `aria-pressed`) ganha fundo dourado a 12%, aro `gold` e texto `gold-hi`.

### Cards / Containers
- **Painel:** vidro `glass` com desfoque de 5px, filete `glass-edge`, corte de 10px e a aba ciano de 34px no topo (`--tick: transparent` tira a aba); a pele mora no `::before`, para o que abre do painel não ser cortado. Título em Label ciano.
- **Blocos de janela** (`screen-block`, cartões de mapa, ovo, poção, conta, Tamer, admin, entrada, criação): fundo próprio, raio zero e corte de 8px.
- **Linha de lista:** aro `rim`, raio de 4px, branco a 4%; aro dourado para o escolhido.
- **Ficha:** ver "Equipe e ficha"; mantém o próprio ciano (`#5fd0ff`) e painel `#0e1f3a`.
- **Objetos de papel:** Digimon na moldura pintada da afinidade; objetos da criação de conta em `stock`.

### Inputs / Fields
- **Campo de texto:** marinho a 60%, aro `rim-strong`, raio de 2px, 40px; em foco, borda `cy` e halo ciano de 3px.
- **Checkbox:** 20px, mesmo poço e aro, raio de 2px; marcado mostra um quadrado `gold` de 10px.
- **Range:** tingido pelo `accent-color` dourado.
- **Erro:** texto `danger`; o aviso sobre o campo é uma placa de borda `danger` e fundo vinho escuro.

### Navigation
- **Menu:** portas de vidro (`glass`, desfoque, corte de 10px com diagonais pintadas, aba ciano de 34px), ícone pintado à esquerda do rótulo em Saira Condensed 16px; a última porta, sozinha na linha, ocupa as duas colunas. Hover acende o filete em ciano a 70%, clareia o fundo, estica a aba para 60px e o texto vira `cy-hi`; apertado desce 1px. A aberta ganha filete e aba `gold`, fundo marinho `#1d3354` → `#142641` com brilho dourado no pé e texto `gold-hi`; o contador das Hunts fica no alto à direita (5px do topo, 14px da borda, fora do corte), longe do ícone. Novidade é um losango `gold` de 10px com brilho.
- **Opções:** a engrenagem da placa abre o menu (marinho a 97%, borda `rim-strong`, corte de 10px) com Conta, Créditos, Admin (só em desenvolvimento) e Sair; cada porta cortada a 6px acende ciano a 12% com um fio de 2px à esquerda.
- **Abas do painel:** ícone pintado de 30px e nome; a aberta ganha texto `ink` e sublinhado `gold` de 3px.
- **Celular:** a fileira de botões de 58px no rodapé, corte de 7px, ícone sobre o rótulo em Saira Condensed 12px e a aba de 18px centrada (30px no hover e na aberta).

### A mão (leque da equipe)
A assinatura do mundo. Três retângulos retos lado a lado, sem se sobrepor, cada um com até 176px de largura (um terço da faixa menos os vãos de 10px) na proporção da moldura, 975 × 1448, cada um de pé num disco de luz (elipse com fio ciano a 85% e brilho) sob uma coluna ciano desfocada; com o ponteiro ou o foco, o retângulo sobe 12px (180ms, `ease-out` da casa) e o disco fica. Cada retângulo é a moldura pintada da afinidade (`/frames/<afinidade>.webp`, do kit da ficha do game design, com o selo da afinidade no canto de cima à direita e sombra própria) sobre a janela: o fundo radial do branco para a afinidade, o selo de nível na cor da afinidade no canto de cima à esquerda, o retrato de 104px e, numa faixa de papel, os medidores de HP e XP (barras de 6px) com ATK, SKI e DEF embaixo. No pé da moldura, o emblema do elemento no encaixe quadrado e o nome em maiúsculas brancas na placa escura, em até duas linhas. As fontes de dentro crescem com a largura do retângulo. Digimon caído fica cinza a 60%. Espaço vazio é a silhueta da moldura pintada (cantos, degraus e o octógono da afinidade) tracejada num SVG de fundo, marinho a 70%, com "Vago" em `cy` na mesma proporção; com o ponteiro o traço e o texto ficam `gold`. No celular: até 128px de largura, 6px de vão, retrato reduzido a 66% a partir dos pés.

### Ladrilho do Digimon
O Digimon que o jogador tem, desenhado do mesmo jeito onde quer que seja listado: coleção, caixa de troca e trilho da equipe (`DigimonTile`). É o irmão pequeno do retângulo da mão. Uma **moldura** de 3px na cor da afinidade, em degradê de luz (clara em cima à esquerda, funda embaixo à direita), com dois cantos chanfrados de 12px e os outros dois de 3px, como as molduras pintadas; projeta sombra de objeto pousado (`drop-shadow(0 5px 6px)` a 32%). Dentro, o **campo**: a afinidade do claro ao fundo em 160°, dois reflexos de vidro em diagonal no alto, uma sombra no pé e o emblema do elemento grande e apagado (30%, na matiz do campo) saindo pelo canto de baixo. Sobre o campo, o Digimon **de perto** (`Closeup`): o desenho enche a largura ou sai pelo pé, até 1,25× a arte e 38% mais alto que o campo, com a cabeça sempre dentro; um contorno claro de 1px (`ink`) o recorta mesmo quando ele é da cor do campo. No canto de cima à esquerda, o selo de nível; à direita, em coluna, os emblemas de afinidade e elemento (22px) e o brasão da grade; a ★ do favorito sob o selo. No pé, a placa escura de 30px com o nome em Condensed 800: 15px, encolhendo pelo comprimento do nome e pela largura do ladrilho até caber inteiro (piso de 8,5px), nunca cortado com reticências. Com o ponteiro o ladrilho clareia 12% e o Digimon anima; **não levanta**. Escolhido: a moldura vira `gold`. Indisponível: cinza, com o motivo numa etiqueta escura sobre o retrato. Caído: retrato cinza a 60%. No celular o nome parte de 13px.

**Selo de nível** (`LevelSeal`): "Nv. 22" em Condensed 800 de 12px, numa etiqueta de cantos de 3px na cor da afinidade escurecida (78% sobre quase preto) com um fio branco interno a 28%, para ler no papel e no próprio campo da afinidade. É o mesmo na mão, na ficha, no ladrilho, na escolha da Jogress e na equipe da Hunt; na mão ele cresce com a largura do retângulo.

### Barras
Trilho de 8px com cantos de 1px (ciano a 10%, ou trilho de papel sobre `stock`); o preenchimento cresce da esquerda em 240ms. O tom diz o que é: HP (`hp`, `hp-low` abaixo de 30%), XP (`xp`), energia e progresso (`energy`). No canvas, o HP flutua sobre cada Digimon numa placa própria (ver Placa do Digimon); a energia do chefe não é do canvas: fica nas placas do show (ver Batalha de chefe).

### Recursos e ganhos
Os bits são o único contador à vista: uma linha da placa do jogador, com a moeda pintada de 30px e o valor Numeric de 20px; cada aumento sobe como "+N" em `gold-hi` e some em 1,8s. Poções e proteções ficam só na Mochila (Itens). O que o farm rendeu fica no cabeçalho do campo (ver Batalha de farm).

### Placa do jogador
O retrato da conta (o Tamer ativo de pé, enquanto o jogador não escolhe outro Tamer ou um Digimon da coleção, que entra em busto) fica animado num medalhão redondo de 84px com o chão do mapa que a equipe farma por trás, escurecido nas bordas. O medalhão é um botão: abre a escolha do retrato na tela da conta, uma grade de medalhões de 72px em que o escolhido leva aro `gold`. Em volta do medalhão, um anel de 4px em `cy` (com brilho ciano) enche com a experiência da conta, e embaixo dele um selo dourado cortado a 5px (degradê `gold-hi` → `gold`, texto `ink-on-gold`) carimba o nível ("Nv 100"). Ao lado, o apelido (Oxanium 700, 21px), o Tamer com o nível dele e "N% para o nível X", os dois em Caption `ink-dim`; a passiva não se repete aqui, mora na tela de Tamers. Fecha com os bits num encaixe de vidro (marinho a 85%, aro `rim`, corte de 7px): moeda, valor em Oxanium `cy-hi` com brilho e o rótulo "Bits" à direita; o valor sobe contando até o novo total, como os ganhos no topo do campo, sem número flutuando. A engrenagem é só o ícone pintado (30px, com sombra), sem fundo nem aro, no canto de cima; cresce no hover e gira 60° aberta; o menu dela abre sobre a placa (ver Navigation), e cada porta tem o ícone pintado (40px), o nome em Condensed 17px e uma linha em Caption do que faz. Sair fica por último, separado por um filete, em `danger`. No celular o medalhão cai para 46px, sem a frase do Tamer e do XP.

### Incubadora
Quatro cantos de registro ciano de 18px (até 160px) em volta do ovo pintado da linha, com um brilho ciano por trás; que balança de tempos em tempos (2,6s), a gema da grade no alto à direita, o nome e o tempo que falta em Condensed e a barra de progresso dourada. Vazia, os cantos guardam um ovo cinza, acendem em `cy-hi` no hover, e o clique abre os Ovos.

### Cartões de mapa
Cada mapa é um cartão com o próprio chão da batalha em `cover`, escurecido em cima e embaixo: nome Display de 28px e, logo abaixo, a faixa de nível como placa de trilha (um traço `gold` e "Nv. 1–5" em Condensed espaçado, sem pílula). No canto de cima, o que o mapa rende, mostrado como o próprio saque: os frascos de DNA das linhas dos inimigos, ou o chip e a proteção na Caverna. Os inimigos ficam animados de pé sobre sombras e os chefes à direita, cada um com a própria aura roxa contornando o sprite e respirando devagar; não há pílula "Chefe" nem mancha no chão. No PC os cartões dividem a altura da janela. O cartão inteiro é o botão de viagem; o rodapé diz "Clique para levar a equipe" e "Ir para cá →" em `gold-hi`. Onde a equipe está ganha aro `gold` e ponto verde pulsando; bloqueado fica cinza, os Digimon viram silhuetas e o rodapé traz o cadeado e quantos níveis faltam. Dois por linha no PC, um no celular.

### Ovos
Duas metades em blocos rebaixados (`screen-block`: `well`, aro, corte de 8px), cada uma com a linha de título (`screen-block-head`, Condensed de 22px) e os controles à direita.

**Ovos e incubadoras** (em cima): à esquerda, o título com a energia (e "Reciclar" quando há ovos marcados), a fileira de incubadoras, que cresce de lado quando houver mais (cartão de 340px; livre, aro tracejado com a incubadora de "+" pintada), e a bandeja. À direita, o cartão do ovo escolhido: a régua de tamanho (a faixa da grade sobre a escala de todas as grades), o risco de quebra com "Usar proteção" na mesma linha, "Aprimorar" e "Chocar", o único dourado do cartão. Na bandeja cada ovo é o ovo pintado da linha, com a gema da grade, dez marcas de aprimoramento e estrela de favorito; o escolhido ganha aro `gold`.

**DNA** (embaixo): título e "Quantidade | Nome" para ordenar (quantidade por padrão). Cada linha é uma ficha compacta de 150px: frasco, nome inteiro em cima, barra até 100 e a contagem em Condensed ao lado (azul; dourada quando dá um ovo, com o selo `gold` "×N" ovos no canto). A ficha escolhida abre ao lado (no celular, embaixo, rolando até ele) o painel de conversão, de 340px: o frasco, o nome e a contagem grande, e duas opções empilhadas. "Ovo de X" mostra o custo com ícones (100 DNA + 1.000 bits) e o botão dourado "Fazer ovo"; DNA curto só desliga o botão (a barra da ficha já mostra), e só bits curtos ou bandeja cheia ganham frase, em `gold-hi`. "Virar energia" tem um controle deslizante e o número, e o botão comum diz a conta ("Virar 21 em energia").

**Sem rolagem no PC:** a tela ocupa a altura da janela; a bandeja e as fichas de DNA rolam dentro do próprio bloco quando crescem. Nada de texto explicativo: contagem de ovos, de linhas e notas de regra ficam de fora. No celular a tela rola inteira.

### Itens
O mesmo molde dos Ovos: duas metades em blocos rebaixados, sem rolagem no PC.

**Poções** (em cima): à esquerda, o cartão da poção automática (o ícone pintado de "auto" num nicho de 60px, o interruptor verde e, embaixo, "Beber até chegar a N% de HP" com o limite desenhado como a barra de HP que ele vigia; desligada, o limite esmaece) e a prateleira das cinco poções numa fileira: a poção pintada com o estoque num selo, a cura e o preço. A escolhida ganha aro `gold`. À direita, o painel de compra de 300px: a poção, o nome e o estoque grande ("no estoque"); a cura em verde e o preço por unidade; a quantidade (−, campo, +, +10) e o único botão dourado, "Comprar · total". A compra confirma em verde, logo abaixo.

**Mochila** (embaixo): título e "Quantidade | Nome" para ordenar. Chips, energia, proteções e o DNA de cada linha, em fichas compactas de 170px (arte de 36px, nome, contagem em Condensed; dourada no DNA que já dá um ovo). Só aparece o que a conta tem. A grade rola dentro do bloco quando cresce; no celular são duas colunas.

### Trilha de marcos
Cada marco é uma medalha pintada (bronze, prata, ouro e lendária, subindo pela trilha) sobre o nível e a recompensa, sem aro nem disco atrás. Resgatado leva o ✓ verde no canto; disponível brilha em `gold` pulsando e leva o botão dourado "Resgatar" alinhado ao pé; bloqueado fica cinza. A trilha da conta é um bloco com o título e o nível da conta num chip; a barra azul de XP passa por trás das medalhas e enche até o nível atual, e a trilha rola na horizontal quando falta largura (mínimo de 64px por marco), com folga em cima e embaixo para o brilho não ser cortado. A do Tamer é uma fileira de ladrilhos.

### Tamers
A tela é uma seleção de personagem, em três faixas que cabem na janela do PC sem rolar: a trilha da conta, o palco e a fileira dos oito Tamers. O palco mostra o chão do mapa onde a equipe farma (o primeiro mapa quando está no Hub), escurecido para o pé, com um foco de luz no chão; o Tamer escolhido fica ali em tamanho grande, ao lado do Digimon parceiro. A cada escolha o Tamer dá uma volta inteira pelas oito direções da folha e para na pose parada, um anel dourado se abre aos pés e o parceiro entra de lado. À direita do palco, a ficha: nome grande, nível com a barra e os números de XP, a passiva numa placa, o nome do parceiro, os marcos do Tamer e, no pé, o botão dourado "Tornar … ativo" ou a faixa "Na equipe agora". As cabines ficam lisas na ordem do mundo (a dupla de cada grupo lado a lado), oito numa linha; o ativo leva o selo "Ativo" e o escolhido tem aro `gold` e anima. No celular a ficha desce para baixo do palco, as cabines ficam quatro por linha, e tocar numa cabine rola até o palco.

### Equipe e ficha
À esquerda da ficha, a equipe num **trilho** de 160px, centrado na altura da ficha, **na ordem das skills**: cada Digimon no seu ladrilho (ver "Ladrilho do Digimon") de 132 × 168px, sem as marcas e com a vez num **numeral vazado** de 78px (contorno `ink` de 2,5px, miolo escuro a 28%) sobre o canto de baixo do retrato. O trilho não mostra a vida: ela está na ficha e na mão. O escolhido leva a moldura `gold`. Em cima de cada ladrilho, a **alça**: uma aba de 54 × 14px com o risco de puxar de uma gaveta, que diz que ele se arrasta; com o ponteiro no ladrilho, o aro e o risco dela acendem em `gold` e o cursor vira a mão. Não há dica em tooltip. A equipe se edita ali mesmo, sem outra tela: **arrastar** um Digimon pelo trilho muda a vez dele (o arrastado ganha moldura `gold`, sombra funda e 2° de inclinação, os outros abrem espaço quando a borda dele passa do meio deles, os numerais já mostram a ordem nova, e ela é gravada uma vez, ao soltar); pelo teclado, a alça é o botão (Espaço pega, setas movem, Espaço solta, Esc desiste). A ordem de campo não aparece aqui: fica no leque. Ao lado de cada ladrilho, apontando para a ficha, a **aba de troca** (28 × 62px, com o ícone pintado de troca): abre a caixa para aquele Digimon e fica em `gold` enquanto ela está aberta. O trilho não tem botões próprios: trocar mora na aba e na caixa. Vaga vazia é o ladrilho cortado, do mesmo tamanho, tracejado (um anel de 2px visto por um xadrez de 6px, para o tracejado seguir os cortes), que acende em `gold` com o ponteiro. Com menos de 754px de miolo na janela (`@container team`) o trilho afina para 136px, com ladrilho de 112px, para a ficha manter a coluna lateral. No celular o trilho deita: os três lado a lado, a alça em cima e a aba de troca embaixo de cada um, o arrastar na horizontal (deslizar na vertical continua rolando).

**A caixa ao lado.** A aba de troca e a vaga vazia abrem uma caixa que nasce da borda do trilho, medida na tela, e cobre o lado esquerdo da ficha (606px de largura e a altura dos Digimon que mostra, até a da janela; no material dos menus da mesa, opaca, sem escurecer o resto); não é modal: o trilho continua vivo, a aba de outro Digimon leva a caixa para ele e a mesma aba a fecha. Fecha também no X, com Esc (que não fecha a janela), clicando fora dela ou ao escolher. No topo, "Trocar Agumon" e, ao lado do nome, **Tirar da equipe** em contorno `danger` (nunca o último). Embaixo de um fio, **só os Digimon**: os ladrilhos por nível, os mesmos da coleção, sem abas, filtros, contagem nem dica. Quem repetiria forma fica cinza com "Forma repetida" sobre o retrato. **Um clique troca**: grava na hora, fecha a caixa e abre a ficha de quem entrou; quem entra herda a vaga e a vez de quem saiu, e numa vaga vazia entra por último. No celular a caixa sobe do pé da janela.

A ficha segue a ficha de referência do game design (Alpha 1.5), no vocabulário Holo da casa, mas com o próprio ciano (`#5fd0ff`), painéis `#0e1f3a` chanfrados a 10px e grade fina de fundo. **Ela não rola no PC**: de 1440 × 900 para cima (e em 1536 × 864), e com a janela do navegador estreitada até 1100px numa tela de 1080, cabe inteira na janela, na Equipe e aberta pela Coleção, para as 64 formas, com evolução pronta ou não; o que entrar nela tem de caber nessa conta. À esquerda (214px), o retângulo do Digimon, o mesmo da mão, sem medidores e com o retrato grande (até 1,5× a arte); embaixo, HP e XP, cada um com rótulo e número numa linha e a barra sob os dois, o bloco **Qualidade** e o **Perfil**: o losango dos atributos, quadrado (os quatro eixos do mesmo tamanho; achatado, parecia reduzido) e da largura da coluna (VIT em cima, ATK à direita, DEF embaixo, SKI à esquerda), cada eixo cheio na maior fatia daquele atributo no jogo, com anéis e eixos no ciano da ficha, a forma da espécie preenchida na cor da afinidade com pontos brancos nos vértices, e só os nomes nas pontas (os números estão nos Atributos naturais). Na coluna larga (ficha de 760px ou mais) numa janela baixa (até 917px de altura) ele fica em 144px, senão a ficha rola. Quando a ficha deita a coluna da esquerda no topo (de 400 a 579px), o losango sai, porque não cabe sem rolar; no celular volta, embaixo de tudo. À direita, o nome em 36px (sem etiqueta de estágio nem de equipe: o estágio está na linha evolutiva e a equipe, no trilho) com a estrela do favorito na ponta, um botão quadrado de 36px que acende em `gold`; depois quatro blocos. **Classificação**: afinidade, elemento e subespécie numa faixa só, cada um com o emblema de 42px, o rótulo ciano de 10px e o nome em 19px. **Atributos naturais**: HP, VIT, ATK, SKI e DEF em cinco colunas com divisória, rótulo de 11px e número de 24px, sem caixas nem barras. **Golpes**: três linhas de um painel, Básico, Skill e Passiva, cada uma com o ícone pintado do golpe num encaixe escuro de 52px, o tipo em 11px (cinza, `gold` e verde `hp`), o nome em 17px, a descrição e, à direita, o número principal numa etiqueta da cor do tipo ("100% ATK", "250% SKI", "+10%"); o tempo da skill vai numa linha menor e a regra de quando ela dispara fica no tooltip, sem marcas. **Linha evolutiva** (ver Evolução). Seção leva um rótulo ciano com um quadradinho e um fio que se apaga. A ficha não mostra a reserva de XP nem oferece Liberar.

**Qualidade** junta o que o ovo deixou (grade, aprimoramento e tamanho) e substitui, na ficha, a gema hexagonal: a letra da grade num brasão chanfrado de 46px na cor dela (S, SS e SSS em `gold` com letra escura), "Grade B" por extenso ao lado, o aprimoramento em dez marcas (as ganhas em `gold`) com "+3", e o Tamanho com 80% e 180% nas pontas da trilha, a faixa que a grade permitia na cor dela e um marcador branco. Sem régua das outras grades: só a dele. O mesmo brasão, em 22px, é a grade do Digimon no ladrilho e na prévia da coleção. A gema hexagonal fica só nos ovos e na incubadora.

**A largura da própria ficha decide o desenho**, não a tela (`@container`), igual na Equipe, na Coleção e no celular, porque ela não pode crescer em altura. Com 760px ou mais, a coluna da esquerda tem 214px. De 580 a 759px ela encolhe para 160px (o retrato junto) e a do meio fica com o resto. Abaixo de 580px a coluna some: o retrato (96px), HP e XP e a Qualidade deitam numa faixa em cima, e os blocos vêm embaixo na largura toda. Abaixo de 400px (o celular) a faixa dobra em duas, o retrato ao lado das barras e da Qualidade, e rola. Dentro da coluna do meio, a faixa da classificação dá a cada célula só o que o nome dela pede entre 400 e 639px e, abaixo de 400px, empilha emblema, rótulo e nome; no mesmo limite, o número do golpe desce para baixo do texto.

### Coleção
Abre na grade, não na ficha. No topo, os filtros em chips de 36px, cada uma com a contagem: estágio (um por vez, dourado quando escolhido) e afinidade (várias, com o emblema de Vaccine, Data, Virus e Free, tingidas pela cor quando ligadas), e o total à direita. Os ladrilhos (ver "Ladrilho do Digimon") ficam do mais alto nível para o mais baixo, em colunas de 126px ou mais e 162px de altura; não dizem quem está na equipe. O escolhido ganha moldura `gold` e anima. Ao lado (320px), a prévia: o retângulo do Digimon (178px), os três emblemas com os nomes (afinidade, elemento, subespécie), estágio, tamanho, o brasão da grade com o aprimoramento e "Na equipe" numa linha, cada evolução com os requisitos em medidores, o favorito e o único botão dourado, "Abrir a ficha". A grade e a prévia rolam dentro do próprio bloco; a ficha inteira abre no lugar da grade, com "← Voltar à coleção" no topo. No celular a prévia desce para baixo da grade e tocar num ladrilho rola até ela.

**Jogress** (embaixo, só com dois Champions ou mais): a fórmula em três quadros de 76px, escolha + escolha → resultado, com "?" enquanto falta escolha ou o par não é receita; ao lado, os Champions em botões (retrato, nome, nível) e o botão dourado "Fundir em …".

### Entrada
A arte com o logo pintado ocupa a tela inteira em `cover`, recortada a 30% da altura: a larga 16:9 (`login-pc.webp`) em telas deitadas, a alta 9:16 (`login-mobile.webp`) da proporção 1:1 para baixo. O logo mora na metade de cima das duas; o título h1 fica só para leitores de tela. Um degradê sobe do `felt-deep` no pé até sumir num terço da altura (quase metade, em pé). A porta, de até 380px, fica no pé e no centro: no PC, no vão entre os dois Tamers; em pé, sobre o rio. Ela leva o cartão (marinho a 90% com desfoque, filete `gold` em cima, corte de 8px) com "Entrar com Discord" no azul do próprio Discord (`#5865f2`, 56px), o divisor "ou", "Jogar como convidado" na largura toda e a nota embaixo; o formulário de desenvolvimento (campo e "Entrar no teste" numa linha) só aparece com o login de desenvolvimento ligado. Embaixo do cartão, centrados, o alfa fechado, o projeto de fã, Privacidade e Créditos, que abre um balão sobre o link. O aviso de volta do Discord (placa opaca vinho, aro `danger`, "!" num círculo) flutua no topo da tela, para não empurrar a porta sobre o logo. Celular deitado (até 520px de altura) divide a tela: a arte à esquerda, com o logo inteiro, e a porta numa coluna `felt-deep` de até 360px à direita, com o aviso dentro dela.

### Criação de conta
Uma tela só, em três colunas sob o logo e "Seu começo". À esquerda, os quatro grupos iniciais como cabines com a dupla, o nome e o nível de início, em cabines lisas. No meio, a cena: o primeiro mapa de fundo, o nome do grupo, a dupla e o Tamer escolhido animados, e embaixo os nomes com a etiqueta da afinidade e o Tamer no centro. À direita, as cabines dos dois Tamers do grupo com a passiva, a nota de que no alfa os oito ficam abertos, a placa de quem entra e o apelido com o único botão dourado, "Começar" ("Começar como convidado" para o convidado). Pelo Discord, a placa é um chip com o nome da conta e "Sair"; o apelido vem sugerido do nome do Discord. Como convidado, é um aviso de aro `gold` com o cadeado pintado, que explica que a conta mora só naquele navegador. Os passos são numerados nos rótulos (1 · Grupo inicial, 2 · Tamer, 3 · Apelido). No celular tudo empilha: grupos em duas colunas, a cena, o Tamer e o apelido.

### Conta
Janela flutuante aberta pelas Opções. Abre com uma faixa de 200px: o Tamer ativo de pé, a 145% da arte, sobre o chão do mapa que a equipe farma, escurecido para a direita, e ao lado o apelido (Condensed 40px), o Tamer com o nível, "Conta nível N · N% para o nível X" em Caption e a barra de XP. Embaixo, quatro placas de poço com ícone pintado e número Numeric (Digimon, ovos guardados, Tamers, mapas abertos) e dois cartões de ícone pintado de 48px: Sessão (Sair) e Privacidade (link para a página). Por último, separada por um aro tracejado `danger` sobre vinho a 5%, a zona de perigo: ícone da lixeira, título em `danger`, a frase do que se perde e o botão de contorno `danger`. No celular as placas e os cartões ficam dois a dois. Ele abre a confirmação no lugar, num bloco de aro `danger` que diz quantos Digimon e ovos saem, e só libera "Excluir para sempre" (cheio em `danger`) quando o apelido digitado confere.

### Créditos
Janela flutuante aberta pelas Opções, centrada: o logo (até 300px), uma frase em `ink-dim`, três cartões de poço com ícone pintado de 52px, título Condensed 20px e o texto (projeto de fã, direitos, quem fez) e, embaixo, os Tamers iniciais com os parceiros, animados, de pé no chão da Floresta. No celular os cartões empilham.

### Admin
Janela flutuante, só em desenvolvimento. Cinco abas, cada uma mostrando primeiro o que a conta tem: **Farm e chefes** (um cartão por mapa com o chão dele, os chefes de pé, "Sua equipe está aqui" em selo `gold` e "Chamar agora" como a ação dourada; embaixo, o relógio do chefe em chips (10 s a 3 min) adianta a barra do mapa para o chefe chegar pelo caminho normal; ausência simulada em chips e a cota offline numa barra `energy`), **Digimon** (a coleção em ladrilhos com a afinidade no aro de cima e a gema da grade; o escolhido abre ao lado, ou embaixo no celular, com nível e tamanho em range e chips de atalho; "Adicionar" troca a grade pela busca de espécies), **Ovos** (incubadora e guardados no topo, as linhas como ovos pintados, grade e quantidade em caixas), **Itens e DNA** e **Conta** (ladrilhos com ícone pintado e contador). Nas duas últimas a mudança não vale na hora: o ladrilho mudado ganha aro `gold` e uma barra presa ao pé ("1 mudança: Poção suprema 0 → 3", Desfazer e Salvar dourado) manda tudo de uma vez. Ação que acontece no campo (chamar chefe, voltar da ausência, chocar agora) fecha a janela e avisa no campo; o resto avisa numa linha dentro da janela.

### Privacidade
Página própria em `/privacidade`, aberta sem sessão: o logo e "Voltar ao jogo" no topo, título Display, a frase de abertura e, em até 760px, a tabela do que guardamos (dado, para quê, até quando) num painel de aro `rim`, seguida de cookies, compartilhamento e direitos.

### Janela flutuante
Vidro opaco `screen` com filete `steel-hi`, corte de 16px com as diagonais pintadas, aba ciano de 60px no topo, grade ciano a 2,5% a cada 32px, sombra funda e o bico na borda esquerda. Cabeçalho com ícone pintado, título Headline, fio ciano a 22% embaixo com 64px aceso sob o título, e botão de fechar de 40px; os blocos de dentro levam corte de 8px; o miolo rola.

### Carimbo
O resultado de um relatório é carimbado na mesa: Display em caixa alta dentro de uma borda de 4px da cor do texto, cantos de 10px, inclinado em −6°, entrando de 160% de escala em 220ms. Vitória em `gold`, derrota em `hp-low`, impasse em `ink-dim`. Fica até o jogador seguir. Vale para o relatório da Hunt e o desfecho do ovo; o resultado de uma batalha sobre o campo é o Letreiro.

### Letreiro
O resultado de uma batalha, escrito como o logo do jogo (escolhido no mock de 2026-12-15, no lugar do carimbo amarelo): a palavra em Saira 900 itálica, caixa alta, com a face em degradê de cima para baixo, um contorno escuro que desce 6 unidades sob as letras, um fio claro em volta de tudo e um brilho fino no topo. É um desenho SVG (`OutcomeWord`) que cresce inteiro com o tamanho da palavra; o texto de verdade fica ao lado, só para leitor de tela. Entra como o carimbo, de 160% em 220ms, inclinado em −5°.

- **Vitória** ("Vitória!"): face `#fff7a8` → `#ffc81e` → `#ff7a12`, contorno `#061a4d`, fio `#59d0ff`.
- **Derrota:** face de aço, branco → `#c9d3e0` → `#6f819b`, contorno `#2a0812`, fio `hp-low`.
- **Impasse:** face `ink` → `ink-dim` → `grade-d`, contorno `felt-deep`, fio `free`.

O amarelo do letreiro é o da vitória e só dela; não é o `gold` de ação e não vai para botão nem selo.

### Placa do Digimon
Sobre cada lutador, no canvas (`plates.ts`), em pixels de rótulo que encolhem com o campo estreito: o nome em Condensed 700 de 14px, branco com contorno `#0b1118`; no inimigo, o nível antes dele em 11px `gold-hi`. Embaixo, a barra de 72 × 9px: poço `canvas-track` com aro branco a 22%, a vida em `hp` (aliado), `gold` (inimigo) ou `hp-low` (abaixo de 30%), o que acabou de sair ainda em creme por um instante, brilho fino no topo e três marcas escuras nos quartos. O escudo deita listrado em azul claro (`#6db8ff` e `#bfe3ff`) depois da vida que ele guarda, e o aro da barra fica azul enquanto ele dura.

**Efeitos:** embaixo da barra, um ícone de 18px por efeito em curso, até cinco, com 2px entre eles. A moldura de 1,5px diz o lado: **azul** `#4aa3ff` ajuda quem carrega (aumento de atributo, escudo, cura contínua, Berserk), **vermelho** `hp-low` atrapalha (redução, atordoado, dano contínuo, sangramento, provocado) e **branco** `ink` é imunidade. Dentro, o desenho de 13px diz o quê (`statusArt` em `packages/content`, numa fileira só em `/icons/status.webp`); uma seta no canto de cima diz se o atributo sobe ou desce; o pé de 2px, da cor da moldura, encolhe com o tempo que falta. O mesmo efeito aplicado de novo aparece uma vez, no tempo do que acaba por último. Quem recebe algum efeito na batalha tem a placa 21px mais alta do começo ao fim, para o nome não pular quando o ícone entra.

**Vizinhos:** quando o cabeçalho de um chefe ou de uma Hunt empurra as placas de uma fileira para a mesma altura e um nome passaria por cima do vizinho, a placa de baixo desce até ficar livre (`plateDrops`), e fica lá a batalha inteira, mesmo depois que o vizinho cai.

### Batalha de farm
A luta acontece sobre o mapa pintado do bioma, na escala da arte: 1,00× num palco de PC, 0,75× no celular, o mapa e os Digimon sempre juntos. Os inimigos ficam em cima à esquerda, de frente; a equipe embaixo à direita, de costas. Numa parada nenhum objeto em pé cobre um lutador; andando, a equipe passa por trás de árvores e pedras. Uma evolução lê maior que o Rookie dela, sem exagero (no máximo 20% fora da arte). A luta fica no meio da área livre, entre a linha do cabeçalho e a borda de baixo, e nunca tão baixa que as placas de energia de um chefe cubram os pés da equipe; a posição é a mesma no farm, no chefe e na Hunt.

A troca de trecho não tem véu nem clarão: a equipe segue andando por 1,7 s e o trecho novo se dissolve por cima do antigo. O que dá vida é discreto e some com movimento reduzido: o que voa no ar de cada mapa (folhas, névoa, neve, poeira de luz), a sombra de nuvem no chão, a poeira dos passos, o tremor curto e a poeira de cada golpe, o "!" sobre cada inimigo quando a equipe chega, sempre à mesma distância do nome, e o espólio (moedas e DNA de 22px que saltam de onde os inimigos caíram e voam até os contadores do cabeçalho em 0,76 s; o contador só soma o que cada ícone leva quando ele pousa, com um pulso curto).

**Cabeçalho do campo:** uma linha só, no PC e no celular, sem pílula: o nome do mapa (o primeiro a encolher, com reticências, quando falta espaço) e figuras limpas separadas por fios brancos a 28%, em Condensed 800 de 19px (15px no celular) com sombra de texto. São os bits e o DNA que o farm rendeu no mapa, o relógio do chefe ("Chefe em 9 min 18 s"; no celular só "9:18" ao lado do ícone) e, quando há o que fazer, o aviso: um "!" em `gold-hi` de 26px, parado, com um brilho dourado que respira atrás dele (fraco, só opacidade e escala, em 2,4s). Cada figura abre uma espiada: com o mouse, só enquanto ele pousa (o cursor vira mãozinha, mas o clique não fixa nada); no toque, ao tocar, até o próximo toque fora. A espiada do aviso abre centrada sob o "!". Espiada não tem bico: é placa reta, com a aba ciano de 34px no topo, à esquerda (o bico batia na aba). No aviso a espiada diz o que há ("Você tem DNA e bits para um ovo de Palmon") e o clique do mouse leva direto à tela; no toque ela traz o botão "Ir". Na Hunt o cabeçalho leva o progresso, os ganhos (só ícone e número), os tickets e "Desistir"; no celular o progresso vira "3/10".

**Engrenagem do palco:** fecha a linha do cabeçalho, no canto superior direito do campo, como a da placa do jogador: só o ícone pintado (30px; 24px no celular), com sombra, sem fundo nem aro; cresce no hover e gira 60° aberta. Abre para baixo um painel do mesmo material das espiadas do cabeçalho, com dois interruptores verdes, "Impacto" e "Ambiente", cada um com uma linha do que desliga. Some durante o show do chefe.

### Batalha de chefe
Três momentos sobre o campo, todos em HTML por cima do canvas e no relógio do servidor.

**Corte VS** (2,25 s, antes do primeiro golpe): duas faixas inclinadas em 9%, uma sobre a outra, divididas por um fio dourado. Em cima, a do chefe, vinho com fio `ember` (#f0883e); embaixo, a da equipe, azul-marinho com fio `gold`, como ficam no campo. Cada faixa traz os Digimon de corpo inteiro, na proporção que têm no campo (o maior continua o maior), numa escala só por faixa: a maior que cabe na largura e na altura dela, sem passar de 1,5× a da outra faixa. Os desenhos ficam de pé na borda de baixo da faixa (pixels nítidos), o líder na ponta de fora, a 3,4% da largura da borda e a 1,2% um do outro, medidos pelo desenho e não pelo quadro. O texto vai do lado oposto, sem nível: "Chefe · mapa" com os nomes, ou o apelido com os nomes e o rosto e o nome do Tamer. O "VS" em Display inclinado cai com um clarão e um tranco. Nada atravessa o palco: o fio dourado é riscado da esquerda para a direita em 110 ms, as faixas abrem a partir dele (170 ms) com os Digimon em silhueta branca, e o "VS" cai, os Digimon ganham cor, o clarão e o tranco vêm no mesmo quadro, aos 250 ms. Daí até a saída só os Digimon respiram e os riscos correm; nada desliza. Na saída as faixas fecham de volta no fio (140 ms) e o fio se recolhe para a direita. O campo fica escuro (brilho a 36%) e sem lutadores até elas abrirem. Uma Hunt só tem o corte na primeira batalha.

**Placas de energia** (durante a luta, na borda de baixo do campo, no PC e no celular, na faixa que a luta deixa livre): uma por lado, correndo para o meio; a do chefe em `ember`, a da equipe em `gold`. Cada uma tem a barra de 10 gomos de 18px, o número em Condensed 800 e os Digimon na ordem das skills, em quadradinhos de 34px com aro da afinidade. Cada básico manda uma faísca de quem bateu até a ponta da barra, e o ganho acende branco antes de assentar. Cheia, a barra estoura em branco e esvazia; quem está usando a skill cresce e ganha aro, os outros apagam, e o nome da skill aparece numa etiqueta sobre o lutador. No celular a ordem sobe por cima da barra só durante a sequência, mostra só quem está usando e diz o nome da skill na própria placa.

**Desfecho** (só no chefe de farm, 1 s depois do último golpe, por 3 s): uma faixa só cruza o palco no terço de cima (de 13% a 45% da altura), com um fio claro de 3px ao longo das duas bordas inclinadas, e o Letreiro cai no centro dela, na inclinação da faixa, sob uma chapa pequena e enviesada que diz o que houve ("Chefe derrotado", "A equipe caiu"). Ela entra como o corte: um risco ao longo do meio, vindo do lado da equipe na vitória e do lado do chefe na derrota (90 ms), que abre na faixa inteira (240 ms no total); o Letreiro cai aos 280 ms, com o tranco, e os bits só aparecem quando ele cai. Sai fechando de volta no risco (170 ms), com o Letreiro e a chapa sumindo em 100 ms. A faixa não leva Digimon: quem venceu continua à vista no campo, logo abaixo dela. Na vitória a faixa é o azul da equipe (`#1f5bb8` → `#0a1d4a`, fio `#59d0ff`), raios azul-claros giram devagar, a palavra solta bits quadrados em ciano, branco e amarelo, a equipe e o Tamer pulam no campo e os ganhos do chefe contam numa chapa única no pé do palco, onde ficavam as placas de energia: enviesada como a do aviso, azul-noite com fio `#59d0ff` em cima, cada ganho com o ícone pintado de 34px, o número em Condensed 24px `gold-hi` e o nome em 11px caixa alta `ink-dim`, separados por filetes inclinados. No celular cada ganho empilha (ícone e número, nome embaixo) e a chapa quebra em duas linhas quando são muitos. Na derrota a faixa é vinho (`#7a1730` → `#2a0812`, fio `#ff8a5c`), o campo perde a cor sob a vinheta vinho, a frase da volta ao Hub vem na mesma chapa, em vinho, e o Campo parado entra em seguida sem repetir a entrada da palavra. Na Hunt o resultado de cada batalha é só o Letreiro.

Com movimento reduzido nada desliza nem pisca: as faixas e o Letreiro aparecem e somem, sem faíscas, pulos ou bits.

### Campo parado
Com o farm parado, o campo mostra o próprio mapa escurecido (brilho a 62%) sob uma vinheta, a equipe de pé e curada em retratos de 72px, a frase do estado e dois botões: "Voltar a farmar" (primário, volta ao mesmo mapa num clique) e "Escolher outro mapa". Depois de uma derrota vista nesta sessão, o mapa perde a cor (saturação a 30%), a vinheta puxa para o vinho e o Letreiro "Derrota" entra por cima. Com um painel aberto, só o Letreiro e os botões ficam. No celular o cabeçalho empilha sobre o campo: o conteúdo começa 118px abaixo e, depois de uma derrota, o Letreiro fica no lugar dos retratos.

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
- **Do** manter a mesa em `100dvh` sem rolagem; só o miolo da janela flutuante rola.
- **Do** abrir todo menu na janela flutuante sobre o centro, do mesmo tamanho para toda tela, com o bico no botão de origem.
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
