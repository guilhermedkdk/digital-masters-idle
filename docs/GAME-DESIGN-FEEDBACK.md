# Retorno ao game design

O que a frente de desenvolvimento precisa da frente de game design: furo achado ao implementar ou
jogar, regra ambígua, GDD e fórmulas em desacordo, valor de que o jogo precisa e o game design não
define. O desenvolvimento escreve aqui; o game design responde com uma revisão publicada.

## Como funciona

- Cada item tem um id `DEV-NN`, que nunca se repete, e nasce no PR do desenvolvimento que o achou.
- Enquanto o item está aberto, o jogo usa um valor provisório, marcado no código e listado nas
  Lacunas do `docs/SPEC.md`.
- A revisão que responde cita o id no histórico do índice (`Digimon_Game_Design_Consolidado.md`) e
  no PR. A resposta pode ser uma regra
  aprovada, um adiamento com motivo ou "fica o provisório".
- O item fecha no PR do desenvolvimento que aplica a resposta: sai de Abertos e vira uma linha em
  Encerrados, com a revisão e o PR. Um adiamento fica anotado no item, que continua aberto.

Cada item segue este formato:

```md
### DEV-NN · título curto

- **Origem:** PR ou fase, data.
- **O que acontece:** o problema e a evidência (teste, simulação, partida).
- **O que o GDD diz:** seção e id, ou "nada".
- **O que o jogo faz hoje:** o valor provisório.
- **Pergunta:** o que o game design precisa decidir.
- **Sugestão do desenvolvimento:** opcional; não é decisão.
```

## Abertos

### DEV-01 · Uma conta nova não sustenta o farm do mapa 1

- **Origem:** fase 6 (PR #10), 2026-12-02.
- **Atualização (fase 8):** com a 0.45 a conta começa com 1.000 bits e 20 Small HP Potions, e os
  iniciais no nível 5. Não basta: a medição e a pergunta estão no DEV-22.
- **O que acontece:** Agumon e Gabumon de nível 1 vencem cada luta do mapa 1, mas cada vitória tira
  de 30 a 40 do HP de 65 do Agumon, que está no slot 1 e apanha sempre. O HP persiste, a conta começa
  sem poções e uma vitória paga 5 bits, contra 20 de uma poção que cura 30%. Mesmo comprando todas as
  poções que dá, a equipe cai em umas quatro lutas e volta ao Hub, e o farm offline para. Medido no
  navegador e no motor com as fichas da revisão 0.22; refazer a medição depois da conformidade com a
  0.40.
- **O que o GDD diz:** 0.40, seções 4 e 4.1: poções automáticas no intervalo entre lutas e cura
  completa na área inicial; consumo, limiares e duração do intervalo em aberto. A seção 13, item 4,
  deixa poções, retorno e recuperação para o desenho do loop PvE. A economia experimental (12.31 e
  12.33, não aprovada) supõe umas 500 poções por hora.
- **O que o jogo faz hoje:** poção cura 30% do HP máximo, custa 20 bits e é usada abaixo de 50% do HP
  no intervalo de 3 s; bits por vitória `round(5 × G(N))`; a conta começa com 0 poção; inimigos do
  mapa 1 entre os níveis 1 e 5.
- **Pergunta:** como uma conta nova sustenta o farm? De onde vêm as poções (preço, drop, kit
  inicial), quanto curam e se há recuperação no intervalo entre lutas.
- **Sugestão do desenvolvimento:** recuperação parcial de HP no intervalo entre lutas, que segura o
  farm offline sem depender de bits; ou poção como drop do farm, como a economia experimental supõe.

### DEV-02 · Os números de progressão em uso no alfa são provisórios

- **Origem:** fases 1 a 4, 2026-12-01.
- **O que acontece:** o jogo precisa de números que o GDD ainda não define: curva de experiência,
  experiência, bits e Data por vitória, troca de Data, chocagem, níveis dos inimigos e dos mapas,
  abertura de mapas, Tamers do MVP, evolução, fusão e limite offline.
- **O que o GDD diz:** 0.40, seção 13, item 3: progressão e acesso ao conteúdo como próxima frente
  recomendada.
- **O que o jogo faz hoje:** a tabela Lacunas do `docs/SPEC.md`, com cada valor provisório em uso.
- **Pergunta:** quando a frente de progressão começar, partir da tabela: aprovar, trocar ou manter
  provisória cada linha.

### DEV-05 · Batalha sem fim no acerto do farm

- **Origem:** conferência da 0.40 (PR #11), 2026-12-02.
- **O que acontece:** o acerto offline precisa terminar toda batalha num tempo finito. B3 proíbe a
  derrota automática por tempo, e dois lados que não se matam (cura contra dano baixo) lutariam para
  sempre.
- **O que o GDD diz:** 12.30: um limite computacional de simulação registra censura ou impasse, nunca
  derrota automática no jogo. Não diz o que o jogo faz com o impasse.
- **O que o jogo faz hoje (fase 7):** a sugestão abaixo, como provisório. Em 120 s sem vencedor a
  batalha termina em impasse, não rende nada e o farm segue para a seguinte; vale também para o boss
  (Lacunas, Duração máxima da batalha).
- **Pergunta:** o que acontece num impasse: a batalha termina sem vencedor e sem recompensa e a
  seguinte começa, a equipe volta à área inicial, ou outra coisa? E depois de quanto tempo?
- **Sugestão do desenvolvimento:** impasse em 120 s, sem vencedor e sem recompensa, e o farm segue para
  a batalha seguinte.

### DEV-06 · Casos de borda da sequência de skills

- **Origem:** conferência da 0.40 (PR #11), 2026-12-02.
- **O que acontece:** C15 e as híbridas deixam casos que o motor precisa decidir sempre do mesmo jeito.
- **O que o GDD diz:** 12.32 (C15): ao interromper a skill, cancela o efeito pendente e a janela do
  slot fica reservada até o término original. 12.43: resolver dano antes do suporte e aplicar o suporte
  mesmo depois que o último inimigo cai é convenção experimental, não aprovada.
- **O que o jogo faz hoje (fase 7):** se o executor cai, o efeito pendente é cancelado e a janela
  fica reservada, como numa interrupção; quem ainda está controlado na sua vez tem a skill pulada; as
  híbridas seguem a convenção da 12.43 (Lacunas, Executor que cai, Controle e Skill com vários
  efeitos).
- **Pergunta:** a janela reservada de C15 vale também quando o executor é derrotado, e não só
  interrompido? Um aliado ainda atordoado na vez dele é pulado ou a sequência espera? A convenção das
  híbridas (dano antes do suporte, suporte mesmo sem inimigo vivo) vira regra?
- **Na 0.53 (PR #28):** a C15 responde ao controle: quem está atordoado ao começar o seu slot tem a
  skill cancelada e a janela inteira passa; a fase 11 aplica. Falta dizer se a janela de um executor
  que cai fica reservada, como numa interrupção (Lacunas, Executor que cai durante a skill).

### DEV-10 · Bônus de Matt no DoT

- **Origem:** fase 7, 2026-12-02.
- **O que acontece:** Matt dá +20% de dano contra alvos com debuff (12.35). O DoT é dano periódico
  que pode cair num alvo debuffado, e o GDD não diz se o bônus vale para ele.
- **O que o GDD diz:** 12.35 aprova a passiva sem separar básico, skill e DoT.
- **O que o jogo faz hoje (provisório):** o bônus vale para todo dano da equipe contra alvo com
  debuff, inclusive DoT (Lacunas, Matt e o DoT).
- **Pergunta:** o bônus de Matt vale para o DoT?
- **Na 0.51 (PR #25):** o Bleed (H33) e a Fragmentação (H23, H28) são efeitos nocivos no alvo, e o
  jogo os conta como debuff para o bônus de Matt; o Provocar fica no provocador e não conta. Vale a
  mesma pergunta para eles.
- **Na 0.53 (PR #28):** a T24 diz que só debuff de propriedade conta, e que atordoamento, Poison,
  Burn e Bleed não contam por si. A fase 11 tira do bônus o Bleed e a Fragmentação, que não reduz
  propriedade, e mantém a anticura e a supressão, que reduzem. Segue a pergunta: o bônus vale para o
  dano do DoT?

### DEV-18 · Registro do inicial

- **Origem:** conferência da 0.45 (PR #16), 2026-12-03.
- **O que acontece:** o "registro técnico do starter" (grade C sem aprimoramento) está pendente
  (AQ-O7). O nível de eclosão foi respondido pela BAL1 (nível 1), que o jogo já seguia.
- **O que o GDD diz:** AQ-O7, 12.46: grade C, registro técnico pendente.
- **O que o jogo faz hoje (fase 8, provisório):** o inicial nasce com grade C +0 como origem.
- **Pergunta:** o inicial guarda C +0 como origem?
- **Na 0.53 (PR #28):** AQ-O7 confirma grade C, tamanho 100% e nível 5, sem sorteio.
  O aprimoramento técnico de origem permanece em aberto. BAL1 mantém a eclosão no nível 1.

### DEV-19 · Vaga deixada por conflito de forma

- **Origem:** conferência da 0.45 (PR #16) e fase 8, 2026-12-03.
- **O que acontece:** a INV13 tira da equipe quem perde o desempate de forma e pede "preservar slots
  dos demais". A formação do jogo não tem buraco: a equipe é uma lista em ordem de lugar.
- **O que o GDD diz:** 12.51, INV13.
- **O que o jogo faz hoje (fase 8, provisório):** quem sai abre a vaga no fim; os de trás sobem uma
  posição e mantêm a ordem entre si.
- **Pergunta:** uma vaga no meio da formação é aceitável, ou os de trás sobem?

### DEV-22 · Poções e receita: as metas não fecham com as fichas

- **Origem:** calibração da fase 8, 2026-12-03.
- **O que acontece:** com as fichas aprovadas, uma dupla inicial no nível 5 vence uns 700 abates por
  hora na Floresta (inimigos do nível 1 ao 5) e leva de 24 a 38 de dano por batalha, entre 17 mil e
  26 mil por hora. Para segurar isso com Small HP Potion (50 HP por 30 bits) são de 350 a 520 poções
  por hora, de 10 mil a 15 mil bits. A meta de receita do mesmo farm é de 3.000 bits por hora (ECO13)
  e a de custo de poção, de 10% a 25% dela (ECO15): de 300 a 750 bits. A economia experimental da
  0.27 já supunha umas 500 poções por hora.
- **O que o GDD diz:** ECO7, ECO8, ECO13 e ECO15; o HP persiste entre batalhas e só a poção cura no
  farm (4.1, ECO10).
- **O que o jogo faz hoje (fase 8):** os valores aprovados. A dupla inicial usa as 20 poções do kit em
  poucos minutos, cai e volta ao Hub, onde cura de graça. Offline, o farm para na primeira derrota
  (PROG17), quase sempre nos primeiros minutos.
- **Pergunta:** o que muda para o farm do começo se sustentar: o dano dos inimigos dos mapas, a cura
  ou o preço das poções, a receita, ou uma recuperação entre batalhas?
- **Sugestão do desenvolvimento:** uma recuperação parcial no descanso entre batalhas, que deixa a
  poção para o conteúdo difícil, como a ECO15 descreve.
- **Na 0.47:** a ECO37 dobra a cura das poções e a VIT1 dobra o HP.
- **Medida da fase 9 (2026-12-04), no motor:** cada dupla inicial no nível 5, com o primeiro Tamer, as
  20 Small HP Potion do kit e limiar de 50%, farmando uma hora no Mapa 1 novo, seis sementes. Todas
  caem em todas as sementes: Adventure depois de uns 8 abates, Adventure 02 e Tamers de 5 a 11,
  Esperança e Luz de 2 a 4, quase sempre sem gastar as poções, porque uma batalha leva mais da metade
  do HP. Os encontros de dois inimigos (20% antes da primeira eclosão) derrubam a dupla mesmo com
  inimigos no nível 1. Com um inimigo por vez, a dupla vai de 3 (Esperança e Luz) a 38 (Adventure)
  abates. Um Betamon no nível 5 tira 47 de um Patamon de 112 a cada 1,4 s.
- **Pergunta acrescida:** o começo do Mapa 1 precisa de um nível de inimigo, de um encontro ou de uma
  recuperação que deixe a dupla inicial farmar. Hoje, quem cria a conta volta ao Hub em menos de um
  minuto.

### DEV-27 · Detalhes da Jogress e da BAL4 que o GDD deixa em aberto

- **Origem:** fase 9, 2026-12-04.
- **O que acontece:** a 12.52 deixa sem regra a fração da média de XP, os favoritos e o HP do
  resultado, o preset que perde todos os integrantes e o empate de meia unidade no tamanho (BAL3). A
  BAL4 pede confirmação para toda tentativa sem proteção, mas até o +4 a tentativa não quebra.
- **O que o GDD diz:** 12.52, fim da J12 e BAL3 e BAL4: "ainda não especificados", "a homologar".
- **O que o jogo faz hoje (fase 9, provisório):** a média de XP perde o meio ponto; o resultado nasce
  com HP cheio e sem favorito; o preset que fica vazio é apagado; o meio centésimo segue o
  arredondamento do JavaScript; a confirmação só aparece do +5 em diante.
- **Pergunta:** confirmar ou trocar cada um.
- **Na 0.53 (PR #28):** a BAL3, a J4 e a J5 dão o teto decimal, o resultado nasce com HP cheio, fundir
  favorito pede confirmação de 5 s (J2) e o preset que cita os pais fica bloqueado (J11, INV14); a fase
  11 aplica. O favorito do resultado segue a homologar.

### DEV-28 · Quem cai revive na batalha seguinte

- **Origem:** decisão do responsável com a equipe, 2026-12-05.
- **O que acontece:** a dupla inicial não se sustenta no Mapa 1 (DEV-22), e cada queda deixava o
  integrante fora até o Hub.
- **O que o GDD diz:** B5: quem caiu fica fora; B3: a queda da equipe inteira volta ao Hub curada.
- **O que o jogo faz hoje:** quem cai numa batalha que a equipe vence ou empata volta com o HP cheio
  antes das poções; a queda da equipe inteira continua mandando ao Hub. A equipe pensa num item de
  reviver para mais tarde.
- **Pergunta:** ratificar a regra, ou trocar o HP com que o Digimon volta ou a forma de reviver.
- **Na 0.48 (12.56):** o GDD diz que "a regra de desmaio em vitória anterior não foi revogada", o
  oposto desta decisão, sem citar o item. O jogo mantém a decisão do responsável até a resposta.
- **Na 0.53 (PR #28):** a B5 é reafirmada ("vitória/poção comum não revive"), de novo sem citar o
  item. O responsável manteve a decisão em 2026-12-09, e o item segue aberto.

### DEV-35 · Pontos a homologar das regras de combate da 0.48 à 0.51

- **Origem:** conferência da 0.51 (PR #25), 2026-12-08.
- **O que acontece:** algumas regras de H18 a H36 deixam casos de borda "a homologar", e o motor
  precisa de uma resposta para cada um.
- **O que o GDD diz:** H19, H20, H28, H33, H34, H36 e D66 em `Digimon_Combate.md` §3 e §5.
- **O que o jogo faz hoje (provisório), caso a caso:**
  - **H19:** a parte do dano absorvida pelo bônus contra escudo é arredondada para inteiro ao ser
    aplicada, como todo dano (Lacunas, Bônus contra escudo).
  - **H20:** reaplicar a Provocação renova a duração da do mesmo provocador.
  - **H23 e H28:** o HP máximo cortado pela Fragmentação é arredondado, no mínimo 1.
  - **H33:** vários Sangramentos no mesmo básico saem na ordem em que foram aplicados; a H33 deixa
    "ordem de múltiplas ativações" a homologar.
  - **H34:** os eventos de uma Purificação com vários afetados seguem a ordem do seletor.
  - **H36:** reaplicar a imunidade renova a duração; a H36 deixa "reaplicação e expiração
    simultânea" a homologar.
  - **D66:** a marca da Mephistomon vale enquanto o DoT dela tem tick pendente no alvo.
- **Pergunta:** ratificar ou trocar cada um.
- **Na 1.18 (PR #38):** a PC04 fecha o provocador mais recente e o empate pela H4, a PC09 a reserva
  da H35, a PC06 e as Fórmulas (§2) a multiplicação das reduções da H27, da H32 e do Henry; a H30 não
  fala mais em ajuste, e a H33 fecha o básico na expiração. A fase 15 aplica; sobram os pontos acima.

### DEV-36 · Seletores novos e o efeito "se o alvo sobreviver"

- **Origem:** conferência da 0.51 (PR #25), 2026-12-08.
- **O que acontece:** as fichas novas pedem dois seletores que o GDD não define por inteiro: menor HP
  absoluto (D85) e maior frequência (IC1, D91). Várias skills aplicam um efeito "se o alvo
  sobreviver" depois do dano (D63, D70, D74, D79, GG1, IC1, D91), e no IC1 o Slow tira do alvo a
  maior frequência: escolhido de novo, o seletor mudaria de alvo.
- **O que o GDD diz:** as fichas citadas, sem regra geral de seletor.
- **O que o jogo faz hoje (fase 10, provisório):** empate em qualquer seletor fica com o menor slot,
  como nos atuais; a frequência é a efetiva, com buffs e debuffs; o efeito "se o alvo sobreviver" cai
  sempre no mesmo alvo do dano, salvo no seletor sorteado, que sorteia de novo a cada efeito.
- **Pergunta:** ratificar o empate, a frequência efetiva e a fixação do alvo.
- **Na 0.53 (PR #28):** a H4 troca o empate pelo menor slot por sete critérios, e a frequência efetiva
  fica; a fase 11 aplica. Falta a fixação do alvo no efeito "se o alvo sobreviver".

### DEV-38 · Desbloqueio de mapas após vitória sobre boss de Farm

- **Origem:** parcela em aberto do DEV-03, após a revisão 0.53 (PR #28).
- **O que o GDD diz:** PVE20 fixa níveis mínimos de conta 1/10/20 para os três mapas.
- **O que o jogo faz na fase 10 (PR #27):** a primeira vitória sobre o boss de Farm abre o mapa seguinte.
- **Pergunta:** o nível de conta basta para acesso ou a primeira vitória continua sendo um requisito?
- **O que o jogo faz na fase 11 (decisão do responsável, 2026-12-09):** só o nível de conta, 1, 10 e
  20; a caverna pede 5. A vitória sobre o chefe não abre mais mapa.

### DEV-39 · Fontes de DNA das demais linhas iniciais

- **Origem:** parcela em aberto do DEV-23, após a revisão 0.53 (PR #28).
- **O que o GDD diz:** PVE18 e PVE21–PVE23 definem as espécies e chefes dos Mapas 2 e 3.
  Gabumon tem DNA no boss do Mapa 3. A fase 10 registra grupo inicial e ovo da trilha do Tamer
  como formas de obter as demais linhas no alfa.
- **Pergunta:** quais fontes, se houver, concederão DNA de Agumon, V-mon, Wormmon, Patamon,
  Salamon, Guilmon e Terriermon no MVP?

### DEV-40 · Farm offline no alfa

- **Origem:** conferência da 0.53 (PR #28), decisão do responsável, 2026-12-09.
- **O que acontece:** a 0.53 adia o farm offline para depois do MVP (PROG11 a PROG20) e diz que,
  desconectado, não há farm nem recompensa (HUNT6). As mesmas entradas dão 50% e 6 h por dia como
  referência para o alfa (PROG13, PROG14), e o Alfa 1 é a próxima fase.
- **O que o jogo faz hoje:** o farm offline da fase 8 continua: metade das recompensas, cota de 6 h por
  dia com a virada à meia-noite de Brasília, sem chefe, 2 min de tolerância depois da última
  requisição e no máximo 3 dias por acerto (Lacunas, Farm offline). Os detalhes eram o DEV-17.
- **Atualização (2026-12-22):** a derrota não encerra mais o offline, e a aba escondida conta como
  online (DEV-75).
- **Pergunta:** o alfa pode ter o farm offline com essas referências? Se sim, quais detalhes da
  PROG16 a PROG20 valem para ele?

### DEV-41 · Casas decimais no HP

- **Origem:** conferência da 0.53 (PR #28), 2026-12-09.
- **O que acontece:** a ECO37 guarda a cura fracionária com duas casas, a VIT1 recalcula o HP pela %
  no level up e a BAL3 arredonda para cima na segunda casa. O motor aplica dano, cura e escudo
  inteiros (Lacunas, Arredondamento) e guarda o HP inteiro.
- **O que o GDD diz:** ECO37, VIT1 e BAL3; a XP10 dá duas casas à XP e deixa a homologar o ponto em
  que o crédito por abate é arredondado.
- **O que o jogo faz hoje (fase 11, provisório):** o HP continua inteiro, e a cura e o HP do level up
  sobem para o inteiro seguinte. A XP guarda duas casas, e cada abate é arredondado ao ser creditado.
- **Pergunta:** o HP atual passa a ter duas casas dentro e fora do combate? E a XP-B se arredonda por
  abate ou por batalha?

### DEV-43 · Família do ovo de cada linha

- **Origem:** tapa visual de ovos e incubadora (feat/visual-overhaul), 2026-12-09.
- **O que acontece:** a tela de ovos e a incubadora mostram o ovo pintado da linha e o frasco de DNA,
  e `assets/icones/ovos` traz ovos por família (dragão, fera, pássaro, inseto, planta, aquático,
  demônio, rocha) e alguns de linha própria (Dracomon, Gaomon, Terriermon, Betamon).
- **O que o GDD diz:** nada sobre família de linha.
- **O que o jogo faz hoje (provisório):** `lineArt` em `packages/content/src/art.ts` liga cada uma das
  20 linhas a uma família escolhida pelo desenvolvimento (Agumon, Veemon e Monodramon dragão; Guilmon
  e Impmon demônio; Gabumon, Gabumon Black e Salamon fera; Patamon e Hawkmon pássaro; Wormmon e
  Tentomon inseto; Palmon planta; Gomamon aquático; Gotsumon e Goblimon rocha).
- **Pergunta:** qual família cada linha tem? Ela pode virar regra mais tarde (bônus ou ovo misterioso
  por família); por ora só muda a arte.
- **Na 1.9 (PR #34):** o cadastro dá a subespécie de cada forma. A família pode ser a subespécie do
  Rookie da linha? A lista é quase a mesma, mas o cadastro põe o Patamon em Besta e o Goblimon em
  Demônio, e o jogo pinta o ovo do Patamon como pássaro e o do Goblimon como rocha. A 1.6 diz que o
  DNA continua por espécie, nunca por subespécie, e não fala do ovo.

### DEV-45 · LC5 a LC13 sem definição

- **Origem:** conferência da 1.3 (PR #32), 2026-12-14.
- **O que acontece:** o cabeçalho dos dois documentos diz que "ALN1–ALN7, LC5–LC13 e a direção
  PAS1–PAS4 permanecem vigentes", mas nenhum dos dois define LC5 a LC13. Os ids só aparecem no
  histórico da 1.1.
- **O que o GDD diz:** só o rótulo, no cabeçalho e no §14.
- **O que o jogo faz hoje:** segue as regras da 1.1 com id próprio (XP3, XP5, XP10, E11 e as
  demais) e ignora os rótulos LC.
- **Pergunta:** LC5 a LC13 são outro nome desses ids ou regras que ficaram fora do documento?

### DEV-46 · Hunt no Alpha: níveis, acesso e sequência

- **Origem:** conformidade com a 0.54 e a 1.3 (fase 12), 2026-12-14.
- **O que acontece:** a HUNT7 fixa os chefes de Hunt nos níveis 20 e 75 e a HUNT9 abre as Hunts
  com conta 15 e 60, "baseline MVP; a revisar no Alpha". No Alpha o Ultimate chega no nível 45 (E11).
  A HUNT10 deixa a homologar a restituição de poções por falha técnica e se o Digimon desmaiado
  fica fora das repetições da sequência ("convenção do simulador"). No farm, o jogo revive quem
  caiu (decisão do responsável, DEV-28).
- **O que o GDD diz:** HUNT7, HUNT9, HUNT10, B5 e B7.
- **O que o jogo faz hoje (provisório):** níveis 20 e 75, acesso 15 e 60, desmaiado fora até o fim
  da sequência, como na convenção do simulador, e nenhuma restituição de poções. O servidor só vê a
  desconexão pela falta de requisições: conta a batalha que acaba até 20 s depois da última, e o
  cliente pergunta a cada 10 s. A batalha sem vencedor em 120 s (DEV-05) encerra a sequência como a
  derrota.
- **Pergunta:** os níveis e o acesso das Hunts mudam no Alpha? E o desmaiado na sequência fica fora
  ou volta como no farm?

### DEV-47 · XP de conta e de Tamer, e a Jogress no Alpha

- **Origem:** conformidade com a 1.1 (fase 12), 2026-12-14.
- **O que acontece:** a XP-Alpha vale para Digimon. Conta e Tamer "não foram recalibrados" (XP9,
  T12, BAL2). A J4 deixa em aberto o destino da reserva de XP na fusão, e a J7 mantém os
  componentes de Jogress no nível 75 ("não reduzir automaticamente a 45"), mesmo com o Ultimate
  convencional no 45 (E11, ECO22).
- **O que o GDD diz:** XP9, XP10, T12, BAL2, J4 e J7.
- **O que o jogo faz hoje (provisório):** o Tamer ativo recebe por abate a mesma XP-Alpha de cada
  Digimon, por decisão do responsável pelo desenvolvimento em 2026-12-22, à frente do GDD (XP10 e T12
  o deixam na XP-B): com a mesma curva de níveis (XP4), Tamer e Digimon sobem no mesmo passo. A conta
  segue na XP-B. A reserva dos componentes de uma Jogress é somada na reserva do resultado, sem virar
  XP de progressão. A Jogress pede componentes no nível 75.
- **A investigar, a conta:** o responsável pelo desenvolvimento manteve a conta na XP-B por enquanto
  e pede que o game design avalie o melhor. Na XP-B ela ganha por abate 2,7 vezes a XP de cada
  Digimon e do Tamer até o nível 5 do inimigo e 4,6 vezes no 25, com a mesma curva de níveis (XP4).
  Na XP-Alpha os três subiriam no mesmo passo, mas os mapas, que abrem pelo nível da conta (PVE20),
  e os marcos dela (PROG2) demorariam de 2,7 a 4,6 vezes mais nessa faixa.
- **Pergunta:** o GDD confirma o Tamer na XP-Alpha? A conta fica na XP-B, passa à XP-Alpha ou ganha um
  valor próprio? O que acontece com a reserva na Jogress? O requisito da Jogress muda no Alpha?

### DEV-48 · Apropriação da Lillymon na cura contínua e na cura de passiva

- **Origem:** conformidade com a 1.3 (fase 12), 2026-12-14.
- **O que acontece:** a anticura da Lillymon desvia metade da cura que impede (D64). No Alpha a
  anticura corta também a cura contínua e a cura de passiva (H17, PAS16), mas a D64 e as Fórmulas só
  falam da cura de habilidade, e a PAS18 diz que não converte "automaticamente" a apropriação.
- **O que o GDD diz:** H17, D64 (M1U02), PAS16, PAS18, TK1 e o bloco de apropriação das Fórmulas.
- **O que o jogo faz hoje (provisório):** a D64 desvia também a parte impedida da cura contínua e da
  cura de passiva. A transferência é uma cura nova, com o T.K. da equipe da Lillymon e sem o bônus de
  quem curou (Lacunas, Cura das passivas).
- **Pergunta:** a apropriação vale para a cura contínua e para a cura de passiva? Se vale, o TK1 da
  equipe da Lillymon entra nelas como na cura de habilidade?
- **Na 1.18 (PR #38):** a PC05 fecha o HoT (aplicações independentes e cumulativas, SKI a cada
  pulso, a natural depois da derrota), a PC02 e a PAS20 a ordem das reações, e a PC06 as auras de
  linhas diferentes e as de Jogress. A fase 15 aplica; sobra a apropriação.

### DEV-50 · Tamanho na tela por estágio

- **Origem:** batalha de farm no mapa real (`feat/visual-overhaul`), 2026-12-15.
- **O que acontece:** a arte de cada espécie tem o tamanho que o artista deu, e nela um Agumon ocupa
  quase a mesma tela que um Greymon; uma evolução não lê como maior que o Rookie dela.
- **O que o GDD diz:** define o tamanho de nascimento de cada Digimon (BAL3), que escala o desenho, e
  nada sobre o tamanho relativo entre espécies ou estágios.
- **O que o jogo faz hoje:** puxa cada espécie em direção a um alvo do estágio, 60% do caminho e no
  máximo 20% para cada lado; os alvos (54, 80 e 99) saíram da média medida da arte. O tamanho de
  nascimento multiplica por cima.
- **Pergunta:** o game design quer definir o tamanho na tela por estágio ou por espécie (por exemplo,
  uma tabela de alturas), ou fica a regra provisória?

### DEV-52 · O Tamer pode ficar no Hub enquanto a equipe farma?

- **Origem:** Hub andável (`feat/hub`), 2026-12-15.
- **O que acontece:** o Hub virou uma cidade onde o Tamer anda e fala com a Loja, os Ovos, as Hunts
  e os Mapas, e é onde os jogadores devem se encontrar quando houver multiplayer. Hoje ir ao Hub
  para o farm, então todo tempo passado na cidade não rende nada, e um jogador que quiser conversar
  ou esperar alguém ali perde o farm.
- **O que o GDD diz:** nada sobre o Hub além de curar e parar o farm.
- **O que o jogo faz hoje:** ir ao Hub cura a equipe e para o farm; a cidade só aparece com o farm
  parado.
- **Pergunta:** o Tamer pode estar no Hub enquanto a equipe segue farmando? Se pode, a equipe
  farma no mapa de antes, com as mesmas regras de HP e derrota, e o que cura passa a ser só a
  chegada dela ao Hub?
- **Sugestão do desenvolvimento:** separar o lugar do Tamer do da equipe resolveria o multiplayer
  sem mexer no farm; fica a pergunta em aberto, por decisão do responsável.

### DEV-53 · O Tamer em campo e o retrato da conta

- **Origem:** Tamer na batalha (`feat/visual-overhaul`), 2026-12-16, ideia do responsável.
- **O que acontece:** o Tamer só aparecia na placa do jogador e na tela de Tamers. Agora o ativo
  fica em campo em toda batalha, e a conta escolhe um retrato.
- **O que o GDD diz:** o Tamer não luta (12.18); nada sobre ele em campo nem sobre retrato.
- **O que o jogo faz hoje:** o Tamer ativo fica atrás da equipe no farm, no chefe e na Hunt, no
  tamanho do Hub, só como encenação: sem HP, nunca alvo. Chama pelo nome o aliado que
  começa uma skill, e pula na vitória. O retrato sai dos Tamers e das espécies dos Digimon
  que a conta tem; sem escolha, é o Tamer ativo; o escolhido fica mesmo depois que o Digimon sai da
  coleção.
- **Pergunta:** o game design quer regra para algum destes pontos? Em especial: o retrato de uma
  espécie que a conta não tem mais continua valendo, ou volta ao Tamer ativo? E o retrato pode vir
  de outras fontes (marcos, chefes vencidos)?

### DEV-54 · Skins de Tamer e de Digimon

- **Origem:** Tamer na batalha (`feat/visual-overhaul`), 2026-12-16, ideia do responsável.
- **O que acontece:** com o Tamer em campo e o retrato na placa, o jogo passa a ter lugar para
  cosméticos: roupa do Tamer, cor do Digimon, moldura ou retrato exclusivo. Nada disso existe.
- **O que o GDD diz:** nada sobre cosméticos. O MVP não vende nada, e sorte paga não existe em
  versão nenhuma.
- **O que o jogo faz hoje:** não há skin, nem loja de cosmético. O retrato só oferece o que a conta
  já tem.
- **Pergunta:** haverá skins depois do MVP? Se sim: de quê (Tamer, Digimon, retrato), como se
  ganham (marco, evento, compra) e, se houver venda, por qual moeda?
- **Sugestão do desenvolvimento:** só cosmético, sem efeito em combate, e só compra direta do item
  escolhido, nunca caixa ou sorteio. Não é decisão.

### DEV-55 · EHP da Sting Strike: que fatores entram

- **Origem:** conformidade com a 1.6 (fase 14), 2026-12-17.
- **O que acontece:** a PC10 define o EHP pelo HP atual, DEF, afinidade, "resistências diretas e
  escudo pertinentes ao golpe", e as Fórmulas falam em "fatores do golpe". Fica a dúvida sobre os
  fatores do atacante e as reduções do alvo que não são resistência direta.
- **O que o GDD diz:** UT03, D50, PC10 e Fórmulas §8.
- **O que o jogo faz hoje (provisório):** o EHP passa também pelo bônus de dano do Tamer, pela passiva
  de dano da Paildramon, pela Sacred Barrier e pelas guardas próprias do alvo (WGR-B, MKA-B); empate
  pela H4.
- **Pergunta:** esses quatro entram no EHP?
- **Na 1.18 (PR #38):** a PC10 fecha a base (HP atual, DEF, afinidade, resistência direta e escudo) e
  o critério (menor dano bruto para abater); o jogo já seguia.

### DEV-56 · Thunder Focus: contra quem contam os dois básicos

- **Origem:** conformidade com a 1.9 (fase 14), 2026-12-17.
- **O que acontece:** a M1U03 pede "pelo menos dois básicos consecutivos contra o alvo da skill desde a
  última aplicação de skill". O alvo da skill só existe na aplicação (o primeiro inimigo vivo), e os
  básicos podem ter ido a outro inimigo por Provocar ou porque o primeiro caiu.
- **O que o GDD diz:** M1U03, §5.6.1 e Fórmulas §4.6.
- **O que o jogo faz hoje (provisório):** conta os básicos seguidos no mesmo inimigo desde a última
  skill; o bônus de 15% vale se, na aplicação, o alvo da skill é esse inimigo e a conta chegou a 2.
  Trocar de alvo recomeça a conta em 1, e a aplicação da skill a zera. A Glacial Focus (M1C03-R), que
  também lê básicos seguidos no mesmo inimigo, não zera a conta na skill: um básico logo depois da
  skill no mesmo alvo já dá a energia extra.
- **Pergunta:** é essa a leitura? E a skill interrompe a sequência da Glacial Focus?

### DEV-57 · Retribution: atordoamento e habilidade seguram o contra-ataque?

- **Origem:** conformidade com a 1.7 e a 1.9 (fase 14), 2026-12-17.
- **O que acontece:** a ETE-A pede a Etemon e o alvo vivos e não diz o que acontece com a Etemon
  atordoada ou no meio de uma habilidade da equipe.
- **O que o GDD diz:** M1U05 (ETE-A), PC02 e PAS20.
- **O que o jogo faz hoje (provisório):** o contra-ataque sai mesmo com a Etemon atordoada ou no meio
  de uma habilidade da equipe (Lacunas, Contra-ataque e carga).
- **Pergunta:** atordoamento ou habilidade seguram o contra-ataque?
- **Na 1.18 (PR #38):** a PC02 e a PAS20 põem o contra-ataque logo depois do impacto que o dispara, e
  a ETE-A satura a contagem em três durante a recarga; a fase 15 aplica. Se o contra-ataque conta
  como básico para as outras regras seguiu para o DEV-61.

### DEV-58 · Quem tira ou barra um Envenenamento

- **Origem:** conformidade com a 1.8 (fase 14), 2026-12-17.
- **O que acontece:** a 1.8 criou o Envenenamento como categoria de DoT. As purificações e a
  imunidade de hoje são só de DEF↓ (D85, GB-C1, D92), e a H34 deixa o catálogo da Purificação
  genérica "a definir quando houver ficha dessa classe".
- **O que o GDD diz:** H34, H36, M1R02-R e M1C02-R.
- **O que o jogo faz hoje (provisório):** nenhuma Purificação ou imunidade toca o Envenenamento.
- **Pergunta:** quando houver Purificação genérica, ela tira o Envenenamento? E uma imunidade o barra?
- **Na 1.18 (PR #38):** a PC07 separa a DEF↓ e o ATK↑ do Digital Hazard, e as Fórmulas (§4) dizem
  que o Matt reconhece a DEF↓ autoaplicada; o jogo já seguia.

### DEV-59 · Emblemas do kit da ficha

- **Origem:** kit da ficha (conferência da 1.5), 2026-12-15; separado do DEV-51 na fase 14.
- **O que acontece:** os emblemas de Gelo e Água quase não se distinguem em 22 px (ladrilho da
  coleção); os de subespécie têm 384 px, um terço dos outros; e as molduras `variable`, `unknown` e
  `no_data` não têm uso no jogo. O retrato ilustrado da referência só existe para o Agumon, e a ficha
  usa o sprite de batalha. O papel ("DPS Bruiser") da referência ficou fora, porque o GDD só o define
  para parte das formas.
- **O que o GDD diz:** `docs/game-design/art/emblems/`.
- **O que o jogo faz hoje:** usa os emblemas como vieram, sem molduras extras nem papel.
- **Pergunta:** a arte pode ser revista nesses três pontos? O papel das formas segue no DEV-74.

### DEV-60 · A interface do jogo em marinho e ciano, fora da paleta da landing

- **Origem:** identidade Holo (`feat/holo-identity`), 2026-12-18, escolha do responsável.
- **O que acontece:** o jogo trocou o cinza-ardósia por uma identidade própria: interface em
  marinho (`#0c1a2e`) com ciano digital (`#4fd8ff`), placas no desenho da ficha de referência
  (cantos cortados, filete de aço, aba ciano) e a fonte Oxanium nos títulos; o verde ficou só nos mapas e cenários; o dourado marca só a ação principal. Segue a
  regra "natureza domina cenários, tecnologia domina interface", mas diverge dos tokens aprovados
  da landing (rev 0.2), que são verde musgo e dourado.
- **O que o GDD diz:** nada sobre a paleta do jogo; a paleta aprovada é a da landing, rev 0.2.
- **O que o jogo faz hoje:** a paleta Holo em `apps/web/src/index.css` e `apps/web/DESIGN.md`.
  O visual anterior está guardado na branch `archive/visual-a-mesa`.
- **Pergunta:** a landing acompanha o jogo (marinho e ciano), ou o jogo e a landing ficam com
  paletas diferentes de propósito? Algum token da rev 0.2 precisa entrar no jogo?

### DEV-61 · Contra-ataque, Retaliação e impactos adicionais: contam como básico?

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** a 1.18 traz três golpes que não são o básico natural: o contra-ataque da Etemon
  (ETE-A), a Retaliação (GOM-B, IKK-A, ZUD-A) e os impactos adicionais (HAW-B, AQU-B, GAR-B, SIL-A).
  Toda regra que lê "básico" precisa saber se eles contam: reduções de dano recebido, contadores de
  impactos recebidos, contadores do atacante e a Reserva de Dano.
- **O que o GDD diz:** o impacto adicional é "elegível a reações por impacto", mas não é ação natural
  para o Sangramento nem soma no contador natural (HAW-B, AQU-B, GAR-B). O Draconic Bond III corta
  "inclusive extras e contra-ataques elegíveis" (DRU-A). A ETE-A não dispara "outros
  contra-ataques/passivas de básico". A H35 guarda o "HP realmente perdido por dano direto".
- **O que o jogo faz hoje (provisório):** o impacto adicional conta como básico recebido para os
  modificadores de dano (Henry, Entangling Threads, Iron Courage, camadas) e para os contadores de
  impactos recebidos (camadas, carga do Grudge, contagem da Etemon), mas não para os contadores do
  atacante (a cada N básicos). Contra-ataque e Retaliação são dano direto: das reduções de básico, só o
  Vínculo Dracônico os corta (COR-A, DRU-A); eles não alimentam a Reserva de Dano; e uma Retaliação
  pode responder a um contra-ataque (Lacunas, Contra-ataque, Retaliação e impactos adicionais, e
  Reserva de Dano).
- **Pergunta:** para cada regra que lê "básico", esses três golpes contam? Em especial: o HP perdido
  para um contra-ataque ou uma Retaliação, que são dano direto, entra na Reserva de Dano?

### DEV-62 · Retaliação: recarga e agressores simultâneos

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** a Retaliação devolve parte do "HP efetivamente perdido", com intervalo mínimo
  de 1,8 s. Não está dito o que acontece com o HP perdido durante a recarga, nem quem recebe quando
  dois agressores acertam no mesmo instante.
- **O que o GDD diz:** GOM-B, IKK-A, ZUD-A e Fórmulas §8.2 ("condições e ordem conforme GDD").
- **O que o jogo faz hoje (provisório):** o HP perdido na recarga é descartado, sem ficar guardado
  para depois. Com vários agressores no mesmo instante, a Retaliação vai ao primeiro impacto resolvido
  na ordem da PC02 (Lacunas, Recarga da Retaliação).
- **Pergunta:** o HP perdido na recarga se perde ou acumula? Entre agressores simultâneos, quem leva?

### DEV-63 · Swift Wings e a Provocação

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** a HAW-B manda o impacto adicional "contra primeiro inimigo vivo". A AQU-B diz
  que o primeiro impacto dela respeita "prioridade universal Taunt/Mark", e a PC11 faz a Guardian
  Barrage respeitar a Provocação; a HAW-B não diz.
- **O que o GDD diz:** HAW-B, AQU-B, PC04 e PC11.
- **O que o jogo faz hoje (provisório):** o impacto da Swift Wings respeita a Provocação e a marca da
  Mephistomon, como o primeiro da Aerial Arrows (Lacunas, Swift Wings e Provocação).
- **Pergunta:** o impacto da Swift Wings segue a Provocação e a marca?

### DEV-64 · Metade da Crystal Guard nos aliados

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** a Crystal Guard dá à Gogmamon DEF↑ de `min(80; 36 + 0,0745 × SKI + 10c)`% e
  diz que os "aliados vivos recebem metade", sem dizer se a metade sai antes ou depois do teto.
- **O que o GDD diz:** M2U01 e Fórmulas §8.1.
- **O que o jogo faz hoje (provisório):** a metade sai da intensidade já limitada:
  `min(40; 18 + 0,03725 × SKI + 5c)`, teto de 40 nos aliados (Lacunas, Gogmamon nos aliados).
- **Pergunta:** o teto dos aliados é 40, ou eles têm outro?

### DEV-65 · Impactos adicionais e os multiplicadores de dano

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** as Fórmulas dão o impacto adicional como uma fração do `ATK_snapshot` do básico
  natural (0,50 na Swift Wings, 0,25 nas outras), sem dizer se os multiplicadores de dano de um básico
  valem sobre ele.
- **O que o GDD diz:** Fórmulas §8.2, HAW-B, AQU-B, GAR-B e SIL-A.
- **O que o jogo faz hoje (provisório):** o impacto adicional passa pelos mesmos multiplicadores de
  um básico: bônus de dano do Tamer, passivas de dano do atacante e as reduções do alvo (Lacunas, ATK
  dos impactos adicionais).
- **Pergunta:** os multiplicadores de dano de básico valem sobre o impacto adicional?

### DEV-66 · Ordem dentro do lote de um instante

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** a PC02 põe cada reação "após impacto originador, ordenadas pelos eventos
  originadores". Um básico dispara reações no alvo (contra-ataque, Retaliação, camada, Lentidão da
  Frost Armor) e efeitos do próprio atacante (passiva, impactos adicionais, o Sangramento que ele
  sofre), e uma habilidade de vários golpes dispara reações no meio dela.
- **O que o GDD diz:** PC02, PAS20, C14, H22 (multihit sem janelas) e GOG-B, que manda a sobreposição
  de linhagens para a PC06.
- **O que o jogo faz hoje (provisório):** no básico, as reações do alvo saem antes da passiva do
  próprio atacante, dos impactos adicionais dele e do Sangramento. Numa habilidade, as reações
  esperam o último efeito do executor. Uma camada arma na hora e já protege um impacto seguinte do
  mesmo instante. Camada própria e a da Gogmamon da mesma linha no mesmo impacto: vale a mais forte, e
  as duas se gastam (Lacunas, Ordem dentro do lote).
- **Pergunta:** ratificar ou trocar cada ponto.

### DEV-67 · Ids ratificados sem texto no repositório

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** o índice da 1.18 cita LOC01 a LOC07, GL01 a GL07, PC01 a PC12 e CD01 a CD09 da
  1.17, e o §12 de Sistemas e Conteúdo cita HT01 a HT16 e PA01 a PA14 "aguardando implementação". O
  texto de PC01 a PC12 está no §4.3 de Digimon e Combate, mas o de LOC03 a LOC07, GL01 a GL07, CD01 a
  CD09, HT01 a HT16 e PA01 a PA14 só existe no resumo do PR #38, que não é fonte permanente: não vai
  para o `archive/` e não entra na busca.
- **O que o GDD diz:** só os rótulos, no índice e no §12 de Sistemas e Conteúdo.
- **O que o jogo faz hoje:** segue o texto das regras que esses ids ratificaram, sem citar os ids.
- **Pergunta:** os textos desses ids podem entrar nos documentos vigentes, no lugar em que cada um
  vale?

### DEV-68 · Digimundo como lugar e atividade, e o gênero do Altar

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** a Localização traduz Digital World por Digimundo e Altar por Altar/Altares.
  Sistemas e Conteúdo usa Digital World para o lugar (os mapas) e para a atividade (a equipe lutando
  sem parar), e escreve "na Altar", "da Altar" e "Altars".
- **O que o GDD diz:** Localização §1 (Digital World, Altar) e Sistemas e Conteúdo §11.
- **O que o jogo faz hoje:** a tela diz Digimundo nos dois sentidos e trata o Altar no masculino (o
  Altar, os Altares), por decisão do responsável; o código mantém `farm` e `hunt`.
- **Pergunta:** confirmar Digimundo nos dois sentidos, ou dar um termo à atividade? Confirmar o
  Altar masculino, com plural Altares?

### DEV-69 · O §12 da 1.9 saiu sem destino

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** na 1.9, o §12 trazia as frentes de trabalho pendentes (A a H), os conflitos de
  origem, o que ficou fora do MVP, as direções Mega e as pendências Alpha/Beta; o §13 trazia o
  inventário de ids e o §14 o histórico de revisões. Na 1.18, o §12 de Sistemas e Conteúdo tem dois
  parágrafos, o inventário não existe e o histórico do índice começa na 1.16.
- **O que o GDD diz:** Sistemas e Conteúdo §12 e o índice.
- **O que o jogo faz hoje:** nada; as pendências da 1.9 seguem no `archive/` e no DEV-35, no DEV-46 e
  no DEV-47.
- **Pergunta:** essas pendências foram resolvidas, mudaram de lugar ou saíram de propósito? Onde a
  revisão seguinte registra os ids decididos e os `DEV-NN` respondidos?

### DEV-70 · Cabeçalhos duplicados e o cadastro de classificação em dois lugares

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** as Fórmulas e a Localização têm duas linhas de cabeçalho "Revisão 1.18". As
  Fórmulas ainda dizem "Base: Fórmulas 1.14". O cadastro `DMI_Classificacao_Digimon.md` segue com
  cabeçalho da 1.9, e o Apêndice A de Digimon e Combate repete o cadastro.
- **O que o GDD diz:** o índice lista o cadastro como documento; Digimon e Combate traz o Apêndice A.
- **O que o jogo faz hoje:** lê a classificação do cadastro, que hoje confere com o Apêndice A.
- **Pergunta:** qual das duas cópias do cadastro é a vigente? A outra pode sair, e os cabeçalhos
  ficar com uma linha só?

### DEV-71 · Textos de tela sem termo do game design

- **Origem:** conformidade com a 1.18 (fase 15), 2026-12-21.
- **O que acontece:** a tela precisou de três textos que a Localização não traz ou traz de outro jeito.
- **O que o GDD diz:** Localização §1 e §4.
- **O que o jogo faz hoje (provisório):** "Direct DMG Res Down" para a resistência a dano direto
  reduzida, que nenhuma habilidade aplica ainda; "Habilidade Ativa" e "Habilidade Passiva" como
  rótulos da ficha (AC03, AC04); e os nomes de forma "Gabumon Black" e "Rapidmon", onde o catálogo
  escreve "Gabumon (Black)" e "Rapidmon (verde)".
- **Pergunta:** aprovar esses textos ou dar os termos?

### DEV-72 · HUNT5 nova: publicar a revisão e fechar o que ela deixa solto

- **Origem:** texto da HUNT5 passado ao responsável pelo desenvolvimento, 2026-12-21, já aplicado.
- **O que acontece:** o chefe deixou de ser sorteado: a barra enche em 10 min e o jogador o chama no
  clique. O repositório ainda descreve os 66%.
- **O que o GDD diz:** Sistemas e Conteúdo, HUNT5: "rolagem independente de 66%; sem aparecimento
  garantido/pity". Fórmulas, HUNT2/HUNT3: "HUNT5: 0,66 por 10 min"; HUNT8/HUNT11/HUNT13: `b = 0,66` na
  produtividade de tickets. A HUNT6 fala em "não acumular rolagens offline" e "fronteira exata da
  rolagem".
- **O que o jogo faz hoje (provisório):** o clique larga a batalha comum em curso, que não paga nada, e
  o chefe entra depois do intervalo de 2 s; com o chefe em campo, sair do mapa conta
  como desistência e a equipe fica travada (DEV-73); no Hub a barra cheia aparece pausada, sem o botão.
- **Atualização (2026-12-22):** o responsável decidiu a pergunta 3: a batalha em curso termina, paga
  o que rendeu, e o chefe é a batalha seguinte. As regras novas do chamado estão no DEV-75.
- **Perguntas:** (1) publicar a HUNT5 e corrigir os trechos acima; (2) com `b = 1`, o teto ideal de
  tickets por hora (`6 × b × p`) sobe de 0,59, 0,99 e 1,39 para 0,90, 1,50 e 2,10 nos Mapas 1 a 3, e
  DNA, ovos, bits e XP de chefe sobem na mesma proporção (até 52%): é o que se quer, ou as chances
  mudam junto? (3) o clique interrompe a batalha comum, como hoje, ou espera ela acabar?

### DEV-73 · A ordem de habilidades tem tela própria, e a equipe trava contra o chefe

- **Origem:** pedido do responsável pelo desenvolvimento, 2026-12-21; retorno dos testers e nova decisão
  dele, 2026-12-23.
- **O que acontece:** arrastar um Digimon muda a posição em campo, e os testers pediram um lugar próprio
  para a ordem de habilidades. Ela agora se arrasta numa fila na mesa, junto da mão.
- **O que o GDD diz:** C16: formação e ordem de habilidades são permutações independentes; a ordem de
  campo é o padrão se não houver outra configurada.
  O GDD trava a equipe só na Hunt (HUNT10), não no chefe do Digimundo.
- **O que o jogo faz hoje (provisório):** enquanto as duas ordens são iguais, a de habilidades acompanha
  a formação; depois de editada, fica como o jogador deixou, quem entra herda a vez de quem saiu e quem
  entra numa vaga dispara por último. Durante a batalha do chefe, equipe,
  posição e ordem de habilidades ficam travadas; com ele na fila, mudar a equipe desfaz o chamado
  (DEV-75) e mudar só a ordem de habilidades não. Trocar de Tamer, evoluir quem está em campo e sair do
  mapa continuam valendo como desistência.
- **Perguntas:** (1) ratificar a fila e a regra de quem entra; (2) ratificar a trava contra o chefe; (3) o
  Tamer trava junto, como na Hunt, ou trocá-lo segue sendo desistência?

### DEV-74 · O papel de cada forma: tanque, DPS, suporte

- **Origem:** pedido do responsável pelo desenvolvimento, no Livro do Conhecimento, 2026-12-22; separado
  do DEV-59.
- **O que acontece:** o livro existe para o jogador escolher quais Digimon fazer pela função de cada um,
  e não há função cadastrada por forma.
- **O que o GDD diz:** Digi-C10.2: tanque, DPS e suporte são funções, com composição livre. Só as duplas
  iniciais têm uma identidade escrita ("Bruiser + debuff DEF", "Cura e escudo").
- **O que o jogo faz hoje:** mostra o perfil de atributos, a habilidade e a passiva, sem etiqueta.
- **Pergunta:** quais são os papéis, e qual é o de cada uma das 64 formas?

### DEV-75 · O Digimundo não para mais: chefe na fila, derrota com contagem e aba escondida

- **Origem:** decisões do responsável pelo desenvolvimento, 2026-12-22, já aplicadas.
- **O que acontece:** o clique em "Enfrentar" cortava a batalha em curso; uma derrota parava o
  Digimundo até o jogador voltar à mão, e quem deixava o jogo aberto num canto perdia horas; e a aba
  escondida ou a janela minimizada virava offline em 2 min, com o jogo aberto.
- **O que o GDD diz:** B7 e B7.1: derrota ou desistência contra o chefe leva ao Hub, com cura gratuita
  e retomada manual. PROG17 (adiada): a derrota integral interrompe o offline, sem reinício
  automático. HUNT5 e HUNT6: nada sobre a batalha em curso nem sobre a aba escondida.
- **O que mudou, por decisão do responsável:**
  1. **Chefe na fila.** O clique não interrompe nada: a batalha comum termina, paga normalmente, e o
     chefe é a seguinte. A equipe entra com o HP que sobrou, depois das poções do intervalo.
  2. **Aviso sem poções.** Sem nenhuma poção no estoque, o clique pergunta antes: comprar poções ou
     enfrentar assim mesmo.
  3. **A derrota não leva ao Hub.** Em batalha comum ou contra o chefe, uma contagem de 10 s corre
     sobre o campo e o Digimundo recomeça sozinho no mesmo mapa, numa batalha comum nova, com a equipe
     revivida e todos os Digimon da conta curados, como no Hub. O que ela já tinha ganhado fica.
     Contra o chefe a barra volta do zero, e ele não volta sozinho.
  4. **Offline também recomeça.** A derrota não encerra mais a progressão offline; a espera gasta a
     cota de 6 h como o resto do tempo.
  5. **Aba escondida é online.** Com o jogo aberto em outra aba ou minimizado, o Digimundo rende
     inteiro e a barra do chefe enche. Offline é só jogo fechado, PC desligado ou suspenso, ou sem
     internet. A tolerância de 2 min e a ausência de 1 min da HUNT6 seguem iguais.
- **Escolhas do desenvolvimento, provisórias:** a espera inteira é de 14 s (a palavra "Derrota", os
  10 s e a caminhada de volta) e conta na barra do chefe depois de uma derrota comum; um chefe chamado
  que ainda não entrou volta a esperar o clique, com a barra cheia, se a equipe cai antes, sai do mapa
  ou troca de equipe ou de Tamer; sair no meio da luta contra ele continua sendo desistência, com a
  barra zerada; trocar a equipe durante a contagem recomeça na hora. Se a tela está atrasada em relação
  ao servidor, a batalha que o jogador ainda não viu começar dá lugar ao chefe chamado e não paga.
- **O que isso muda no equilíbrio:** a derrota deixou de custar tempo do jogador e passou a custar 14 s.
  Uma equipe fraca pode ficar num mapa acima dela e aproveitar as vitórias que conseguir, também nas
  6 h de offline. E a derrota cura de graça, o que tira valor das poções.
- **Perguntas:** (1) publicar B7, B7.1, HUNT5 e, quando o offline entrar, PROG17 com essas regras;
  (2) 14 s é o preço certo de uma derrota, ou ela deve custar mais (uma espera que cresce a cada
  derrota seguida, menos HP na volta)? (3) o offline deve ter um limite de derrotas seguidas?

### DEV-76 · Liberar um Digimon por 1.000 bits

- **Origem:** decisão do responsável pelo desenvolvimento, 2026-12-23, já aplicada.
- **O que acontece:** a coleção não tem limite e só cresce, e o jogador não tinha como se desfazer de um
  Digimon repetido ou fraco.
- **O que o GDD diz:** INV16: liberar fica fora do MVP, com uma compensação futura sem valor nem
  material aprovado. INV8: favorito protegido contra descarte acidental.
- **O que o jogo faz hoje (provisório):** a prévia da coleção tem o botão "Liberar", com confirmação. O
  Digimon sai para sempre e a conta recebe 1.000 bits, seja qual for o nível, o estágio, a grade ou o
  tamanho. Quem está na equipe não pode ser liberado.
- **Escolhas do desenvolvimento, provisórias:** o favorito e o único Digimon da conta também não saem; os
  chips e a experiência gastos nele não voltam; a espécie continua no Livro do Conhecimento; a equipe
  salva que o tinha fica bloqueada, como na J11.
- **O que isso muda no equilíbrio:** 1.000 bits é o preço de um ovo por DNA (ECO11). Chocar e liberar
  devolve os bits inteiros, e o ovo passa a custar só os 100 de DNA. Os ovos de chefe e de marco, que não
  custam bits, viram 1.000 bits cada, contra 10 a 100 de energia na reciclagem (INV4).
- **Perguntas:** (1) publicar a INV16 com a liberação; (2) o valor fica em 1.000 bits fixos, ou muda com
  grade, nível e estágio? (3) a compensação é em bits, ou em outro material (DNA da linha, energia)?
- **Sugestão do desenvolvimento:** pagar menos que o preço do ovo pelo Digimon recém-chocado, para
  chocar e liberar não virar fonte de bits.

## Encerrados

- **DEV-44 · Fichas ALN para o elenco inteiro:** respondido na 1.18 (64 fichas Alpha, ALN8, ELN fora do jogo), aplicado na fase 15.
- **DEV-49 · D74: 20/40 ou 25/50:** respondido na 1.18 (a D74 virou a ficha ALN M2C03, com a Fragmentação `min(50; 22 + 0,0452 × SKI)`), aplicado na fase 15.
- **DEV-42 · Desempate da H4 sem grade de origem:** respondido na 1.18 (PC10: grade ausente fica abaixo de qualquer grade), aplicado na fase 15.
- **DEV-08 · Interações dos efeitos novos:** respondido na 1.18 (PC01: buff e debuff do mesmo atributo se somam; Fórmulas §2: o Tamer entra primeiro), aplicado na fase 15.
- **DEV-07 · Eventos simultâneos e energia:** respondido na 1.18 (PC02: maior frequência efetiva e depois menor slot; sem alvo, sem dano nem energia), aplicado na fase 15.
- **DEV-51 · Cadastro da classificação por elemento e subespécie:** respondido na 1.9 (o cadastro das 64 formas em `docs/game-design/DMI_Classificacao_Digimon.md`, PR #34), aplicado na fase 14: 20 formas mudaram em relação ao provisório. A família do ovo segue no DEV-43 e os pontos da arte dos emblemas, no DEV-59.
- **DEV-37 · Entrada e recompensas das Hunts por ticket:** respondido na 0.54 (HUNT8–HUNT13), aplicado na fase 12; os níveis, o acesso e a sequência no Alpha seguem no DEV-46.
- **DEV-13 · DNA de inimigo que não é Rookie:** respondido na 0.54 (HUNT11: a Hunt não rende DNA nem ovo) e na 0.51 (PVE23, para o chefe de Farm), aplicado na fase 12.
- **DEV-34 · Nível dos inimigos: referência ou nível fixo:** respondido na 0.53 (PVE20: faixa por mapa, um nível por encontro), aplicado na fase 11 (PR #30).
- **DEV-33 · Quanto sobe a recompensa do chefe evoluído:** respondido na 0.53 (PVE23: as mesmas chances, sem aumento), aplicado na fase 11 (PR #30).
- **DEV-32 · Receita da Silphymon e ramificação do Gotsumon:** respondido na 0.53 (E7, J7, J8: Silphymon com os requisitos e o custo da Paildramon); o jogo já seguia (PR #30).
- **DEV-31 · Derrota contra chefe sem a B7.1:** respondido na 0.53 (B7.1), aplicado na fase 11 (PR #30).
- **DEV-30 · Chefe do Mapa 2:** respondido na 0.53 (PVE18: dois Dracomon no nível 15), aplicado na fase 11 (PR #30).
- **DEV-29 · O GDD e as fórmulas viraram registro, e ler a regra vigente custa caro:** respondido na 0.52 (PR #26), que separou a regra vigente do histórico; ficou acima da meta de ~60 KB (GDD com 111 KB, fórmulas com 31 KB).
- **DEV-26 · Ovo de boss com a bolsa cheia:** respondido na 0.53 (HUNT2, INV17: fila de resgate), aplicado na fase 11 (PR #30).
- **DEV-25 · Alcance do reset do relógio do chefe:** respondido na 0.53 (HUNT6: a ausência zera todos os relógios); o jogo já seguia (PR #30).
- **DEV-23 · Mapas 2 e 3 e o DNA das linhas iniciais:** respondido na 0.51 e na 0.53 (PVE18, PVE20 a PVE23), aplicado na fase 11 (PR #30); a fonte de DNA das demais linhas iniciais segue no DEV-39 (PR #29).
- **DEV-21 · Oito Tamers no alfa e as trilhas:** respondido na 0.53 (PROG10, PROG6: os oito Tamers e as trilhas inteiras no MVP); o jogo já seguia (PR #30).
- **DEV-20 · Poções em sequência, decisão do responsável:** respondido na 0.53 (ECO9, ECO10, Digi-C11: poções instantâneas e intervalo de 2 s), aplicado na fase 11 (PR #30).
- **DEV-17 · Farm offline: os detalhes que faltam:** perdeu o objeto com o farm offline adiado na 0.53 (PROG11 a PROG20); o offline do alfa segue no DEV-40 (PR #30).
- **DEV-16 · Recompensa por inimigo:** respondido na 0.53 (ECO33, XP10, XP9), aplicado na fase 11 (PR #30); o ponto de arredondamento da XP-B fica no DEV-41.
- **DEV-14 · Pontos de partida da progressão:** respondido na 0.53 (XP4, XP5, BAL1, BAL2), aplicado na fase 11 (PR #30).
- **DEV-12 · Famílias de energia:** respondido na 0.53 (AQ-O2, ECO12: energia genérica, famílias fora do MVP); o jogo já usava uma energia só (PR #30).
- **DEV-03 · Bosses intermitentes: o que falta para implementar:** respondido na 0.53 (PVE18, B7.1, HUNT5) e aplicado na fase 11 (PR #30); a entrada e as recompensas das Hunts seguem no DEV-37 e o desbloqueio por chefe no DEV-38 (PR #29).
- **DEV-24 · Ultimate das cinco linhas novas:** respondido no complemento da 0.47 (12.55, D63 a D67), aplicado na fase 10 (PR #27). A revisão 0.53 mantém as cinco fichas aprovadas (PR #28).
- **DEV-09 · Espécies fora do elenco aprovado:** respondido na 0.51 (elenco de 64 formas, sem as cinco provisórias, e o Hawkmon na D69), aplicado na fase 10 (PR #27). Os inimigos da Hunt seguem provisórios, nas Lacunas da SPEC.
- **DEV-04 · Jogress: aquisição, herança e custo:** respondido na 0.46 (J1 a J12), aplicado na fase 9.
- **DEV-15 · Chip genérico ou por elemento:** respondido pela ECO20 ("chips genéricos"), já aplicado na fase 8.
- **DEV-11 · Várias equipes salvas e o deploy de uma delas:** respondido na 0.45 (INV9, INV14), aplicado na fase 8 com as equipes salvas.
