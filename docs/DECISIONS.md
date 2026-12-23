# Decisões e aprendizados

### 2026-12-23 — Os ganhos do chefe cobriam a palavra em janela baixa

**Causa:** a faixa do desfecho desceu para baixo do cabeçalho e engrossou, mas a placa dos ganhos ficou
presa ao pé do palco. Em 1280 × 585 e 800 × 600 ela tapava metade do "Vitória!".
**Escolha:** nessas janelas a palavra, a faixa e a placa encolhem juntas, só no palco (`.stage`); o
relatório do Altar tem as medidas dele.
**Para conferir:** a derrota não tem placa, então olhar só a derrota não mostra isso. Para fotografar o
desfecho, congele `Date.now` e `requestAnimationFrame`: as animações da página param com o relógio.

### 2026-12-23 — O jogo inteiro a 30 quadros por segundo, sem opção

**Decisão do responsável:** 30 em tudo, e a opção de quadros sai da engrenagem: ele não via diferença
entre 30, 60 e o máximo. Isso substitui, na decisão de 2026-12-22 sobre o peso em repouso, a escolha de
taxa, o `data-paced` e o "o que o jogador dispara segue nativo".
**Escolha:** o limite mora num lugar só. `page-motion.ts` segura toda animação que
`document.getAnimations()` devolve (CSS, transição, `element.animate`), sem marca no elemento. Só um laço
em JavaScript ainda precisa entrar à mão, por `onFrame`.
**Custo aceito:** abrir e trocar de janela (170 a 220 ms) passa de uns 25 a 40 desenhos, a 144 Hz, para 5
a 8. O consumo em repouso é o mesmo de antes a 30 (Chrome 22%, Brave 23%, Edge 35%, Firefox 53% de um
núcleo, com uns 10 pontos de variação entre rodadas).
**Armadilha:** animação no relógio fica `paused` enquanto toca. Para saber se ela ainda toca, compare
`playState` com `finished`, nunca com `running` (o `Projected` soltava a luz no meio).
**Outros idle de navegador, pelo código-fonte:** Cookie Clicker tem `Game.fps=30`; Antimatter Dimensions
atualiza a cada 33 ms por padrão, que é também o mínimo da opção; Trimps roda a 10 por segundo e Kittens
Game a 5.

### 2026-12-23 — O chefe chamado que não vinha, ou vinha sem introdução

**Relato:** com a barra cheia, às vezes vinham batalhas comuns no lugar do chefe, e às vezes ele entrava
sem o corte VS. O servidor nunca perdeu o chamado: os defeitos eram do palco.
**Causa 1:** o corte só tocava se o cliente soubesse do chefe antes de a luta começar no servidor. Com o
palco atrasado (depois de outro chefe) ou uma resposta mais lenta que o descanso de 2 s, ele entrava no
meio. Agora o chefe que segue uma batalha do palco sempre abre com o corte, por mais atrasado que fique.
**Causa 2:** no palco atrasado, o clique valia para a batalha em curso no servidor, que o jogador ainda
nem tinha visto. `POST /api/boss` leva `seen`, a última batalha começada no palco; uma que ele não viu dá
lugar ao chefe, sem pagar.
**Causa 3:** chamado durante a contagem da derrota, o chefe começa no instante da batalha comum que
substitui. A chave da cena era a mesma, e numa página aberta no meio da contagem o palco encenava a
comum. A chave leva o modo.
**Armadilha:** uma resposta pode chegar depois da de um pedido mais novo e devolver a tela ao estado
velho. `apply` (`Game.tsx`) descarta a ultrapassada.
**Para testar o palco:** ligar o `Game` a um servidor falso com `settleFarm` e `callBoss` e relógio falso,
em passos de 50 ms. Um passo longo dentro de um `act` só redesenha no fim e inventa batalhas perdidas.

### 2026-12-23 — Liberar um Digimon, antes de o GDD ter a regra

**Decisão do responsável:** a prévia da coleção libera um Digimon por 1.000 bits, e a coleção passa a
destacar quem está na equipe. Isso substitui a INV16 (fora do MVP) até o game design responder ao DEV-76.
**Escolha:** a recusa é uma função só (`releaseRefusal`, em `packages/game`), que o servidor aplica e a
tela usa para apagar o botão. O último Digimon da conta entra nela porque uma Jogress pode esvaziar a
equipe, e a conta ficaria sem ninguém para pôr em campo.
**Armadilha:** `.collection-peek-foot` gruda no pé em janela baixa por uma regra que vem **antes** da
regra base no `layout.css`. Um `position` na regra base a anula, e os botões somem em 1280 × 585. Por
isso o `position: relative` dele fica em `:where()`.

### 2026-12-23 — A ordem de habilidades só se muda na mesa

**Decisão do responsável:** a fila de habilidades sai da janela da Equipe e fica só na mesa, junto da mão.
Na janela ela trocava de lugar e de formato com o tamanho da tela, e ele não gostou. Isso substitui, na
decisão de baixo, a fila na janela e o lugar dela no cabeçalho.

### 2026-12-23 — Encontros que o Git não acusa ao juntar threads

**O que houve:** o merge do Digimundo que não para com a fila de habilidades, o relógio de quadros e as
janelas pequenas compilava, mas as regras se cruzavam.
**Escolha:** a trava da equipe olha `isBossUp` (`packages/game/src/farm.ts`), e não `bossCalled`, que
passou a valer também com o chefe na fila.
**Escolha:** a derrota usa o mesmo `healAll` do Hub, menos a equipe. Um acerto pode conter a derrota e as
batalhas de depois, e curar a equipe ali apagaria o dano delas.
**Escolha:** o `BossShow` tinha um `requestAnimationFrame` próprio e desenhava a luta inteira na taxa do
monitor, por fora do teto. Agora usa `onFrame`, e a contagem da derrota fica sob `data-paced`.
**Armadilha:** a inclinação da faixa do desfecho segue a largura do palco, e a grossura seguia só a
altura. No palco baixo das janelas pequenas (800 × 600, 1280 × 585) o corte comia a faixa. `--band` e
`--band-top`, em `.boss-outro`, dão o mínimo.
**Regra ao juntar:** conferir as telas que chegam também nos tamanhos que a outra thread criou, e
procurar no código que chega `requestAnimationFrame`, `backdrop-filter` e animação que toca sozinha.
Fora do relógio só fica o que o jogador dispara.

### 2026-12-23 — Posição e ordem de habilidades são duas coisas, com dois controles

**Relato:** os testers não achavam como mudar a hora de cada habilidade, e Editar e Trocar abriam a mesma
tela. **Decisão do responsável:** a fila de habilidades na mesa e na janela da Equipe, com o numeral do
trilho; a troca vira tecla em cada retângulo; Editar e Trocar saem. Nada disso muda contra o chefe nem
num Altar.
**Vale a pena ter as duas ordens:** simulando as equipes contra os Altares, 111 dos 886 confrontos que
têm vitória só se ganham com a ordem de habilidades diferente da de campo.
**A ordem segue a equipe até ser editada** (`carrySkillOrder`): quem nunca mexe nela não percebe que
existe outra, e quem mexeu não a perde ao trocar um Digimon. Só a ordem de habilidades não recomeça a
batalha: fora do modo chefe nenhuma habilidade sai.
**Trava:** vale só na batalha do chefe (`isBossUp`), e a recusa do servidor (`boss-fight`) e a tela
(`isTeamLocked`) usam a mesma função. `farm.bossCalled` sozinho não basta: ele também vale com o chefe
na fila, quando mudar a equipe desfaz o chamado e a barra segue cheia (DEV-75). A caixa de troca aberta fecha de vez quando
a trava chega; só escondida, ela voltaria sozinha no fim da luta.
**Na janela do PC a fila fica no cabeçalho:** a ficha já ocupa a altura toda em 1440 × 900 e em 1920 com
a barra do navegador. Embaixo dela, a fila fazia a janela rolar.
**Armadilha do CSS:** num filho absoluto de grade, `grid-row: 1` termina em `auto`, que ali é a borda do
contêiner e não a linha 2. A caixa cobria a mão até virar `grid-row: 1 / 2`.

### 2026-12-22 — A janela mais apertada do PC era a de 1280px, não a de 1081px

**Relato:** um jogador que usa o navegador reduzido não via a barra da poção automática. O print bate
com uma janela de cerca de 1300px: a barra tinha largura zero e só a bolinha aparecia.
**Causa:** a coluna do chat (304px, ainda só "Em breve") entrava a partir de 1280px e deixava 612px
para a janela, menos que os 757px de uma tela de 1081px. O corte agora é 1439px. Quando o chat
existir de verdade, ele precisa de outro lugar nessas larguras, não da coluna de volta.
**Altura também é tamanho:** 1080p com escala de 150% no Windows dá uns 1280 × 585 de página, e a
de 125%, 1536 × 730. Ali a incubadora do menu ficava com altura zero. Conferir tela nova também em
1296 × 650, 1280 × 585 e 800 × 600, além de 1440 × 900 e 390.
**Armadilha:** `minmax(0, 1fr)` ao lado de texto deixa um `input[type=range]` encolher até zero sem
estourar nada, então nenhuma checagem de transbordo acusa. A linha própria vem por `@container`.

### 2026-12-22 — O peso em repouso é a tela remontada a cada quadro do monitor

**Relato:** um jogador do alfa (i5 4460, RX 570, Edge) mandou o Gerenciador de Tarefas com o Edge a
50% da CPU, e o responsável sente o jogo pesado no próprio Brave, num monitor de 144 Hz.
**Medida:** build de produção, navegador com janela e GPU de verdade, jogo parado na tela principal,
num Ryzen 5600X com RTX 5070 a 144 Hz. Em % de um núcleo, somando todos os processos do navegador:
Chrome 55–100, Edge 52–88, Brave 43–140, Firefox 134–203 (sem segurar os 144 quadros); telas abertas
custam mais que o campo. Sem aceleração de vídeo o Chrome usa 2,3 a 2,7 núcleos e cai a 29–52 quadros.
Aba escondida custa zero. Não há vazamento: 6 minutos de farm com memória, nós e animações parados.
**Causas** (cada uma desligada por fora do código, em janelas A/B intercaladas):

- Uma animação rodando no compositor obriga o navegador a montar um quadro por atualização do
  monitor. A incubadora tem seis infinitas mesmo vazia, e uma só (um LED de 10px) já custa de 8 a 26
  pontos. Sem nenhuma: −84% no Chrome.
- `backdrop-filter` nas placas (painéis e portas do menu, umas dez na tela) é refeito a cada quadro:
  −32% de CPU e −72% de GPU sem ele, com diferença quase invisível, porque o fundo atrás é parado.
- `ticker.maxFPS = 30` do PixiJS limita o desenho, não o despertar: o `Ticker` pede
  `requestAnimationFrame` a cada quadro do monitor (335 chamadas por segundo com os tickers somados).
  No Hub rodam dois aplicativos PixiJS, porque o `Battle` fica montado por baixo.

**Correção:** o desfoque saiu, e tudo o que se move sozinho anda num relógio de quadros só
(`frames.ts`), a 30, 60 (padrão, escolha provisória do desenvolvimento) ou todos os quadros do
monitor, pela engrenagem do palco. As mesmas animações em `steps()` custavam como paradas, mas o
responsável recusou: ficam travadas, e ele quer a animação lisa com teto de quadros. O PixiJS roda
com `autoStart: false` e o `Ticker.system` parado, chamados pelo relógio a 30. As animações CSS
infinitas e o que anima sob `data-paced` (barras, loot) são pausados e avançados pelo relógio
(`idle-motion.ts`); o que o jogador dispara segue nativo, porque a animação do compositor não
engasga quando a página trabalha.
**Depois** (farm com vitória a cada poucos segundos, mesma máquina; antes → Máx. → 60 → 30): Chrome
74 → 55 → 33 → 23; Brave 62 → 60 → 42 → 24; Edge 96 → · → 46 → 27; Firefox 144 → · → 100 → 47. GPU
3D: de ~4,5% para ~1,2% (60) e ~0,8% (30). Equipe aberta no Chrome 145 → 58 → 35; Hub 48 → 33 → 14.
Num monitor de 60 Hz o padrão não pula quadro: lá o ganho vem do desfoque e do relógio único, e o
30 corta o resto. Sem aceleração de vídeo o remédio é outro (o WebGL desenhado na CPU): em aberto.
**Armadilhas do relógio:**

- Quadro inteiro do monitor ou nada: 60 num monitor de 144 Hz é um quadro a cada dois (72), nunca
  um ritmo que alterna 2 e 3.
- Pedir todo quadro e pular a maioria acorda a página à toa: o relógio dorme num timer e só então
  pede o quadro. Navegador em repouso entrega ao pedido o quadro já em curso, e ocupado entrega o
  próximo; a mira do timer segue o que veio por último, senão "30" vira 36.
- A taxa do monitor é medida, e medida de novo: com a página carregando a leitura sai lenta; o
  Firefox arredonda o tempo ao milissegundo (6,94 ms vira 6 e 7), então vale a média, não o menor.
- Mexer numa animação dentro do `requestAnimationFrame` custa um segundo quadro vazio logo depois;
  mexer no timer, antes do quadro, não custa (`beforeFrame`).
- Ler `playState` de uma animação CSS logo depois de mover outra recalcula o estilo a cada leitura:
  todas as leituras antes da primeira escrita.
- Animação pausada nunca termina sozinha: a que tem fim leva `finish()` ao chegar nele, senão
  `onfinish` e `transitionend` não disparam.
- Contador com `requestAnimationFrame` próprio (o `useCountUp`) fura o teto: vai no relógio.

**Medido e descartado:** o JavaScript (4% de um núcleo; React e simulação são leves), o canvas da
batalha em si, `antialias` do PixiJS (sem diferença de CPU ou GPU com placa de vídeo), fundo
holográfico, `filter`, `mask`, `clip-path` e sombras.
**Como medir (armadilhas):** somar o tempo de CPU de todos os processos do perfil (`Win32_Process`),
porque metade do custo está no processo de GPU e não na aba; o custo vai com a taxa do monitor, então
60 Hz esconde o que 144 Hz mostra; o Firefox precisa de
`widget.windows.window_occlusion_tracking.enabled: false`; janela minimizada no Playwright segue
"visível" para a página e mede quase zero (conferir quantos quadros a página pediu); perfil novo
custa quase o dobro nos dois primeiros minutos; contar quadros com `requestAnimationFrame` durante a
medida acorda a página e infla o número; equipe de teste que cai volta ao Hub e a medida vira outra
cena; o `vite preview` do Vite 8 só deixa um por projeto.

### 2026-12-22 — A faixa da Jogress saiu da coleção

**Decisão do responsável:** ele não gostou de como a faixa ficou sob a grade.
**Consequência:** era a única tela que fazia a Jogress. `POST /api/fusion`, `api.fuse` e os textos
`fuse*` ficaram sem uso na interface de propósito, à espera do lugar novo, que precisa trazer de volta
a prévia do resultado e a trava de 5 s do favorito (J2, INV8), com o teste.

### 2026-12-22 — O Livro do Conhecimento guarda só o que a conta deixou de ter

**Pedido do responsável:** uma página na coleção com as espécies que o jogador tem ou já derrotou.
**Escolha:** o livro é a união das espécies dos Digimon da conta com a tabela `known_species`. A tabela
só recebe o que a coleção não prova: a espécie derrotada, a forma deixada na evolução e os dois pais de
uma Jogress (`learnSpecies`, em `state.ts`). Caminho novo que tire um Digimon da conta chama a mesma
função, ou a espécie some do livro.
**Contas antigas:** a migration 0029 preenche a tabela com formas anteriores, pais de Jogress, chefes
vencidos e inimigos comuns deduzidos do DNA. O DNA do Gabumon fica de fora, porque o Garurumon chefe
também o paga: quem só derrotou Gabumon comum o reencontra na próxima vitória.
**Armadilha:** num grid, um item mais largo que a coluna automática vaza só para a direita, mesmo com
`place-items: center`. O recorte de 132px saía do centro no ladrilho de 92px do celular; a coluna
`minmax(0, 1fr)` resolve.

### 2026-12-22 — Quantos Altares a conta fez sai do Histórico

**Pedido do responsável:** ver no painel quantos Altares o convidado fez, e não só o último.
**Escolha:** somar as linhas `huntEnded` do Histórico (`huntTotals`, em `activity.ts`), sem coluna
nem migration nova. Por isso a limpeza dos 30 dias pula essas linhas: apagá-las faria o total cair.
**Limite:** a soma começa na versão que trouxe o Histórico. De antes dela a conta só guarda o último
relatório, que conta como uma vez quando não há linha nenhuma.
**Armadilha:** num fundo com várias camadas, `cover border-box` só no chão do mapa deixava o degradê
na caixa de dentro, repetido sob a borda: aparecia um fio claro no pé do cartão. As duas camadas
levam `border-box`.

### 2026-12-22 — A volta ao Hub cura todos os Digimon

**Decisão do responsável:** também quem está fora da equipe. Antes, só o botão do Hub curava todos; a
derrota e o fim do Altar curavam só quem lutava, e um ferido do banco entrava machucado no Hub.
**Regra:** todo caminho que leva a equipe ao Hub chama `healAll` (`state.ts`). A derrota no Digimundo
não passa mais pelo Hub e cura do mesmo jeito, menos a equipe: o motor já a curou, e ela pode ter lutado
de novo antes do acerto.

### 2026-12-22 — O Tamer ganha a mesma XP que cada Digimon

**Pedido do responsável:** o custo de cada nível já era igual para Tamer e Digimon (XP4), mas o ganho
não: a XP-Alpha tinha baixado só a do Digimon, e o Tamer, na XP-B, recebia 2,7 vezes a dele até o
nível 5 e 4,6 vezes no 25.
**Escolha:** o Tamer ativo passa à XP-Alpha, inteira e uma vez por inimigo, à frente do GDD (DEV-47).
A conta segue na XP-B, porque os mapas abrem pelo nível dela (PVE20).
**Fica como estava:** o nível e a XP que cada Tamer já tem. O passo é igual daqui para a frente.
**Onde:** `packages/game/src/farm.ts`.

### 2026-12-22 — O Digimundo não para sozinho

**Pedido do responsável:** o chefe chamado não corta a batalha em curso; a derrota, até para o chefe,
recomeça o farm no mapa depois de 10 s, sem Hub, também offline; e o jogo aberto em outra aba ou
minimizado é online. Diverge da B7, da B7.1 e da PROG17 (DEV-75).
**Escolha:** a derrota é só um intervalo maior (`DEFEAT_REST_MS`) no acerto. A contagem não é estado
do servidor: o palco a deduz do registro da batalha perdida.
**Escolha:** o chefe na fila não ganhou coluna nova. `bossCalled` com tempo no relógio do mapa é "à
espera"; com o relógio vazio, a batalha marcada é a dele.
**Armadilha:** o registro da batalha chega ao navegador antes de ela ser encenada. O que a tela tira
dele antes do último golpe conta o fim: o aviso de poções sumia no meio de uma batalha que ainda ia
ser perdida. Confira o instante, não só o desfecho.
**Armadilha:** o navegador deixa um timer que rearma a si mesmo numa aba escondida rodar só 1 vez por
minuto depois de 5 min, mais que a tolerância de um Altar (20 s). Cada batida é armada pela resposta
da anterior, o que recomeça a cadeia. Trocar por `setInterval` traz o problema de volta.
**Limite:** o navegador pode descartar uma aba parada para poupar memória, e a página não tem como
impedir. Aí o farm segue como offline.
**Custo aceito:** cada aba escondida faz uma requisição a cada 30 s, no banco e no servidor grátis.
**Onde:** `packages/game/src/farm.ts`, `balance.ts`; `apps/web/src/battle/show.ts`, `DefeatShow.tsx`,
`game/Game.tsx`, `game/stage-head.tsx`.

### 2026-12-22 — Uma sombra só: o próprio quadro deitado no chão

**Pedido do responsável:** sombra igual para Digimon, Tamer, NPC e ovo, na batalha e no Hub, sem
ajuste por espécie, a 80% da força do estudo. Ele escolheu a silhueta entre os modelos do estudo
(`apps/web/.impeccable/mocks/shadows/`, fora do git).
**Armadilha:** a sombra do pacote é recorte, não silhueta. Cada célula de
`img/digimon-sombra/<espécie>.png` traz só os pedaços que sobram em volta do corpo daquele quadro,
com o corpo já recortado. Quando o desenho sai de cima (o salto do básico do Agumon, a investida, a
queda), ela aparece como riscos soltos no chão. E o pacote não traz sombra para ação, Tamer, NPC
nem ovo: havia quatro técnicas diferentes na tela.
**Escolha:** toda figura lança o próprio quadro, em preto a 32%, achatado a 0,62 e inclinado para
cima e à direita (`skew.x` de -1,15), que é a luz sob a qual os mapas foram pintados
(`castShadow`, em `battle/figure.ts`). No parado e no andar ela sai do ponto de chão. Nas ações o
quadro é recortado e o primeiro é a pose de pé (`footings`): o que o centro do peso do desenho andou
na horizontal, pela diagonal da batalha, diz onde está o chão sob a pose; o que o pixel mais baixo
sobe além disso é salto, e a sombra fica no chão, clareando até a metade.
**Armadilha:** o centro tem de ser o do peso do desenho (`trim.centre`, medido no preparo), não o
da caixa. Asa, cauda e fita puxam a caixa: no Aquilamon a caixa anda 45 px num golpe em que o corpo
anda 6.
**Armadilha:** a sombra não pode ser filha da figura. Dentro do `root` de cada lutador ela caía por
cima do corpo de quem estava atrás. Agora todas ficam numa camada só delas, entre o chão e as
figuras.
**Custo:** nenhum de memória ou de rede: a sombra usa a textura do corpo. As 192 tiras de sombra
saíram do repositório (0,87 MB a menos de download) e dos tetos de memória, e quem estava no teto
voltou a subir de escala: 17 reduzidas em vez de 18 (o Garudamon voltou a 1,00) e MegaSeadramon de
0,59 para 0,61. Saíram também a mancha sob os pés e o disco dela.
**Fica como estava:** a sombra do pacote segue sendo a única medida do ponto de chão
(`measureGround`); só deixou de ir ao navegador.
**No preparo:** `pnpm assets -- --species` refaz só as espécies, e `DMI_ASSETS` aponta a pasta da
arte quando ela não está em `assets/`. Refazer trouxe junto o que o conteúdo já tinha mudado desde o
último preparo: a skill do Rapidmon deixou de atingir todos na 1.18 e passou a usar a folha do golpe
de alvo único, com o efeito dele.
**Substitui:** as partes de sombra de "Digimon no chão" (2026-12-16) e de "a sombra é o próprio
quadro" (2026-12-05).
**Onde:** `apps/web/src/battle/figure.ts`, `PixiBattle.tsx`, `tamer.ts`, `hub/PixiHub.tsx`,
`tools/assets/src/sheet.ts` (`massCentre`), `tools/assets/src/main.ts`,
`packages/content/src/sprites.ts`.

### 2026-12-22 — A conta do convidado e o Histórico, sem pesar na partida

**Pedido do responsável:** abrir, no painel do site, tudo de uma conta convidada e uma lista do que ela
fez, sem atrapalhar o jogador nem pesar no servidor.
**Regra:** olhar uma conta nunca acerta. O acerto grava `last_seen_at`, põe o farm online e pode
encerrar um Altar: seria o responsável jogando pelo jogador. A leitura é uma transação `read only` e
mostra a conta como estava na última requisição dela.
**Regra:** o Histórico entra depois da transação confirmada, em memória, e vai ao banco num lote por
minuto que ninguém espera. Pega carona nas requisições, sem processo em segundo plano. Uma linha por
batalha encheria o banco grátis; as vitórias somam numa linha por mapa a cada hora.
**Regra:** o painel aberto pergunta a cada 5 s (`useLive`) em vez de receber por WebSocket: só o
responsável paga, e o jogador não ganha conexão nem código novo. Só a primeira leitura mostra erro; as
seguintes tentam de novo caladas, porque um `run` que dá certo apaga o aviso que está na tela.
**Custo aceito:** queda do processo perde até um minuto de Histórico, nunca do jogo. A memória é de um
processo só: com dois, a mesma hora de farm viraria duas linhas.
**Armadilha:** uma conta excluída entre a ação e o lote derrubaria o lote inteiro pela chave
estrangeira; o lote confere as contas vivas (`for key share`) antes de gravar.
**Onde:** `apps/server/src/game/activity.ts`, `admin/players.ts`; `apps/web/src/game/player.tsx`,
`history.tsx`, `live.ts`.

### 2026-12-22 — Equipe nova recomeça o palco, e o HP da mesa vem do palco

**Relato:** o HP da mesa e da Equipe não acompanhava a luta, e trocar a equipe mal parecia um recomeço.
**Causa:** `digimon.hp` só muda no acerto do servidor. As telas agora leem o HP da batalha encenada
(`useStageHp`, em `stage-hp.tsx`), que cai no do servidor para quem não luta. A entrada do Altar segue
com o do servidor, que é o que vale lá.
**Regra:** toda mudança de quem luta passa por `restartFarm`: descanso inteiro e `battleIndex + 1`.
Sem o índice novo, a mesma semente trazia de volta os mesmos inimigos.
**Regra:** o HP volta ao de antes da batalha largada. Curar na troca faria dela uma poção grátis.
**Armadilha:** evoluir ou fundir quem está em campo não recomeçava a batalha; agora recomeça.

### 2026-12-21 — Arrastar na equipe muda a posição em campo

**Pedido do responsável:** mudar a ordem da equipe tem de valer no Digimundo na hora, e a mesa também
arrasta e tira Digimon. O trilho gravava só a ordem de habilidades (escolha provisória de 2026-12-16),
então a formação nunca mudava. Agora o cliente envia só a equipe, e o servidor copia a ordem dela para
a de habilidades (DEV-73).
**Regra:** o trilho e a mesa usam o mesmo `useTeamOrder` (`team-order.tsx`); o eixo do arrasto sai da
posição dos retângulos.
**Armadilha:** com a janela Equipe aberta, a mesa continua atrás com os mesmos nomes acessíveis. Teste
que busca um controle da equipe precisa se limitar à janela ou à mesa.

### 2026-12-21 — Achados do code-review da fase 15

**Campo escondido para sempre:** ir a um mapa novo e voltar ao anterior antes de a arte chegar deixava
a espera sem fim, porque o fim dela só era conferido com o mapa diferente do último mostrado. Uma
espera aberta agora segue até terminar, qualquer que seja o mapa (`PixiBattle.tsx`).
**Cache no nginx:** `immutable` só vale para a versão da arte que a imagem guarda (o Dockerfile a
escreve no `nginx.conf`), como o `site.ts` já fazia. Uma aba antiga pede a versão velha e recebe a
arte nova: guardar isso por um ano estragaria um rollback.
**Provocação e aura:** o fim da provocação passou a ser um instante da batalha, como o do
atordoamento; antes a marca da aura só voltava no evento seguinte.

### 2026-12-21 — O chefe do mapa vem no clique, não no sorteio

**Pedido do responsável:** a HUNT5 mudou: a barra enche em 10 minutos e o chefe fica garantido, à
espera do clique. Os 66% saíram do motor, junto com a busca de semente que o painel de admin fazia. O
GDD do repositório ainda não foi revisado (DEV-72).
**Regra:** o clique é um pedido (`POST /api/boss`) que grava `boss_called`. Isso substitui a regra de
2026-12-04 contra guardar "boss pendente": ela valia porque o cliente encena a batalha seguinte sem
passar pelo servidor, e agora o chefe só nasce de um pedido, que já devolve o estado com ele.
**Regra:** o relógio zera na chamada, não no fim da luta. Vitória, derrota, impasse e desistência
caem todos em "ciclo novo" sem caso especial, e um segundo clique é recusado (`boss-not-ready`).
**Armadilha:** o relógio guardado já conta o descanso que ainda não passou. Limitado a 10 minutos
exatos, sair do mapa no descanso devolvia até 2 s e tirava o botão de uma barra que já estava cheia.
O limite guardado é o ciclo mais um descanso (`BOSS_CLOCK_CAP`); quem lê corta em 10 minutos.
**Por quê dos 2 s antes da luta:** o corte VS só abre numa batalha que ainda não começou (`stageScene`).

### 2026-12-21 — A equipe que deslizava entre as batalhas e o campo que travava

**Relato:** no alfa, a equipe às vezes ia até a batalha seguinte deslizando, parada numa pose.
**Causa:** trocar de batalha esvaziava `actorsRef` até o elenco novo inteiro carregar. Com o inimigo
de espécie nova a 0,2 s por arquivo, e as tiras pedidas uma depois da outra, a espera durava mais
que a caminhada: o mapa andava e os corpos antigos ficavam no último quadro. Em `localhost` não
aparece; para ver, atrase os `.webp` no servidor.
**Feito:** quem fica no mesmo lugar (`stayingAllies`) segue no palco e andando até o elenco novo
entrar; as tiras carregam juntas; os inimigos do mapa chegam antes (`enemyFiles`, `preload.ts`).
**Armadilha:** dois elencos podem carregar ao mesmo tempo e soltar os mesmos efeitos. Se o cancelado
acabava por último, a contagem do cache caía duas vezes, a textura era destruída em uso e o PixiJS
parava de desenhar (`addressModeU` de `null`) até recarregar. Soltar agora vale uma vez só (`freed`).

### 2026-12-21 — O endereço da arte leva a versão dela, e o cache vale para sempre

**Causa:** a arte saía com `no-cache`, então cada carga perguntava de novo ao Render por cada
imagem. O domínio também estava em _DNS only_: a Cloudflare da conta não guardava nada
(`cf-cache-status: DYNAMIC`, até nos arquivos com hash).
**Feito:** no build, `versioned-art.ts` põe `/art/<hash de toda a arte>` na frente de cada caminho de
`public/`; o servidor e o nginx tiram o prefixo e mandam guardar por um ano. Recarregar o jogo passou
de 215 pedidos para 1. Nada de tela de download: são 28 MB, e o jogador usa uma parte. `preload.ts`
adianta só o que vem a seguir.
**Regra:** o caminho no código começa pela pasta (`/icons/${nome}.webp`). Com a pasta numa variável
(`/${pasta}/…`) ele fica sem versão: funciona, mas é revalidado a cada carga.
**Por quê aceitar versão antiga:** uma aba aberta durante uma atualização ainda pede pela versão
dela. Recebe a arte atual, sem cache longo.
**Armadilha:** a CSP recusa `<style>` no `index.html`. A tela de status, que morava ali, ficaria sem
estilo em produção; o CSS dela agora é `src/status.css`, ligado pelo `index.html`.

### 2026-12-21 — O Tamer que deslizava depois do giro, só no Firefox e no Safari

**Relato:** na criação de conta em produção, na máquina de um testador, o Tamer parado passava de lado
"como páginas de um livro" e sumia uma vez por segundo.
**Causa:** o giro (`sprite-once`) e o parado (`sprite-idle`) usam os mesmos `@keyframes strip-idle`,
então trocar a classe no mesmo elemento não cria animação nova. Se o giro já acabou quando o
temporizador faz a troca, Firefox e WebKit reaproveitam a animação com o `--strip-end` antigo: o
passo do giro (54 px no Davis) numa tira de quadros de 47. O Chromium recalcula, por isso não aparecia
no Chrome nem no Brave. Não é sprite faltando: com as imagens já carregadas o defeito é o mesmo.
**Feito:** `TamerFigure` dá `key={strip.file}` ao `Strip`, e o parado nasce em elemento próprio.
**Regra:** duas animações seguidas com os mesmos keyframes e `var()` diferente pedem elemento novo.
Encenação em CSS se confere também no Firefox.

### 2026-12-21 — Lugar novo no campo só aparece inteiro

**Feito:** trocar de mapa, entrar num Altar ou voltar ao Hub deixava ver o chão chegando em blocos
pretos e os Digimon surgindo um a um. Agora o campo esconde o canvas (`data-place="wait"`) até o
`MapStage.settled()` dizer que os ladrilhos e objetos dos trechos mostrados chegaram (ou falharam),
os lutadores da cena estarem montados (`castRef` com a chave da cena) e o Tamer carregado; então
abre do meio com o quadro de luz. O Hub já esperava a arte toda e agora mostra a mesma espera.
**Armadilha:** o relógio da batalha é do servidor e não para durante a espera: numa rede lenta a
primeira batalha do mapa já aparece andando. O trecho seguinte continua pré-carregado pelo `ahead`,
e passos dentro do mesmo trecho ainda carregam ladrilhos sob demanda, sem espera.
**Por quê do teto de 10s:** um arquivo que nunca responde não pode prender o campo escuro.

### 2026-12-21 — Fase 15: Digimundo e Altar só na tela, e a ELN fora do motor

**Feito:** a tela segue a Localização 1.18 (Digimundo, Altar, Habilidade, Lv.), e o código, o
banco e as rotas seguem com `farm`, `hunt` e `skill`. A SPEC e o `GLOSSARY.md` usam os nomes de
tela, com o id do código entre crases.
**Por quê:** trocar os ids pede migration de tabela e coluna (`farms`, `hunts`), rotas e
contrato novos no `packages/protocol`, e não muda nada para o jogador. O glossário já liga cada nome
ao id, e a Localização trata os ids como chaves estáveis, "mesmo se nomes mudarem".
**ELN:** a 1.18 traz as 64 fichas pela ALN8 e diz "sem ELN operacional". O motor apagou a ELN em vez
de guardar um caminho morto: `eln.test.ts` saiu, e uma ficha sem coeficientes ALN não valida no
esquema. Para comparar com um valor antigo, a fórmula está em
`docs/game-design/archive/Digimon_Formulas_Universais_rev_0.54.md`, §4.
**Armadilha:** o GD escreve "Digital World" para o lugar e para a atividade e trata o Altar no
feminino em Sistemas e Conteúdo; a tela usa Digimundo nos dois sentidos e o Altar no masculino, por
decisão do responsável (DEV-68). Não "corrija" a tela pelo texto do GD sem a resposta.

### 2026-12-21 — Fase 15 B: passivas dos Mapas 2 e 3 e reações por impacto

**Feito:** os oito tipos novos de passiva (`layer`, `slowLayer`, `extraImpacts`, `slowFastest`,
`atkStreak`, `recoil`, `basicDamageVsBleeding`, `defAura`) e a fila de reações do `simulateBattle`:
o que um impacto dispara resolve logo depois dele (PC02), não no fim do lote de básicos.
**Por quê do formato:** `cause` do `hit` não ganhou valores novos porque `strikeCause` no cliente
(`battle/staging.ts`) só compila com os de hoje; o impacto adicional sai como `basic` com
`origin: 'extra'` e a Retaliação como `counter` com `origin: 'recoil'`. O ATK↑ da sequência e a aura
Black não são `modifier`: não têm `untilMs`, e o cliente não sabe tirar um `modifier`; viraram
`stack` e `aura`, com intensidade 0 quando desligam.
**Armadilhas:**

- A Carga (GOB-B) continua armando no fim do lote: o GD proíbe que ela fortaleça um básico do mesmo
  instante. A Camada, não: arma na hora e já protege o impacto seguinte, até do mesmo instante.
- A ATK↑ da sequência e a aura disputam com os buffs pelo maior (H10) dentro de `modified`; não são
  `Modifier`, então Purificação e imunidade não os enxergam.
- O `taken` serve a Carga, o contra-ataque e as Camadas: um Digimon tem uma passiva só.

### 2026-12-21 — Carregamento e erro: uma tela só e nada em fonte de reserva

**Pedido do responsável:** a tela de carregamento às vezes aparecia com o título em outra fonte, e
as telas de carregamento, de erro e de conexão não seguiam um padrão.
**Causa:** o carregamento escrevia "Digital Masters Idle" em texto Oxanium. O Fontsource declara
`font-display: swap`, então numa carga sem cache o navegador desenha em `system-ui` e troca quando a
fonte chega; com cache, já vem certa. Daí as duas fontes.
**Feito:** carregamento e erro são a `StatusScreen` (logo em imagem e um risco ciano de trabalho);
o `index.html` desenha a mesma marcação com o CSS em linha antes do script. O `App` recebe `ready`
(`main.tsx` espera as faces da primeira tela, teto de 1,5 s) e só troca de fase depois dele.
Todo erro de servidor ou rede passou a ser o `Alert` (`ui.tsx`, `.alert`). Sem rede, a tela tenta
de novo a cada 5 s, como a mensagem promete.
**Armadilha:** o CSS da tela de status mora no `index.html`, não no `layout.css`: no `vite dev` o
CSS do pacote só entra quando o JS roda, e a tela tem de estar certa antes disso. Por isso ele usa
cores literais em vez das variáveis do `:root`.

### 2026-12-21 — Janela: a luz só sai com a janela já desenhada

**Pedido do responsável:** abrir pela carta da mesa parecia liso; pelo menu "cortava quadros", e de
um menu para outro ficava pior.
**O que a medida mostrou:** carta e menu abrem a mesma tela pela mesma animação (`onOpen('team')`
e `toggle`), sem diferença consistente entre os dois. O que corta é a animação começar com a janela ainda sendo
desenhada: o relógio dela corre enquanto o navegador monta, pinta e decodifica imagem, e o primeiro
quadro visível já mostra de 24% a 45% da janela (10 de 16 aberturas e trocas; Mapas decodifica 7 MP).
Na troca havia um defeito a mais: a camada (180 ms) avisava o fim e levava a luz (270 ms) junto, no
meio do apagar.
**Feito:** `whenDrawn` (`motion.tsx`) segura a janela inteira e invisível (`data-held`, opacidade
0,001, sem animação) até as imagens dela decodificarem (teto de 160 ms) e três quadros saírem; só
então a luz parte. `Projected` só solta a camada de baixo quando camada e luz terminaram. Depois:
13 de 16 no passo natural da curva, e a primeira abertura de Mapas espera ~120 ms e toca inteira.
**Armadilhas:** perfil novo de Chrome compila os shaders da GPU na primeira vez de cada efeito
(buracos de 150 a 330 ms que somem na segunda sessão): medir animação com perfil já usado.
`requestAnimationFrame` mostra o ritmo da thread principal, não o que chegou à tela; o que chegou
está nos eventos `PipelineReporter` do trace. Com `opacity: 0` o compositor pula a camada e nada é
desenhado antes; por isso 0,001.
**Teste do chefe instável:** `boss.test.ts` ("nine and a half minutes") farmava 9,5 min com semente
aleatória e 20 poções; em parte das sementes a equipe caía por desgaste e o relógio parava (HUNT6),
certo pela regra. O teste agora dá poções de sobra, como o `farm.test.ts` já fazia.

### 2026-12-21 — Peso na tela: o que era, o que mudou e como medir

**Pedido do responsável:** o jogo "não está fluido" em animação e clique, no localhost.
**Como medir (armadilha):** o React de desenvolvimento chama `console.createTask` por elemento, e
com um depurador ligado (DevTools aberto ou o navegador do MCP) isso passa a ser 85–90% do tempo de
cada redesenho. Um redesenho de 5–9 ms aparece como 40–80 ms. Medida honesta: Chrome sem o domínio
Debugger (CDP cru só com `Runtime.evaluate`, `Tracing` e `Profiler`), uma aba só visível. Uma
segunda janela com o jogo aberto quadruplica as travadas do mesmo teste (2.077 ms contra ~530 ms).
**Causas confirmadas e correções:**

- O `setTick` de 1 Hz do `Game.tsx` redesenhava o jogo inteiro a cada segundo. O relógio agora é
  lido por quem conta tempo (`useNow(serverNow)` em `ui.tsx`, com um timer só para todos os leitores,
  senão duas contagens do mesmo ovo viram em segundos diferentes); menu, palco, telas e painéis
  ficaram `memo` com props estáveis.
- `--door-*` era gravado no `.float` depois da medida e, por ser propriedade herdada, recalculava
  o estilo da janela inteira uma segunda vez a cada abertura. Registradas com `@property … inherits:
  false` e herdadas à mão só pelas quatro camadas que as leem (`layout.css`): passes de estilo
  grandes caíram de 17 para 7 em 12 aberturas.
- A tela de Equipe se redesenhava duas vezes ao abrir (um `setHost` na chegada); agora só quando
  uma caixa abre. O ticker do Hub lia `element.clientWidth` a cada quadro (layout forçado); lê
  `app.screen.width`.
  **Resultado (dev, sem depurador, mesma condição, 2 rodadas cada):** travadas somadas no roteiro de
  abrir e fechar telas, 546/516 ms antes e 392/349 ms depois; primeira abertura de Equipe 52→40 ms,
  Ovos 50→32, Itens 23→15. Build de produção reabre tela em 7–21 ms.
  **Medido e descartado:** `contain: layout size` na janela e no centro (sem ganho); carregar todas as
  faces de fonte na chegada (dentro do ruído); `startTransition` (o `Game.tsx` grava refs durante o
  render).
  **Em aberto:** o que resta ao abrir uma tela é estilo, layout e pintura do navegador (73% do tempo
  ocupado), com toda raiz de layout no documento. Candidatos, nenhum feito: animar a abertura só com
  `transform`/`opacity` (muda o motion aprovado), pausar as animações de ambiente (cápsula,
  `strip-idle`) com a aba coberta, `backdrop-filter` das sete portas do menu, dividir o pacote de
  1,4 MB.

### 2026-12-21 — Alfa grátis: Render + Supabase + Cloudflare

**Pedido do responsável:** hospedar o alfa sem pagar nada além do domínio, como no RPG Forge
(Vercel + Render + Neon + Worker de keepalive), sabendo que o servidor dorme.
**Feito:** `render.yaml` e `deploy/render.Dockerfile` sobem um processo só no Render; com
`WEB_ROOT`, a API serve o site (`site.ts`) com os cabeçalhos de `security-headers.conf`, cache
imutável em `assets/` e a página do jogo para caminho desconhecido. Origem única, então o cookie, a
checagem de Origin e o redirect do Discord não mudam. Keepalive em `deploy/keepalive` (Worker com
cron das 6h às 3h); backup diário em `.github/workflows/backup.yml` para o R2. O caminho do VPS
continua no `deploy/compose.yml`.
**Por quê:** dormir não perde farm, porque o acerto é pelo tempo passado no pedido seguinte, e uma
aba visível pede a cada batalha e a cada 30 s. Neon não serve: o grátis dá ~190 h de banco ligado por
mês e um jogo idle com aba aberta o mantém ligado. Supabase grátis não cobra hora ligada; fica em
East US, ao lado do Render em Virginia, porque o acerto faz várias idas ao banco por pedido. O Render
não chega no endereço direto do Supabase (só IPv6): vai pelo Session pooler, com o certificado do
Supabase num Secret File. Site e API no mesmo processo evitam o proxy de um Worker na frente, que
trocaria o `Host` (a checagem de Origin recusaria) e contaria cada pedido no limite de 100 mil por dia.
**Em aberto:** conferir no ar qual IP o Fastify vê atrás de Cloudflare e Render (`request.ip`). Se for
o da Cloudflare, os limites por endereço (login) ficam divididos por todos; com poucos testers não
pesa, mas precisa de correção antes de abrir.

### 2026-12-21 — Momentos: nascer na cápsula, nível na carta e no campo

**Pedido do responsável:** num segundo estudo com protótipos, ele escolheu "B · Na cápsula" para o
nascimento (pedindo o Digimon mais no meio do painel, que no protótipo estava baixo), "B · Carta e
campo" para o nível do Digimon, e aprovou a animação do nível da conta.
**De onde vem cada um:** o estado só diz a espécie do ovo que chocou (`sinceLastVisit.hatched`), e
não diz nada sobre nível. `apps/web/src/game/moments.ts` acha o recém-nascido (o último daquela
espécie, porque a lista vem na ordem de criação) e compara dois estados para saber quem subiu de
nível. O `Game` guarda o estado anterior num ref e decide em `apply`.
**Meu, sem protótipo:** tocar no palco abre a Coleção no recém-nascido (no protótipo o toque só
fechava); quem entra com um ovo chocado enquanto esteve fora vê o palco já aberto; um ovo novo na
incubadora tira o palco; na entrada do jogo nenhum nível é animado, porque não há estado anterior.
**Limites conhecidos:**

- O palco não sobrevive a recarregar a página: o servidor avisa do nascimento uma vez só. Uma
  requisição autenticada que não devolve o estado (as do admin) e chega primeiro depois da hora do
  ovo engole o aviso.
- Voltar de muito tempo fora com a aba aberta anima uma subida só, até o nível final.

**Armadilhas:**

- Irmãos com a mesma `key` numérica (o selo e a linha de luz da carta) fazem o React avisar e
  duplicar: cada peça leva um prefixo na chave.
- A chave de cada momento vem de um contador que não volta a 1: `useTurned` compara com a última
  chave que viu, e uma chave repetida pularia a espera.
- O palco tem cantos cortados em `clip-path`, então abre interpolando entre dois polígonos de seis
  pontos, não com `inset()`.
- O brilho do selo não pode ser filho de quem anima `clip-path`: a sombra fora da caixa seria
  cortada. O selo vira com `scale` e o brilho é o `::after` dele.
- Para conferir: `moments.cjs` (em `apps/web/.impeccable/mocks/moments/game-check/`) entra como
  `bossmock`, adultera as respostas de `/api/me` e fotografa em tempo real; o campo é canvas e não
  dá para pausar pelo `document.getAnimations()`.

### 2026-12-21 — Movimento: a Holo projeta, não desliza

**Pedido do responsável:** a transição da janela do menu não agradava; a de abrir a ficha na
Coleção, sim. Ele escolheu, num estudo com protótipos (Claude Design), a opção "C · Projeção" para a
janela (PC e celular), para o que troca dentro dela, e "C · Ligar a mesa" para a chegada ao jogo.
**Regra:** nada entra escalando, deslizando ou esmaecendo em bloco. O conteúdo é descoberto por um
recorte que parte de onde o clique aconteceu, atrás de luz ciano, e o que troca é projetado por cima
do que sai. Trocar de menu não fecha a janela: fechar e reabrir piscava o campo entre as duas.
**Onde mora:** `apps/web/src/motion.tsx` (`moves`, `expandFrom`, `Projected`) e o bloco da
`.float` no `layout.css`; tempos e desenho no DESIGN.md, "Movimento".
**Estendido por mim, sem protótipo:** o painel do ovo, o do DNA e o da poção trocam como a prévia da
coleção; a caixa de troca da Equipe é projetada do lado do trilho. A ordem da chegada no celular (de
cima para baixo, menu por último) também é minha.
**Armadilhas:**

- O Chrome não desenha `mask` sobre um elemento com `backdrop-filter`: as portas do menu ficavam
  à vista desde o primeiro quadro da chegada. Elas abrem pelo próprio `clip-path` do corte.
- As partes da mesa já usam `clip-path` nos cantos, por isso a chegada usa `mask` nelas.
- `Projected` troca a camada pelo `key`: o painel que ele embrulha remonta a cada troca, então o
  estado dele não pode guardar nada entre um item e outro. O embrulho é quem ocupa a célula da grade
  (`.egg-bay > .peek-swap`, `.egg-lab > .peek-swap`), não mais o painel.
- A regra de chegada fica no fim do `layout.css`: antes, o Biome acusava especificidade
  descendente contra as regras do celular.
- Para conferir quadro a quadro: pausar `document.getAnimations()` logo depois do clique e andar o
  `currentTime`; os `setTimeout` que encerram um movimento (900, 600 e 400ms) precisam esperar.

### 2026-12-21 — Relógio do chefe pausado no Hub

**Pergunta do responsável:** o relógio do chefe da Floresta continuava no cabeçalho do Hub.
**Regra (HUNT6, B7.1):** cada mapa guarda o seu relógio; sair do mapa pausa, trocar direto de mapa
não zera nem transfere, mais de 10 minutos fora de combate ou mais de 60 s offline zeram todos, e a
derrota para o chefe zera o daquele mapa. O servidor já fazia isso; faltava a tela dizer.
**Feito, pedido do responsável:** no Hub o relógio fica à vista como pausado (apagado, marca de
pausa, "Pausado · chefe em …") e a espiada explica de qual mapa é e quando zera. O cliente zera a
leitura sozinho quando passam os 10 minutos (`leftAt` + `OUT_OF_COMBAT_MS`), porque o servidor só
zera na próxima requisição.
**Imprecisão corrigida:** o relógio só somava batalha inteira mais o descanso seguinte. Sair no meio
da batalha perdia os segundos dela (5 s no mapa voltavam como "10 min" no Hub), e sair no descanso
levava o descanso que ainda não tinha passado. Agora `bossClocksOnLeave` (em `packages/game`) pausa
o relógio no instante da saída: soma o tempo da batalha em curso e devolve o resto do descanso.
Vale para todo `clocksOnDrop` (Hub, outro mapa, Hunt, troca de equipe ou de Tamer). A derrota
para inimigos comuns tinha o mesmo furo (a batalha perdida não entrava): agora o relógio pausa no
fim dela e fica guardado no Hub, como na saída pela mão; só a derrota para o chefe zera (B7.1).
Testes com o ciclo dividido (9,5 min, Hub, volta) no motor e pelas rotas do servidor.
**Fica como está, decisão do responsável:** um relógio por mapa (HUNT6). Ele pensou num relógio só
por conta e escolheu manter a regra aprovada.

### 2026-12-21 — A lista de ovos só abre na cápsula da janela

**Pedido do responsável:** a lista para escolher o ovo abria sozinha ao entrar nos Ovos.
**Causa:** a cápsula livre da coluna da esquerda abria os Ovos com o foco `pick`, que já abria a
lista (decisão do redesign dos ovos). A porta "Ovos" do menu nunca abria.
**Feito:** a cápsula da coluna só abre os Ovos; o foco `pick` e o `startOpen` saíram.

### 2026-12-21 — Criação de conta como a mesa do jogo

**Pedido do responsável:** refazer a primeira tela da conta nova, mais visual e no Holo.
**Feito:** o palco com o Tamer e a dupla no primeiro mapa, a linha de cada inicial projetada em
silhueta por cima dele, as quatro duplas na mesa como ladrilhos de Digimon e, à direita, o Tamer, a
placa com o medalhão e o apelido e o Começar. O ladrilho ganhou `SpeciesTile` (a mesma face do
`DigimonTile` sem botão, para ficar dentro do rádio da dupla), o `AccountMedal` foi para o `ui.tsx`
e o `HoloBackdrop` aceita o seletor do palco que mede. Saíram a frase de instrução, os passos
numerados e o "Começam no nível 5" (o selo do ladrilho diz).
**Armadilha:** o `.tamer-medal` encolhe para 46px em toda tela até 1080px, não só na placa do jogo;
a criação herda isso de propósito.
**Meu, não aprovado:** a linha projetada (só o primeiro caminho de cada inicial), o cone de luz, o
inicial da direita espelhado, o logo com a sobra da coluna, o medalhão na placa do apelido e os
cortes de 1279, 899 e 480px.

### 2026-12-21 — A engrenagem não gira e o medalhão da placa não tem dica

**Pedido do responsável:** a meia volta no hover e os 60° ao abrir, na engrenagem da placa e na do
palco, ficaram ruins; e o medalhão da placa não deve mostrar tooltip.
**Feito:** as duas engrenagens só acendem em ciano no hover, sem `rotate` em estado nenhum; o
`title` do medalhão saiu (o nível e o progresso já estão na placa, e o `aria-label` continua).

### 2026-12-20 — Hospedagem: a Oracle grátis não aceita pessoa física do Brasil, fica a Hostinger

**Pedido do responsável:** nada pago no MVP além do domínio, já comprado no Cloudflare Registrar de
outra conta da Cloudflare.
**Tentado:** Oracle Cloud Always Free em São Paulo (ARM, mesmo compose; as imagens têm ARM e a API
não usa módulo nativo). O cadastro com endereço no Brasil só ofereceu _Customer type: Corporate_, que
pede CNPJ, embora o guia da Oracle fale em CPF. O responsável voltou para a Hostinger KVM 1.
**Ficou:** o túnel só publica domínio da mesma conta da Cloudflare, então túnel e R2 ficam na conta
do domínio (outro login entra como membro). O plano B grátis (Pages + Render + Neon) pedia proxy do
`/api` para manter o cookie no mesmo domínio, API que dorme e servidor fora do Brasil.

### 2026-12-19 — Alfa fechado: lista por `@`, dono da lista e porta só do Discord

**Pedido do responsável:** preparar o login para o alfa hospedado. Lista de convidados pelo `@` do
Discord, gerida numa aba do painel de admin; em produção, do painel só essa aba, só para ele; tirar
da tela de entrada os links de Privacidade e Créditos e esconder a página de privacidade por ora;
limpar, reorganizar e dar funções novas ao painel.
**Feito:** a `allowlist` aceita `@` ou ID (migration 0026). `admit` confere a lista a cada entrada
pelo Discord, prende ao ID o convite feito pelo `@` e atualiza o `@` de quem já tem ID. Tirar da
lista apaga as sessões e o cadastro pendente daquele Discord; a conta fica. `OWNER_DISCORD_IDS` diz
quem gere a lista no site e entra sempre, senão um banco novo não teria como receber o primeiro
convite. `GET /api/admin/access` diz ao cliente o que o painel abre, no lugar do
`import.meta.env.DEV`: quem decide é o servidor. O painel virou Relógio, Conta, Digimon, Ovos,
Recursos e Convidados, sem frases de dica, com três comandos novos (`removeDigimon`, `resetBoss`,
grade e aprimoramento no `editDigimon`).
**Conferido:** com o `dist` do servidor e do site e `NODE_ENV=production`, o servidor se recusa a
subir com o `.env` local (`DEV_LOGIN` e `ADMIN_TOOLS` ligados); sem eles, `/api/auth/dev`,
`/api/auth/guest`, `/api/admin/commands` e `/api/admin/accounts` respondem 404 e as Opções não
mostram Admin a quem não é dono.
**Armadilhas:** o `drizzle-kit` não sabe o nome da chave primária que troca e deixa o `DROP
CONSTRAINT` comentado; sem ele a migration falha (`allowlist_pkey`). O cookie de sessão vale para
`localhost` em qualquer porta, então dois servidores locais no mesmo banco dividem a sessão. As
rotas da lista não passam pelo acerto do farm: não leem nem mudam o jogo.
**Achado na conferência (PC e 390):** o erro do jogo (`.game-error`) ficava atrás de qualquer janela
aberta, então um convite recusado não dizia nada; agora ele fica por cima da janela. O aviso do
painel e a barra de salvar eram dois `sticky` no mesmo pé e o aviso cobria o Salvar no celular: a
barra vai por portal para um pé único (`.admin-foot`) e o aviso flutua acima dele. Um `sticky` de pé
só gruda se a posição natural dele for o fim do conteúdo; no meio da aba ele sobe junto na rolagem.
As gemas SS e SSS não tinham cor (`--grade` só ia até S) e ficaram douradas como o brasão.
**Meu, não aprovado:** sair da lista fecha também a conta que já existia (a SPEC dizia que quem já
tinha conta continuava entrando); o dono ser definido por ID em variável de ambiente; o segundo
clique para tirar alguém; o selo "Alfa fechado" e a linha única de projeto de fã na entrada; os
nomes e a divisão das abas; os três comandos novos, escolhidos por mim; `removeDigimon` recusa quem
está na equipe. O componente e o CSS da página de privacidade foram apagados (voltam do git); o
texto ficou em `texts.ui.privacy`. Também meus: a lixeira de dois cliques só com ícones
(`RemoveButton`, na lista e na coleção do admin), o aviso do painel sumir em 4 s e o ouro das gemas
SS e SSS.

### 2026-12-19 — Conta e Créditos no padrão Holo; hover que não cresce

**Pedido do responsável:** refazer a Conta e os Créditos no visual novo; nos Créditos, tirar o
"desenvolvimento assistido por IA" e dizer só que foi feito pela equipe do projeto (Maeno e DK, com
`@maeno` e `@whoisdk` do Discord); tirar a animação de crescer no hover da engrenagem e da foto do
perfil e trocar por girar e brilhar.
**Feito:** a faixa da Conta e o palco dos Créditos usam a moldura do cartão de mapa (o seletor do
`.map-card` ganhou `.account-hero` e `.credits-stage`); a Conta cabe sem rolar no PC, com as quatro
leituras dentro da faixa e as três portas numa fileira. Saíram as frases de dica (retrato, sessão,
privacidade, exclusão) e a frase de abertura dos Créditos. A equipe mora em
`texts.ui.credits.members`; a linha do balão da entrada sai dali. `DiscordMark` foi para `ui.tsx`.
O hover que crescia (`scale` na engrenagem da placa e na do palco, no medalhão da placa e nos
medalhões de retrato) foi trocado: a engrenagem acende e gira meia volta (`rotate` no ícone, não no
botão, que já gira 60° aberto), o medalhão da placa acende o anel, e os medalhões de retrato
entraram na lista do hover compartilhado das placas de escolha.
**Armadilha:** o Python no Windows grava CRLF por padrão; ao editar arquivo com script, abrir com
`newline=''` ou rodar o Biome depois.
**Meu, não aprovado:** meia volta (180°) na engrenagem; o disco de luz sob o Tamer da Conta; o
quadrado azul do Discord ao lado de cada nome; os nomes das leituras encurtados ("Ovos", "Mapas");
Excluir sem frase de aviso (a confirmação diz tudo). O leque da mão ainda sobe 12px no hover.

### 2026-12-19 — Itens: a prateleira de poções na grade dos Ovos

**Pedido do responsável:** a janela de Itens no padrão das outras, mais visual, com o fundo
quadriculado dos Ovos nas poções à venda; o painel de compra começando na linha do título
"Poções" e alinhado à prateleira.
**Feito:** o painel de compra entrou na moldura de `.egg-detail`/`.dna-convert` (grade, aba,
corte) e na coluna de 262px dos Ovos, com `align-items: stretch` na `.potion-room` e o botão no pé
(`margin-top: auto`). Poções na grade com luz no pé, como os ovos da bandeja; o selo do estoque
saiu de dentro da arte para o canto do ladrilho, porque o `clip-path` do corte cortava o selo que
passava da borda. A frase "+N na mochila" virou um "+N" flutuante: a frase empurrava o cartão e a
sala crescia a cada compra. `potions.price` e `potions.inStock` saíram de `texts.ts`.
**Meu, não aprovado:** a poção automática girando enquanto ligada; o preço por unidade só na
prateleira; a cura em Condensed verde no ladrilho.

### 2026-12-19 — Ovos: a incubadora vira cápsula, a lista de ovos alinha em colunas

**Pedido do responsável:** a tela de Ovos no padrão Holo; a incubadora um objeto, não um cartão,
com a escolha do ovo numa lista e o ovo entrando nela; um timer só; a lista de ovos em colunas, no
seletor da coleção; nada soletrado ("Nascendo…"); a estrela da ficha; a incubadora da esquerda
maior, com nome e tempo; sem "Incubadora 1".
**Feito:** `IncubatorPod` e `IncubatorStatus` em `game/incubator.tsx`, a cápsula em `em` (um
`--pod` escala tudo). `SortPick` substitui o `SortToggle` em Ovos, DNA e Mochila; a lista da
coleção ganhou `data-columns` (linhas em `subgrid`). `useDismiss` (clique fora e Esc) saiu do
`CollectionFilters` para `ui.tsx`. `FavoriteStar` recebe `onToggle` e serve Digimon e ovo.
**Armadilhas:** a entrada do ovo compara a chave `line:startedAt` com a do render anterior num
estado (`seen`), não num efeito, para o StrictMode não tocar a animação duas vezes. A bandeja tem
`contain: size` no PC, senão a altura dela empurra o DNA para fora da janela. Uma `@container`
não estiliza o próprio container: a largura estreita (`@container eggs`) não pode mudar as linhas
de `.eggs`, então as linhas são `minmax(min-content, 1fr) fit-content(46%)` sempre, e o `.egg-lab`
perdeu o `min-height: 0`, que zerava o mínimo dele. As peças da cápsula têm `z-index` até 4: sem
`isolation: isolate` nela, pintavam por cima da lista aberta no celular. A regra do PC da lista
(`.incubator-stage > .filter-pick-list`) vem depois da de celular no arquivo; a de celular foi
para um `@media` logo abaixo dela.
**Provisório, meu:** a fenda dourada como único marcador de tempo; a lista ordenada por grade; o
modo de reciclar na tecla da lixeira; o desenho da cápsula e das animações (1,3 s de entrada); o
corte de 700px para as duas colunas.

### 2026-12-19 — Entrada da Hunt sem aviso: a cura na barra, o seletor de chips e o fim direto no relatório

**Pedido do responsável:** seletor "Até quando" menos HTML padrão; sem "1 ticket por vitória";
a falta de ticket junto do seletor; o aviso amarelo de HP trocado por algo visual na arena; sem a
frase da volta ao Hub. Depois pediu o fim sem o Letreiro simples no campo, direto no relatório.
**Feito:** o seletor usa `filter-chip`/`filter-count` da coleção com o `.stepper`; `Bar` ganhou
`ahead` (o HP de entrada, listrado atrás da barra); as poções da entrada viram `hunt-pill`.
`nextHuntBattle` diz com `ends` se a batalha encerra a Hunt (a mesma regra do `settleHunt`), a
cena leva `huntEnds`, e o `onEnd` do Game não carimba o Letreiro nela.
**Provisório, meu:** as batalhas do meio ainda carimbam "Vitória!" no campo; a poção apagada com
"!" para poção que não basta; o relatório sem ticket trocar "Repetir" pela frase. Saíram os textos `cost`, `costNote`, `noXp`,
`leaveFarm`, `backHub` e `disconnectedHint`.

### 2026-12-19 — Fluxo da Hunt: arena na entrada, faixa do chefe no relatório e uma tecla de voltar

**Pedido do responsável:** sem o aviso da última Hunt na lista; relatório visual, como os desfechos
dos chefes de farm; entrada mais visual, com as formações num padrão claro; toda volta dentro de
uma janela com a mesma tecla de "Voltar à coleção".
**Feito:** a tecla virou `BackButton` (em `ui.tsx`, classe `back-button`) e serve Coleção, Hunts e
admin; o ícone de seta da pixelarticons saiu. O relatório reusa as classes do desfecho do chefe
(`boss-show`, faixa, Letreiro, chapa de ganhos) dentro da arena, com `--stage-covered: 0px`.
**Provisório, meu:** a palavra de cada fim ("Vitória!" para meta e tickets, "Fim" para desistência
e conexão) e as chapas encurtadas ("A conexão caiu" + a frase da última vitória embaixo); a faixa
em aço para os fins quietos; os nomes fora da arena; o Tamer atrás da equipe; sem Cancelar na
entrada; a repetição da meta só no `title` de Repetir.
**Armadilha:** sem a faixa da última Hunt, um relatório de uma Hunt que acabou com o jogador fora
não tem como ser reaberto; o que ela rendeu aparece no resumo da volta.
**Armadilha:** o `Confirm` chamava `scrollIntoView` sem `?.`, e o jsdom não tem o método: um teste
com confirmação só passava quando outro, antes dele no arquivo, tinha posto o stub no protótipo.

### 2026-12-19 — Tamers: resgates que não se encostam e placas de escolha que não sobem

**Pedido do responsável:** os botões "Resgatar" dos marcos se encostavam (e se cobriam) em janelas
mais estreitas; sair o chip de nível dos Marcos da conta; nenhum botão sobe no hover, e a cabine do
Tamer ganha outro hover, sem a aba ciano que corre, já muito usada na tela.
**Causa:** o botão pequeno tinha 74px por causa do enchimento, e a coluna do marco, 64 a 70px.
**Provisório, meu:** o botão enche a coluna (12px, enchimento de 4px, até 92px) e o vão entre
colunas é de 6px. A trilha da conta não rola mais (pedido do responsável): abaixo de 700px de bloco
ela quebra em duas fileiras de cinco (`@container milestones`). Para a barra seguir as fileiras,
cada marco pinta o seu trecho e o vão virou enchimento dentro do marco: um trecho que passasse da
borda criaria transbordo na última coluna. A segunda fileira roubava altura da ficha do Tamer, que
tinha a linha `minmax(0, 1fr)` e cortava o "Tornar ativo" (pedido do responsável: o resto da tela
não quebra). Agora a linha dela é `minmax(min-content, 1fr)`, então a tela rola inteira se a janela
for baixa demais, como a dos ovos. Em duas fileiras, as medalhas da conta caem para 40px. O hover novo vale para
cabines de Tamer, grupos e Tamers da criação, poções e ovos: aro ciano a 70%, luz ciano subindo do
pé e o sprite anima, como o ladrilho do Digimon. Ficou de fora o leque da mão, que sobe 12px por
desenho (DESIGN.md, "A Mesa").

### 2026-12-19 — Hunts: cartões como os mapas, sem rolagem e sem contador no menu

**Pedido do responsável:** a lista das Hunts com menos informação mastigada e mais visual, na linha
da seleção de mapas; sem "faltam N níveis"; sem o contador de tickets na porta do menu; a janela não
rola, só a escolha dos cartões, se precisar.
**Provisório, meu:** o cartão leva a afinidade como nome e "Rookie · Nv. 20" na placa de trilha (o
nome inteiro da Hunt fica para o leitor de tela e para a entrada); saíram dos cartões os nomes da
dupla, a ordem das skills e o tamanho, e da lista as chances de chip, a nota do custo e "Sem XP",
que continuam na entrada. O saque no topo é "1–5" e "33%" com os ícones, com o texto inteiro no
`title`. O brilho da afinidade sob a dupla e as silhuetas escuras do bloqueado na caverna também
são meus.

### 2026-12-19 — Mapas: o Hub vira cartão e os cartões ganham a moldura das portas

**Pedido do responsável:** a seleção de mapas com a cara da Holo + Arquivo, sem mudar muito; sair o
"faltam N níveis" do rodapé dos mapas; o Hub, que era uma barra no topo, mais visual.
**Provisório, meu:** o Hub é o primeiro cartão da grade (preenche a vaga ao lado da Geleira), com o
chão da cidade, o Tamer e a equipe à esquerda e Elecmon, Jijimon e Leomon onde fica o chefe; no
celular o Elecmon some para a equipe cheia não encostar neles. A moldura é a da porta do menu
pintada por cima do chão (filete `glass-edge`, aba ciano que corre no hover, dourada onde a equipe
está), e as Hunts, que usam o mesmo cartão, herdam. O cartão não sobe no hover (pedido do
responsável): só o filete e a aba acendem. As Hunts ainda dizem quantos níveis faltam.
**Armadilha:** `--tab-w` é registrada sem herança, então o `::before` do cartão não lê o valor do
`li` no hover: a variável é escrita no próprio `::before`.
**Armadilha:** o filete dourado do Hub piscava. A grade divide a altura da janela e dá cartões de
376,5px; o fundo pinta o filete alinhado ao pixel inteiro, mas o `clip-path` corta no meio pixel e
comia metade da linha de baixo, que mudava de intensidade a cada repintura (hover, sprites). O corte
dos cartões passa 1px por fora das bordas retas, nas mesmas diagonais. Vale para qualquer placa
cortada com filete pintado e altura fracionária.

### 2026-12-18 — Filtros com todas as opções, botões sem seta, o X da janela e a estrela

**Pedido do responsável:** os filtros da Coleção listam todas as opções do jogo, não só as dos
Digimon que o jogador tem; nenhum botão leva seta depois do texto ("Abrir a ficha ›", Editar e
Trocar, "Ir para cá →", "Preparar →"); o X da janela não pode encolher no hover.
**Provisório, meu:** a opção sem Digimon fica apagada e ainda se escolhe; a grade vazia oferece
"Limpar filtros". O "Voltar à coleção" manteve a seta da placa, parada.
**Armadilha:** a aba das teclas corre de 12px até `100% - 24px` no hover. Numa tecla de 40px isso
dá 16px, menos que os 20px de repouso da tecla pequena, então a aba encolhia. A posição da aba
virou a variável `--tab-at`, e o X a abre do meio, de zero até `100% - 16px`.
**Pedido do responsável:** tudo que se parece com algo de outra tela segue o que já existe. A
estrela da prévia saiu diferente da ficha mesmo usando o mesmo `FavoriteStar`.
**Armadilha:** as classes da prévia usavam o prefixo `peek-`, que os popovers do topo do campo
(`stage-head.tsx`: `.peek-head`, `.peek-note`, `.peek-panel`) já usavam. `.peek-head span` deixava a
estrela cinza e com 13px, e a `.peek-head` nova virava o cabeçalho dos popovers em linha. Agora é
`collection-peek-*`. Antes de criar um prefixo de classe, procure por ele no CSS.
**Armadilha:** mudar `packages/content` reinicia o servidor de desenvolvimento, e o app aberto cai
em "Algo deu errado" com um 502 em `/api/me`. Basta recarregar; não é erro da tela.

### 2026-12-18 — Coleção: filtros por classificação e prévia como ficha pequena

**Pedido do responsável:** sair o filtro de estágio e a contagem do canto; filtrar por afinidade,
elemento e subespécie, "bem simples"; tirar o "Na equipe"; a prévia da direita com a cara da ficha
(grade de fundo, losango, tamanho visual, próxima evolução como na linha evolutiva, estrela de
favorito), uma animação ao abrir a ficha e um "Voltar à coleção" mais claro.
**Provisório, meu:** 25 valores (4 + 11 + 10) não cabem em chips numa linha; cada filtro virou uma
tecla com lista, uma escolha por filtro. A prévia tem 37% da largura (340 a 452px), a ficha cresce da prévia em 360ms, e a
volta tem placa ciano com seta.
**Armadilha:** o "Voltar" passou de 32 para 46px e a ficha estourou 6px em 1536 × 864 nas 64
formas; ficou em 38px. A ficha não tem folga vertical nessa resolução: qualquer coisa acima dela
na Coleção precisa da varredura de novo (página de apoio descrita na entrada de 2026-12-16).
**Armadilha:** jsdom não tem `matchMedia` nem `Element.animate`; `expandFrom` sai cedo sem eles.

### 2026-12-18 — Fechar janela sem view transition e o filete por baixo da aba

**Escolha do responsável:** o pé do Campo parado desce para os cantos do palco (botões empilhados
sobre Editar e Trocar, frase no canto esquerdo quando cabe); a vaga tem o formato da carta e do
ladrilho; a aba dos botões dourados não pode ter o filete claro por cima.
**Armadilha:** durante uma view transition o Chrome desenha a página como imagem e ignora os
cliques até ela acabar. Fechar a janela levava ~300 ms (o grupo da transição dura 250 ms por
padrão, mais que a animação de 180 ms) e engolia o clique seguinte. Agora a janela ganha
`.float-closing` (140 ms, `pointer-events: none`) e sai no `animationend`, com um tempo de
segurança; sem `getAnimations` (jsdom) ou com movimento reduzido ela sai na hora.
**Armadilha:** borda e sombra interna são pintadas por cima das camadas de fundo, então cruzavam a
primeira linha da aba (no dourado, uma linha `#fff0b0` sobre a aba escura). O filete virou quatro
camadas de 1px por baixo da aba, com a borda transparente onde havia borda.
**Provisório, meu:** `TeamDock`, `TamerPanel`, `ChatPanel`, `HoloBackdrop` e o `StageHub` são
`memo`, com as opções da placa e as ações estáveis, para o relógio de 1 s do `Game` não refazer a
mão e a placa a cada segundo. O corte da janela estava ainda no lado antigo; foi virado.

### 2026-12-18 — Conferência da Holo + Arquivo: fundo parado, mesa e lentidão

**Escolha do responsável:** os fios de dados com pulso do fundo saíram; fica só o chão projetado.
A espiada perdeu o bico, que batia na aba ciano.
**Provisório, meu:** a porta aberta passou do oliva `#3a3311` para o marinho com filete dourado; o
botão principal desabilitado virou placa dourada vazada; o contador de tickets voltou ao alto à
direita da porta das Hunts; o leque reserva 16px de cada lado (`--overhang`) quando encosta na
coluna, para o disco de luz não vazar da mesa em 1440.
**Armadilha:** `--stage-covered` estava declarado no `.stage`, e a coluna de Editar e Trocar, irmã
dele, lia 0px. Variável que dois irmãos leem mora no pai (`.game-center`).
**Lentidão ao abrir janela:** no `pnpm dev`, abrir uma janela levava de 90 a 210 ms e o relógio de
1 s do `Game` re-renderizava tudo em 30 a 50 ms. No build de produção, abrir leva de 20 a 45 ms,
sem tarefa longa, a 144 quadros por segundo. É o React de desenvolvimento, não o CSS. Para medir
lentidão, use `vite build` e `vite preview`.

### 2026-12-18 — Holo + Arquivo: as placas da ficha de referência sobre a sala da Holo

**Escolha do responsável:** depois de ver a Holo no jogo, ele pediu as placas e os botões da direção
C (Arquivo) sobre o fundo da Holo. Desenhada como "D · Holo + Arquivo" no canvas da identidade e
aprovada como estava. Fica da Holo o fundo (chão projetado, fios de dados, discos sob a mão) e os
títulos em Oxanium; vêm da Arquivo o corte (em cima à direita e embaixo à esquerda), o filete de aço,
a aba ciano curta no topo, as portas com ícone ao lado do nome, o "›" simples e os cantos de
registro da incubadora.
**Provisório, meu:** as placas da Arquivo ficaram vidro a 82% (eram chapadas) para os fios passarem
por trás; botões e portas em Saira Condensed, títulos em Oxanium; a mão sem a inclinação da
prancheta da Arquivo.
**Armadilha:** a aba do botão se estica no hover pela largura de uma camada de fundo. Largura de
`background-size` só anima com a variável registrada (`@property --tab-w` em `index.css`); sem o
registro ela salta. Variante de botão troca `--edge`, `--face` e `--tab`, nunca `background` inteiro,
ou perde a aba e as diagonais do corte.

### 2026-12-18 — Identidade Holo: a mesa sem borda, o fundo atrás da raiz e o vidro no ::before

**Escolha do responsável:** entre três direções desenhadas no Claude Design, ele escolheu Holo:
marinho e ciano na interface, verde só no mundo, dourado só na ação principal. Pediu a mesa do
palco sem a borda da div (a luz se espalha pela tela) e linhas de dados sutis no fundo, correndo
até o centro entre os botões, o chat e o logo. O visual anterior ficou na branch
`archive/visual-a-mesa`.
**Provisório, meu:** Editar dourado e Trocar secundário; o magenta só na linha do chefe; no celular
o leque não sobrepõe o mapa.
**Armadilha:** o fundo da página saiu do `body` para `:root`. Com ele no `body`, a camada fixa
`.holo-backdrop` (z-index -1) pinta atrás do fundo e some. O traçado das linhas mede os retângulos
do DOM num ResizeObserver; o jsdom não tem ResizeObserver, então o efeito sai cedo sem ele.
**Armadilha:** o palco cresce 100 px para baixo do leque (`--stage-covered` no `.stage`, com margem
negativa igual). Quem desenha no palco tem de descontar essa faixa: `fieldOf(width, height,
covered)` sobe o chão, o HUD e o espólio do chefe, o aviso e o pé do Hub somam a variável no
`bottom`. Valor novo de altura coberta muda só a variável.
**Armadilha:** `.panel` corta os cantos com `clip-path`, que cortaria também o menu de opções da
placa. A pele do painel foi para o `::before` (com `isolation: isolate`), e a placa ganhou
`z-index: 5` para o menu passar por cima dos botões do menu.
**Armadilha:** em troca de texto por script num CSS de 11 mil linhas, confira que o trecho procurado
é único antes de trocar. `indexOf(".button-danger {")` achou primeiro
`.stage-head .hunt-status .button-danger {` e apagou um bloco inteiro do arquivo.

### 2026-12-17 — Conformidade com o GDD 1.9: DoT em duas formas, reações depois do lote

**Armadilha:** o DoT da ALN (intensidade linear, duração fixa) e o herdado (fração fixa, duração pela
ELN) têm o mesmo `kind: 'dot'`. O `z.discriminatedUnion` do Zod 4 recusa dois membros com o mesmo
discriminador ("Duplicate discriminator value") e não aceita uma `z.union` como membro no tipo; por
isso o `effect` do schema virou `z.union` simples.
**Escolha, minha:** a carga do Grudge e o contra-ataque da Retribution só armam ou saem depois de
todos os básicos do instante, para não fortalecer um básico simultâneo (a convenção de teste do
GDD); a ordem entre eles está no DEV-57. O contra-ataque tem causa própria (`counter`) no registro e
a encenação o mostra como um básico.
**Armadilha de processo:** trocar a base de um PR com `gh pr edit --base` não dispara o CI (o evento
`edited` não está no workflow). Fechar e reabrir o PR dispara.

### 2026-12-17 — O nome do jogo é Digital Masters Idle

**Escolha do responsável:** a marca passa a ser Digital Masters Idle, nome que o GDD já usa desde a
0.52. Só a marca muda: o logo troca "Digimon" por "Digital", e os Digimon seguem com os seus nomes. A
sigla continua DMI, então `@dmi/*`, o banco `dmi` e as chaves `dmi.*` ficam como estão. Isso resolve
a parte do nome na decisão de 2026-12-01 sobre o projeto de fã.
**Armadilha:** o logo também está pintado nas duas artes do login. As artes foram refeitas com o
nome novo e estão em `assets/marca/`; as antigas, com o logo velho, ficaram em `assets/marca/antigo/`.
Rodar `pnpm assets` com as artes antigas em `assets/marca/` traz o logo velho de volta.
O nome curto também mudou: o repositório no GitHub, o pacote raiz e o projeto do compose de
desenvolvimento viraram `digital-masters-idle`. O compose de desenvolvimento abre um volume novo do
Postgres, então o banco local começa vazio. A produção usa `name: dmi` e não muda.
**Onde:** `assets/marca/`, `apps/web/public/brand/`, `texts.gameTitle`, `docker-compose.yml`.

### 2026-12-17 — A Jogress se lê no trilho, e o losango volta quadrado

**Escolha do responsável:** o "+" com o rosto do parceiro num círculo ficou "uma bola grande, feio";
ele queria algo sutil, "talvez não um ícone". E o losango do Perfil, achatado (eixo vertical menor
que o horizontal), "parece que está reduzido"; o antigo, quadrado, era mais bonito.
**Provisório, meu:** o parceiro vai de pé no trilho que leva à forma Jogress, miúdo, com um "+"
ciano na altura da cintura dele, em cor se o jogador tem um e silhueta se não. O losango ficou
quadrado, da largura da coluna, só com os nomes nas pontas.
**Armadilha:** o parceiro precisa de largura de verdade no trilho. Deixar o vão encolher (min-width
0) fazia ele cobrir a forma seguinte na ficha estreita; por isso, de 530px para baixo, a linha com
parceiro estreita as formas e encolhe um pouco mais quando tem dois caminhos. O seletor
`.line-link span` pegava os spans do parceiro: o trilho agora é `.line-rail`. O losango quadrado na
coluna de 214px fazia a Coleção rolar 54px em 1536 × 864; numa janela de até 917px de altura, com a
ficha de 760px ou mais, ele fica em 144px.

### 2026-12-16 — A linha evolutiva como palco holográfico, ocupando o painel

**Escolha do responsável:** a linha deixava o painel vazio (formas de 32 a 62px num painel de 800),
a prévia da próxima forma era "pequenininha" e os requisitos "muito gordos"; ele pediu tudo
padronizado e ocupando o espaço. Uma primeira versão pôs cada forma no ladrilho da coleção, e ele
recusou: repetia os cards da equipe, e queria "algo mais original, na mesma pegada", sem os Digimon
precisarem estar dentro de um card. Ficou um palco: cada forma de corpo inteiro numa plataforma de
luz, na mesma altura, ligadas por um trilho de dados no nível das plataformas.
**Provisório, meu:** o feixe ciano e o anel girando na atual, o holograma com varredura e falha
nas de depois, o feixe dourado na pronta, o estágio nas de antes, a forma dois passos à frente sem
medidores, e as linhas de meia altura para os dois caminhos.
**Armadilha:** `Closeup` ganhou `whole` (o corpo inteiro na caixa, de pé no chão dela), porque o
`Standing` mede pelo quadro do sprite e deixava um Digimon de quadro grande pequeno. A figura é
calculada em px no React: na ficha estreita ela encolhe por `zoom` só na figura, senão cobre o
trilho; encolher a linha toda deixava o texto em 8px, então só a linha com dois caminhos encolhe
inteira (`data-compact-stages`). As alturas casam de propósito: o chão de uma forma (94px) fica no
meio entre o chão das duas linhas de meia altura (56px e 135px), para o tronco que se divide sair
do pé da forma anterior.
**Depois, a pedido dele:** o holograma com varredura correndo e falha de quadro "parecia bug" e
ficou só uma silhueta que respira devagar; a Jogress deixou de ser a frase "Jogress com Stingmon"
e virou um requisito (um "+" e o rosto do parceiro, verde quando ele tem um), como nível e chip; o
losango dos atributos, que a ficha antiga tinha, voltou como Perfil embaixo da Qualidade; e o
trilho da equipe fica no meio da altura da ficha. **Meu:** o losango some na faixa de 400 a 579px,
onde a coluna da esquerda deita no topo e ele faria a ficha rolar.

### 2026-12-16 — A caixa de troca mostra só os Digimon; as equipes salvas saíram do cliente

**Escolha do responsável:** "só vai aparecer os Digimons mesmo, nada mais, nada menos". Saíram da
caixa as abas, as equipes salvas, a contagem, o filtro de estágio e a dica do pé. As equipes salvas
não têm mais entrada no jogo: o componente, os textos e os métodos do cliente foram apagados, mas o
servidor, as rotas e a tabela `presets` seguem (INV9, INV14 continuam no GDD). Para voltar, é só
outra entrada no cliente sobre a mesma API.

### 2026-12-16 — Um ladrilho só para o Digimon, e o trilho com alça e aba de troca

**Escolha:** entre três cards e dois seletores postos num canvas, o responsável ficou com o card C
(numeral da vez, alça em cima, aba de troca ao lado) e o seletor A (um clique troca), e pediu:
sem a barra de vida no trilho, sem "quem sai / quem entra" no topo do seletor, "Tirar da equipe" à
vista, nada de ladrilho que levanta com o ponteiro, e **o mesmo visual do Digimon na coleção e no
seletor**, mais de perto ("está mostrando muito de longe"), sem "Na equipe" no ladrilho. O trilho
perdeu os botões Trocar e Equipes salvas: a troca é a aba de cada Digimon e as equipes salvas são a
segunda aba da caixa.
**Provisório, meu (o responsável não viu ainda):** o desenho do ladrilho (moldura chanfrada na cor
da afinidade, campo com reflexos e o emblema do elemento apagado, contorno claro no Digimon, 1,25×
a arte no máximo); o numeral da vez na frente do Digimon, no canto de baixo, e o trilho sem as
marcas de afinidade, elemento e grade; clicar no ladrilho do trilho continua abrindo a ficha (a
troca é só na aba); o filtro de estágio dentro da caixa; "Usar" dourado nas equipes salvas; o selo
de nível igual também na Jogress e na equipe da Hunt. Li "o do atributo tem que mudar" como a
grade: no ladrilho e na prévia ela virou o brasão da ficha, e a gema hexagonal ficou só nos ovos.
**Armadilha:** o retrato de perto enche o campo, então um numeral "atrás do Digimon" some; a vez
tem de ficar na frente. E o campo é da cor da afinidade: um Digimon azul sobre Data some sem o
contorno claro, e um selo de nível na cor pura da afinidade some sobre o campo (por isso o selo é
a cor escurecida com um fio claro, igual em todo lugar). O trilho mais largo (160px contra 104px)
derrubava a ficha para a faixa sem coluna lateral em 1440 e 1100: ele afina para 136px por
`@container team` abaixo de 754px de miolo. `--c` continua vindo só de `[data-affinity]`: o
ladrilho não pode redeclarar `--c`, ou a regra mais tardia vence a afinidade. O nome na placa não
tem tamanho por faixa de letras: degraus fixos (15/13/11px) ainda cortavam "WereGarurumon Black" e,
no celular, até "Cyberdramon". O ladrilho é um container (`container-type: inline-size`) e a fonte
sai de `100cqw` dividido pelo número de letras (`--len`), então o nome sempre cabe. E o bloco do
celular fica antes das regras do ladrilho no `layout.css`: um ajuste ali com um seletor só perde
para a regra de baixo sem aviso; o de celular leva duas classes. A caixa parte da borda do trilho
medida (`--rail-edge`), não de um número, porque o trilho tem duas larguras.

### 2026-12-16 — Letreiros do chefe abrem de um corte, sem atravessar o palco

**Escolha:** o responsável achou que o corte VS e o desfecho "se arrastavam" e escolheu, entre três
movimentos postos lado a lado num canvas (Corte, Batida, Digital), o Corte: nenhuma faixa viaja; o
fio é riscado, as faixas abrem dele por `clip-path` e o "VS" cai quando terminam, aos 250 ms. O
desfecho faz o mesmo com um risco ao longo do meio da faixa.
**Armadilha:** o arrasto era medido, não impressão. Uma faixa que cruza o palco inteiro com curva
expo cobre 90% do caminho em 130 ms e rasteja os últimos 50–90 px por mais 210 ms; os Digimon do
corte deslizavam mais 280 ms depois da faixa parar e derivavam 7 px em 1,1 s (pixel art andando
1 px a cada ~170 ms) até pular de volta na saída. Em letreiro de pixel art, o que fica na tela fica
parado. E uma animação com atraso e `fill-mode: both` mostra o primeiro quadro durante o atraso: os
bits ficavam empilhados sobre a palavra até voar; com `forwards` eles só aparecem quando saem.
**Provisório, meu:** os tempos (110/170/130 ms, risco em 38% de 240 ms) e o silêncio de ~250 ms
entre a faixa fechar e o palco seguir, porque `OUTRO_OUT_MS` e `VS_GONE_MS` ficaram como estavam
para não mexer no relógio do farm.

### 2026-12-16 — Equipe editada no lugar, ficha pela própria largura e o que mudou na evolução

**Escolha:** o responsável não quis "um modal dentro do modal": trocar e ordenar a equipe acontece
na própria tela Sua equipe. Arrastar um Digimon no trilho muda a ordem das skills e reinicia a
batalha; Trocar abre uma caixa ao lado do trilho, não outra tela. Na evolução, sem o título
"Evolução": a forma revelada fica no meio, depois desliza para a esquerda e à direita aparece o que
mudou, com movimento que já existia no projeto.
**Provisório, meu (o responsável não opinou):** o trilho é a ordem das skills, não a de campo
(C16 manda manter as duas separadas; a de campo segue visível no leque). A ordem de campo só muda
tirando e pondo de volta: quem entra numa troca herda o lugar e a vez de quem saiu, e numa vaga
vazia entra por último. A ordem grava uma vez, ao soltar. No teclado o disco do número é a alça
(Espaço pega, setas, Espaço solta, Esc desiste). As equipes salvas foram para a mesma caixa, pelo
botão "Equipes salvas" do trilho; "Barra cheia" e "Só contra chefe", que só existiam na tela de
ordem, ficaram sob o trilho. Salvar não fecha mais a janela (a regra anterior era das telas que
saíram). No leque, Editar abre a equipe e Trocar abre a equipe com a caixa aberta. A caixa é opaca,
sem escurecer o resto, e fecha clicando fora dela, menos no trilho, que troca o alvo. No fim da
evolução, "Skill nova" e "Passiva nova", o básico só com o número que mudou (Intervalo, Dano,
Energia) e, no celular, sem a etiqueta do número, que repete a linha.
**Armadilha:** empilhar a ficha (retrato numa faixa em cima) em larguras médias a deixou mais alta
que a janela em 1536 × 864 e 1440 × 900, que antes cabiam. O que coube: a coluna da esquerda
encolhe primeiro (214 → 160px de 580 a 759px de ficha) e só abaixo de 580px ela vira faixa, com o
retrato de 96px. A varredura das 64 formas em 1100, 1180, 1280, 1366, 1440, 1536, 1680 e 1920,
nível 22 e 60, na Equipe e na Coleção, fechou sem rolagem e sem nome cortado.
**Armadilha:** um elemento não consulta a própria largura em `@container`; a ficha ganhou um
invólucro `.sheet-room` com o contêiner `sheet`, e as regras de celular da ficha viraram regras de
largura dela (o celular é "ficha com menos de 400px"). As faixas da linha subiram para 530 e 690px,
o que a linha mede de fato com nomes e com a escala 1,3.
**Armadilha:** a sequência entra por portal fora da `.sheet`, onde moram as variáveis do tom
Digital; o `.evo` as declara de novo, e o painel do que mudou é um contêiner `sheet-main`, para as
linhas de golpe da ficha valerem lá sem cópia.
**Armadilha:** um teste do App põe `Element.prototype.scrollIntoView = vi.fn()` e isso vaza para os
seguintes; rodando com `-t` sem ele, o teste da Hunt cai no `Confirm`. Não é defeito do código.
**Armadilha:** script Python no Windows grava CRLF; num arquivo LF o Biome acusa formatação no
arquivo inteiro. Abra e grave com `newline=''`.
**Armadilha (achada na revisão adversarial):** no toque o navegador captura o ponteiro no card
tocado; quando o `li` pede a captura, o `lostpointercapture` do card sobe até ele e, sem conferir
`event.target === event.currentTarget`, cancelava todo arrasto no celular. Com o arrasto preso
entre o primeiro e o último lugar, comparar o meio do card arrastado com o meio dos outros nunca
alcançava o último lugar; a queda agora mede pelas bordas (`dropIndex`) e o deslocamento pelo
tamanho real de cada card (`travel`), porque um nome em duas linhas deixa os cards desiguais.
**Armadilha:** `@container` não soma especificidade. O bloco do celular da ficha, posto antes das
regras base de golpe e atributo, perdia para elas sem aviso; e `.team-rail-item { --c: … }` vinha
depois de `[data-affinity]`, então o trilho saía sempre na cor Free. Regra que sobrescreve vai
depois da que ela sobrescreve, ou com seletor composto.
**Corrigido de passagem:** os rostos de toda equipe salva válida saíam cinza (os seletores de
`.preset-faces` estavam trocados) e o erro do limite dizia 5 equipes, não 10. O ganho de atributo
na evolução passou a ser a diferença dos números arredondados, os que a ficha mostra.

### 2026-12-16 — Equipe em trilho, bloco Qualidade e a sequência de evolução

**Escolha:** o responsável escolheu, num canvas de exemplos, a equipe como trilho ao lado da ficha
(opção B), a grade como bloco "Qualidade" (opção B) e a sequência de evolução como estava. A ficha
perdeu as etiquetas de estágio e "Na equipe" e a gema hexagonal; a gema segue nos ovos, na
incubadora e nos ladrilhos da coleção.
**Armadilha:** a janela flutuante tem 720px úteis em 1440 × 900, não os ~900 que o mock supunha, e
o trilho leva 120 deles. Com a ficha em 600px a linha evolutiva não cabe ao lado dos golpes nem com
o degrau largo do mock. O que coube sem rolar: a linha na largura toda, embaixo; Favorito e Liberar
no pé da coluna dos golpes (sobrava altura ali); o Tamer associado na linha do rótulo; a Qualidade
compacta (pontas do tamanho na própria trilha); e o degrau pronto com o botão dentro do corpo.
Mock de tela de jogo se mede contra a janela real antes de aprovar proporção.
**Armadilha:** escalar a cena inteira da sequência para a janela do celular (0,51×) deixava os
rótulos do ganho com 6px. A cena (plataforma, anéis, luz, Digimon) escala; a chamada, o nome e os
ganhos ficam fora dela, com tamanho próprio na janela estreita (`data-narrow`), e a cena passa a
ser medida contra 440px de largura, que é o que a plataforma pede.
**Escolha:** a sequência só começa depois da resposta do servidor (ele decide; ela encena), entra
por portal em `.screen` (que por isso ganhou `position: relative`) e cobre o trilho e o
cabeçalho junto. O aviso de quem saiu da equipe (INV13) espera ela fechar e rola até aparecer,
porque a ficha agora ocupa a janela inteira.
**Escolha:** `Standing` (em `ui.tsx`) é o `Portrait` numa caixa que termina no ponto de chão
da arte; plataforma desenhada atrás dele fica sob os pés. O anel "em volta" do Digimon são duas
cópias do mesmo SVG achatado: uma inteira atrás e a metade de perto recortada por cima.
**Provisório, meu (o responsável não opinou):** os dois botões do trilho abrem as telas de Trocar e
de ordem que já existiam (a troca no lugar, do mock, não foi feita); a sequência toca inteira toda
vez, sem versão curta; SS e SSS usam o `gold` do S na Qualidade, porque não há cor definida para
elas; os botões sob a mão seguem "Editar" e "Trocar".
**Revisão no mesmo dia, a pedido do responsável ("não quero scroll bar nessa página"):** saíram a
régua D–SSS da Qualidade, a linha "Reserva de XP" (a regra XP5 segue valendo, só não aparece) e o
botão Liberar, que só dizia que não existia; o favorito virou uma estrela ao lado do nome. A linha
evolutiva foi para baixo dos golpes, compacta: cada caminho é uma vaga com o destino, o nome e
plaquinhas de requisito, e o ganho de atributos ficou só na sequência.
**Regra que ficou:** a ficha não rola em 1440 × 900, e isso se confere medindo, não olhando uma
espécie. A página de apoio abaixo, com `?first=<espécie>&open=team|collection`, abre a ficha
sozinha e devolve `scrollHeight − clientHeight` por `postMessage`; uma varredura das 64 formas em
iframes, com chips sobrando e faltando, levou meio minuto por configuração e achou o que o olho
não achou (cinco formas de corpo comprido estouravam a largura, não a altura). Em 1536 × 864 e
1920 × 930 também cabe; em 1366 × 768 não cabe, e não cabia antes.
**Armadilha:** a caixa de um sprite parado tem a largura do quadro, e um corpo comprido na altura
de um corpo alto fica com o dobro da largura. `Standing` aceita `width` por isso.
**Armadilha:** a mesma ficha tem 366px de coluna na Equipe, 486px na Coleção e 836px num monitor
de 1920: quem decide o desenho da linha é a largura da coluna (`container` em `.sheet-main`),
não a da tela.
**Como olhar uma tela sem servidor nem login:** uma página temporária `apps/web/harness.html` +
`src/harness.tsx` que monta `<App api={…} Battle={…} />` com um `Proxy` de API falsa sobre o
`sampleState()` dos testes; o Vite que já estiver rodando na pasta serve ela em `/harness.html`
(um segundo Vite é recusado pela trava do próprio Vite). Para congelar a sequência num instante,
pausar as animações de 6,4s e ajustar `currentTime`. Apagar os dois arquivos ao terminar: o Biome
da raiz reprova a página.

### 2026-12-16 — Digimon no chão: a sombra do artista e o ponto de chão lido dela

**Escolha:** uma regra só para as 64 formas, sem ajuste por espécie. (1) O parado e o andar
desenham a sombra que o pacote de arte traz por quadro e direção (`especies.json` → `sombra`),
encaixada pelo `ret`. (2) O ponto de chão sai dela: na horizontal o centro da célula, que é o eixo
do modelo; na vertical a linha onde o grosso da sombra do parado começa, isto é, a linha mais baixa
que ainda tem um terço da linha mais cheia (`GROUND_SHARE`). O andar usa a linha do parado. (3) As
ações não têm sombra no pacote: ficam à mesma distância do pixel mais baixo que o parado e levam a
sombra do primeiro quadro parado, que desliza pela diagonal da batalha junto com o desenho; o que o
desenho sobe além disso é salto, e a sombra fica no chão, mais clara. (4) Sob os pés continua a
mancha escura difusa, agora no ponto de chão e com a largura do parado.
**Armadilha:** o pixel opaco mais baixo não é o pé. Cauda, garra, fita e asa descem mais que os pés
(Growlmon de costas: pés na linha 186, ponta da cauda na 245), e a sombra antiga, o próprio quadro
achatado a partir desse pixel, descolava do corpo.
**Armadilha:** o `pe` das folhas de ação não é uma linha de pé à parte: nas 64 formas ele é o pixel
mais baixo do primeiro quadro. O pacote não traz âncora em lugar nenhum; a sombra é o único dado de
chão que existe.
**Armadilha:** a sombra do artista é a silhueta projetada para cima e à direita, quase toda atrás do
corpo, e uma ponta fina dela (cauda, fita) desce abaixo dos pés; por isso a linha é a do grosso, não
a mais baixa. Sozinha ela se lê pouco na grama do mapa, mesmo a 60%: quem assenta um Digimon de
costas é a mancha sob os pés, e por isso ela ficou.
**Armadilha:** parte do "flutuar" é da arte e continua: o andar da Angewomon é voo, o básico do
Guilmon e do Agumon é salto, MegaSeadramon e Aquilamon pairam. A regra os deixa na altura que o
artista deu, com a sombra no chão embaixo.
**Custo:** as tiras de sombra entram no teto de memória de cada espécie. A 0,35 da resolução da arte
(a 0,5 não se vê diferença, e custa o dobro) são 0,04 MB em média no parado de cada direção e
0,06 MB no andar. A média do farm foi de 1,49 para 1,52 MB e a do andar de 0,56 para 0,58 MB; as
espécies já no teto cederam um ou dois centésimos de escala (MegaSeadramon de 0,61 para 0,59), as
reduzidas foram de 17 para 18 (Garudamon, 0,98) e o andar de algumas pesadas perdeu mais (Devimon de
0,66 para 0,59, Wingdramon de 0,56 para 0,47).
**Fica como estava:** o Tamer não tem sombra no pacote e segue com o próprio quadro achatado
(`ground`). Os close-ups do corte VS apoiam o pixel mais baixo do desenho (`bodies.bottom`), porque
a âncora deixou de ser ele.
**Como conferir:** uma folha de contato montada só com o que o `pnpm assets` gravou (corpo e sombra
postos pela âncora de cada um) mostra as 64 formas nas duas direções; no navegador, parar o
`ticker` do palco num quadro e renderizar com e sem as sombras dá a diferença exata, que a olho nu
some na textura da grama.
**Onde:** `tools/assets/src/sheet.ts` (`measureGround`, `prepareShadow`), `tools/assets/src/main.ts`,
`packages/content/src/sprites.ts` (`ShadowStrip`), `apps/web/src/battle/figure.ts` (`layShadow`,
`driftOf`), `battle/PixiBattle.tsx`, `battle/field.ts` (`closeups`).

### 2026-12-16 — Corte VS na escala do campo, sem nível

**Escolha:** o responsável escolheu a opção A do mock (Escala de campo) e tirou os níveis do corte.
Antes cada close-up crescia até encher a própria fatia da faixa, então um Agumon ficava do tamanho
de um Digimon maior. Agora os Digimon de uma faixa guardam a proporção do campo (`size` ×
`speciesLook`) numa escala só, a maior que cabe na faixa, limitada a 1,5× a da outra faixa para um
lado não parecer de outro jogo. A linha do chefe leva só os nomes; a da equipe, os nomes e o rosto e
o nome do Tamer.
**Armadilha:** o quadro do sprite não serve para alinhar. O vazio em volta do desenho muda com a
espécie (o Garurumon tem 35 px livres à esquerda, o Agumon tem 1), e medir margem e distância pelo
quadro deixava buracos desiguais. O manifesto ganhou `bodies` (esquerda, direita e topo do desenho
no primeiro quadro parado de frente), medido no `pnpm assets`; `--measure` refaz só `mass` e
`bodies`, sem regravar os sprites.
**Armadilha:** a faixa é inclinada, então a altura livre depende de onde o Digimon fica, e onde ele
fica depende da escala. O `closeups` acerta a escala em quatro voltas em vez de usar a altura do
pior ponto, que encolhia todo mundo.
**Onde:** `apps/web/src/battle/field.ts` (`closeups`), `battle/BossShow.tsx`,
`tools/assets/src/main.ts` (`measureDrawings`), `packages/content/src/sprites.ts` (`SpriteBody`).
O mock das opções (`apps/web/.impeccable/mocks/vs-cut/build.mts`) ainda chama o `closeups` antigo.

### 2026-12-16 — Batalha reiniciada pelo jogador é outra cena, e textura liberada não se reusa

**Armadilha (equipe que não trocava):** trocar a equipe, a ordem das skills ou o Tamer descarta a
batalha em curso e começa outra na hora, mas **com a mesma contagem** (o servidor só põe
`nextBattleAt` no instante do pedido). A chave da cena era `farm-id-mapa-contagem`, e o
`stageScene` mantém no palco a cena de mesma chave: a batalha velha seguia até o fim, com a equipe
velha. A chave agora leva o início da batalha (`…-contagem@início`); o `runOf` continua cortando
no último hífen, então o início tem de ficar depois dele.
**Armadilha (Tamer invisível):** a batalha solta a tira do Tamer e o Hub pede a mesma URL no mesmo
commit. O `Assets.unload` do PixiJS é assíncrono, e um `Assets.load` que começa antes de ele
terminar recebe a textura que está para ser destruída (e ela fica no cache, destruída): só o nome
aparecia no campo. O cache de sprites agora guarda a promessa de cada liberação, e quem pede a
mesma URL espera por ela antes de carregar. No mesmo teste apareceu outro defeito: sair do Hub antes
de ele terminar de iniciar chamava `app.destroy` duas vezes, o que quebra o renderizador que a
batalha usa; o segundo só roda se o primeiro não rodou.
**Escolha:** "Ir ao Hub" fecha a janela de mapas, como escolher um mapa; salvar a equipe (Trocar e
Editar) fecha a janela em vez de voltar para a tela da equipe, por pedido do responsável.
**Onde:** `apps/web/src/battle/scene.ts` (`farmScene`), `battle/show.ts` (`runOf`),
`battle/sprites.ts` (`createSpriteCache`), `src/textures.ts`, `hub/PixiHub.tsx`,
`game/screens.tsx` (`TeamEditActions`, `MapsScreen`).

### 2026-12-16 — Desfecho do chefe sem Digimon na faixa, e balão do cabeçalho que espera o mouse

**Escolha:** o responsável rejeitou os Digimon na faixa do desfecho (o tamanho e o espaço entre
eles mudavam com a espécie e com o número de lutadores) e as pílulas dos ganhos. A faixa subiu para
o terço de cima e leva só o Letreiro; quem venceu fica à vista no campo, no tamanho de verdade, e
os ganhos contam numa chapa única no pé do palco, no lugar das placas de energia. Os close-ups
continuam só no corte VS. O Tamer passou a chamar só quem começa uma skill, sem o anel dourado
sob o chamado (também decisão do responsável): no farm comum ele não chama ninguém.
**Armadilha:** a chapa dos ganhos centra com `margin: auto` e `width: fit-content`, não com
`translate: -50%`: o `boss-rise-in` anima `translate` e a faria entrar de lado. O fundo
enviesado é um `::before`, porque `clip-path` no próprio elemento corta a sombra. O balão do
cabeçalho (`usePeek`) fechava no instante em que o mouse cruzava os 12 px entre o número e o
painel; agora fecha 240 ms depois de o mouse sair, e entrar no painel cancela. Uma ponte em CSS
não serve, porque no celular o painel rola (`overflow-y: auto`) e cortaria a ponte.
**Onde:** `apps/web/src/battle/BossShow.tsx`, `layout.css` (`.boss-band-win`, `.boss-spoils`,
`.boss-hint`), `apps/web/src/game/stage-head.tsx` (`usePeek`), `battle/staging.ts` (`orderAt`),
`battle/tamer.ts`.

### 2026-12-16 — Tamer em campo é só encenação, e o Hub e a batalha dividem um cache de texturas

**Escolha:** o Tamer ativo fica atrás da equipe em toda batalha (farm, chefe e Hunt, por decisão do
responsável), mas não entra no motor nem no registro: é uma figura que o `PixiBattle` desenha depois
dos lutadores, a partir do instante do servidor. Pôr um quarto "lutador" no `frameAt` faria toda
regra de alvo, placa e HP ter de ignorá-lo. Ele usa a tira de costas do Hub (direção 5), sem arte
nova. O retrato da conta é `{ kind, id }` validado no servidor contra o que a conta tem, nulo quando
segue o Tamer ativo; não há envio de imagem. O nome na interface é "Retrato", porque o glossário
reserva "perfil" (escolha do desenvolvimento, a confirmar).
**Armadilha:** a tira do Tamer é a mesma URL no Hub e na batalha. Com um cache de sprites em cada
um, sobre o mesmo `Assets` do PixiJS, o Hub ao sair destruía a textura que a batalha tinha acabado
de pegar, e o Tamer aparecia só com o nome. Por isso o cache é um só (`src/textures.ts`). O lugar do
Tamer (`tamerSpot`) entra no recorte do caminho (`pnpm assets --maps`) junto com o dos lutadores;
mexer nele sem refazer o recorte deixa objeto do mapa em cima do Tamer. No farm a equipe sai andando
uns 0,9 s depois da vitória: os dois pulos (760 ms) precisam começar logo, e um pulo que a caminhada
interrompe desce em vez de estalar no chão (`HOP_FALL`).
**Onde:** `apps/web/src/battle/tamer.ts`, `figure.ts`, `field.ts` (`tamerStand`), `walk.ts`
(`trailAt`), `staging.ts` (`orderAt`), `apps/web/src/textures.ts`, `packages/content/src/art.ts`
(`tamerSpot`), `tools/assets/src/main.ts`, `apps/server/src/game/routes.ts` (`PUT /api/portrait`),
`apps/web/src/ui.tsx` (`PortraitArt`), `apps/web/src/game/account.tsx`.

### 2026-12-15 — Ficha do Digimon no tom Digital, classificação só no conteúdo

**Escolha:** a ficha segue a ficha de referência do game design (Alpha 1.5) e é a única tela no tom
Digital (fio ciano, chanfro, grade fina), por decisão do responsável sobre o mock; o resto da casa
continua na Mesa (`apps/web/DESIGN.md`). Elemento e subespécie ficam num mapa de
`packages/content` (`classification`), não na `SpeciesDef`: nenhuma regra os lê (GDD 4.2), e pôr no
motor obrigaria todo teste que monta uma espécie a inventar os dois. O cadastro é provisório
(DEV-51). As marcas "Só contra chefe" e "Barra cheia" saíram da ficha a pedido do responsável e
ficaram só na tela de ordem das skills.
**Armadilha:** a moldura do kit tem outra geometria (975 × 1448, placa de nome escura, encaixe do
elemento); janela, encaixe e placa são porcentagens do recorte de `card-frames.ts`, e mudar o
recorte desalinha os três. O retrato tem altura em pixels: dentro de uma grade com linha `auto`,
um retrato mais alto que a janela vaza por baixo e perde os pés, por isso `.member-art` tem uma
linha `minmax(0, 1fr)`. O nome na UI é "Linha evolutiva" (glossário: Linha), não "linhagem".
**Onde:** `apps/web/src/game/sheet.tsx`, `lineage.ts`, `skill.ts` (`skillKind`, `skillMark`),
`panels.tsx` (`DigimonFace`), `layout.css` (`.sheet`, `.member`),
`packages/content/src/classification.ts` e `art.ts` (`emblemArt`, `moveArt`),
`tools/assets/src/card-frames.ts` e `icons.ts`.

### 2026-12-15 — A luta fica na área livre do palco: cabeçalho de uma linha em cima, energia embaixo

**Regra:** `fieldOf` centra a luta entre a linha do cabeçalho e a borda de baixo do palco, e nunca
tão baixo que as placas de energia, que agora descansam embaixo, cubram os pés da equipe. A posição
é uma só para farm, chefe e Hunt, e depende só do tamanho do palco. O cabeçalho é uma linha em
qualquer tela; quem mexer na altura dele ou na das placas ajusta `HEAD_TALL` e `BARS_TALL` em
`field.ts`, que são o contrato com o CSS (`.stage-head`, `.boss-hud`).
**Armadilha:** com a energia em cima, o `BossShow` media a própria altura a cada quadro e escrevia
um piso (`floor`) que o canvas lia para empurrar nomes e números; três lugares calculam o campo
(`PixiBattle`, `BossShow`, `stage-loot`) e precisam do mesmo. Medir o DOM para posicionar a luta
levaria esse acoplamento aos três; constantes por largura mantêm o `fieldOf` puro. Uma posição
por modo (mais baixa no farm, mais alta com as placas) faria o mapa pular na entrada e na saída
de cada chefe. No celular a placa cresce uma linha durante a sequência de skills, então a faixa
reservada lá fica entre a altura em repouso e a altura cheia.
**Onde:** `apps/web/src/battle/field.ts`, `BossShow.tsx`, `apps/web/src/game/stage-head.tsx`
(`NextNotice`), `layout.css`.

### 2026-12-15 — A deleção sobrevive à troca de cena, e o mapa entra na chave da batalha

**Regra:** toda queda dura `FALL_MS` (600 ms), seja qual for a tira; com a deleção, toda derrota
leva `DEFEAT_MS`. Quem ainda está sendo apagado quando o palco passa à próxima batalha do mesmo
mapa continua desenhado onde caiu até acabar (`deletingAt`, `Leaving` em `PixiBattle.tsx`). Cada
inimigo ganha o seu "!" na chegada, um logo depois do outro, preso à placa: sempre à mesma
distância acima do nome (`alertOver`).
**Armadilha:** a cena troca quando chega o estado novo (cerca de 800 ms depois da última morte, ou
na hora com o palco atrasado), e as quedas iam de 600 a 1800 ms: o último inimigo sumia antes da
deleção conforme a espécie e a rede. Segurar a cena até o fim da deleção atrasaria a caminhada e
acumularia atraso a cada batalha; por isso o apagado continua por cima da cena nova. O `battleIndex`
do farm segue de um mapa para outro, então a chave `farm-<id>-<índice>` repetia na troca de mapa e
o palco continuava a batalha do mapa antigo. A chave leva o mapa, e a troca de mapa passa até por
cima do resultado de um chefe. O "!" calculava a própria altura pelo corpo; a placa sobe 21 px
quando o lutador vai receber efeito na batalha, desce por um vizinho e é limitada pelo header, e o
"!" ficava para trás, em cima do nome.
**Onde:** `apps/web/src/battle/staging.ts`, `show.ts` (`stageScene`), `scene.ts` (`farmScene`),
`PixiBattle.tsx`.

### 2026-12-15 — A ficha sabe a linha, e o game design só lê o feedback da main

**Regra:** a PAS21 compara auras pela linha, então a `Sheet` tem `line` opcional; uma ficha sem
linha (as dos testes) conta como linha própria. Entre linhas diferentes, auras do mesmo tipo se
multiplicam, provisório (DEV-48). A guarda do Wormmon e a da Stingmon são o mesmo tipo,
`debuffedAttackerGuard`, para a PAS21 poder compará-las.
**Armadilha:** a revisão 1.5 diz que não responde nenhum DEV porque os DEV-43 a DEV-50 estavam só
em branches locais (fase 12 e reforma visual). O game design lê o `GAME-DESIGN-FEEDBACK.md` da
`main`; item que não chega lá não é visto.
**Onde:** `packages/game/src/types.ts`, `packages/game/src/battle.ts`, `docs/GAME-DESIGN-FEEDBACK.md`.

### 2026-12-15 — Hub andável: só o Tamer, movimento puro, arte à parte

**Escolha:** com o farm parado, o campo mostra a cidade `mainCity` inteira, e só o Tamer anda
(decisão do responsável no protótipo: cada jogador terá só os Tamers na cidade). Quatro pontos
abrem telas que já existem, sem regra nova. O movimento (`hub/walk.ts`) não sabe de quem é: grade,
caminho por A* com os cantos cortados por linha de visão e passo de quem anda, para o Tamer de
outro jogador seguir a mesma regra quando o servidor repassar para onde ele foi. A arte do Hub tem
manifesto próprio (`hub.json`) e passo próprio no `pnpm assets` (`--hub`).
**Armadilha:** o chão é pintado a 2:1, então a distância no chão conta o passo vertical em dobro
(`groundDistance`); sem isso o Tamer parece correr mais rápido para cima. As teclas só são do Hub
quando nada tem o foco, senão setas e letras roubam o controle das telas abertas. No StrictMode a
textura era descarregada antes de terminar de carregar: o Hub solta só depois que o load acaba, pelo
cache com contagem de referência. Script em Python no Windows grava CRLF se não abrir com
`newline=''`, e o Biome reprova o arquivo inteiro.
**Onde:** `apps/web/src/hub/`, `packages/content/src/hub.ts`, `tools/assets/src/hub.ts`,
`Game.tsx` (`StageHub`).

### 2026-12-15 — Letreiro no resultado da batalha e placa do Digimon com efeitos

**Escolha:** o responsável escolheu, num mock com três opções de cada, o Letreiro A para vitória e
derrota, a placa "Barra viva" e a imunidade em branco. O resultado de batalha deixou de ser o
Carimbo: é uma palavra em SVG (`OutcomeWord`), Saira 900 itálico com face em degradê e dois
contornos, na faixa do chefe, no resultado de cada batalha de Hunt e na derrota do Hub. O Carimbo
ficou só no relatório da Hunt e no desfecho do ovo. Nome, barra de HP e efeitos de cada lutador
viraram uma placa do canvas (`plates.ts`): moldura azul ajuda, vermelha atrapalha, branca é
imunidade; o desenho dentro diz o quê.

**Armadilhas:**

- `font-size` no `<svg>` muda o `em` dele: com `--word: 1em` resolvido ali, a palavra saía do
  tamanho da fonte do SVG e não da faixa. As propriedades de fonte ficam no `text`.
- A palavra é desenhada cinco vezes no SVG, todas fora da árvore de acessibilidade; o texto de
  verdade vai num `visually-hidden`, que é também o que os testes leem.
- Batalha de farm também tem efeito (um Betamon reduz DEF). O lugar dos ícones é reservado por
  lutador, com `markedIn(log)`, e não pelo modo da cena.
- O nível antes do nome alargou a placa do inimigo. Na Hunt o cabeçalho empurra as placas de uma
  fileira para a mesma altura, e um nome cobria o outro; nomes longos já colidiam antes. A placa
  de baixo desce (`plateDrops`), contando também o vizinho caído, para nada pular quando ele some.
- Os ícones de efeito saem de `pnpm --filter @dmi/assets sprites --icons`, numa fileira só
  (`/icons/status.webp`, célula de 26px); `statusArt` em `packages/content` diz qual é qual.
- No celular, depois de uma derrota, o aviso "A equipe está parada no Hub" do cabeçalho cobria o
  resultado. Abaixo de 560px o Hub começa mais embaixo e os retratos da equipe saem.
- Para conferir no navegador: o ticker do PixiJS segura o `drawFrame` antigo depois de um HMR, então
  recarregue a página. Congelar `Date.now` segura o palco para uma captura, mas cada resposta do
  servidor reacerta o relógio e o palco anda; numa Hunt, que consulta mais, copie o nó em vez de
  congelar.

**Onde:** `apps/web/src/battle/OutcomeWord.tsx`, `plates.ts`, `field.ts` (`plateLift`,
`plateDrops`), `staging.ts` (`effectsOn`, `markedIn`), `BossShow.tsx`, `index.css`
(`.outcome-word`), `layout.css` (`.boss-title`), `tools/assets/src/icons.ts`
(`writeStatusSheet`), `packages/content/src/art.ts` (`statusArt`).

### 2026-12-15 — Relógio do chefe liso, palco que espera o desfecho e espólio que chega antes de contar

**Escolha:** três acertos de encenação pedidos pelo responsável, todos só no cliente.

- **Relógio do chefe.** O servidor soma a batalha e o descanso dela ao relógio só no acerto, e o
  `nextBattleAt` do estado é o instante até onde o valor acertado já conta. O relógio na tela é
  `bossClocks[mapa] + agora − nextBattleAt` enquanto há batalha de farm em curso, redesenhado na
  virada de cada segundo (`useBossClock`), e não num `setInterval` solto.
- **Farm depois do chefe.** O palco segura o desfecho inteiro e a batalha comum seguinte é
  encenada do começo, atrasada (`lagMs` na cena), em vez de pega em andamento. Isso derruba o
  padrão da entrada de 2026-12-14. O atraso é devolvido nos descansos: cada um encolhe até o
  mínimo de uma pausa de 0,3 s mais a caminhada, e em poucas batalhas o palco volta ao horário.
- **Espólio.** Os números do cabeçalho mostram o total menos o que ainda está voando; cada ícone
  soma a parte dele ao pousar (`useStageLoot`).

**Armadilhas:**

- O relógio travava 2 s e pulava 2 s a cada batalha porque o cliente zerava a parte corrida
  durante o descanso, que o servidor já tinha contado.
- A diferença entre o relógio do cliente e o do servidor era tirada só do instante da resposta, e
  cada resposta lenta empurrava o relógio. Agora ela fica presa à janela do pedido (entre o envio
  e a chegada).
- Numa derrota de farm o relógio do chefe recua o tempo da batalha perdida: o servidor não conta
  essa batalha. É regra, não defeito do relógio.
- Enquanto o palco está atrasado o servidor pode acertar uma batalha inteira que o palco nunca
  mostrou. A cena seguinte leva `from`, e a equipe caminha as paradas puladas de uma vez.
- O rendimento mostrado no cabeçalho também espera o desfecho (`paidRef`), senão os bits do chefe
  subiriam atrás da faixa de vitória.

**Onde:** `apps/web/src/battle/show.ts` (`stageScene`, `walkWindow`), `walk.ts` (`from`),
`game/Game.tsx` (`bossClockOf`, `apply`), `game/stage-head.tsx` (`useBossClock`),
`game/stage-loot.tsx` (`useStageLoot`).

### 2026-12-15 — Batalha de farm no mapa real, em trechos

**Escolha:** o caminho do mapa deixou de ser um chão liso sem fim com enfeites nas bordas e passou
a ser o próprio mapa pintado do bioma, andado em trechos (`mapArt.stretches`); isso substitui as
fileiras de enfeites da entrada de 2026-12-14. A Montanha saiu do bioma de caverna para o
`windBiome`. O responsável decidiu no mock: mapa e Digimon na mesma escala, 1,00× no PC e 0,75× no
celular, e a troca de trecho sem véu claro ("flashbang"): a caminhada da última parada dura 1,7 s
e o trecho seguinte se dissolve por cima. Um palco maior que o recorte (1024 × 640) amplia, porque
mostrar além dele pediria recortar mais chão para todo mundo.
**Armadilhas:**

- Árvore do mapa tem a sombra pintada no chão. Tirar só o objeto que cobre um lutador deixa a
  sombra órfã; o certo é começar o trecho uma parada adiante. O preparo avisa quantos objetos
  cada trecho deixou de fora ("left out"), e o número bom é zero.
- A caixa de um objeto é metade vazia. Recortar cada desenho no que ele pinta cortou a memória dos
  objetos pela metade (Montanha: de 16 para 8 MB no total) sem mudar nada na tela.
- O trecho seguinte só carrega nos últimos 2,5 s da batalha (`AHEAD_MS`), e não na batalha
  inteira: segurar dois trechos por uma luta toda levava o pico da Montanha a 34 MB.
- A grade de 64 px que aparece no chão da Geleira com o contraste forçado é da arte original, não
  emenda dos blocos de 256 px.
- O cliente não sabe do DNA de uma vitória antes do acerto. O espólio voa quando o rendimento do
  mapa cresce, uns 0,8 s depois do fim da luta, já no começo da caminhada.
- No celular o cabeçalho empilha em linhas sobre os inimigos; o centro da luta desce para 70% da
  altura do palco, até onde o recorte do caminho ainda cobre a vista (`fieldOf`).
- O tamanho por estágio (`stageScale`) é provisório e meu, não do game design (DEV-50). A altura
  nativa do `especies.json` e a escala do `visual-configs.json` não servem de medida: o que bate
  com o olho é o peso do desenho (raiz dos pixels opacos do quadro parado).
- Para olhar uma luta longa sem mexer numa conta de verdade: conta de teste pelo admin, Digimon no
  nível 60 e, na Hunt, uns 30 tickets (com poucos ela acaba em 10 s).
  **Onde:** `packages/content/src/art.ts` (`mapArt`, `walkFrame`, `fightSpots`),
  `tools/assets/src/maps.ts` (`prepareWalk`), `apps/web/src/battle/walk.ts`, `mapStage.ts`,
  `life.ts`, `field.ts`, `game/stage-options.tsx`, `game/stage-loot.tsx`.

### 2026-12-14 — Batalha de chefe encenada com atraso, só no cliente

**Escolha:** o chefe abre com um corte VS de 2,25 s, e o cliente só fica sabendo dele ~1,1 s antes
do começo (o estado chega 0,8 s depois do fim da batalha anterior, e o descanso é de 2 s). Em vez
de mexer no descanso, que é regra aprovada, o palco encena a luta atrasada: `stageScene` soma o
atraso ao `startsAt` da cena e o servidor segue decidindo tudo no relógio dele. Depois da luta o
chefe de farm segura o palco pelo desfecho (4,4 s) mesmo com o estado já adiante; as batalhas
comuns que o farm lutou nesse meio são pegas em andamento. Uma Hunt leva o mesmo atraso por
todas as batalhas dela (só a primeira tem corte) e o relatório espera a última sair do palco.
**Armadilha:** estado que muda antes do fim real da luta é ação do jogador (parar, trocar de
mapa, desistir) e toma o palco na hora; segurar a cena aí mostraria uma luta fantasma. O laço
que pede a próxima batalha compara com a cena do estado, não com a do palco, senão para de pedir
enquanto o palco segura o chefe. Os ganhos do desfecho saem do `sinceLastVisit` da resposta que
acerta o chefe. A ordem das skills nas placas é lida das sequências do próprio registro
(`castOrder`), porque os slots do registro contam só quem está vivo e não batem com os da equipe.
O `ResizeObserver` não existe no jsdom: o show mora dentro do `PixiBattle`, atrás da mesma
costura `Battle` que os testes trocam.
**Onde:** `apps/web/src/battle/show.ts` (`stageScene`, `showAt`), `BossShow.tsx`, `field.ts`,
`staging.ts` (`energyAt`, `sequenceAt`, `energySparks`), `game/Game.tsx`.

### 2026-12-14 — Enfeites do caminho em fileiras, peças soltas de verdade

**Escolha:** cada lado do caminho tem duas fileiras, e nenhum objeto cobre outro: na mesma
fileira cada um começa onde o anterior termina, e entre fileiras quem tocaria a caixa de outro já
posto cede a vez (checado também contra o bloco anterior inteiro, para o resultado não depender de
até onde se olha). O leiaute recomeça a cada bloco de 1760 px de chão. Objeto de outro bioma pode
ser recolorido no tom do mapa (`walk.tint`). Detalhes de chão (`walk.details`) são só coisas
planas (grama, capim), sob os Digimon e nunca sob um objeto.
**Armadilha:** detalhe que não é plano (pedrinha, moita) desenhado por baixo faz a árvore parecer
plantada em cima da pedra. A visão de cima em escala menor esconde isso: confira no jogo.
Peça de bioma em `assets/mapas/objetos` pode ser pedaço de um muro que se encaixa
nos vizinhos (`aco_mi_04`, `07`, `10`): sozinha vira caixa de borda reta. Antes de usar uma peça,
olhe ela sozinha numa folha de contato. Nomes com hangul não servem em URL; o arquivo sai
numerado (`<mapa>-decor-<n>.webp`).
**Onde:** `apps/web/src/battle/staging.ts` (`walkDecor`), `PixiBattle.tsx` (`LANES_PX`),
`packages/content/src/art.ts`, `tools/assets/src/maps.ts` (`prepareDecor`).

### 2026-12-14 — Ação do admin que acontece no campo fecha a janela

**Escolha:** chamar o chefe, voltar da ausência e chocar agora fecham o painel e avisam numa placa
no pé do campo (`notify` em `Game.tsx`), porque o que importa acontece atrás da janela e o
primeiro golpe se perdia enquanto ela era fechada à mão. Os números de Itens e DNA e de Conta não
valem na hora: viram rascunho e uma barra manda os comandos um a um ao salvar.
**Armadilha:** `position: sticky` dentro de um rolador com padding gruda abaixo do padding, e o
conteúdo aparece por cima das abas; elas sobem o mesmo tanto (`top` e margem negativos). Com
movimento reduzido a animação zerada deixa o aviso no último quadro, invisível, então lá ela sai.
**Onde:** `apps/web/src/game/admin.tsx`, `Game.tsx`, `layout.css` (`.admin-tabs`, `.stage-toast`).

### 2026-12-14 — Os enfeites do caminho respeitam a área da luta

**Armadilha:** os Digimon ficam puxados para baixo à esquerda da linha da caminhada (o inimigo do
slot 3 a uns 230 px dela), e um objeto alto ali sobe para dentro da luta; numa camada abaixo dos
Digimon ele ainda parecia passar por baixo deles. Agora os objetos ficam na camada dos Digimon,
ordenados pelo pé, e cada lado tem a sua faixa em pixels de tela (`LANES_PX`); embaixo à esquerda,
quanto mais alto o objeto, mais longe (`walkDecor`). A sombra pintada no chão da floresta vinha das
árvores do mapa: o chão é uma peça de grama sem sombra e cada objeto lança a própria.
**Regra:** emendar o chão em si mesmo eixo por eixo (`seamless` em `maps.ts`); a máscara quadrada
de antes deixava a costura do meio à mostra perto das bordas.
**Onde:** `apps/web/src/battle/staging.ts`, `PixiBattle.tsx`, `tools/assets/src/maps.ts`.

### 2026-12-14 — A Saira Condensed não tem algarismos tabulares

**Armadilha:** `font-variant-numeric: tabular-nums` não faz nada na fonte de títulos ("1111" mede
24 px e "8888" 37 px em 19 px). Um número que conta ou um relógio que anda muda de largura e empurra
o que vem depois; no topo do palco isso tremia a cada caminhada. Lá cada algarismo tem caixa própria
de 0,5 em (`Steady` em `stage-head.tsx`).

### 2026-12-14 — O rendimento é do mapa, guardado no servidor; o registro do farm saiu

**Regra:** sobre a batalha só ficam o nome do mapa, o rendimento do mapa e o chefe a caminho, sem
selos; cada um abre um balão curto (`Peek`), não uma janela. O rendimento mora em `farms.earnings`:
o acerto soma, a troca de mapa zera e o Hub não, para sobreviver a recarregar e contar o que rendeu
com o jogo fechado. A fila de ovos de chefe foi para a tela de Ovos. Decisões do responsável.
**Armadilha:** o selo de "Derrota" vinha da lista de visitas do registro; agora é `defeatAfter`, e a
última resposta com novidade decide.
**Onde:** `apps/web/src/game/stage-head.tsx`, `apps/server/src/game/state.ts`, migration 0024.

### 2026-12-14 — Entre batalhas o chão anda, não os inimigos

**Regra:** a batalha `index` acontece na parada `index` de um chão sem fim que corre na diagonal da
equipe (`walks` no manifesto); no último segundo do descanso o chão anda até a parada seguinte e os
inimigos ficam presos a ela. Inimigos deslizando com o mapa parado pareciam
falsos (pedido do responsável). A batalha vencida já sabe quando começa a próxima (`REST_MS` depois
do fim), então a caminhada começa antes de o estado novo chegar e continua sem salto.
**Armadilha:** o primeiro desenho cortava uma faixa do mapa real e fundia o fim no começo; o
responsável não quis fusão, e o mapa real punha parede e buraco preto sob os Digimon. Como os biomas
não se repetem (cada peça de 512 px é única), o chão é um quadrado liso do bioma tornado sem emenda
(`prepareGround`: ele sobre si mesmo deslocado meio lado) e rola para sempre numa `TilingSprite`.
Objetos do bioma (`walk.decor` em `mapArt`) ladeiam o caminho, a mais de `WALK_LANE` da linha da
equipe, sempre os mesmos por trecho (`walkDecor`). Na montanha só uma peça de 512 px é lisa o bastante.
**Onde:** `apps/web/src/battle/staging.ts`, `PixiBattle.tsx`, `tools/assets/src/main.ts` (`--maps`
refaz só os mapas).

### 2026-12-14 — A caminhada entre batalhas tem teto de memória próprio

**Regra:** os aliados caminham entre as batalhas (o chão anda com eles: ver a entrada do caminho).
**Armadilha:** contar a tira de caminhada no teto de 2,4 MB do farm encolhia 24 espécies na batalha
(o Devimon caía de 1 para 0,83). A caminhada só existe no lado aliado (`nw`) e tem teto próprio de
0,8 MB, reduzindo só a si mesma; as tiras de batalha ficam idênticas.
**Onde:** `tools/assets/src/main.ts`, `apps/web/src/battle/PixiBattle.tsx`.

### 2026-12-14 — Batalha curta não pode cair no buraco da nova tentativa

**Armadilha:** o fim de cada batalha do farm pede o estado 800 ms depois e arma uma nova tentativa
em 4 s. O fim da batalha seguinte era ignorado enquanto essa tentativa esperava; uma batalha de menos
de uns 2,8 s terminava sem ninguém pedir a próxima, e o palco ficava parado até a checagem de 30 s.
Por isso o intervalo parecia variar. O fim de uma batalha nova cancela a tentativa pendente da
anterior. O servidor não erra aqui: 150 pedidos simulados trouxeram a batalha seguinte todas as vezes.
**Regra:** o servidor só soma a batalha e o descanso ao relógio do chefe quando a batalha fecha
(HUNT5), então o cliente conta a parte da batalha em curso para o relógio andar de segundo em segundo.
**Onde:** `onEnd` e `bossClockAt` em `apps/web/src/game/Game.tsx`.

### 2026-12-14 — A janela flutuante só fecha quando o jogador a fecha

**Regra:** clicar fora não fecha mais a janela (pedido do responsável): só o X, a mesma porta do menu
ou Esc. Viajar para outro mapa ou entrar numa Hunt fecha a janela, porque a ação termina no campo.
A seta que apontava para o botão saiu: ela ficava sempre na borda direita do menu e, com duas colunas,
apontava para a porta errada. A porta aberta acende em dourado.
**Armadilha:** a animação de fechar precisa do último quadro da janela, que o React já desmontou. O
fechamento passa por `document.startViewTransition` com `flushSync`, e o CSS anima
`::view-transition-old(float)`; sem a API (jsdom, navegador antigo) ou com movimento reduzido, a
janela some na hora.
**Onde:** `Game` em `apps/web/src/game/Game.tsx`, `.float` em `apps/web/src/layout.css`.

### 2026-12-14 — O Alfa 1 segue o Alpha do GDD, e a Hunt é zona de combate

**Regra:** desde a 1.3, o game design numera 0.x como o seu MVP (congelado na 0.54) e 1.x como
Alpha/Beta. O Alfa 1 deste projeto segue a série 1.x (decisão do responsável); o texto que a 1.x
"preserva na baseline" vale só para as formas ainda sem ficha Alpha (DEV-44).
**Armadilha:** entrar numa Hunt parava o farm com `leftAt` na entrada, e uma Hunt de mais de 10 min
zerava os relógios de chefe pela HUNT6. A Hunt é combate: `leftAt` fica nulo durante ela e recebe o
fim da sequência.
**Onde:** `docs/SPEC.md` (Precedência), `apps/server/src/game/routes.ts`, `apps/server/src/game/state.ts`.

### 2026-12-14 — A Hunt pergunta mesmo com a aba escondida, e o relatório abre na passagem

**Regra:** enquanto `hunt.status` é `hunting`, o `Game` chama `/api/me` a cada `HUNT_LINK_MS / 2`
sem olhar o `visibilityState`; a batida normal de 30 s continua só com a aba visível. A Hunt fica fora
do farm, então o `nextAction` não pede para voltar a farmar e o palco não mostra a equipe parada.
**Armadilha:** o servidor guarda a última Hunt como `ended` até a próxima entrada. Abrir o relatório
sempre que o estado diz `ended` o mostraria a cada visita; ele só abre sozinho quando o cliente vê a
passagem de `hunting` para `ended`, e fica a um clique na tela das Hunts.
**Armadilha:** o Chrome agrupa os temporizadores de abas escondidas há mais de 5 min em um por
minuto, mais que os 20 s do `HUNT_LINK_MS`; uma Hunt longa com a aba escondida termina como
desconexão.
**Onde:** `apps/web/src/game/Game.tsx`, `apps/web/src/game/hunts.tsx`, `apps/web/src/battle/scene.ts`.

### 2026-12-14 — A Hunt acerta como o farm, e a desconexão é falta de requisição

**Regra:** a Hunt mora na tabela `hunts`, uma linha por conta, que guarda a sequência em curso e,
depois, o relatório. Não há processo em segundo plano: o mesmo acerto que trava a linha do farm acerta
a Hunt depois dele, refazendo cada batalha pela semente da Hunt e o índice. O ticket gasto e os chips
de uma vitória entram na mesma transação que avança o índice, então nenhum acerto paga a mesma
vitória duas vezes.
**Armadilha:** o servidor não vê a aba fechar, só a falta de requisições. Contar todas as batalhas
até `now` daria à Hunt o progresso offline que a HUNT10 proíbe. Só conta a batalha que termina até
`HUNT_LINK_MS` (20 s) depois da última requisição, e o cliente pergunta a cada 10 s (DEV-46).
**Onde:** `packages/game/src/hunt.ts`, `packages/game/src/farm.ts`, `apps/server/src/game/state.ts`.

### 2026-12-14 — Reserva de XP à parte, e o teste de migration com a tabela antiga

**Regra:** o Digimon guarda `level`, `xp` (o parcial do nível) e `reserve`. A `gainDigimonExperience`
corta a progressão em C(100) e põe o resto na reserva; a `gainExperience`, sem teto, segue para conta
e Tamer. Na Jogress, a média passa pela mesma função, com a soma das reservas dos dois (DEV-47).
**Armadilha:** o `insert` do Drizzle lista toda coluna da tabela, com `default` nas que faltam. Num
banco parado antes de uma coluna nova, inserir pela tabela do `schema.ts` falha com coluna
inexistente.
**Regra:** o teste de migration insere por uma `pgTable` local com o formato de antes
(`digimonBefore22`), com os nomes das colunas escritos à mão.
**Onde:** `packages/game/src/progression.ts`, `apps/server/test/migrations.test.ts`.

### 2026-12-14 — A passiva da forma é `trait`, e o Piercing Instinct sorteia no fluxo da batalha

**Regra:** no código, a passiva de uma espécie é `Sheet.trait`, um dado parametrizado por `kind` em
`packages/content`, com o comportamento em `battle.ts`. `Passive` continua sendo a do Tamer; usar o
mesmo nome misturaria as duas no motor.
**Armadilha:** cada básico de Gabumon que acerta consome um `random.next()` da semente da batalha.
Batalha com Gabumon e alvo aleatório (H22, H29) passa a sortear outros alvos que antes; teste que
fixa um sorteio precisa contar esses saques.
**Onde:** `packages/game/src/types.ts` (`Trait`), `packages/game/src/battle.ts` (`react`,
`traitDamage`, `aura`).

### 2026-12-11 — Produção atrás do Cloudflare Tunnel, e o IP do jogador vem de um lugar só

**Regra:** o servidor não publica porta: o `cloudflared` abre o túnel de dentro, e o nginx de produção
lê o IP do visitante do `CF-Connecting-IP` (`deploy/nginx-realip.conf`). O nginx _sobrescreve_ o
`X-Forwarded-For` com esse IP, e a API confia só em proxies de rede privada
(`trustProxy: 'loopback, uniquelocal'`).
**Armadilha:** `trustProxy: true` confia na cadeia inteira, e o Fastify devolve o primeiro IP dela,
que o cliente escreve: bastava trocar o cabeçalho para fugir de todo limite. E no Fastify 5 um número
(contagem de saltos) não confia em nada, então todo jogador vira o IP do nginx e divide o mesmo limite.
**Regra:** as rotas do jogo têm limite por sessão (300 por minuto, no grupo `game`), não por IP,
porque operadoras de celular põem muita gente num IP só.
**Armadilha:** a varredura de cada login apaga a conta de convidado sem sessão. No cadastro, a sessão
nova entra antes da varredura; na ordem inversa, o convidado recém-criado era apagado na mesma
transação.
**Onde:** `apps/server/src/main.ts`, `apps/server/src/auth/sessions.ts`, `apps/web/nginx.conf`,
`deploy/`.

### 2026-12-10 — O giro do Tamer acaba por temporizador, não por animationend

**Armadilha:** uma animação CSS numa aba escondida não roda, e o `animationend` não chega. Se a troca
do giro para a pose parada esperasse o evento, o Tamer ficava preso na tira do giro e sumia do palco.
O giro dura `frames / fps` e um `setTimeout` faz a troca; com menos animação pedida, não há giro.
Um sprite `span` só ganha largura dentro de um pai flex (`.sprite` usa `flex: none`).
**Onde:** `TamerFigure` em `apps/web/src/ui.tsx`.

### 2026-12-10 — O logo pintado na arte da entrada manda no enquadramento

**Regra:** o logo vem dentro da arte da entrada, então a porta não pode crescer para cima dele. As
artes são 16:9 e 9:16 com o logo na metade de cima; a porta tem no máximo 380px, para caber no vão
entre os dois Tamers da arte larga, e o aviso de erro flutua no topo da tela em vez de empurrar a
porta. O recorte fica a 30% da altura, que corta o céu vazio antes do logo. Celular deitado (até
520px de altura) não tem espaço sob o logo: a arte fica à esquerda e a porta ganha coluna própria.
**Onde:** `.entry-art`, `.entry-door` e `.entry-alert` em `apps/web/src/layout.css`.

### 2026-12-10 — Autenticação pronta para hospedar

**Regra:** o banco guarda só o SHA-256 dos tokens de sessão e de cadastro (`digest`); a migration 0020
fez o hash dos existentes no próprio SQL, sem deslogar ninguém. A sessão vence pelo banco (30 dias sem
requisição, renovada no máximo uma vez por dia) e o cookie dura 400 dias, o teto dos navegadores,
porque `requireAccount` não tem a `reply` para renovar o cookie.
**Regra:** toda mudança (método fora de GET/HEAD/OPTIONS) com `Origin` de outro host recebe 403
`cross-origin`; pedido sem `Origin` passa. O cookie Lax já barra o resto do CSRF.
**Armadilha:** a forma curta do proxy do Vite (`'/api': 'http://...'`) liga `changeOrigin` e troca o
`Host`, e a checagem de `Origin` recusa tudo no `pnpm dev`. O proxy usa `changeOrigin: false`, como o
nginx, que repassa o `Host`.
**Armadilha:** a CSP do nginx proíbe eval, e o Pixi 8 gera funções com `new Function`. O
`import 'pixi.js/unsafe-eval'` troca isso por funções estáticas (o nome engana: ele _dispensa_ o eval).
No nginx, um `add_header` dentro de um `location` anula os do `server`, por isso os cabeçalhos moram
em `security-headers.conf`, incluído em cada `location`.
**Armadilha:** o login de desenvolvimento entra na conta de qualquer nome digitado; nunca vai para a
internet. O convidado hospedado é outra porta (`GUEST_LOGIN`): id aleatório, sem volta por nome.
**Onde:** `apps/server/src/auth/`, `apps/web/security-headers.conf`, `apps/web/vite.config.ts`.

### 2026-12-10 — A janela flutuante fecha no pointerdown, menos no menu (substituída em 2026-12-14)

**Armadilha:** a janela fecha com um `pointerdown` fora dela, que chega antes do `click`. Se o menu
contasse como "fora", clicar no botão da tela aberta fecharia no `pointerdown` e o `click` reabriria
a mesma tela. O menu e as opções da placa ficam de fora do fechamento; o menu já alterna sozinho.
**Onde:** `Game` em `apps/web/src/game/Game.tsx`.

### 2026-12-09 — A cor da afinidade vem só do atributo

**Armadilha:** `[data-affinity]` define `--c` com a mesma especificidade de uma classe. Uma classe
que declara `--c: var(--free)` como padrão e vem depois no `layout.css` vence o atributo, e todo
ladrilho sai cinza. Um componente novo que pinta pela afinidade não declara `--c`; quem não tem
afinidade recebe `data-affinity="free"`.
**Onde:** `.collection-tile` em `apps/web/src/layout.css`.

### 2026-12-09 — O cartão de mapa é um botão esticado

**Regra:** o cartão inteiro leva a equipe, mas o nome do mapa segue como `h3` e um `button` não pode
conter título. Por isso o botão (`.map-hit`) é irmão do conteúdo, cobre o cartão por posição absoluta
e leva o nome no `aria-label`; o hover e o foco chegam ao resto do cartão por `:has()`.
**Armadilha:** o painel que sobe já é uma região com o título da tela. Uma seção interna com o mesmo
nome ("Itens") duplica a região; a mochila se chama "Mochila".
**Onde:** `MapsScreen` e `ItemsScreen` em `apps/web/src/game/screens.tsx`.

### 2026-12-09 — O dano lê os modificadores de antes do instante

**Armadilha:** com a H10 o modificador mais forte tira o mais fraco na hora. Se a remoção apagasse a
linha, o dano do mesmo instante não veria nem o antigo (removido) nem o novo (que a C14 ignora), e um
golpe sairia como se o alvo não tivesse debuff nenhum.
**Regra:** cada modificador guarda `appliedAt`, e a troca pela H10 ou o Cleanse só marca
`supersededAt`. Enquanto o dano resolve (`strike`), valem os aplicados antes do instante e ainda no
prazo, os substituídos agora incluídos; fora do dano, só os ativos. As curas e escudos de todas as
skills que aplicam no instante vêm antes de qualquer outro efeito, e a barra cheia só dispara depois
de todos os básicos do instante (D13).
**Onde:** `simulateBattle` em `packages/game/src/battle.ts`.

### 2026-12-09 — XP com duas casas e a fila de resgate

**Regra:** a XP de Digimon, Tamer e conta é `numeric(14,2)` lida como número (migration 0016), e
`gainExperience` conta em centésimos para não acumular erro de ponto flutuante. A média da Jogress e
o tamanho usam `ceilHundredths`, que arredonda o milésimo antes do teto: sem isso, 100,015 vira
100,01 ou 100,02 conforme o ruído do float.
**Regra:** todo ovo de chefe entra em `boss_eggs` (migration 0018), mesmo com vaga; o resgate leva os
mais antigos por `seq` até o limite de 100 ovos fora da incubadora e responde `egg-limit` quando já
está cheio.
**Onde:** `packages/game/src/progression.ts` e `evolution.ts`; `apps/server/src/game/state.ts` e
`routes.ts`.

### 2026-12-09 — Python no Windows grava CRLF e o Biome reprova

**Armadilha:** `open(p, 'w')` em modo texto no Windows troca `
` por `
`; o `pnpm check` falha no
formatador em todo arquivo tocado. Também: `toMatchObject` casa objetos aninhados só em parte, e um
teste de "relógio zerado" passou sem a implementação.
**Regra:** script que edita arquivo do repo abre com `newline=''`, ou roda `pnpm format` antes do
check. Para afirmar que um mapa de relógios ficou vazio ou exato, use `toEqual` nele.
**Onde:** qualquer edição por script; `apps/server/test/boss.test.ts`.

### 2026-12-08 — A ficha e o palco depois das fichas da 0.51

**Armadilha:** as skills da 0.51 (Silphymon, Meteormon, Lillymon) e as evoluções da Dracomon passavam
o orçamento da ficha em 1440 × 900 por 16 a 61 px. Mexer só na proporção entre básico e skill troca
uma ficha que estoura por outra: cada largura faz um texto diferente quebrar linha.
**Regra:** a dica geral das skills aparece uma vez, na linha de Editar e Trocar; os traços da espécie
(limite na equipe, Vínculo Dracônico) ficam no quadro da skill, que é largo; a coluna dos atributos
tem 230 px, a skill 2 partes contra 1 do básico, e o título longo de evolução cai para 13 px. Na
coluna da carta, de 160 px, um texto de traço vira cinco linhas e estoura por baixo.
**Regra:** a arte parada mais larga que 220 px (MegaSeadramon, Groundramon) é desenhada nesse teto, e
todo corpo desliza para dentro do palco perto da borda (`MAX_ART_WIDE` em `PixiBattle.tsx`). Os
fundos da Montanha e da Geleira são janelas de `steelBiome` e `iceBiome` em `mapArt`; o palco amplia
o fundo, então só o centro da janela aparece.
**Onde:** `apps/web/src/game/screens.tsx`, `layout.css` e `battle/PixiBattle.tsx`;
`packages/content/src/art.ts`.

### 2026-12-08 — A batalha sorteia num fluxo próprio da semente do farm

**Armadilha:** dar à batalha o gerador do farm, ou derivar a semente dela no mesmo fluxo dos
encontros e drops. Cada alvo sorteado (H22, H29) mudaria todos os sorteios seguintes do farm, e as
batalhas e recompensas já testadas e encenadas mudariam de valor.
**Regra:** `simulateBattle` recebe uma semente; o farm a deriva como `<semente>:<índice>:battle`,
separada do que sorteia encontros, chefe e drops. Mesma semente, mesmo registro, no servidor e na
encenação.
**Onde:** `settleFarm` e `nextFarmBattle` em `packages/game/src/farm.ts`; `simulateBattle` em
`packages/game/src/battle.ts`.

### 2026-12-08 — A Fragmentação é uma cláusula do dano, não um efeito

**Armadilha:** modelar a Fragmentação (H23, H28) como um efeito à parte. A skill de Rookie tem um
efeito só (H14), e o esquema recusa outro; um efeito à parte também teria de achar de novo o alvo
que sobreviveu ao dano.
**Regra:** `fragmentation` fica dentro do efeito `damage` e cai em cada alvo que sobreviveu aos
golpes. Mesmo caminho para a Retaliação e os outros modificadores de um dano.
**Onde:** `Effect` em `packages/game/src/types.ts`; `packages/content/src/schema.ts`.

### 2026-12-08 — Trocar id salvo que é chave ou mora dentro de jsonb

**Armadilha:** um `UPDATE` direto do mapa em `boss_wins` fere a chave `(account_id, map)` quando a
conta já tem vitória no id novo; e o `jsonb_agg` que reescreve os pais da Jogress devolve NULL para
uma lista sem elementos, então rodar em toda linha estraga o que não precisava mudar.
**Regra:** a vitória vai para o id novo com `ON CONFLICT` guardando a data mais recente, e a antiga
sai depois. A troca dentro do jsonb só roda nas linhas que citam uma espécie que saiu
(`provenance @> ANY (...)`).
**Onde:** `apps/server/drizzle/0015_maps_species_051_data.sql`.

### 2026-12-08 — Migration de dados se testa num banco parado na anterior

**Armadilha:** confiar no PGlite dos testes, que roda todas as migrations num banco vazio. Uma
migration de dados passa sem tocar em linha nenhuma.
**Regra:** copiar as migrations até a anterior para uma pasta temporária, com o journal cortado,
migrar até ali, inserir as linhas no formato antigo e só então rodar a pasta real.
**Onde:** `apps/server/test/migrations.test.ts`.

### 2026-12-08 — Sem mapa extra para as linhas iniciais

**Armadilha:** manter Vento e Terra como mapas provisórios fora da cadeia, para as linhas iniciais
terem DNA no farm. Os Mapas 2 e 3 da 0.51 não trazem essas linhas (DEV-23).
**Decisão:** o responsável quer o alfa só nos mapas aprovados. As linhas iniciais vêm do grupo
inicial e do ovo do parceiro na trilha do Tamer, e o farm, a vitória e o relógio de chefe salvos em
`wind` e `earth` foram para `mountain` e `glacier`, na mesma posição da cadeia.
**Onde:** `maps` em `packages/content/src/world.ts`; `0015` em `apps/server/drizzle/`.

### 2026-12-08 — Sem fantasma na saída do golpe; o campo baixo junta os lutadores

**Regra:** o golpe toca inteiro e troca seco para o parado, que recomeça do primeiro quadro
(`poseStartedAt` do parado). O cruzamento de 180 ms da entrada de 2026-12-05 foi retirado: a arte
termina o golpe numa pose diferente do parado, e o último quadro esmaecendo por cima virava uma
imagem dupla visível. Não reponha um cruzamento sem uma arte de transição.
**Regra:** os lutadores ficam numa faixa central de no máximo 1,9 × a altura do campo
(`FIELD_ASPECT`); com um painel aberto o campo fica baixo e largo, e as posições em fração da largura
inteira os espalhavam. Abaixo de 320 px de altura eles crescem até 20%.
**Armadilha:** o cliente só sabe que o farm parou por derrota pelo `sinceLastVisit.defeated` da
resposta que trouxe a derrota; o campo usa a última entrada da sessão, então depois de recarregar a
página a mesma parada aparece como Hub.

### 2026-12-08 — A moldura do retângulo é a arte pintada; a ficha cabe sem rolar no PC

**Regra:** o retângulo de Digimon é a moldura de `assets/molduras/` por cima de duas camadas (janela e
painel), posicionadas em porcentagens do recorte que `tools/assets/src/card-frames.ts` faz. As quatro
molduras têm o mesmo desenho; trocar a arte por outra de geometria diferente exige medir de novo o
recorte e as porcentagens de `.member-window` e `.member-panel`.
**Armadilha:** as cores das molduras invertem as antigas (Vaccine é verde, Data é azul), e os tokens
de afinidade seguiram a arte. O canvas usava esses tokens para cura e escudo; os números ganharam
cores próprias (`float-heal`, `float-shield`) e não mudaram.
**Regra:** a ficha da equipe cabe no painel de 1440 × 900 sem rolagem (palco a `20dvh` com painel
aberto, atributos só nas pontas do losango). Conteúdo novo na ficha precisa caber nesse orçamento ou
ir para outra tela; no celular a ficha rola.

### 2026-12-05 — O golpe toca inteiro; a sombra é o próprio quadro; o contorno some com o serrilhado

**Armadilha:** a janela de 600 ms do básico cortava animações de 0,8 a 1,6 s no meio do salto, e o
Digimon "teleportava" de volta ao parado. A sombra pronta de `digimon-sombra` só existe para o parado,
então ficava parada no chão enquanto o Digimon pulava.
**Regra:** o básico toca a animação inteira numa janela de 900 ms (o mais rápido repete a cada 1,2 s),
com o golpe a uns 40% dela, e a saída de uma ação cruza com a pose seguinte por 180 ms (`StagedFighter.from`); a entrada não,
porque a ação abre na postura do parado e o cruzamento só dobraria o desenho.
A sombra é o quadro atual pintado de preto, achatado e deitado para a direita como a das árvores do
fundo, com a base presa no chão pelo `trim`: pula, golpeia e cai junto. Inclinada pouco, ela ficava
escondida atrás do corpo. Cada quadro sai com um contorno escuro de um pixel da arte, que
esconde a escada do desenho ampliado. Sem avanço no golpe nem ícone de afinidade sobre o nome.
**Onde:** `apps/web/src/battle/staging.ts` e `PixiBattle.tsx`; `tools/assets/src/sheet.ts`.

### 2026-12-05 — A folha de andar abre com o parado; a arte vai na resolução original

**Armadilha:** tirar o parado espalhando 8 quadros pelas 16 linhas da folha de andar. As linhas
`0..quadrosParado-1` são o Digimon parado e o resto é o passo, então o idle misturava os dois e o
Digimon "andava" entre os golpes. A escala 0,7 também saía cara: a batalha desenha um rookie maior que
os ~80 px da arte, e a redução voltava ampliada como borrão e contorno serrilhado.
**Regra:** o parado usa só as primeiras `quadrosParado` linhas. Cada faixa guarda a própria `scale`
e sai em 1, com alfa sem perda; golpe, skill e queda recortam cada quadro pelo próprio desenho
(`trim`, que o PixiJS lê como textura aparada), e a espécie que passa de 2,4 MB no farm sai de novo na
escala que cabe. A redução é em laço, e o preparo falha se nada couber: o recorte e o contorno
afastam a memória do quadrado da escala, e um corte só deixava o Growlmon com 2,52 MB. Os tiles de `assets/mapas/<bioma>/t` se chamam
`coluna_linha`, não `linha_coluna`.
**Onde:** `tools/assets/src/sheet.ts`, `main.ts` e `maps.ts`; `apps/web/src/battle/PixiBattle.tsx`.

### 2026-12-05 — O painel de admin acerta antes e depois do comando

**Armadilha:** mudar o banco direto e esperar o próximo pedido. Chocar agora e simular ausência só
viram resultado num acerto, e o cliente encena a batalha seguinte pela semente e pelo índice.
**Regra:** cada comando roda na transação do acerto: acerta, muda a conta, acerta de novo no mesmo
instante e devolve a soma dos dois relatórios. Chocar agora põe `readyAt` no agora; a ausência recua
os instantes do farm, da conta e da incubadora; o chefe agora enche o relógio do mapa e avança o
índice até o primeiro sorteio que acerta (`bossBattleIndex`), sem estado novo no farm. As rotas só
existem com `ADMIN_TOOLS`, recusado em produção como o `DEV_LOGIN`.
**Onde:** `apps/server/src/admin/routes.ts`; `packages/game/src/farm.ts`.

### 2026-12-05 — Um relógio de chefe por mapa, zerado pela ausência no acerto

**Armadilha:** zerar o relógio nas rotas (Hub, troca de mapa), como na fase 9. A HUNT6 pausa ao sair e
só zera pela ausência, e a ausência só se vê no acerto seguinte.
**Regra:** o farm guarda `boss_clocks` (mapa → tempo) e `left_at`. Só o relógio do mapa em farm anda;
um relógio zerado sai do objeto. O `bossClocksAfterAbsence` zera todos quando o pedido chega mais de
1 min depois do anterior ou com a equipe parada há mais de 10 min; o `settleFarm` e o acerto sem equipe
o chamam, e as rotas só marcam `left_at`. A
migração copiou o relógio único para o mapa em farm, em duas migrations pelo mesmo motivo da `0007`.
**Onde:** `packages/game/src/farm.ts`; `0013` e `0014` em `apps/server/drizzle/`.

### 2026-12-05 — O custo de tokens vem do contexto acumulado, não das revisões

**Armadilha:** atribuir o consumo às revisões repetidas. De 1º a 5/12, uma conversa só fez 1.948
chamadas com ~357 mil tokens de contexto em média (pico de 965 mil); os subagentes somaram 3,5% do
total. Cada leitura volta a custar em toda chamada seguinte, e ler o GDD e as fórmulas inteiros
(~130 mil tokens, 85% registro) numa conversa já cheia multiplica isso.
**Regra:** uma tarefa por conversa; a conferência de game design lê o diff do PR, e o inventário roda
num subagente que devolve só a tabela. A separação entre regra vigente e histórico está no DEV-29.
**Onde:** skill local `game-design-intake` (`.claude/skills/` fica fora do git); DEV-29 em
`docs/GAME-DESIGN-FEEDBACK.md`.

### 2026-12-04 — A primeira eclosão é um instante, não um flag

**Armadilha:** guardar "já chocou" como booleano. O acerto simula batalhas de antes e de depois da
eclosão no mesmo pedido, e o cliente encena a batalha seguinte sozinho.
**Regra:** a conta guarda `first_hatch_at`, o `readyAt` do primeiro ovo. Cada batalha usa os pesos de
depois da eclosão quando começa nesse instante ou depois (PVE14); o estado leva o instante ao cliente.
Enquanto o instante é nulo, o cliente usa o `readyAt` do ovo na incubadora: o servidor só choca no
pedido seguinte, mas data a eclosão nesse `readyAt`, e a encenação precisa chegar à mesma batalha. A
migration marca o instante da migração para quem tem Digimon criado depois da conta (os iniciais
nascem na mesma transação dela).
**Onde:** `commonEnemies` em `packages/game/src/farm.ts`; `hatchReady` em `apps/server/src/game/state.ts`;
`farmScene` em `apps/web/src/battle/scene.ts`.

### 2026-12-04 — O boss de Farm é uma rolagem da batalha, não um instante guardado

**Armadilha:** guardar um flag "boss pendente" depois da rolagem do HUNT5. O cliente encena a batalha
seguinte sem passar pelo acerto, e os dois divergiriam.
**Regra:** o farm guarda só `boss_clock_ms`, o tempo de farm online do ciclo. Com o ciclo completo, a
batalha online seguinte rola 66% pela semente do farm e pelo índice da batalha; acertando ou não, o
relógio zera. O cliente e o acerto chegam à mesma batalha pelo mesmo estado. O `next_boss_at` da fase
7 saiu; o `drizzle-kit` trata coluna nova com coluna removida como possível renomeação e pede
confirmação interativa, por isso foram duas migrations.
**Onde:** `settleFarm` e `nextFarmBattle` em `packages/game/src/farm.ts`; `0007` e `0008` em
`apps/server/drizzle/`.

### 2026-12-04 — O HP salvo dobra com a VIT1

**Armadilha:** zerar o HP das contas ou deixar o valor antigo, que passaria a ser meia barra.
**Regra:** a migration dobra o HP guardado, o que mantém a fração; o servidor limita o HP ao máximo ao
carregar o farm e ao ler o estado, porque `round(2 × VIT)` pode ficar 1 abaixo de `2 × round(VIT)` e
um Digimon fora da equipe guarda o HP antigo.
**Onde:** `apps/server/drizzle/0009_vit_hp.sql`; `settleAccount` e `readState` em
`apps/server/src/game/state.ts`.

### 2026-12-04 — Offline é o tempo sem requisição, e o acerto decide batalha a batalha

**Armadilha:** tratar todo o tempo entre dois acertos como offline, ou como online. O servidor só
existe nas requisições; não sabe se a aba está aberta.
**Regra:** a conta guarda `last_seen_at`, a última requisição. A batalha que começa até 2 min depois
dela é online; a que começa depois é offline, rende metade, não tem chefe e gasta a cota do dia
(provisório, DEV-17). O cliente aberto pergunta pelo estado a cada batalha e a cada 30 s, e para quando
a aba some. O cliente encena sempre como online.
**Onde:** `settleFarm` em `packages/game/src/farm.ts`; `settleAccount` em `apps/server/src/game/state.ts`.

### 2026-12-04 — As poções saem em rodadas, e o descanso estica

**Armadilha:** deixar um Digimon beber tudo antes do próximo, ou uma poção por intervalo. A primeira
esvazia o estoque num só; a segunda deixa o ferido cair (DEV-20).
**Regra:** a cada 0,5 s, cada Digimon vivo abaixo do limiar bebe uma, na ordem dos slots, até passar do
limiar ou acabar o estoque; o descanso dura 3 s ou as rodadas que precisar.
**Onde:** `settleFarm` em `packages/game/src/farm.ts`.

### 2026-12-04 — A 0.45 mudou o que as contas já tinham

**Armadilha:** mudar o inventário só no código. Contas antigas guardavam `potion`, `upgrade:<linha>` e
chips de elemento, e só o Tamer escolhido.
**Regra:** a migration de dados converte: a poção vira pequena, cada item de aprimoramento vira 100 de
energia (o que custava em Data), os chips de elemento viram o evolutivo, e toda conta recebe os oito
Tamers. A tabela do DNA guarda o nome `line_data`: renomear pelo `drizzle-kit` pede confirmação
interativa, e o nome no código já é `dna`.
**Onde:** `apps/server/drizzle/0006_economy_045_data.sql`, `apps/server/src/db/schema.ts`.

### 2026-12-03 — O estilo do texto do Pixi só muda quando o valor muda

**Armadilha:** atribuir `text.style.stroke` a cada quadro, mesmo com um objeto fixo. O setter do Pixi 8
guarda um proxy no lugar do objeto recebido, então a comparação de identidade nunca acerta e a textura
do texto é medida e desenhada de novo a cada quadro.
**Regra:** troque estilo de texto só quando o valor muda; o número flutuante guarda o tipo no `label`
e só troca o contorno quando o tipo muda. A fonte do canvas carrega antes de os textos existirem
(`document.fonts.load`), porque o texto é desenhado uma vez só.
**Onde:** `apps/web/src/battle/PixiBattle.tsx`.

### 2026-12-02 — A tela do jogo é uma mesa, sem scroll e sem vocabulário de carta

**Decisão:** o visual Digivice (neon, `frame.svg`, Pixelify e Chakra Petch) saiu. A tela é uma mesa
vista de cima: feltro ardósia, poços escuros com aro fino, a equipe em retângulos claros com moldura
na cor da afinidade, dourado só no que pede ação, Saira e Saira Condensed. A regra da Pixelify de
2026-12-01 não vale mais.
**Armadilha:** o leque da equipe lembra carta, mas o jogo não é de carta. A interface não usa "carta",
"card" nem "stats".
**Regra:** a página tem `100dvh` e `overflow: hidden`; só o `.screen-scroll` rola. Coisa nova cabe na
mesa ou entra numa tela do menu. O `DESIGN.md` do `apps/web` descreve a mesa.
**Onde:** `apps/web/src/index.css`, `apps/web/src/layout.css`, `apps/web/src/game/`.

### 2026-12-02 — O PowerShell estraga UTF-8 ao reescrever arquivo

**Armadilha:** `Get-Content` e `Set-Content` do PowerShell 5.1 leem e gravam na página de código do
sistema; um arquivo com acento volta com "Ã§" no lugar de "ç".
**Regra:** para reescrever arquivo, use a ferramenta de edição, Python ou `[IO.File]::ReadAllText` e
`WriteAllText` com UTF-8.
**Onde:** qualquer script de edição em lote.

### 2026-12-02 — Id de conteúdo que sai do jogo leva migration de dados

**Armadilha:** tirar do conteúdo um id que o banco guarda. A conta do grupo Impmon com a Ai ativa
ficava sem passiva, sem nome e sem retrato, e nunca liberava o segundo Tamer.
**Regra:** id de espécie, grupo inicial ou Tamer que sai ou muda de nome ganha uma migration de dados
no mesmo PR. O grupo Impmon foi para o Tamers, a Ai virou Takato e o Mako virou Henry, com os níveis
mantidos.
**Onde:** `apps/server/drizzle/0002_rename_magnaangemon.sql`, `0004_retire_impmon_group.sql`.

### 2026-12-02 — A encenação lê a janela da skill do registro

**Armadilha:** tirar a duração da pose de skill da ficha. O Ken encurta a janela em 20%, a pose
passava do fim real, e dois aliados apareciam em skill ao mesmo tempo.
**Regra:** o `skillStart` traz `endsAtMs`, já com o ritmo do Tamer, e o `frameAt` usa esse valor. Um
atordoamento depois de a skill aplicar também corta a pose: o GDD interrompe o executor em animação
(C15), e só o efeito já aplicado fica.
**Onde:** `startNextSkill` em `packages/game/src/battle.ts`; `apps/web/src/battle/staging.ts`.

### 2026-12-02 — O resultado do boss fica guardado à parte da cena

**Armadilha:** mostrar o resultado enquanto a cena do boss está na tela. O `me()` que roda 800 ms
depois do fim já encena a batalha seguinte, e o resultado sumia antes de ser lido.
**Regra:** o `onEnd` de uma cena de boss guarda o resultado por `BOSS_RESULT_MS`, independente da cena.
**Onde:** `apps/web/src/game/Game.tsx`.

### 2026-12-02 — O boss intermitente é sorteado no farm, e o nulo também é um sorteio

**Armadilha:** sortear o próximo boss na rota que manda a equipe ao mapa. O cliente refaz a batalha
corrente com `nextFarmBattle` antes de o servidor guardar qualquer coisa, e uma conta parada no Hub não
pode ter boss marcado.
**Regra:** `farms.next_boss_at` nulo quer dizer "sorteie a partir da próxima batalha", com a semente
`<farm>:boss:<índice>`; o motor resolve o nulo igual no servidor e no cliente, e o acerto grava o valor.
Trocar de mapa e ir ao Hub zeram o campo; trocar equipe ou Tamer não. O boss ocupa um índice de
batalha como qualquer outra.
**Onde:** `bossTime` em `packages/game/src/farm.ts`; `apps/server/src/game/routes.ts`.

### 2026-12-02 — Boss no menor nível do mapa, e a barra que nunca enche

**Armadilha:** o Greymon nível 10 da fase 3 aparecendo sozinho no farm. Metade das duplas iniciais só
vence perto do nível 10 da equipe, e cada derrota manda a equipe ao Hub e para o farm, inclusive
offline. Mesmo no menor nível, a luta de boss dura menos que os ~10 s que a barra leva para encher, e
nenhuma skill sai (DEV-03).
**Regra:** o boss fica no menor nível do mapa até o game design definir as fichas; o teste do conteúdo
garante que toda dupla inicial, com qualquer Tamer, vence o primeiro boss com HP cheio. Para ver uma
skill na tela, desacelere o relógio da página com um `initScript` que reescreve `Date.now` e baixe o
`ENERGY_CAPACITY` só na cópia local, sem commit.
**Onde:** `packages/content/src/world.ts`, `packages/content/test/world.test.ts`.

### 2026-12-02 — O AGENTS.md é a fonte; o CLAUDE.md só importa

**Armadilha:** apontar o `CLAUDE.md` para o `AGENTS.md` com um link em markdown. O Claude Code não
segue link: as regras do projeto somem da sessão. E ele só lê o `AGENTS.md` sozinho quando não existe
`CLAUDE.md`.
**Regra:** as regras dos dois agentes (Claude Code no desenvolvimento, Codex no game design) ficam no
`AGENTS.md`. O `CLAUDE.md` abre com `@AGENTS.md`, que carrega o arquivo inteiro, e guarda só o que é do
Claude. As skills de fluxo ficam em `.agents/skills/`, que o Codex descobre sozinho; o Claude Code não
varre essa pasta e chega a elas pelos caminhos escritos no `AGENTS.md`.
**Onde:** `AGENTS.md`, `CLAUDE.md`, `.agents/skills/`.

### 2026-12-02 — O histórico do game design é o git

**Armadilha:** guardar uma cópia inteira de cada revisão do GDD. São mais de mil linhas por revisão,
com regras já substituídas, e uma busca no repositório devolve a regra velha junto com a vigente. O
`DMI.rar` repetia, em binário, as mesmas revisões de `archive/`.
**Regra:** `archive/` guarda as revisões 0.1 a 0.39, de antes do repositório, e não cresce mais; o
`.ignore` tira a pasta da busca padrão do ripgrep, que os dois agentes usam. Da 0.40 em diante, cada
revisão é um PR que reescreve os dois documentos vigentes, e o git e a seção 14 do GDD são o
histórico. O `.rar` saiu.
**Onde:** `.ignore`, `docs/game-design/`.

### 2026-12-01 — O Biome formata markdown e achata frontmatter

**Armadilha:** o `pnpm format` (Biome 2.6.9) também formata `.md`. Num frontmatter YAML com chaves
aninhadas, ele tira a indentação e as chaves caem para o nível de cima, o que estragou o `DESIGN.md`.
**Regra:** os arquivos do Impeccable (`apps/web/DESIGN.md` e `apps/web/.impeccable/`) ficam fora do
Biome; o resto dos docs segue formatado por ele.
**Onde:** `files.includes` em `biome.json`.

### 2026-12-01 — A fonte pixel só a partir de 20px

**Armadilha:** usar a Pixelify Sans em números, abas e botões. Abaixo de 20px ela funde 5 com S, C com
O e G com 8: "15 bits" vira "1S bits" e "Coleção", "Ooleção".
**Regra:** a Pixelify fica no apelido, no resultado da batalha e em títulos grandes; números, abas,
botões, títulos de painel e os números flutuantes do PixiJS usam a Chakra Petch.
**Onde:** `apps/web/src/index.css`, `apps/web/src/layout.css`, `apps/web/src/battle/PixiBattle.tsx`.

### 2026-12-01 — O canvas do PixiJS não acompanha o palco sozinho

**Armadilha:** confiar no `resizeTo`. Ele só escuta o resize da janela; quando uma tela abre e o palco
encolhe, o canvas fica no tamanho antigo e vaza da moldura.
**Regra:** um `ResizeObserver` no elemento chama `app.queueResize()`, e o palco corta o que sobrar.
**Onde:** `apps/web/src/battle/PixiBattle.tsx`, `.stage-view` em `layout.css`.

### 2026-12-01 — A recompensa do chefe espera o fim da encenação

**Armadilha:** aplicar o estado que `POST /api/boss` devolve. O servidor já decidiu a luta, e os bits e
o Data aparecem nos recursos enquanto a batalha ainda está sendo encenada.
**Regra:** o cliente só acerta o relógio com a resposta; o estado novo chega pelo `me()` que roda
quando a encenação termina.
**Onde:** `fightBoss` e `onEnd` em `apps/web/src/game/Game.tsx`.
**Substituída em 2026-12-02:** o boss passou a vir no farm, encenado como as outras batalhas, e a
rota `POST /api/boss` saiu.

### 2026-12-01 — Supressão do Biome não pega atributo JSX

**Armadilha:** pôr `// biome-ignore` antes de um atributo ou do `return` para manter `role="meter"`
num `div`; o Biome acusa a supressão como sem uso.
**Regra:** a barra segmentada é um `div` decorativo com um `<meter>` nativo escondido dentro, que é o
que o leitor de tela lê.
**Onde:** `Bar` em `apps/web/src/ui.tsx`.

### 2026-12-01 — O formato real das folhas de sprite

**Armadilha:** a entrada de 2026-11-30 diz que `img/parado/<nome>/0..7.png` traz uma imagem por
direção; são 8 quadros de animação, todos de frente, que a batalha diagonal não usa. As folhas
`img/digimon` têm 8 direções em colunas (a 5 é de frente para baixo-direita, a 7 de costas para
cima-esquerda); as de `digimon-skill` e `digimon-queda` têm só essas duas, na ordem costas e frente,
com a linha dos pés em `pe`. Em skills de um alvo, golpe e skill usam a mesma folha.
**Regra:** `pnpm assets` usa a folha de andar como parado, a de golpe e skill pelas `acoes` dos dados e
a de queda, recorta cada animação pela área comum dos quadros, escala 0,7, 8 quadros por animação e
grava a folha comum uma vez só. Com isso, a média fica em 1,13 MB por Digimon numa batalha de farm.
O sharp roda sem cache, senão o Windows trava os arquivos gerados.
**Onde:** `tools/assets/src/main.ts`, `tools/assets/src/sheet.ts`.

### 2026-12-01 — Ids de `especies.json` nem sempre batem com os nomes

**Armadilha:** confiar no id dos dados. Em `assets/shared/especies.json`, o id `dinohumon` tem o nome
Stingmon (Champion) e o id `stingmon` tem o nome JewelBeemon (Ultimate); `galgomon` é o Gargomon. A
entrada "Stingmon é Champion" abaixo partiu do id e achou que os dados contrariavam o anime; pelos
nomes, eles já trazem Wormmon → Stingmon → JewelBeemon.
**Regra:** o conteúdo usa ids pelo nome da espécie. O sprite de cada uma é achado pelo id dos dados
na fase de assets, com o mapeamento explícito onde os dois diferem.
**Onde:** `packages/content/src/world.ts`, `tools/assets`.

### 2026-12-01 — O Impmon começa no nível 15

**Armadilha:** dar a todo grupo inicial o nível 1. Sozinho e no nível 1, o Impmon perde para o Agumon
(Vaccine vence Virus) e para o V-mon do mapa 1, e o farm para na primeira derrota. O GDD prevê
compensação para quem começa com menos Digimon (T4), sem número.
**Regra:** cada grupo inicial tem o seu nível; o do Impmon é 15, o menor em que ele vence as três linhas
do mapa 1 no nível mínimo, e o teste do conteúdo confere isso. É provisório até o game design decidir
o T4.
**Onde:** `packages/content/src/world.ts`, `packages/content/test/world.test.ts`.

### 2026-12-01 — O relógio do básico é progresso, não horário marcado

**Armadilha:** guardar o "próximo básico" como um horário fixo. A lentidão muda só a taxa e o controle
pausa sem perder progresso (fórmulas 3.10), então o horário muda no meio. Com taxa fracionária, a conta
em ponto flutuante deixa o progresso em `intervalo − 1e-13`, e o básico sai 1 ms atrasado. E um controle
que chega no mesmo milissegundo em que um básico vence precisa barrar esse básico.
**Regra:** cada lutador guarda o progresso do intervalo; toda expiração de efeito é um evento, para a
taxa ser constante entre eventos; a comparação usa a tolerância `EPSILON`; `fireBasics` pula quem está
controlado. Os testes de linha do tempo usam fichas `quiet()` e alvos sem energia, para isolar o que
está sendo medido.
**Onde:** `packages/game/src/battle.ts`, `packages/game/test/fixtures.ts`.

### 2026-12-01 — Docker: workspace no bundle, pnpm do `package.json` e `assets/` fora do contexto

**Armadilha:** os pacotes do workspace exportam TypeScript cru (`./src/index.ts`), que o Node não roda
em produção; em `dependencies`, o tsdown os deixa fora do bundle. Rodar `pnpm fetch` antes de copiar o
`package.json` faz o corepack baixar outro pnpm, que recusa o lockfile. O contexto de build é a raiz,
onde mora `assets/` (1,3 GB). Aprendido no Idle Piece, menos o último ponto.
**Regra:** no servidor, os pacotes `@dmi/*` ficam em `devDependencies` e o tsdown os embute
(`deps.alwaysBundle`). Todo Dockerfile copia `package.json`, `pnpm-lock.yaml` e `pnpm-workspace.yaml`
antes do `pnpm fetch`. `assets` fica no `.dockerignore`. O volume do PostgreSQL 18 monta em
`/var/lib/postgresql`, não em `.../data`.
**Onde:** `apps/server/package.json`, `apps/server/tsdown.config.ts`, `apps/*/Dockerfile`,
`.dockerignore`, `docker-compose.yml`.

### 2026-12-01 — O game design vence a entrevista

**Armadilha:** a entrevista de planejamento deu respostas que o game design depois contradisse, e é
fácil seguir a resposta mais lembrada.
**Regra:** vale a revisão mais recente de `docs/game-design/`; a SPEC é corrigida. A decisão do
responsável vale onde o game design é omisso, e o resto é provisório. Regra dada pelo responsável.
**Onde:** `docs/SPEC.md` (Precedência), `docs/game-design/`.

### 2026-12-01 — O farm usa a equipe inteira

**Armadilha:** na rodada 4 o responsável descreveu o farm com um Digimon só. O game design modela o farm
com a equipe: DPS somado dos vivos, composição livre "inclusive farm" e compensação para grupos
iniciais menores (GDD 10 e 12.19).
**Regra:** os Digimon da equipe (até três) farmam juntos e só eles ganham experiência. Os de fora da
equipe não ganham nada. Confirmado pelo responsável no mesmo dia.
**Onde:** `packages/game` (`settleFarm`), `docs/SPEC.md` (Equipe, Farm).

### 2026-12-01 — O elenco do MVP é o dos grupos iniciais

**Armadilha:** a entrevista montou os mapas com Palmon, Hawkmon e Tentomon e a receita Aquilamon +
Gatomon → Silphymon. O game design trabalha as fichas só dos nove Rookies dos grupos iniciais.
**Regra:** as nove linhas do MVP são as dos grupos iniciais. Palmon, Hawkmon e Tentomon só aparecem no
mapa 4, sem ovo. Silphymon fica fora porque Hawkmon não está no elenco.
**Onde:** `packages/content`, `docs/SPEC.md` (Mapas, Conteúdo do MVP).

### 2026-12-01 — Stingmon é Champion e Paildramon só sai por fusão

**Armadilha:** em `assets/shared/especies.json`, Wormmon evolui para Dinohumon, Stingmon é Ultimate e
ExVeemon evolui direto para Paildramon. Copiar os dados apaga a única receita de fusão do MVP.
**Regra:** Wormmon → Stingmon (Champion); ExVeemon + Stingmon → Paildramon só por fusão. Os dados são
referência e perdem para o game design e para as decisões.
**Onde:** `packages/content`.

### 2026-12-01 — Ovos vêm da Troca de Data, e todo sorteio é do servidor

**Armadilha:** no DMO o ovo cai do inimigo, e sortear no cliente deixaria o jogador escolher o
resultado.
**Regra:** ovo só sai da Troca de Data. A grade é sorteada na troca, o aprimoramento na tentativa e o
tamanho no fim da chocagem, sempre no servidor, com semente de `crypto` passada a uma função pura do
`game`. A batalha não tem sorteio.
**Onde:** `packages/game`, `apps/server/src/game/`.

### 2026-12-01 — O leve vem dos assets, não do framework

**Armadilha:** trocar React por Preact ou PixiJS por Canvas próprio para "pesar menos". A diferença é de
dezenas de KB. O Agumon tem 1 MB no disco e uns 20 MB decodificado; a folha de andar sozinha, com
984×1920 px, ocupa 7 MB.
**Regra:** React e PixiJS ficam. O peso cai no preparo: 2 das 8 direções, tamanho de tela, WebP, carga
sob demanda e descarte quando o Digimon sai. Meta de perto de 2 MB por Digimon na tela.
**Onde:** `tools/assets`, `apps/web` (carregador de sprites).

### 2026-12-01 — `assets/` fica fora do git

**Armadilha:** versionar a arte original (1,3 GB) ou gerar os sprites no CI, que não tem a arte.
**Regra:** `assets/` está no `.gitignore`. A saída de `pnpm assets` (WebP e manifesto) é versionada, e
nenhum build depende de `assets/`.
**Onde:** `tools/assets`, `apps/web/public/sprites/`, `packages/content`.

### 2026-12-01 — Derrota total para o farm

**Armadilha:** "melhorar" o idle fazendo a equipe voltar a farmar sozinha depois de cair. A escolha foi
explicada ao responsável, com a perda de progresso offline, e a resposta foi parar.
**Regra:** se a equipe inteira cai, ela vai ao Hub, é curada e o farm para até o jogador mandar de novo.
**Onde:** `packages/game` (`settleFarm`).

### 2026-12-01 — Sem troca direta, e o Data não circula

**Armadilha:** adicionar troca entre dois jogadores ou pôr o Data no mercado.
**Regra:** tudo entre jogadores passa pelo mercado (Alfa 2), em bits, com imposto destruído para conter
a inflação. O Data fica preso à conta; senão quem farma um mapa compra o resto.
**Onde:** o mercado do Alfa 2; `docs/SPEC.md` (Roteiro).

### 2026-12-01 — "Atributo" nos dados é a afinidade

**Armadilha:** o campo `atributo` de `especies.json` (Vaccine, Data, Virus, Free) tem o nome do que no
código é HP, ATK, SKI e DEF. Os dados também trazem seis valores (`hp`, `atk`, `def`, `spAtk`, `spDef`,
`spd`) para quatro atributos.
**Regra:** `atributo` dos dados vira `affinity`. Ficha sem número no game design usa `spAtk` como SKI e a
média de `def` e `spDef` como DEF, normalizada; `spd` é ignorado (não existe SPD).
**Onde:** `packages/content`.

### 2026-12-01 — Projeto de fã, nome e vendas

**Armadilha:** tratar a permissão de uso como ilimitada. O game design registra a permissão da Bandai sem
verificar o escopo, e "Digimon Masters" é o nome de um jogo oficial (o DMO).
**Regra:** créditos aos detentores dos direitos e "projeto de fã" na tela. Nada é vendido antes do
lançamento, e vender ou fixar o nome Digimon Masters Idle depende de confirmar o alcance da permissão.
**Onde:** `docs/SPEC.md` (Objetivo, Roteiro), tela de créditos.

## 2026-11-30 — Estrutura dos assets

- `assets/arte-manifesto.json` lista todos os arquivos de arte: `arquivos: [caminho, bytes, crc32]`. O terceiro
  campo é o **CRC32** do arquivo (hex, 8 dígitos) e serve para conferir a integridade de cada um.
- Os Digimons não são 3D: são sprites pré-renderizados. Em `img/digimon/<nome>.png`, as 8 colunas são as 8
  direções e as linhas são os quadros da animação de andar. `img/parado/<nome>/0..7.png` traz uma imagem parada por direção.
- As imagens de `api/v1/game-visual-assets/` são spritesheets de efeitos de golpe (projétil, impacto etc.),
  ligadas a cada Digimon pelo `assetId` em `shared/visual-configs.json`.
- Alguns objetos em `mapas/objetos/` têm nome em coreano: ferramentas que montam caminho ou URL precisam aceitar
  caracteres fora do ASCII.
