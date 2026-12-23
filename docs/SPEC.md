# Especificação

O que o jogo faz. A organização do código está em `docs/ARCHITECTURE.md`, o vocabulário em
`docs/GLOSSARY.md`, o porquê das escolhas em `docs/DECISIONS.md`, e as regras e os números do game
design em `docs/game-design/`.

## Objetivo

Digital Masters Idle (DMI) é um jogo idle de navegador no mundo de Digimon, feito por fãs. O jogador
escolhe um grupo inicial de Digimon e um Tamer, monta uma equipe de até três Digimon e deixa a equipe
lutando sozinha no Digimundo, online ou offline. As vitórias rendem bits e DNA da linha do Digimon
derrotado. DNA e bits viram ovos, o DNA também vira energia para aprimorá-los, e os ovos chocam Digimon
de tamanhos variados, que sobem de nível, evoluem e se fundem. O objetivo de longo prazo é a coleção: Digimon maiores, estágios mais altos
e mapas mais difíceis.

Inspirações: Digimon Masters Online (ovos, aprimoramento, Tamers, mapas por nível), Digimon World e
Digimon Story: Cyber Sleuth / Hacker's Memory.

Acessibilidade é requisito, não acabamento: PC e celular, no navegador, e pouca memória. O jogo
tem de rodar num PC fraco e num celular com pouca RAM.

Time: desenvolvimento (com Claude) e game design. O game design é dono das regras e dos números; o
desenvolvimento propõe valores provisórios onde faltar.

Projeto de fã: os créditos nomeiam os detentores dos direitos de Digimon, e o jogo se apresenta como
projeto de fã. Segundo o responsável, o time tem permissão para usar todos os arquivos de `assets/`.

| Etapa             | O que é                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------ |
| Alfa 1 (este MVP) | O ciclo central: Digimundo, DNA, ovos, incubação, equipe, evolução, fusão e chefes. Testers convidados |
| Alfa 2            | O social: ranking, mercado, chat e guilda, com os mesmos testers                                       |
| Beta              | Fechado, com inscrição, fila de espera e limite de vagas                                               |
| Lançamento        | O único momento com vendas                                                                             |

## Precedência

As regras vêm dos documentos de `docs/game-design/` (o GDD e as fórmulas). Quando eles e este
documento discordam, vale a revisão mais recente do game design, e este documento é corrigido. O que
o game design não define segue as decisões do responsável registradas aqui. O que ninguém definiu é
**provisório** e está nas Lacunas. Furo, ambiguidade ou valor que falta vira item em
`docs/GAME-DESIGN-FEEDBACK.md`, que o game design responde numa revisão.

**Adiantado à 1.18:** a HUNT5 nova (o chefe garantido e chamado no clique), que o responsável recebeu
do game design em 2026-12-21. Os documentos de `docs/game-design/` ainda trazem os 66% até a revisão
que a publica (DEV-72).

**Revisão seguida:** 1.18, conferida na fase 15 (2026-12-21), passando pela 1.10 à 1.17. Desde a
1.18 o GDD se divide em cinco documentos, com a numeração de seções e os ids de antes:

- `Digimon_Game_Design_Consolidado.md`: só o índice e o histórico recente.
- `Digimon_Combate.md`: fichas, combate, efeitos, habilidades e passivas (§§3 a 7, as regras
  complementares PC01 a PC12 no §4.3 e o Apêndice A).
- `DMI_Sistemas_Conteudo.md`: aquisição, progressão, economia, inventário e PvE (§§2 e 8 a 12, AQ-O
  e BAL).
- `Digimon_Formulas_Universais_Transicao.md`: as fórmulas e os coeficientes ALN8 (§8.1).
- `DMI_Localizacao.md`: o glossário e o catálogo EN e PT-BR das 128 habilidades, que vence o
  `docs/GLOSSARY.md` nos nomes de tela.

O cadastro da classificação das 64 formas segue em `DMI_Classificacao_Digimon.md`, com cabeçalho
da 1.9 e cópia no Apêndice A (DEV-70).

**Numeração do game design** (desde a 1.3): 0.x é o MVP do game design, congelado na 0.54, e 1.x é o
Alpha/Beta. O Alfa 1 deste projeto segue o **Alpha** do GDD, a série 1.x, por decisão do responsável
(2026-12-14). Desde a 1.18 as 64 formas têm ficha Alpha, e a ELN não existe mais no jogo.

**Nomes na tela** (Localização 1.18): o farm é o **Digimundo**, a Hunt é o **Altar**, a skill é a
**Habilidade** e o nível aparece como Lv. Digimundo vale para o lugar e para a atividade, e o
Altar é masculino, por decisão do responsável (DEV-68). Este documento usa os nomes de tela; código,
banco e rotas mantêm `farm`, `hunt` e `skill`.

**Decisões do responsável** (2026-12-03, 2026-12-05, 2026-12-08 e 2026-12-09), à espera da
ratificação do game design:

- **O alfa abre as escolhas.** O alfa existe para testar, então o testador começa com o máximo
  desbloqueado: os oito Tamers ficam disponíveis desde a criação da conta (uma das opções da PROG10).
  No lançamento, a conta recebe só o Tamer escolhido na criação.
- **Quem cai revive na batalha seguinte** (2026-12-05). Digimon que cai numa batalha que a equipe
  vence ou empata volta com o HP cheio antes das poções. Um item de reviver pode substituir isso mais
  tarde. Diverge da B5 ("quem caiu fica fora"), que a 0.53 reafirma (DEV-28).
- **Linhas iniciais fora do Digimundo** (2026-12-08). Os Mapas 2 e 3 da 0.51 não trazem as linhas
  dos grupos iniciais, e o alfa não cria mapa extra para elas: vêm do grupo inicial e do ovo do
  parceiro na trilha do Tamer (DEV-39).
- **Progressão offline no alfa** (2026-12-09). A 0.53 adia a progressão offline para depois do MVP
  (PROG11 a PROG20). O alfa mantém o da fase 8, com metade das recompensas e 6 h por dia, as
  referências que a própria 0.53 dá para o alfa na PROG13 e na PROG14 (DEV-40).
- **Acesso aos mapas só pelo nível de conta** (2026-12-09). A PVE20 pede nível de conta 1, 10 e 20 e
  não diz se a vitória sobre o chefe anterior continua exigida; o jogo não exige (DEV-38).
- **O Digimundo não para sozinho** (2026-12-22). A derrota, comum ou para o chefe, recomeça o farm no
  mesmo mapa depois de uma contagem de 10 s, também offline; o chefe chamado espera a batalha em curso
  acabar; e a aba escondida conta como online. Diverge da B7, da B7.1 e da PROG17 (DEV-75).

## Checklist

Cada linha só é marcada quando o teste que a prova existe e passa. O que depende de olhar a tela é
marcado depois de conferido no navegador, e a prova diz isso.

|     | Capacidade                                                                                                                                                                                                               | Fase | Prova                                                                                                                               |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------- |
| [x] | Monorepo com lint, type-check e testes num comando só, e CI no GitHub                                                                                                                                                    | 0    | `pnpm check`, `health.test.ts`, `config.test.ts`, `App.test.tsx`; CI verde no PR #1; `docker compose up` conferido                  |
| [x] | Atributos naturais pelo orçamento do game design, mitigação por níveis e afinidade                                                                                                                                       | 1    | `stats.test.ts`, `damage.test.ts`                                                                                                   |
| [x] | Batalha determinística até 3 contra 3, com básicos, barra de energia, sequência de habilidades e registro                                                                                                                | 1    | `battle.test.ts`                                                                                                                    |
| [x] | As sete categorias de efeito de habilidade, com escalonamento e empilhamento do game design                                                                                                                              | 1    | `effects.test.ts`, `passives.test.ts`                                                                                               |
| [x] | Conversão em ovo com grade sorteada (Data até a fase 7, DNA na 8)                                                                                                                                                        | 2    | `conversion.test.ts`                                                                                                                |
| [x] | Aprimoramento de ovo com sucesso, falha, destruição e proteção                                                                                                                                                           | 2    | `upgrade.test.ts`                                                                                                                   |
| [x] | Incubadora, com tamanho sorteado na faixa da grade                                                                                                                                                                       | 2    | `eggs.test.ts`                                                                                                                      |
| [x] | Evolução e fusão                                                                                                                                                                                                         | 2    | `evolution.test.ts`                                                                                                                 |
| [x] | Digimundo com acerto pelo tempo, limite offline, HP persistente, poções e recomeço depois da derrota                                                                                                                     | 3    | `farm.test.ts`                                                                                                                      |
| [x] | Experiência e nível dos Digimon da equipe e do Tamer ativo; passiva do Tamer ativo                                                                                                                                       | 3    | `farm.test.ts`, `boss.test.ts`, `progression.test.ts`, `passives.test.ts`                                                           |
| [x] | Batalha de chefe com habilidades e abertura do mapa seguinte                                                                                                                                                             | 3    | `boss.test.ts`, `progression.test.ts`                                                                                               |
| [x] | Mapa de recursos com chance de chip e de proteção                                                                                                                                                                        | 3    | `farm.test.ts`                                                                                                                      |
| [x] | Conteúdo da Ilha File validado contra o esquema                                                                                                                                                                          | 3    | `world.test.ts`                                                                                                                     |
| [x] | Entrar com Discord, lista de convidados, criar conta com grupo inicial e Tamer                                                                                                                                           | 4    | `account.test.ts` (Discord falso)                                                                                                   |
| [x] | Equipe, coleção, ovos, evolução, fusão, farm e chefe pela API, com acerto a cada requisição                                                                                                                              | 4    | `farm.test.ts`, `collection.test.ts`, `boss.test.ts` (servidor)                                                                     |
| [x] | Preparo dos assets: 2 direções, tamanho de tela, WebP e manifesto                                                                                                                                                        | 5    | `frames.test.ts`, `sheet.test.ts`, `sprites.test.ts`                                                                                |
| [x] | Telas no celular: Hub, mapas, equipe, coleção, ovos, Tamers e créditos                                                                                                                                                   | 6    | `App.test.tsx`; conferidas no navegador em 1440×900 e 390×844, sem estouro lateral                                                  |
| [x] | Encenação em PixiJS com carga sob demanda, poucos quadros por segundo e pausa com a aba escondida                                                                                                                        | 6    | `staging.test.ts`, `sprites.test.ts`; 30 quadros por segundo, conferida no navegador                                                |
| [x] | Memória por Digimon na tela dentro do limite, medida no navegador                                                                                                                                                        | 6    | Medida no navegador: uns 0,7 MB por Digimon no Digimundo, 2,3 MB no chefe (Arte e leveza)                                           |
| [x] | Resumo "enquanto você esteve fora" ao voltar                                                                                                                                                                             | 6    | `scene.test.ts`, `App.test.tsx`                                                                                                     |
| [x] | Ritmo do combate da 0.40: básicos retomam o progresso, simultâneos de lados opostos, janela reservada na interrupção e impasse no lugar da derrota por tempo                                                             | 7    | `battle.test.ts`, `farm.test.ts` (jogo)                                                                                             |
| [x] | ELN nos efeitos limitados (fora do motor desde a fase 15, ALN8)                                                                                                                                                          | 7    | `battle.test.ts`, `effects.test.ts` (jogo); `eln.test.ts` saiu na fase 15                                                           |
| [x] | Habilidades com vários efeitos a partir de Champion e os seletores das fichas aprovadas                                                                                                                                  | 7    | `skills.test.ts` (jogo)                                                                                                             |
| [x] | Passivas dos oito Tamers da 0.40                                                                                                                                                                                         | 7    | `passives.test.ts` (jogo)                                                                                                           |
| [x] | Ordem de habilidades independente da formação, arrastada na mesa                                                                                                                                                         | 7    | `battle.test.ts` e `team.test.ts` (jogo), `farm.test.ts` (servidor), `App.test.tsx` (web)                                           |
| [x] | Fichas aprovadas de 8 Rookie, 8 Champion e 7 Ultimate, quatro duplas iniciais e Jogress com F = 1,5                                                                                                                      | 7    | `world.test.ts`, `stats.test.ts`, `sprites.test.ts`                                                                                 |
| [x] | Bosses intermitentes no Digimundo, no lugar do chefe de mapa                                                                                                                                                             | 7    | `boss.test.ts` (jogo e servidor), `world.test.ts`, `scene.test.ts`                                                                  |
| [x] | Economia da 0.45: DNA, ovo por DNA e bits, energia, aprimoramento por energia, cinco poções e kit inicial                                                                                                                | 8    | `conversion.test.ts`, `upgrade.test.ts`, `collection.test.ts`, `farm.test.ts` (servidor), `App.test.tsx`                            |
| [x] | Poções em sequência rápida entre as batalhas, até o Digimon passar do limiar (decisão do responsável)                                                                                                                    | 8    | `farm.test.ts` (jogo), `App.test.tsx`                                                                                               |
| [x] | Ovos: 100 na mochila, reciclagem em energia, favoritos, incubação por grade e eclosão automática                                                                                                                         | 8    | `eggs.test.ts`, `collection.test.ts` (servidor), `App.test.tsx`                                                                     |
| [x] | Liberar um Digimon por 1.000 bits, menos quem está na equipe, os favoritos e o último, com a equipe em destaque na coleção                                                                                               | 15   | `team.test.ts` (jogo), `collection.test.ts` (servidor), `App.test.tsx`                                                              |
| [x] | Progressão: experiência para conta e Tamer por integrante, nível de conta, iniciais no nível 5 e trilhas de marcos                                                                                                       | 8    | `farm.test.ts` (jogo), `progression.test.ts`, `account.test.ts`, `collection.test.ts`, `App.test.tsx`                               |
| [x] | Oito Tamers desde a criação da conta (perfil de teste do alfa)                                                                                                                                                           | 8    | `account.test.ts`, `boss.test.ts` (servidor)                                                                                        |
| [x] | Progressão offline a 50% com cota diária de 6 h, e bosses só online                                                                                                                                                      | 8    | `farm.test.ts` (jogo e servidor), `boss.test.ts` (jogo)                                                                             |
| [x] | Altar com dois chefes no mapa de recursos                                                                                                                                                                                | 8    | `boss.test.ts` (jogo), `world.test.ts`                                                                                              |
| [x] | Equipe com formas distintas, conflito depois da evolução e presets                                                                                                                                                       | 8    | `team.test.ts`, `collection.test.ts` (servidor), `App.test.tsx`                                                                     |
| [x] | Recompensas por inimigo calibradas nas metas da 0.45 (provisório)                                                                                                                                                        | 8    | `farm.test.ts` (jogo); medição no motor (DEV-16, DEV-22)                                                                            |
| [x] | HP derivado da Vitalidade (VIT1), com o HP salvo migrado pela fração                                                                                                                                                     | 9    | `stats.test.ts`, `progression.test.ts`; migration `0009_vit_hp`                                                                     |
| [x] | Economia da 0.47: DNA, chips e proteções por abate (ECO34 a ECO36) e poções com o dobro de cura (ECO37)                                                                                                                  | 9    | `farm.test.ts`                                                                                                                      |
| [x] | Experiência para quem começou a batalha vivo (BAL2) e sustentação de Esperança e Luz (D62)                                                                                                                               | 9    | `farm.test.ts` (jogo), `world.test.ts` (conteúdo)                                                                                   |
| [x] | Chefes do Digimundo: barra de 10 min que chama o chefe no clique, DNA, ovo, bits e XP próprios (HUNT1 a HUNT6)                                                                                                           | 9    | `boss.test.ts` (motor e servidor)                                                                                                   |
| [x] | Mapa 1 da 0.46: Tentomon, Palmon e Betamon em encontros de 1 a 3, e o chefe Goblimon + Impmon                                                                                                                            | 9    | `farm.test.ts`, `effects.test.ts` (jogo), `world.test.ts`, `boss.test.ts` (servidor)                                                |
| [x] | Cinco Champions da 0.47, com supressão de energia e anticura (D57 a D61, H15 a H17)                                                                                                                                      | 9    | `effects.test.ts`, `world.test.ts`                                                                                                  |
| [x] | Jogress da 0.46: 180 chips, média de XP, tamanho e grade pelo tamanho (J1 a J12)                                                                                                                                         | 9    | `evolution.test.ts`, `collection.test.ts` (servidor); prévia conferida no navegador                                                 |
| [x] | Tamanho com duas casas (BAL3), confirmação de aprimoramento sem proteção (BAL4) e Digimundo e Altar (TERM1)                                                                                                              | 9    | `eggs.test.ts` (BAL3); BAL4 e TERM1 conferidos no navegador                                                                         |
| [x] | Regras de combate H18 a H27: penetração, bônus contra escudo, Provocar, contador por habilidade, multihit, Fragmentação, dano por HP faltante e Vínculo Dracônico                                                        | 10   | `mechanics.test.ts`, `world.test.ts`, `skill.test.ts`, `staging.test.ts`                                                            |
| [x] | Regras de combate H28 a H36: alvo aleatório, contador por alvo, resistência a dano direto, Sangramento, Purificação, Reserva de Dano, imunidade seletiva e seletores novos                                               | 10   | `mechanics.test.ts`, `world.test.ts`, `skill.test.ts`, `staging.test.ts`                                                            |
| [x] | Ultimate do Mapa 1: MegaKabuterimon, Lillymon, MegaSeadramon, Mephistomon e Etemon (D63 a D67)                                                                                                                           | 10   | `mechanics.test.ts`, `world.test.ts`, `skill.test.ts`                                                                               |
| [x] | Mapa 2 da 0.48: Gotsumon, Hawkmon, Monodramon e Dracomon, os seus Champions e Ultimates, Silphymon e o chefe de dois Dracomon (D68 a D82, PVE18)                                                                         | 10   | `mechanics.test.ts`, `world.test.ts`, `App.test.tsx`; mapas e fichas conferidos no navegador em 1440×900 e 390×844                  |
| [x] | Mapa 3 da 0.51: Gomamon, Gaomon e Gabumon Black, os seus Champions e Ultimates e o chefe glacial Icemon + Garurumon (D83 a D93.1, PVE21, PVE22)                                                                          | 10   | `mechanics.test.ts`, `world.test.ts`, `App.test.tsx`; Geleira e chefe conferidos no navegador em 1440×900 e 390×844                 |
| [x] | Bosses da 0.48: Altar a 100%, energia 60 e derrota de volta ao mapa (B5 a B7); duas Dracomon na mesma equipe (H24)                                                                                                       | 10   | `boss.test.ts` (jogo e servidor), `world.test.ts`, `team.test.ts`, `collection.test.ts` (servidor), `scene.test.ts`, `App.test.tsx` |
| [x] | Elenco de 64 formas, sem Veedramon, AeroVeedramon, JewelBeemon, BlackGatomon e LadyDevimon                                                                                                                               | 10   | `world.test.ts`, `migrations.test.ts`, `frames.test.ts`; migration `0015_maps_species_051_data`                                     |
| [x] | Recompensas da 0.53: XP-B com duas casas, bits da ECO33, conta e Tamer com x (XP9), chefe evoluído a 5% (PVE23)                                                                                                          | 11   | `farm.test.ts`, `progression.test.ts`, `boss.test.ts` (jogo); migration `0016_experience_hundredths`                                |
| [x] | Encontros da PVE20: um nível por encontro, Mapas 2 e 3 com 2 ou 3 inimigos e acesso por nível de conta                                                                                                                   | 11   | `farm.test.ts`, `progression.test.ts` (jogo), `world.test.ts`, `admin.test.ts`, `App.test.tsx`                                      |
| [x] | Poções da ECO10: instantâneas, a maior primeiro, cada aliado até o limiar, padrão de 100% e intervalo de 2 s                                                                                                             | 11   | `farm.test.ts` (jogo e servidor), `account.test.ts`, `App.test.tsx`; migration `0017_potions_eco10`                                 |
| [x] | Derrota e desistência contra chefe do Digimundo zeram o relógio dele (B7.1, DEV-75); relógio só nos mapas do Digimundo                                                                                                   | 11   | `boss.test.ts` (jogo e servidor), `farm.test.ts`                                                                                    |
| [x] | Fila de ovos de chefe com resgate pela tela do relógio (HUNT2, INV17)                                                                                                                                                    | 11   | `collection.test.ts` (servidor), `App.test.tsx`; migration `0018_boss_eggs`                                                         |
| [x] | Dez presets, sem a poção, bloqueados inteiros quando ficam inválidos (INV9, INV14, J11)                                                                                                                                  | 11   | `collection.test.ts` (servidor), `App.test.tsx`                                                                                     |
| [x] | HP do level up pela % (VIT1) e teto decimal na Jogress e na cura (BAL3, J4, J5, ECO37)                                                                                                                                   | 11   | `farm.test.ts`, `evolution.test.ts` (jogo), `collection.test.ts` (servidor)                                                         |
| [x] | Combate da 0.53: energia do instante (D13), cura e escudo antes do dano (C14), stun no slot (C15), desempate (H4), sem latente (H10), Bleed vivo (H33) e Matt (T24)                                                      | 11   | `mechanics.test.ts`, `battle.test.ts`, `skills.test.ts` (jogo), `world.test.ts` (conteúdo)                                          |
| [x] | Afinidades e nomes de habilidade da 0.53 (PVE22, D30–D32)                                                                                                                                                                | 11   | `world.test.ts` (conteúdo)                                                                                                          |
| [x] | Progressão Alpha da 1.1: Digimon até o nível 100, reserva de XP, XP-Alpha e Ultimate no 45 (XP3, XP5, XP10, E11)                                                                                                         | 12   | `progression.test.ts`, `farm.test.ts`, `evolution.test.ts`, `world.test.ts`, `App.test.tsx`; migration `0022_alpha_xp_reserve`      |
| [x] | Altares por ticket da 0.54: seis duplas fixas a 120%, abertas pelo nível de conta 15 e 60, no lugar da caverna (HUNT7, HUNT9)                                                                                            | 12   | `world.test.ts`, `hunt.test.ts` (jogo e servidor); migration `0023_hunt_tickets`                                                    |
| [x] | Ticket por vitória de chefe do Digimundo, a 15, 25 e 35% por mapa, gasto só na vitória do Altar (HUNT8)                                                                                                                  | 12   | `boss.test.ts` (jogo), `hunt.test.ts` (jogo e servidor)                                                                             |
| [x] | Sequência do Altar: entrada com reviver e poções, vitórias seguidas, chips e proteção por vitória, fim e volta ao Hub (HUNT10, HUNT11)                                                                                   | 12   | `hunt.test.ts` (jogo e servidor)                                                                                                    |
| [x] | Tela dos Altares, com a confirmação, a batalha e o relatório (HUNT12)                                                                                                                                                    | 12   | `App.test.tsx`, `scene.test.ts`; conferida no navegador                                                                             |
| [x] | Passivas dos oito Rookie iniciais da 1.3, em aliados e inimigos, no Digimundo e contra chefe (PAS3, PAS16 a PAS20, GDD 5.1.2)                                                                                            | 12   | `traits.test.ts` (jogo), `world.test.ts` (conteúdo)                                                                                 |
| [x] | Terrier Tornado TT-A: Stun fixo e cura contínua de três ticks (H14-A)                                                                                                                                                    | 12   | `aln.test.ts`, `effects.test.ts` (jogo), `world.test.ts` (conteúdo)                                                                 |
| [x] | Blue Blaster, Sticky Net e Digital Hazard pela ALN, com GC01 a GC03 (aprovados na 1.4)                                                                                                                                   | 12   | `aln.test.ts`, `effects.test.ts`, `battle.test.ts` (jogo), `world.test.ts` (conteúdo)                                               |
| [x] | Hub andável: o Tamer anda pela cidade com o teclado ou o clique e fala com a Loja, os Ovos, os Altares e os Mapas                                                                                                        | —    | `walk.test.ts`, `App.test.tsx`; conferido no navegador em 1440×900 e 390×844                                                        |
| [ ] | Passiva na ficha do Digimon; cura contínua e DEF↓ da passiva na encenação                                                                                                                                                | 12   | `skill.test.ts`, `staging.test.ts`; ficha conferida no navegador, falta a encenação                                                 |
| [x] | Champion iniciais da 1.4: habilidades e passivas CH01 a CH08, em aliados e inimigos (GDD 5.3.1)                                                                                                                          | 13   | `traits.test.ts` (jogo), `world.test.ts` (conteúdo), `skill.test.ts`                                                                |
| [x] | T.K. amplia também a cura das passivas em combate (TK1)                                                                                                                                                                  | 13   | `traits.test.ts` (jogo)                                                                                                             |
| [x] | Auras de passiva da mesma linha não somam: vale a mais forte elegível (PAS21)                                                                                                                                            | 13   | `traits.test.ts` (jogo)                                                                                                             |
| [x] | Elemento e subespécie das 64 formas, com os emblemas (CLASS01 a CLASS07; cadastro da 1.9)                                                                                                                                | 13   | `classification.test.ts` (conteúdo), com o cadastro do game design                                                                  |
| [x] | Tamer ativo em campo em toda batalha (Digimundo, chefe e Altar): atrás da equipe, chama o Digimon pelo nome e comemora a vitória; só encenação                                                                           | —    | `field.test.ts`, `walk.test.ts`, `staging.test.ts`; conferido no navegador em 1440×900 e 390×844                                    |
| [x] | O Digimundo recomeça sozinho depois de uma derrota, com a contagem no palco; chefe na fila, aviso sem poções e aba escondida online (DEV-75)                                                                             | —    | `farm.test.ts`, `boss.test.ts`, `show.test.ts`, `App.test.tsx`; conferido no navegador em 1440×900 e 390×844                        |
| [x] | Retrato da conta: escolhido entre os Tamers e os Digimon que ela tem, guardado e validado no servidor                                                                                                                    | —    | `portrait.test.ts` (servidor), `App.test.tsx`; migration `0025_portrait`                                                            |
| [x] | Ultimate iniciais da 1.6: habilidades e passivas UT01 a UT07, com a cura contínua da Rapidmon no lugar do dano                                                                                                           | 14   | `map1.test.ts` (jogo), `world.test.ts` (conteúdo), `skill.test.ts`                                                                  |
| [x] | Mapa 1 da 1.7 à 1.9: habilidades e passivas M1R01 a M1R05, M1C01 a M1C05 e M1U01 a M1U05, com as curvas ALN                                                                                                              | 14   | `map1.test.ts` (jogo), `world.test.ts` (conteúdo), `skill.test.ts`                                                                  |
| [x] | DoT linear da ALN, que lê o SKI a cada tick, e o Envenenamento como categoria (H15, M1R02-R, M1C02-R)                                                                                                                    | 14   | `map1.test.ts` (jogo), `world.test.ts` (conteúdo)                                                                                   |
| [x] | Condições de passiva leem status de qualquer origem (PAS14) e o Digital Hazard vira DEF↓ e ATK↑ (PAS22)                                                                                                                  | 14   | `map1.test.ts`, `aln.test.ts`, `skills.test.ts` (jogo)                                                                              |
| [x] | A cura desviada pela Lillymon leva o T.K. da equipe dela (TK1 na D64)                                                                                                                                                    | 14   | `map1.test.ts` (jogo)                                                                                                               |
| [x] | Fichas Alpha das 64 formas pela ALN8, sem ELN; Gogmamon 165/50/65/170; Purificação sem afetado cai no escudo da ficha (GB-U-A)                                                                                           | 15   | `aln.test.ts`, `mechanics.test.ts`, `effects.test.ts` (jogo), `world.test.ts` (conteúdo)                                            |
| [x] | PC01, PC04, PC05, PC09 e PC10: buff e debuff somados, Provocação simultânea pela H4, HoT independente, Reserva de Dano preservada e grade ausente abaixo de qualquer grade                                               | 15   | `mechanics.test.ts`, `aln.test.ts` (jogo)                                                                                           |
| [x] | Passivas dos Mapas 2 e 3: camadas, impactos adicionais, ATK em sequência, Retaliação, bônus contra Sangramento, auras Black (PC08) e Lentidão reativa; reações logo depois do impacto (PC02) e a Guardian Barrage (PC11) | 15   | `map23.test.ts` (jogo), `world.test.ts` (conteúdo), `skill.test.ts`                                                                 |
| [x] | Localização PT-BR da 1.18: nomes das 128 habilidades, Digimundo, Altar, Habilidade, Envenenamento, Lv., Digievolução e Reserva de Dano                                                                                   | 15   | `world.test.ts` (conteúdo), `skill.test.ts`, `App.test.tsx`                                                                         |
| [x] | Conta do convidado no painel do responsável: tudo que ela tem, só para olhar, e o Histórico do que fez, gravado em lote                                                                                                  | —    | `players.test.ts` (servidor), `App.test.tsx`; migration `0028_account_activity`; conferido no navegador em 1440×900 e 390           |
| [ ] | Encenação das passivas dos Mapas 2 e 3: camada, impacto adicional, Retaliação, ATK em sequência e aura                                                                                                                   | 15   | `staging.test.ts`; falta conferir no navegador em 1440×900 e 390×844                                                                |
| [ ] | No ar para os testers do Alfa 1                                                                                                                                                                                          | 16   |                                                                                                                                     |

## Conta e acesso

- Entrar com Discord no Alfa. Google vem no beta e se liga à mesma conta.
- No Alfa, só entra pelo Discord quem está na lista de convidados, pelo `@` ou pelo ID do Discord. A
  lista vale a cada entrada: quem sai dela perde a sessão e não entra mais, e a conta fica guardada
  para um convite novo. Um convite pelo `@` se prende ao ID na primeira entrada, então trocar de `@`
  não tira o jogador e quem pegar o `@` antigo não entra. O responsável gere a lista no painel de
  admin (aba Convidados, aberta no site só às contas de `OWNER_DISCORD_IDS`, que entram sempre) ou
  com `pnpm allowlist`. No beta, inscrição com fila de espera e vagas que o responsável libera.
- Na lista, o convidado que já joga abre a conta dele: resumo, Digimon, ovos, itens e DNA, e o
  **Histórico** do que fez. É só para olhar: nada ali muda a conta nem conta como visita do jogador.
  Do convite, o responsável muda só a nota, dentro da conta de quem já joga.
  A conta aparece como estava na última requisição dele, e a lista, a conta e o Histórico abertos se
  atualizam sozinhos a cada 5 s; com a aba escondida, param. "Online" vale até 2 min da última
  requisição, a mesma folga do farm.
- O Histórico guarda por 30 dias as ações do jogador, as quedas da equipe, os chefes, os Altares e as
  vitórias, estas somadas em uma linha por mapa a cada hora, com os inimigos por espécie. O fim de cada
  Altar fica guardado para sempre, porque o resumo soma quantos a conta já fez. O Histórico não pode
  pesar na partida: nenhuma requisição do jogador espera a gravação, e uma falha nela não o atinge.
- Entrar digitando um nome (`DEV_LOGIN`) e os atalhos do painel de admin (`ADMIN_TOOLS`) existem só
  em desenvolvimento: o servidor não sobe com eles em `NODE_ENV=production`.
- Com `GUEST_LOGIN`, o jogador entra como convidado sem Discord: a conta fica presa ao navegador e some
  se a sessão acabar ou os cookies forem limpos. Serve aos testes do Alfa e não passa pela lista.
- A sessão acaba após 30 dias sem nenhuma requisição; jogar empurra o fim para frente.
- O jogador exclui a própria conta digitando o apelido; tudo dela sai do banco na hora (LGPD). A
  página de privacidade com o que guardamos (o Histórico também) fica fora do ar no Alfa fechado e
  volta, preenchida, antes de o site abrir ao público.
- Sem trava de idade até haver vendas.
- A conta tem um apelido único, de 3 a 16 caracteres (letras, números e `_`), que não muda. É o nome
  que outros jogadores veem.
- A conta tem um **retrato**, que aparece na placa do jogador. Sem escolha, é o Tamer ativo e muda
  com ele. O jogador escolhe na tela da conta entre os Tamers que tem e as espécies dos Digimon da
  coleção; o servidor recusa o que a conta não tem. Não há envio de imagem. O retrato escolhido fica
  mesmo depois que o Digimon sai da coleção (Lacunas).
- Ao criar a conta, o jogador escolhe um grupo inicial e um dos Tamers dele, que fica ativo. A conta
  recebe os Digimon do grupo no nível 5, com tamanho 100 e grade C (AQ-O7), 1.000 bits e 20 poções
  pequenas (ECO27, ECO28), uma incubadora vazia e o mapa 1 aberto. No alfa, recebe os oito Tamers.
- A conta tem nível próprio, na mesma curva de experiência (XP4). Cada recompensa de experiência dá à
  conta e ao Tamer ativo o mesmo valor que dá a um Digimon, uma vez só (XP9).
- Bits, DNA, energia, chips, proteções, poções e tickets de Altar são da conta, sem limite de
  estoque (ECO30, ECO31).

## Tamers

Regras do game design (GDD 12.18 a 12.26; fórmulas 3.5):

- O Tamer é um personagem do anime. A conta coleciona Tamers; um só fica ativo, e a troca só acontece
  fora de combate. O Tamer não luta.
- Cada Tamer tem uma passiva única e fixa, que não cresce com o nível. Só a passiva do Tamer ativo vale.
- O nível do Tamer é ilimitado e individual, e só marca progresso. Só o Tamer ativo ganha experiência,
  das mesmas fontes que os Digimon.
- **Marcos** (PROG2 a PROG6): a conta tem marcos a cada 10 níveis e cada Tamer a cada 25, até o 100.
  O jogador resgata cada um à mão, uma vez, sem prazo. A conta dá poções, bits, chips e uma proteção;
  o Tamer dá bits, chips e, no 100, um ovo A +0 do seu parceiro (Tai e Agumon, Matt e Gabumon, Davis e
  V-mon, Ken e Wormmon, Takato e Guilmon, Henry e Terriermon, T.K. e Patamon, Kari e Salamon). Com os
  100 ovos ocupados, o ovo fica para depois.
- No alfa, os oito Tamers estão na conta desde a criação. Comprar ou desbloquear Tamer fica para depois
  do MVP (PROG10).

Grupos iniciais, as quatro duplas do GDD 12.30, com as passivas fechadas na 12.35:

| Digimon              | Tamers         | Passivas                                                                                                       |
| -------------------- | -------------- | -------------------------------------------------------------------------------------------------------------- |
| Agumon + Gabumon     | Tai / Matt     | Tai: +8% de ATK da equipe. Matt: +20% de dano contra alvo com debuff de propriedade (T24)                      |
| V-mon + Wormmon      | Davis / Ken    | Davis: +5% de dano da equipe. Ken: −20% no tempo de execução e de aplicação das habilidades                    |
| Guilmon + Terriermon | Takato / Henry | Takato: +5% de frequência de básicos, sem mais energia. Henry: −10% de dano recebido de básicos inimigos       |
| Patamon + Salamon    | T.K. / Kari    | T.K.: +20% de cura das habilidades e das passivas em combate, sem bônus nas poções (TK1). Kari: +20% de escudo |

## Digimon e coleção

- Um Digimon pertence à conta e guarda espécie, nível, experiência, reserva de XP e tamanho, além da
  grade e do aprimoramento do ovo de onde nasceu (registro e desempate da INV13, sem efeito na
  batalha).
- O nível do Digimon vai de 1 a 100 (XP3). A conta e o Tamer não têm teto.
- Nasce de um ovo, sempre Rookie, ou vem do grupo inicial.
- Atributos (GDD 6 e 11): HP, ATK, SKI e DEF. Orçamento `B = 200 × G(N) × E × q(s) × F`, com
  `G(N) = (1 + (N − 1)/50)^1,5`, `E` = 1 / 1,5 / 2,25 para Rookie / Champion / Ultimate, `q(s) = s/100`
  e `F` = 1, ou 1,5 numa Jogress (J1). Cada atributo é `B × D_i`, pela distribuição da espécie. Sem
  Raridade.
- A afinidade (Vaccine, Data, Virus ou Free) é da espécie e só muda o dano (GDD 12.26).
- Mesma espécie, nível e tamanho dão o mesmo Digimon, seja qual for o ovo ou o caminho de evolução.
- O tamanho aparece na escala do sprite.
- A coleção não tem limite e aceita repetidos, cada um com identidade própria (INV5, INV6). Digimon e ovo
  podem ser favoritos; o ovo favorito não vai para a reciclagem (INV8).
- **Liberar** um Digimon, na prévia da coleção, tira ele da conta para sempre e paga 1.000 bits, valor
  provisório igual para todos (DEV-76; a INV16 deixava isso fora do MVP). Não se libera quem está na
  equipe, um favorito (INV8) nem o único Digimon da conta. A espécie continua no livro, e uma equipe
  salva que o tinha fica bloqueada, como depois de uma Jogress (J11).
- O **Livro do Conhecimento** lista as espécies que a conta já conheceu, por estágio e na ordem em que
  entraram no jogo. Uma espécie entra quando a conta tem um Digimon dela ou derrota um, no Digimundo,
  num chefe ou num Altar, e não sai mais. Conta nova começa só com o grupo inicial. A espécie que falta
  não aparece: só a contagem de cada estágio diz quantas são.

## Equipe

- Até três Digimon, nos slots 1, 2 e 3, em ordem livre. O slot 1 é a linha de frente e o alvo
  prioritário. Slots vazios são permitidos.
- O jogador ordena a equipe arrastando os Digimon, na mesa ou na tela de equipe, e tira um deles no
  próprio retângulo; o último não sai. A troca abre a caixa dos Digimon por cima do campo, sem sair da
  mesa, ou ao lado do trilho na tela de equipe.
- A ordem de habilidades é outra permutação dos mesmos Digimon, independente dos slots (C16). O jogador
  a arrasta numa fila própria, na mesa, junto da mão. Enquanto for igual à ordem dos
  slots, que é o padrão da C16, ela acompanha as mudanças da equipe; depois de editada, só o jogador a
  muda, e quem entra herda a vez de quem saiu (DEV-73). Mudá-la não recomeça a batalha, porque a
  habilidade só sai em modo chefe.
- Do chamado do chefe ao fim da batalha dele, e durante um Altar inteiro (HUNT10), nem a equipe, nem a
  posição, nem a ordem de habilidades mudam. O servidor recusa e as telas não mostram os controles.
- Só os Digimon da equipe lutam e ganham experiência. Os outros não ganham nada.
- A equipe não leva duas vezes a mesma forma atual, fora o Dracomon, que vai até dois (H24). Formas
  diferentes da mesma linha podem (INV7), e Jogress diferentes também (J13).
- Se uma evolução passa do limite de uma forma na equipe, sai o excedente: quem tem nível menor,
  depois tamanho menor, depois grade de origem menor; empate total na borda tira todos os empatados.
  Quem sai continua na coleção, os de trás sobem uma posição (DEV-19) e um aviso diz o motivo até o
  jogador fechá-lo (INV13).
- **Presets** (INV9, INV14): até dez equipes salvas, cada uma com os Digimon, a formação, a ordem de
  habilidades, o Tamer e a poção automática (ativação e limiar). Usar um preset troca tudo isso de
  uma vez, como trocar a equipe. Um preset que fica inválido, por Digimon consumido numa Jogress ou
  forma repetida depois de uma evolução, fica guardado como está e bloqueado inteiro, sem aplicação
  parcial, até o jogador editá-lo (INV14, J11). Desde 2026-12-16 o cliente não os mostra, por
  decisão do responsável: a caixa de troca mostra só os Digimon. O servidor segue com eles.
- Mudar a equipe, a ordem dela ou o Tamer ativo acerta o Digimundo antes e larga a batalha em curso
  sem prêmio nem dano. O palco recomeça do zero: a equipe nova anda por 2 s e encontra outros inimigos,
  com o HP que tinha antes da batalha largada. Evoluir quem está em campo e fundir alguém da equipe
  fazem o mesmo.
- A mesa, a ficha e a coleção mostram o HP do palco golpe a golpe. O do servidor só muda no acerto.

## Combate

As regras estão em `Digimon_Combate.md` (§3, as regras complementares PC01 a PC12 no §4.3 e as
fichas do §5) e nas fórmulas, que são a fonte. Resumo:

- Tempo real. Cada Digimon tem um ataque básico automático, com o intervalo da ficha da espécie (não
  existe SPD). Dano bruto do básico: `ATK × c_b`.
- Mitigação: `r = 0,90 × DEF / (K_D + DEF)`, com `K_D = 40 × G(N_def)^0,90 × G(N_atk)/G(N_def)`. Dano
  final: `bruto × (1 − r) × afinidade`.
- Afinidade: Vaccine > Virus > Data > Vaccine com 1,20 e 1/1,20; Free ataca com 1,10 e é atacado com 1.
- Dois modos:
  - **Digimundo:** só básicos, sem energia e sem habilidades.
  - **Chefe:** barra de energia de cada lado, de 100 pontos com frações, que começa em 60 (B6). Cada
    básico concluído rende a energia da ficha. Todas as ações do instante se resolvem antes do
    gatilho; com 100 ou mais, a barra é consumida inteira, excedente incluído, e as habilidades saem
    em sequência, na ordem de habilidades; as duas equipes podem disparar no mesmo instante (D13).
    Durante a sequência os básicos daquele lado param; no fim, cada básico retoma o progresso que
    tinha (C13). Digimon derrotado não gera energia e a habilidade dele é pulada.
- Básicos prontos no mesmo instante em lados opostos acontecem todos, mesmo que o executor caia com
  o golpe simultâneo do outro lado (C14). Se as duas equipes caem juntas, é derrota. Na mesma
  equipe, cada básico mira o próximo inimigo vivo quando o anterior cai; sem alvo, o golpe não
  acontece nem rende energia. Na mesma equipe, os básicos do instante saem do de maior frequência
  efetiva para o de menor e depois pelo menor slot (PC02). No mesmo instante, cura e escudo vêm
  antes do dano, e buff ou debuff aplicado ou vencido naquele instante não muda o dano dele (C14,
  H14). Uma reação de passiva sai logo depois do impacto que a dispara, na ordem dos impactos, e
  nada sai depois do fim da batalha (PC02, PAS20).
- Controle em quem está executando uma habilidade a interrompe: o efeito ainda não aplicado é
  cancelado e a janela da habilidade fica reservada, então a próxima só começa no fim previsto. Quem
  está atordoado quando chega a sua vez tem a habilidade cancelada, e a janela inteira passa assim
  mesmo (C15). Só o executor em animação é interrompido, nunca o resto da fila.
- Não existe derrota por tempo (B3).
- Cada espécie tem uma habilidade. A de um Rookie tem um efeito, salvo a Terrier Tornado (H14-A); a
  partir de Champion, pode ter vários, que caem juntos no instante de aplicação (H14). Cada efeito é
  de uma das sete categorias (dano, cura, escudo, buff, debuff, controle e DoT) e tem o próprio
  seletor: primeiro inimigo vivo, último, todos, um sorteado, a prioridade de campo 2 → 1 → 3, o
  menor EHP (com cadeia que repete 20% mais fraca a cada derrota), o inimigo em cast, o de básicos
  mais frequentes ou, entre aliados, o primeiro, todos, os outros, o executor, o de menor % de HP e
  o de menos pontos de HP. O efeito "se o alvo sobreviver" cai no alvo do dano. O Digital Hazard põe
  no próprio Guilmon uma DEF↓ e um ATK↑ comuns e independentes, pelas regras de status (PAS22,
  PC07). Dano, cura e escudo são lineares no SKI (ALN2).
- Efeito limitado, pela ALN nas fichas Alpha das 64 formas (ALN1 a ALN8): intensidade em pontos
  percentuais `min(I_max, I_0 + k × SKI efetiva)`, duração fixa, sem normalizar por nível nem
  tamanho. A ALN8 arredonda `I_0` para o inteiro e trunca `k` em quatro casas, e o motor usa os
  valores da tabela §8.1 das fórmulas: Blue Blaster DEF↓ `min(60; 18 + 0,0650 × SKI)` por 4,5 s
  (GC01), Sticky Net Slow `min(60; 19 + 0,0629 × SKI)` por 4 s (GC02), Digital Hazard DEF↓ de
  `c = min(85; 29 + 0,1657 × SKI)` no próprio Guilmon e ATK↑ de `c × DEF natural / ATK natural`, os
  dois sobre os atributos naturais escalados, por 6 s (GC03, PAS22). Onde a ficha soma `10c`, `c`
  conta as aplicações anteriores da mesma habilidade na batalha, sob o mesmo teto (H21). Os
  coeficientes de cada forma estão em `packages/content/src/world.ts`. O DoT da ALN tem duração fixa
  e intensidade em % do HP máximo original que lê o SKI do aplicador a cada tick (H15). A ELN saiu
  do jogo na 1.18 (H13 substituída).
- Terrier Tornado (TT-A, H14-A): Stun fixo de 1,2 s no primeiro inimigo vivo e cura contínua no
  aliado vivo de menor % de HP, o executor incluído, escolhido na aplicação. Três ticks, a 1, 2 e
  3 s da aplicação, de 15% do SKI efetivo cada, × 1,20 com o T.K. (T26, TK1), sob anticura e até o
  HP que falta, sem reviver; acaba com a batalha. A Dumdum Uppercut (Gargomon, CH06) é igual, com
  Stun fixo de 1,5 s. Cada aplicação de cura contínua é independente e soma com as outras: uma TT-A
  nova no mesmo alvo corre ao lado da anterior (PC05).
- Passivas (PAS3): uma por forma, num campo próprio, separado da habilidade; as 64 formas têm a sua.
  Valem no Digimundo, contra chefe e no Altar, e nos inimigos da mesma forma (PAS17). O % de HP das
  condições é sobre o HP máximo depois da Fragmentação (H23, H28). Uma condição que pede um status
  reconhece o status de qualquer origem, até o que o próprio afetado aplicou (PAS14).
  - Fighting Spirit (Agumon): básicos +10% com o próprio HP em 70% ou mais.
  - Piercing Instinct (Gabumon): cada básico que acerta sorteia 40%; no sucesso, o alvo que
    sobrevive leva DEF −10% por 4 s, depois do dano do básico (PAS20). É DEF↓ como a do Blue
    Blaster, com as mesmas regras de H10, imunidade e purificação (PAS19), e conta para o Matt.
  - First Impact (V-mon): dano direto próprio, de básico e habilidade, +10% em alvo com 70% do HP ou
    mais; DoT e Sangramento fora.
  - Entangling Threads (Wormmon): com ele vivo, a equipe leva 8% menos dano dos básicos de um
    atacante sob Slow.
  - Bloodlust (Guilmon): básicos +15% com o próprio HP em 50% ou menos.
  - Gentle Breeze (Terriermon): a cada três básicos concluídos na batalha, cura 5% do HP máximo do
    aliado vivo de menor % de HP, o executor incluído; sem SKI, × 1,20 com o T.K. (TK1: 6%), com
    anticura, até o HP que falta.
  - Call of Hope (Patamon): 19 de energia por básico, no lugar de 16, enquanto outro aliado vivo
    tiver 50% do HP ou menos; a supressão vale sobre esse valor. Só em batalha com energia.
  - Sacred Barrier (Salamon): com ela viva, o aliado com escudo ativo leva 10% menos dano direto,
    na posição da H32 (depois da mitigação e da afinidade, antes do escudo); DoT e Sangramento fora.
  - Champion iniciais (GDD 5.3.1): Fighting Spirit (Greymon) e First Impact (ExVeemon) com +15%;
    Piercing Fangs (Garurumon) com DEF −12% por 4 s; Gentle Breeze (Gargomon) com 6% (7,2% com o
    T.K.); Call of Hope (Angemon) com 20 de energia; Sacred Barrier (Gatomon) com 12%.
  - Entangling Threads (Stingmon): como a do Wormmon, com o atacante sob Slow ou ATK↓; uma redução
    só, mesmo com os dois.
  - Unleashed Fury (Growlmon): com o próprio HP em 50% ou menos, básicos × (1 + 0,30 × (1 − H)):
    +15% no limiar, perto de +30% com o HP perto de zero.
  - Ultimate iniciais (GDD 5.5.2): Iron Courage (MetalGreymon), básicos +10% e −10% de dano dos
    básicos recebidos com o próprio HP em 70% ou mais; Piercing Claws (WereGarurumon), como a
    Piercing Fangs com DEF −15%; Relentless Momentum (Paildramon), +10% de frequência por 4 s depois
    de derrubar um inimigo com básico ou habilidade, renovando sem somar; Last Stand (WarGrowlmon),
    básicos +20% com o próprio HP em 50% ou menos e −10% de dano direto recebido em 25% ou menos;
    Emergency Breeze (Rapidmon), a cada três básicos cura 6% do HP máximo do aliado de menor % de HP,
    ou 10% se ele estiver em 30% ou menos; Call of Hope (MagnaAngemon) com 21 de energia; Sacred
    Barrier (Angewomon) com 15%.
  - Mapa 1 (GDD 5.2.1, 5.4.1, 5.6.1): Static Interference (Tentomon 30%, Kabuterimon 40%), cada
    básico que acerta pode suprimir 15% da energia gerada pelo alvo por 3 s, só em batalha com
    energia; Parasitic Vines (Palmon 2%, Togemon 3%, Lillymon 4%), o básico num inimigo que já
    estava sob Envenenamento cura o aliado de menor % de HP; Electric Rhythm (Betamon), cada
    terceiro básico +30%; Cruel Intent (Impmon 20%, Devimon 25%, Mephistomon 30%), básicos a mais em
    alvo com 50% do HP ou menos antes do impacto; Grudge (Goblimon 30%, Ogremon 40%), três básicos
    recebidos armam uma carga que fortalece o próximo básico próprio, sem contar os recebidos
    enquanto armada; Glacial Focus (Seadramon), 23 de energia a partir do segundo básico seguido no
    mesmo inimigo; Electrostatic Armor (MegaKabuterimon), −10% de dano direto de inimigo com a
    energia suprimida; Thunder Focus (MegaSeadramon), habilidade +15% depois de dois básicos
    seguidos no alvo dela; Retribution (Etemon), a cada três básicos recebidos, contra-ataque de 40%
    de um básico no primeiro inimigo vivo, no máximo a cada 3 s, com a contagem parada em três
    enquanto espera.
  - Mapas 2 e 3 (GDD 5.2.3, 5.2.4, 5.4.2, 5.4.3, 5.6.2 e 5.6.3; PC08, PC11):
    - Camadas: Rocky Shell (Gotsumon) e Crystalline Shell (Golemon), três impactos básicos
      recebidos armam uma camada que corta 30% do próximo, que não conta para o ciclo seguinte;
      Guardian Shell (Gogmamon) arma também uma de 15% em cada aliado vivo, que some se ele cair;
      Frost Armor (Icemon) gasta a camada no quarto impacto para dar Lentidão de 25% por 4 s ao
      agressor, sem mudar o dano.
    - Impactos adicionais, sobre o ATK do básico natural que os dispara, sem contar como básico
      natural nem disparar Sangramento: Swift Wings (Hawkmon), um de 50% no primeiro inimigo vivo a
      cada quatro básicos, 6 de energia; Aerial Arrows (Aquilamon), dois de 25%, o primeiro no
      primeiro inimigo vivo e o segundo sorteado, 3 de energia cada; Aerial Barrage (Garudamon),
      dois de 25% sorteados; Guardian Barrage (Silphymon), um de 25% num inimigo sorteado e depois
      um escudo de 10% do SKI num aliado sorteado por 5 s, sem energia e sem escudo se o impacto
      acabou a batalha. A Provocação segura todos.
    - ATK em sequência: Ceaseless, Relentless e Unstoppable Assault (Monodramon, Strikedramon,
      Cyberdramon), ATK↑ de 5 pontos a cada básico seguido no mesmo inimigo, até 15, 20 e 25%;
      trocar de alvo zera antes do impacto, a habilidade não zera, e um ATK↑ maior vale no lugar
      (H10).
    - Vínculo Dracônico: Draconic Bond I (Dracomon), Baby Breath +30% com outro Dracomon vivo; II e
      III (Coredramon, Wingdramon e Groundramon), −15% de dano dos básicos recebidos com o par vivo.
    - Retaliação: Cold, Frigid e Freezing Recoil (Gomamon, Ikkakumon, Zudomon), depois de sobreviver
      a dano direto, devolvem ao agressor vivo 20, 25 e 30% do HP perdido, no máximo 25, 30 e 35% do
      ATK, no máximo a cada 1,8 s; uma Retaliação nunca responde a outra.
    - Contra Sangramento: Open, Exposed e Deep Wounds (Gaomon, Gaogamon, MachGaogamon), básicos +15,
      +20 e +25% em alvo com Sangramento de qualquer origem; o Sangramento não muda.
    - Auras Black: Virus Presence, Virus Aura e Virus Soul (linha do Gabumon Black), DEF↑ de 15, 20
      e 25% em cada aliado vivo, a fonte incluída; desliga em quem tem um debuff do catálogo da
      PC08, Atordoamento ou Provocação válida, e não soma com outro DEF↑ nem entre si.
    - Time Distortion (Meteormon): a cada três básicos naturais, Lentidão de 25% por 4 s no inimigo
      vivo de maior frequência efetiva.
  - Envenenamento (M1R02-R, M1C02-R): Poison Ivy, Needle Spray e Temptation aplicam Envenenamento;
    Night of Fire, Death Claw e Death Cloud são DoT sem Envenenamento.
  - Auras da mesma linha não somam (PAS21): entre as Entangling Threads, ou entre as Sacred Barrier,
    de formas da mesma linha, vale só o dono vivo mais forte cuja condição vale no evento (Salamon e
    Gatomon com escudo: 12%, nem 22% nem 20,8%); o mais fraco volta quando o mais forte deixa de valer.
- A anticura corta também a cura das passivas e a cura contínua; poção e recuperação entre as
  batalhas não (H17, PAS16).
- Buff ou debuff da mesma propriedade e direção não soma: o mais forte apaga o mais fraco, mesmo que
  dure menos, e o mais fraco que chega é descartado, sem efeito latente. Intensidade igual só renova
  se a nova duração for maior (H10). Na mesma propriedade de atributo, o maior buff e o maior debuff
  se somam: `base × (1 + buff − debuff)` (PC01). O bônus de ATK do Tamer entra antes de tudo (T15).
- Empate depois do seletor de um efeito: maior nível, maior tamanho, maior grade de origem (quem não
  tem, como um inimigo, fica abaixo de qualquer grade), vantagem de afinidade do executor contra o
  alvo inimigo, maior % de HP, maior HP e, por fim, a ordem de campo (H4, PC10).
- DoT e Sangramento leem a cada ativação os atributos atuais do aplicador vivo; depois da derrota
  dele, os naturais, sem buff nem debuff (H15, H33).
- Regras da 0.48 à 0.51 (H18 a H36), cada uma só na habilidade que a declara: penetração na DEF
  (H18); DoT que gasta mais escudo por ponto (H19); Provocação, que puxa os básicos inimigos para o
  provocador vivo mais recente, com empate pela H4, e a marca da Mephistomon, que vem depois dela
  (H20, PC04, D66); intensidade que sobe a cada uso da habilidade (H21); vários golpes no mesmo alvo
  ou sorteados (H22), com dano que cresce a cada repetição no mesmo alvo (H30); Fragmentação, que
  corta o HP máximo de quem sobrevive até o fim da batalha (H23, H28); dano maior pelo HP que falta
  ao executor (H26); Vínculo Dracônico, que corta o dano dos básicos inimigos com o par vivo (H27);
  barragem da Silphymon, com golpes sorteados entre todos os lutadores vivos, dano no inimigo e
  escudo no aliado (H29 a H31); resistência a dano direto (H32); Sangramento, que fere o alvo a cada
  básico dele (H33); Purificação, que tira debuffs dos aliados e, sem afetado, aplica o escudo da
  ficha (H34, GB1, GB-C-A, GB-U-A); Reserva de Dano, que guarda parte do HP perdido e a soma à
  habilidade, sem perder o guardado quando o teto cai (H35, PC09); imunidade a debuff de uma
  propriedade (H36). Fichas trazem ainda drenagem de energia (D63), cura desviada pela anticura
  (D64), bônus com outro Dracomon vivo (D71) e energia por básico durante a própria aceleração
  (D93.1).
- Sem crítico e sem erro. O único sorteio é o da semente da batalha (alvo aleatório, H22, H29, os
  impactos adicionais sorteados e a chance do Piercing Instinct), que o Digimundo deriva do índice
  da batalha num fluxo separado do que sorteia encontros e recompensas. Mesma entrada e mesma
  semente, mesmo registro.
- Inimigos usam as mesmas regras e as mesmas fichas.

## Digimundo e acerto

- A conta tem no máximo uma equipe no Digimundo: num mapa aberto, lutando sem parar, uma batalha por
  vez.
- O HP continua de uma batalha para a outra, e o intervalo entre batalhas é de 2 s (Digi-C11).
  No palco, a equipe vencedora caminha pelo mapa no último segundo desse intervalo: o chão anda até a
  parada seguinte do caminho, onde os próximos inimigos já esperam parados. O caminho é o próprio mapa
  pintado do bioma, percorrido em trechos, cada um com uma parada por batalha; os trechos se repetem em
  ordem. Na última parada de um trecho a caminhada dura 1,7 s e o trecho seguinte surge aos poucos por
  cima do anterior, sem clarão. Numa parada, nenhum objeto em pé cobre um lutador.
  **Poção automática** (ECO9, ECO10): o jogador liga ou desliga e escolhe o limiar de HP, de 10 em 10
  pontos, com 100% de padrão; não escolhe a poção. No intervalo, na ordem dos slots, cada Digimon vivo
  bebe até atingir o limiar ou acabar o estoque, e só então passa o próximo. Vai sempre a maior poção
  que houver (Suprema, Superior, Grande, Média e Pequena), mesmo que outra desperdice menos; a cura não
  passa do HP máximo e o consumo é instantâneo. Sem estoque, o Digimundo segue.

  | Poção    | Cura          | Preço    |
  | -------- | ------------- | -------- |
  | Pequena  | 100 HP        | 30 bits  |
  | Média    | 300 HP        | 75 bits  |
  | Grande   | 800 HP        | 180 bits |
  | Superior | 2.000 HP      | 375 bits |
  | Suprema  | 50% do HP máx | 600 bits |

  A cura fracionária sobe para o inteiro seguinte (ECO37 e BAL3 pedem duas casas; provisório,
  DEV-41).
- Digimon que cai numa batalha vencida ou empatada revive com o HP cheio para a seguinte (decisão do
  responsável).
- Se a equipe inteira cai, num encontro comum ou contra o chefe do Digimundo, ela não vai ao Hub:
  uma contagem de 10 s corre sobre o campo e o Digimundo recomeça sozinho no mesmo mapa, numa batalha
  comum nova, com a equipe revivida e todos os Digimon da conta curados, como no Hub. O que ela já
  ganhou fica. Contra o chefe, o relógio dele volta do zero (decisão do responsável, DEV-75). Sair do
  mapa durante a batalha do chefe é desistência e também zera o relógio. Na vitória, a equipe segue no
  mapa com o HP que tinha (B7.1).
- O Hub é a área inicial, sem combate. Toda volta a ele (pelo botão ou no fim de um
  Altar) cura todos os Digimon da conta, também os de fora da equipe. Com o Digimundo parado, o campo
  mostra a cidade do Hub: o Tamer anda nela pelo teclado (WASD ou setas) ou pelo clique e, perto de
  quem tem placa, fala com E ou com o clique, que abre a tela daquele ponto. Andar nunca é preciso:
  voltar ao Digimundo e todas as telas seguem a um clique. A posição é só encenação, nenhuma regra a
  lê.
- O acerto acontece em toda requisição da conta. Ele simula as batalhas do tempo passado desde o último
  acerto e aplica o que elas renderam.
- **Online** é o jogo aberto, também em outra aba ou minimizado: a página fala com o servidor a cada
  30 s, à vista ou não (10 s num Altar). Offline é o jogo fechado, o aparelho desligado ou suspenso, a
  falta de internet ou a aba que o navegador descartou para poupar memória.
- **Offline** (decisão do responsável para o alfa, DEV-40; a 0.53 adia, PROG11 a PROG20): a batalha
  que começa depois de um tempo sem requisição da conta é offline. Ela rende metade (experiência,
  bits e DNA), não tem chefe e gasta a cota de 6 h de progressão offline por dia do servidor, que
  não acumula. Acabada a cota, o Digimundo espera o dia seguinte ou a volta do jogador; o tempo de
  espera não rende. As poções gastam igual, e a derrota recomeça o Digimundo como no online, com a
  espera dela gasta da cota.
- Ao voltar depois de um tempo, o jogo mostra um resumo do que o Digimundo rendeu, com o tempo
  offline.

## O que uma vitória rende

- Experiência por inimigo pelo nível M dele. Cada Digimon da equipe que começou a batalha vivo, mesmo
  que caia nela, e o Tamer ativo ganham, cada um, a XP-Alpha inteira (XP10, fórmulas §5; a do Tamer é
  provisória, DEV-47):
  `x_α(M) = x(M) / (2,7 + 8,9 × max(0, (M − 5)/95))`, com duas casas arredondadas para cima: 6,6 no
  nível 1 e 36,78 no 25. A conta ganha uma vez a XP-B,
  `x(M) = (4M² + 84M + 446) / 30`: 17,8 no nível 1 e 168,2 no 25 (XP9, BAL2; provisório, DEV-47).
  O chefe do Digimundo paga 3× cada uma (HUNT3), e a progressão offline, a metade (PROG13).
- Os atributos sobem sozinhos com o nível. Subir de nível pode acontecer várias vezes num acerto, e o
  excedente fica (XP5). Do nível N para o seguinte são `10 × (N + 9)²` pontos, para Digimon, Tamer e
  conta (XP4); do nível 1 ao L, `C(L) = (10/6)[(L + 8)(L + 9)(2L + 17) − 1710]`.
- O Digimon para no nível 100, com `C(100) = 4.254.690` de experiência. Tudo o que passa disso,
  inclusive a parte do último crédito, vai inteiro para a reserva de XP: sem limite, sem prazo, sem
  efeito no poder e sem conversão. A experiência histórica é a de progressão mais a reserva (XP3,
  XP5). A ficha mostra a barra cheia e "Nível máximo"; a reserva fica guardada e não aparece na tela.
- Bits por inimigo, sorteados por igual de `8 + ⌈942(N − 1)/199⌉` a `11 + ⌊1039(N − 1)/199⌋`: 8 a 11
  no nível 1 e 950 a 1.050 no 200 (ECO33, ECO14).
- Nos mapas do Digimundo, DNA da linha de cada inimigo derrotado: 1, 2 ou 3 com 60, 30 e 10%
  (ECO34). Vencer um Agumon rende DNA de Agumon.
- A vitória sobre um chefe do Digimundo faz ainda um sorteio de ticket de Altar, um por vitória da
  dupla, à parte dos de ovo e DNA: 15% no Mapa 1, 25% no 2 e 35% no 3 (HUNT8, PVE23).
- A vitória num Altar rende só dois sorteios: o total de chips evolutivos, 1, 2, 3, 4 ou 5 com 40,
  30, 15, 10 e 5%, e uma proteção de ovo com 33%. Nada de experiência, bits, DNA, ovo ou ticket;
  derrota e desistência não rendem nada (HUNT11, XP1, ECO2).

## DNA, ovos e incubadora

- O DNA é contado por linha e preso à conta.
- **Ovo.** 100 de DNA de uma linha e 1.000 bits viram um ovo dessa linha, com a grade sorteada na
  conversão (AQ-O1, ECO11). Com 100 ovos fora da incubadora, a conversão é recusada antes de gastar
  qualquer coisa (INV2, INV17).
- **Energia.** Cada DNA vira 1 de energia, sem bits (AQ-O2, ECO12). A energia é genérica e serve a
  qualquer ovo; famílias ficam fora do MVP.
- A grade é fixa e visível desde a conversão. O MVP sorteia só D, C, B, A ou S, nas chances de 49%,
  30%, 15%, 5% e 1% (GDD AQ-O3); SS e SSS ficam para conteúdo futuro. A grade define a faixa de tamanho
  (GDD 8.2):

  | Grade | +0      | +10 | Passo por aprimoramento |
  | ----- | ------- | --- | ----------------------- |
  | D     | 80–110  | 110 | 3                       |
  | C     | 92–122  | 122 | 3                       |
  | B     | 105–135 | 135 | 3                       |
  | A     | 118–148 | 148 | 3                       |
  | S     | 130–160 | 160 | 3                       |
  | SS    | 150–170 | 170 | 2                       |
  | SSS   | 170–180 | 180 | 1                       |

- **Aprimoramento**, de +0 a +10 (AQ-O4). Cada tentativa gasta a energia do destino, qualquer que seja
  o resultado. Sucesso sobe um nível e eleva o limite inferior da faixa em um passo. Falha mantém o
  nível. Quebra perde o ovo; com proteção, desce um nível (nunca abaixo de +0). A proteção é escolhida
  antes da tentativa e só é gasta quando impede uma quebra (ECO24). Em +10, o tamanho é o teto da grade.
  Tentar sem proteção quando a tentativa pode quebrar pede confirmação, com a chance de quebra; com a
  proteção marcada e nenhuma no estoque, a tela avisa antes e só segue com a mesma confirmação (BAL4).

  | Destino | Energia | Sucesso | Falha | Quebra |
  | ------- | ------- | ------- | ----- | ------ |
  | +1      | 10      | 100%    | 0%    | 0%     |
  | +2      | 15      | 95%     | 5%    | 0%     |
  | +3      | 25      | 90%     | 10%   | 0%     |
  | +4      | 40      | 85%     | 15%   | 0%     |
  | +5      | 65      | 80%     | 20%   | 0%     |
  | +6      | 100     | 71%     | 25%   | 4%     |
  | +7      | 150     | 62%     | 30%   | 8%     |
  | +8      | 200     | 53%     | 35%   | 12%    |
  | +9      | 250     | 44%     | 40%   | 16%    |
  | +10     | 300     | 35%     | 45%   | 20%    |

- **Reciclagem** (INV3, INV4): ovos escolhidos viram energia pela grade, sem olhar o aprimoramento:
  D 10, C 20, B 30, A 50, S 100.
- **Incubadora** (INV10 a INV12). Uma no MVP. A incubação leva D 30 min, C 1 h 20, B 3 h 30, A 9 h e
  S 24 h, corre offline e não tem volta: o ovo não sai, não se aprimora e não se recicla. No fim, o
  Digimon choca sozinho na coleção, fora da equipe, com o tamanho sorteado pelo servidor, inteiro e
  uniforme entre o limite inferior atual e o teto da grade. Nasce Rookie, no nível 1 (BAL1).

## Evolução e fusão

- Evoluir é permanente e mantém nível e tamanho; os atributos são recalculados pela espécie nova, e o
  HP enche (VIT1). Subir de nível conserva a % de HP: `HP' = HP_max_novo × HP / HP_max_antigo`.
  Champion pede nível 20 e 20 chips; Ultimate, nível 45 e 90 chips. Os chips são gastos (E11 do
  Alpha, ECO21 e ECO22). O Mega, no 70, não está no jogo.
- Caminhos diferentes podem levar à mesma espécie, e o caminho não dá bônus.
- Estágios do MVP: Rookie, Champion e Ultimate.
- **Fusão (Jogress):** dois Champion de uma receita, ambos no nível 75, viram um Ultimate por 180
  chips evolutivos, sem bits (J7, J8); dá certo sempre e é para sempre (J2, J9). A tela mostra antes o
  nível, o tamanho, a grade e o custo, e avisa que os dois deixam de existir. O resultado:
  - experiência acumulada desde o nível 1 pela média das dos dois, com duas casas arredondadas para
    cima (BAL3), o nível pela curva universal até o 100 e o resto como progresso (J4, XP3, XP5); a
    reserva de XP dos dois somada na do resultado (provisório, DEV-47); conta e Tamers não ganham
    nem perdem nada;
  - tamanho pela média, com duas casas arredondadas para cima (J5, BAL3), e grade pela menor faixa da
    Jogress que contém o tamanho:
    D até 110%, C até 122%, B até 135%, A até 148%, S até 160% (J6);
  - ficha com `F = 1,5` (J1): o Paildramon soma 675 pontos no nível 1.

  Os dois saem da equipe, os presets que os citavam ficam bloqueados até a edição (J11, INV14), e o
  servidor guarda de onde vieram (J2). O novo entra na coleção, com o HP cheio, e o jogador o põe na
  equipe. Fundir um favorito pede uma confirmação que só libera depois de 5 s (J2, INV8).
  Desde 2026-12-22 nenhuma tela faz a Jogress: a faixa da coleção saiu por decisão do responsável, e o
  lugar novo está em aberto. A ficha segue mostrando o parceiro, e o servidor segue aceitando a fusão.
- Gotsumon e Dracomon têm dois caminhos, e o jogador escolhe na evolução: Gotsumon → Golemon →
  Gogmamon ou Gotsumon → Icemon → Meteormon; Dracomon → Coredramon Azul → Wingdramon ou Dracomon →
  Coredramon Verde → Groundramon (PVE19, E10). O ramo do Icemon custa como qualquer evolução.
- Receitas do MVP: ExVeemon + Stingmon → Paildramon (GDD 12.44) e Aquilamon + Gatomon → Silphymon
  (D82, J7). As duas só saem por fusão, no nível 75 e por 180 chips (J8, E7), que a J7 não baixa
  para 45 no Alpha; a Silphymon fica na linha do primeiro pai, como a Paildramon (provisório,
  Lacunas). Jogress diferentes podem estar na mesma equipe (J13).
- Fusões de três ou mais Digimon (DigiXros, como a do Shoutmon) ficam para depois do MVP.

## Mapas e chefes

A área do MVP é a Ilha File: o Hub, três mapas do Digimundo e seis Altares (TERM1).

| Mapa | Cenário (`assets/mapas/`) | Linhas (DNA e ovos)            | Inimigos      | Chefe                   | Nível de conta |
| ---- | ------------------------- | ------------------------------ | ------------- | ----------------------- | -------------- |
| Hub  | `mainCity`                | —                              | —             | —                       | —              |
| 1    | Floresta (`plantBiome`)   | Tentomon, Palmon, Betamon      | nível 1 a 5   | Goblimon + Impmon, 5    | 1              |
| 2    | Montanha (`steelBiome`)   | Gotsumon, Hawkmon, Monodramon  | nível 10 a 15 | Dracomon + Dracomon, 15 | 10             |
| 3    | Geleira (`iceBiome`)      | Gomamon, Gaomon, Gabumon Black | nível 20 a 25 | Icemon + Garurumon, 25  | 20             |

O número do chefe é o nível. Cada mapa abre quando a conta chega ao nível da tabela (PVE20), sem
pedir a vitória sobre o chefe anterior (decisão do responsável, DEV-38). O Mapa 1 segue a 0.46
(PVE3), o Mapa 2 a PVE18 e o Mapa 3 a PVE21 e a PVE22. A Montanha usa o cenário `steelBiome`, de
paredões de pedra, porque `assets/mapas/` não tem montanha. As linhas dos grupos iniciais não têm
mapa do Digimundo, por decisão do responsável (DEV-39): a do Gabumon só sai do chefe do Mapa 3.

- Nos mapas do Digimundo, os inimigos são Rookies das linhas do mapa, com tamanho 100, sem forma
  repetida no encontro, com pesos iguais, numa formação sorteada (PVE2, PVE5). Cada encontro sorteia
  por igual um nível da faixa do mapa, o mesmo para todos os inimigos dele (PVE20). O chefe pode
  repetir forma quando é desenhado assim (PVE18).
- **Encontros do Mapa 1:** 1, 2 ou 3 inimigos com 80, 20 e 0% até a primeira eclosão da conta, e 35, 50
  e 15% dali em diante, para sempre. **Mapas 2 e 3:** 2 ou 3 inimigos com ⅔ e ⅓ (PVE6, PVE14).
- **Todo chefe** começa com as duas barras de energia em 60 de 100 (B6).
- **Chefe do Mapa 1:** Goblimon na posição 1 e Impmon na 2, nível 5 e tamanho 100, com as
  habilidades inimigas na ordem Impmon → Goblimon (PVE13). Nas oito montagens de cada dupla inicial
  (dois Tamers, duas formações e duas ordens), o motor dá 8, 7, 6 e 4 vitórias para Adventure,
  Adventure 02, Tamers e Esperança e Luz; o GDD relata 8, 8, 6 e 4.
- **Chefe do Mapa 2:** dois Dracomon nas posições 1 e 2, nível 15 e tamanho 100, habilidades na
  ordem 1 → 2; a formação e a ordem são indiferentes (PVE18). É a única fonte de DNA e ovo de
  Dracomon (PVE19).
- **Chefe do Mapa 3:** Icemon na posição 1 e Garurumon na 2, nível 25 e tamanho 120, habilidades na
  ordem Garurumon → Icemon (PVE22, PVE22.1, PVE22.2).
- **Chefe do Digimundo:** só vem quando o jogador chama. Cada mapa tem um relógio de tempo do
  Digimundo online, mostrado como uma barra; com 10 min completos ela enche e o chefe fica garantido,
  sem sorteio. A barra cheia mostra o botão "Enfrentar" e espera o clique pelo tempo que for, com o
  Digimundo seguindo e sem acumular chefes; o ciclo novo começa depois do encontro (HUNT5). O clique
  não corta nada: a batalha em curso termina, paga o que rendeu, e o chefe é a seguinte. Se o palco está
  atrasado e a batalha em curso no servidor ainda não começou na tela, ela dá lugar ao chefe. Sem nenhuma
  poção no estoque, o botão pergunta antes: comprar poções ou enfrentar assim mesmo. O relógio
  só existe nos mapas do Digimundo. A batalha do chefe não conta no relógio, e offline não há chefe.
  Só o relógio do mapa onde a equipe está anda; os outros esperam pausados, cheios ou não, e ir ao
  Hub ou entrar num Altar também pausa. Chamar o chefe só vale no mapa dele.
  Mais de 1 min sem requisição ou mais de 10 min fora de combate zeram os relógios (HUNT6). A
  batalha usa a barra de energia e as habilidades (B1). A equipe entra com o HP que tinha. Cada
  integrante do chefe rende 5 DNA da própria linha, 5% de chance de um ovo dela (grade pelas chances
  universais, +0), 5 vezes os bits e 3 vezes a experiência de um inimigo do seu nível, sem chip nem
  proteção, e a vitória rende um sorteio de ticket (HUNT2 a HUNT4, HUNT8). Integrante Champion rende
  DNA e ovo do Rookie de origem (o Icemon dá Gotsumon, o Garurumon dá Gabumon), nas mesmas chances
  (PVE23). Perder para o chefe recomeça o Digimundo no mapa (DEV-75; o resto em Digimundo e acerto).
- **Fila de ovos de chefe** (HUNT2, INV17): todo ovo de chefe vai para uma fila da conta, mesmo com
  espaço entre os ovos, com linha, grade e +0 fixados no drop. A fila não expira e sai na ordem de
  chegada. A fila fica no topo da tela de Ovos, que ganha o ponto dourado no menu, com o botão
  "Resgatar ovos", que passa os mais antigos até os 100 ovos fora da incubadora; com os 100
  ocupados, um aviso diz isso. O Digimundo segue enquanto a fila cresce.
- **Altares** (HUNT7 a HUNT13): seis desafios de uma batalha só contra uma dupla fixa, a 120%, com
  habilidades e as duas barras em 60 (B6), sem ondas nem bônus escondido. Não são mapas do
  Digimundo: não têm relógio de chefe (HUNT5) nem lutam sem parar.

  | Altar | Estágio e afinidade | Slot 1           | Slot 2            | Habilidades | Nível |
  | ----- | ------------------- | ---------------- | ----------------- | ----------- | ----- |
  | HR1   | Rookie Vaccine      | Tentomon         | Terriermon        | 2 → 1       | 20    |
  | HR2   | Rookie Data         | Gotsumon         | Gaomon            | 1 → 2       | 20    |
  | HR3   | Rookie Virus        | Guilmon          | Betamon           | 1 → 2       | 20    |
  | HC1   | Champion Vaccine    | Greymon          | Angemon           | 1 → 2       | 75    |
  | HC2   | Champion Data       | Golemon          | Seadramon         | 1 → 2       | 75    |
  | HC3   | Champion Virus      | Coredramon Verde | Garurumon (Black) | 2 → 1       | 75    |
  - **Ticket** (HUNT8, ECO29, ECO31): item da conta, começa em 0, sem limite nem prazo. Só sai do
    chefe do Digimundo. Entrar pede pelo menos 1; cada vitória gasta exatamente um, e derrota,
    desistência e desconexão não gastam.
  - **Acesso** (HUNT9): as três Rookie abrem no nível de conta 15, as três Champion no 60, sem outro
    requisito, espera nem limite diário. A equipe é a do Digimundo, de 1 a 3 Digimon.
  - **Entrada** (HUNT10): equipe, ordem de habilidades e Tamer ficam travados até o fim. Quem caiu
    volta com 1 HP, e a equipe bebe poções na ordem da ECO10 até 100%, seja qual for o limiar; sem
    estoque, entra com o que tem. O jogador escolhe X vitórias ou "todos os tickets". Entrar tira a
    equipe do Digimundo, como ir ao Hub: uma batalha de chefe em curso conta como desistência
    (B7.1).
  - **Sequência** (HUNT10): as batalhas seguem uma atrás da outra, com o intervalo de 2 s, o HP que
    sobrou e as poções do limiar normal; a energia volta a 60 a cada batalha. Quem cai fica fora até
    o fim. A sequência para na meta, no último ticket, na derrota, na desistência ou na desconexão,
    e a equipe volta ao Hub revivida e curada, sem voltar sozinha ao Digimundo (B4 não vale). O
    Altar não anda os relógios de chefe (HUNT5).
  - **Desconexão** (HUNT10): encerra na hora, sem a tolerância de 60 s: só conta a batalha que acaba
    até 20 s depois da última requisição; o cliente pergunta a cada 10 s durante o Altar.
  - **Transação** (HUNT10): o ticket e a recompensa de cada vitória entram no mesmo acerto, que refaz
    cada batalha pela semente do Altar e o índice, e nunca paga a mesma vitória duas vezes.

## Conteúdo do MVP

O elenco aprovado do game design tem 64 formas: 20 Rookie, 22 Champion e 22 Ultimate (GDD 12.41 a
12.44, D52 a D93.1), com as fichas em `packages/content/src/world.ts`. Todas as fichas são
aprovadas; nomes e arte vêm dos dados, com as exceções do game design e das decisões.

| Linha         | Rookie (afinidade)    | Champion (afinidade)                                | Ultimate (afinidade)                              |
| ------------- | --------------------- | --------------------------------------------------- | ------------------------------------------------- |
| Agumon        | Agumon (Vaccine)      | Greymon (Vaccine)                                   | MetalGreymon (Vaccine)                            |
| Gabumon       | Gabumon (Data)        | Garurumon (Data)                                    | WereGarurumon (Data)                              |
| V-mon         | V-mon (Free)          | ExVeemon (Free)                                     | Paildramon (Free) por Jogress                     |
| Wormmon       | Wormmon (Free)        | Stingmon (Free)                                     | Paildramon (Free) por Jogress                     |
| Guilmon       | Guilmon (Virus)       | Growlmon (Virus)                                    | WarGrowlmon (Virus)                               |
| Terriermon    | Terriermon (Vaccine)  | Gargomon (Vaccine)                                  | Rapidmon (Vaccine)                                |
| Patamon       | Patamon (Vaccine)     | Angemon (Vaccine)                                   | MagnaAngemon (Vaccine)                            |
| Salamon       | Salamon (Vaccine)     | Gatomon (Vaccine)                                   | Angewomon (Vaccine); Silphymon (Free) por Jogress |
| Tentomon      | Tentomon (Vaccine)    | Kabuterimon (Vaccine)                               | MegaKabuterimon (Vaccine)                         |
| Palmon        | Palmon (Data)         | Togemon (Data)                                      | Lillymon (Data)                                   |
| Betamon       | Betamon (Virus)       | Seadramon (Data)                                    | MegaSeadramon (Data)                              |
| Impmon        | Impmon (Virus)        | Devimon (Virus)                                     | Mephistomon (Virus)                               |
| Goblimon      | Goblimon (Virus)      | Ogremon (Virus)                                     | Etemon (Virus)                                    |
| Gotsumon      | Gotsumon (Data)       | Golemon (Data); Icemon (Data)                       | Gogmamon (Data); Meteormon (Data)                 |
| Hawkmon       | Hawkmon (Free)        | Aquilamon (Free)                                    | Garudamon (Free); Silphymon (Free) por Jogress    |
| Monodramon    | Monodramon (Vaccine)  | Strikedramon (Vaccine)                              | Cyberdramon (Vaccine)                             |
| Dracomon      | Dracomon (Data)       | Coredramon Azul (Vaccine); Coredramon Verde (Virus) | Wingdramon (Vaccine); Groundramon (Virus)         |
| Gomamon       | Gomamon (Vaccine)     | Ikkakumon (Vaccine)                                 | Zudomon (Vaccine)                                 |
| Gaomon        | Gaomon (Data)         | Gaogamon (Data)                                     | MachGaogamon (Data)                               |
| Gabumon Black | Gabumon Black (Virus) | Garurumon Black (Virus)                             | WereGarurumon Black (Virus)                       |

- Nos ramos, o primeiro Champion leva ao primeiro Ultimate: Golemon → Gogmamon, Icemon → Meteormon,
  Coredramon Azul → Wingdramon e Coredramon Verde → Groundramon.
- Gabumon Black é uma linha à parte da do Gabumon, com DNA e ovo próprios. Coredramon Azul e
  Coredramon Verde são os nomes de tela; os ids são `gabumonblack`, `coredramonblue` e
  `coredramongreen`, minúsculas juntas como os outros.
- Veedramon, AeroVeedramon, JewelBeemon, BlackGatomon e LadyDevimon saíram na 0.51. Um Digimon salvo
  numa delas virou o Champion da linha (ExVeemon, Stingmon ou Gatomon), com o mesmo nível, tamanho e
  grade (migration `0015`). O Hawkmon, antes provisório, tem a ficha D69.
- O Dracomon vai até dois na equipe (H24). O Vínculo Dracônico junta Coredramon Azul com Coredramon
  Verde e Wingdramon com Groundramon (H27).
- Nos dados, V-mon e Wormmon aparecem como Vaccine e Virus; vale o Free do game design.
- Vários ids da arte diferem do conteúdo, e `packages/content/src/art.ts` faz a ponte: o Stingmon
  está em `dinohumon`, o MagnaAngemon em `holyangemon` (o nome dos dados), o MegaKabuterimon em
  `atlurkabuterimon`, o Meteormon em `insekimon`, e Monodramon, Strikedramon, Cyberdramon e
  Coredramon Verde em ids genéricos cujo nome interno confere.
- Esperança e Luz usam os coeficientes de cura e escudo da D62, 1,5 vez os da D47.
- Kabuterimon suprime metade da energia que o alvo gera (H16); Togemon corta metade da cura que o alvo
  recebe enquanto o veneno dura (H17).

## Interface

- Só pt-BR no MVP. Todo texto de interface fica centralizado no conteúdo, pronto para tradução.
- No navegador, no PC e no celular. A cena principal é o jogo aberto num canto do monitor, olhado de
  relance; no celular tudo funciona, com a batalha no topo e a navegação numa barra embaixo.
- Telas: entrar; criar conta (grupo inicial, Tamer e apelido); e o jogo, com a batalha do Digimundo
  sempre à vista e os painéis de Tamer e conta, recursos (bits, poções e proteções), equipe com HP,
  rendimento do mapa, barra do chefe, próxima ação e incubadora. Uma engrenagem no canto do palco
  desliga os efeitos de impacto (tremor e poeira dos golpes) e de ambiente (o que voa no ar e a
  sombra das nuvens); a escolha fica no navegador.
- Sob a batalha abrem a tela de equipe, onde a equipe se troca e se ordena no lugar; coleção, com a
  ficha do Digimon (atributos, tamanho, afinidade, evoluções e favorito) e o Livro do
  Conhecimento, que mostra o que cada espécie conhecida faz em batalha; ovos (DNA em ovo
  ou energia, aprimoramento, favoritos, reciclagem e incubação); itens, com a poção automática, a
  loja, o DNA, a energia e os chips; Tamers, com os marcos da conta e de cada Tamer; mapas, com o
  Hub, o Digimundo e o chefe de cada um; Altares, com os tickets, as chances, a entrada, a batalha
  em curso e o relatório; e créditos.
- Sobre a batalha ficam só o nome do mapa e dois números soltos, sem selo: o **rendimento do mapa**
  (bits e DNA desde que a equipe chegou, guardado no servidor e zerado ao trocar de mapa) e o tempo até
  o chefe, com um filete que enche até ele ficar pronto. Cada um abre um balão curto ao passar o mouse ou
  tocar: o rendimento por ícones (vitórias, bits, chefes, tickets, ovos e o DNA de cada linha) e o
  chefe com a dupla e a regra do encontro. Não há mais tela de registro nem de chefe. O balão fica
  aberto enquanto o mouse está no número ou no próprio balão, que rola quando não cabe.
- O Tamer ativo aparece em campo em toda batalha, do Digimundo, de chefe e de Altar: de costas,
  atrás da equipe, com o apelido da conta em dourado sobre a cabeça. É só encenação: não tem HP nem
  barra, nunca é alvo e nada da batalha depende dele. Ele chama pelo nome, num balão, cada aliado
  que começa uma habilidade, então numa batalha sem habilidades, como a do Digimundo comum, não
  chama ninguém; dá dois pulos numa vitória; e anda atrás da equipe entre as batalhas, saindo um
  instante depois dela. No celular a luta desliza um pouco para a esquerda e ele fica rente à borda
  direita.
- A tela de créditos diz que é um projeto de fã e nomeia os detentores dos direitos. O texto final é do
  responsável.

## Arte e leveza

- `assets/` (1,3 GB) é a matéria-prima e nunca vai para o navegador. Um script prepara uma vez o que o
  jogo usa:
  - mantém só as 2 das 8 direções que a batalha usa;
  - mantém a resolução da arte, que a tela já amplia, e corta cada quadro de ação pelo próprio desenho;
    só a espécie acima do teto de memória é reduzida;
  - converte para WebP;
  - escreve o manifesto que o cliente lê.
- O cliente carrega o sprite quando o Digimon aparece e solta quando ele sai.
- O jogo inteiro desenha a 30 quadros por segundo (decisão do responsável, 2026-12-23), a batalha e as
  animações da página, e para quando a aba fica escondida.
- Meta de memória: perto de 2 MB por Digimon na tela, contra uns 20 MB do sprite original. Com o
  contorno, o preparo fica entre 0,6 e 1,1 MB nos rookies numa batalha do Digimundo (Goblimon e
  Hawkmon passam disso: 1,42 e 1,70 MB), com média de 1,5 MB nas 64 formas e teto de 2,4 MB por
  espécie: 17 saem reduzidas, a menor escala é a do MegaSeadramon (0,61); a habilidade só carrega
  na batalha de chefe. A caminhada entre batalhas carrega só nos aliados, com teto próprio de
  0,8 MB (média de 0,56 MB): quem passa dele perde nitidez só ao caminhar, e a batalha fica como
  estava. A sombra não custa memória: é o próprio quadro, desenhado de novo no chão. Medida no
  navegador na fase 6: de 1,3 a 2,3 MB para os três Digimon de uma batalha do Digimundo (uns 0,7 MB
  cada) e 2,3 MB na de chefe, com a habilidade; com a equipe no Hub, o cache fica vazio.
- O mapa e os Digimon aparecem na mesma escala: a arte no tamanho dela (1,00×) num palco de PC e a
  0,75× no celular; um palco maior que o recorte do caminho (1024 × 640 px de arte) amplia em vez de
  mostrar além dele. O caminho chega em blocos de chão de 256 px e em objetos recortados no próprio
  desenho, e o palco segura só o que está à vista e uma margem. Medido no navegador a 1440 × 900, na
  Montanha (o mapa mais pesado): de 7 a 10 MB de mapa dentro de um trecho e até uns 17 MB nos segundos
  em que dois trechos se cruzam; na Geleira e na Floresta, menos. É mais que os 4 MB do chão liso de antes,
  o preço de andar no mapa de verdade.
- O Tamer em campo usa a tira de costas que o Hub já tem (uma direção, 4 quadros parado e 8
  correndo), sem arte nova: de 0,2 a 0,5 MB conforme o Tamer.
- O Hub carrega a cidade inteira quando aparece e solta ao sair: o chão (8,9 MB), os objetos
  (6,1 MB), o Tamer em 8 direções (de 1,5 a 3,7 MB, 4 quadros parado e 8 correndo) e três NPCs.
- O ângulo de visão está em aberto no game design; o provisório é a diagonal.
- Tamers sem sprite em `assets/img/tamer` usam um sprite genérico até a arte chegar (Lacunas).

## Lacunas do game design

O que o game design ainda não define. Cada valor abaixo é **provisório**, marcado assim no código, até
o game design decidir.

| Lacuna                                          | Valor provisório                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sorteio de tamanho                              | Em centésimos, uniforme e inclusivo entre o limite inferior atual e o teto (fórmulas 1.1, BAL3). Empate de meia unidade na segunda casa segue o arredondamento do JavaScript, a homologar                                                                                                                                                                                                                                                                                                                |
| Matt                                            | O bônus de Matt vale para todo dano da equipe contra alvo com debuff de propriedade, inclusive DoT. Sangramento, Fragmentação, controle e Provocar não contam (T24; o DoT segue no DEV-10)                                                                                                                                                                                                                                                                                                               |
| Coeficiente do básico                           | `c_b = 1` para todos (candidato do GDD)                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Primeira ação                                   | Ninguém age no instante zero: o primeiro básico vem depois de um intervalo completo                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Alvos                                           | Básicos no primeiro inimigo vivo, salvo Provocar ou marca; habilidades pelo seletor de cada efeito. Inimigos atacam o slot 1 e, se ele cair, o próximo slot vivo.                                                                                                                                                                                                                                                                                                                                        |
| Habilidade com vários efeitos                   | Cura e escudo caem antes dos outros efeitos do instante (C14, H14); os demais seguem a ordem da ficha, dano antes do suporte, que cai mesmo depois que o último inimigo cai (convenção do GDD 12.43, ainda a ratificar)                                                                                                                                                                                                                                                                                  |
| Empate no mesmo milissegundo                    | Cura e escudo de habilidade dos dois lados, aliados primeiro; depois cada lado resolve o resto da sequência de habilidades e o DoT, aliados primeiro; então todos os básicos prontos, aliados primeiro e, na mesma equipe, o de maior frequência efetiva antes e depois o menor slot (PC02). Buff ou debuff aplicado no instante só vale do instante seguinte em diante (C14)                                                                                                                            |
| Arredondamento                                  | Dano, cura e escudo inteiros ao serem aplicados; HP máximo arredondado, no mínimo 1; tempos em milissegundos inteiros                                                                                                                                                                                                                                                                                                                                                                                    |
| Dano mínimo                                     | Golpe com dano bruto maior que zero causa pelo menos 1                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Duração máxima da batalha                       | 120 s; sem vencedor até lá, a batalha termina em impasse: não rende nada, e o Digimundo segue para a próxima (GAME-DESIGN-FEEDBACK DEV-05)                                                                                                                                                                                                                                                                                                                                                               |
| Executor que cai durante a habilidade           | O efeito ainda não aplicado é cancelado (H5, H14) e a janela da habilidade fica reservada, como numa interrupção (C15; DEV-06)                                                                                                                                                                                                                                                                                                                                                                           |
| Provocação                                      | Reaplicar a Provocação renova a duração da do mesmo provocador (H20, PC04; DEV-35)                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Bônus contra escudo                             | O escudo gasto é arredondado como o dano; o registro conta como absorvidos os pontos de escudo gastos, que podem passar do dano (H19, DEV-35)                                                                                                                                                                                                                                                                                                                                                            |
| Fragmentação                                    | O HP máximo cortado é arredondado, no mínimo 1; a ficha aceita até 50% por aplicação e teto acumulado abaixo de 100% (DEV-35)                                                                                                                                                                                                                                                                                                                                                                            |
| Vários golpes                                   | Com o seletor de todos os inimigos, cada golpe atinge todos; golpes com cadeia não existem. O crescimento multiplica o coeficiente, `1 + g(n − 1)`                                                                                                                                                                                                                                                                                                                                                       |
| Barragem                                        | Sorteio entre todos os vivos dos dois lados, o executor incluído, na ordem: lado do executor e depois o outro, por slot. A repetição conta por lutador em cada aplicação; o escudo segue a H11, e o igual mantém o atual; os bônus de dano e de escudo do Tamer valem (H29 a H31)                                                                                                                                                                                                                        |
| Sangramento                                     | Não dispara se o alvo cai do próprio básico nem se a batalha acabou; o bônus de dano do Tamer vale. Vários Sangramentos no mesmo básico saem na ordem em que foram aplicados (H33; DEV-35)                                                                                                                                                                                                                                                                                                               |
| Purificação                                     | Escolhe os afetados por menos pontos de HP e depois menor slot, olhando só os modificadores ativos; tira os debuffs da propriedade; os eventos seguem essa ordem (DEV-35)                                                                                                                                                                                                                                                                                                                                |
| Imunidade                                       | Bloqueia só debuff novo da mesma propriedade, sem evento ao bloquear; o que já está fica. Reaplicar renova (DEV-35)                                                                                                                                                                                                                                                                                                                                                                                      |
| Reserva de Dano                                 | A habilidade gasta a reserva na aplicação, mesmo sem alvo. Contra-ataque e Retaliação não a alimentam, só básicos e habilidades (H35; DEV-61)                                                                                                                                                                                                                                                                                                                                                            |
| Anticura e marca                                | A cura desviada (D64) vai ao aliado de menor % de HP, a Lillymon incluída, pelo HP máximo depois da Fragmentação, como uma segunda cura; entre anticuras iguais vale a regra da H10. A marca (D66) vale enquanto o DoT da Mephistomon tem tick pendente no alvo (DEV-35)                                                                                                                                                                                                                                 |
| Seletores novos                                 | O efeito "se o alvo sobreviver" fica no alvo do dano em todo seletor de alvo único; os de todos e do sorteado escolhem de novo (DEV-36)                                                                                                                                                                                                                                                                                                                                                                  |
| Gogmamon nos aliados                            | A metade da Crystal Guard sai da intensidade já limitada: `min(40; 18 + 0,03725 × SKI + 5c)`, teto de 40 nos aliados (M2U01; DEV-64)                                                                                                                                                                                                                                                                                                                                                                     |
| Energia por básico                              | Vale enquanto o buff próprio da Meteormon está ativo, mesmo com outro buff de frequência mais forte; o básico exatamente na expiração já dá a energia normal (D93.1)                                                                                                                                                                                                                                                                                                                                     |
| Acesso aos mapas                                | Só o nível de conta: 1, 10 e 20 nos Mapas 1 a 3 (PVE20), sem pedir o chefe anterior (decisão do responsável, DEV-38)                                                                                                                                                                                                                                                                                                                                                                                     |
| Digimon caído no Digimundo                      | Revive com o HP cheio depois da batalha (decisão do responsável); ganha a experiência da batalha em que caiu (BAL2)                                                                                                                                                                                                                                                                                                                                                                                      |
| Chefe                                           | Relógio de 10 min contado em tempo do Digimundo online, do começo de cada batalha comum ao fim do intervalo seguinte, só nos mapas do Digimundo. A ausência é a da HUNT6 (mais de 1 min sem requisição), e o reset zera os relógios de todos os mapas. A espera depois de uma derrota comum conta nele. O chefe chamado é a batalha seguinte à que está em curso (DEV-72, DEV-75)                                                                                                                        |
| Chefe e Digimundo                               | A batalha de chefe conta como uma batalha do Digimundo: o HP segue e as poções valem no intervalo seguinte. O impasse não rende nada, e o ciclo recomeça. Sem chefe chamado, trocar equipe, Tamer ou preset não mexe no relógio; com o chefe na fila, isso, sair do mapa ou cair antes dele desfaz o chamado e a barra segue cheia; com ele em campo, equipe e preset ficam travados, e trocar de Tamer, sair do mapa ou entrar num Altar conta como desistência e zera o relógio (B7.1, DEV-73, DEV-75) |
| Trocar equipe, Tamer ou mapa                    | Acerta antes; a batalha em curso é descartada e outra começa: na hora com outro mapa, após 2 s de caminhada com outra equipe ou Tamer. A ordem de habilidades sozinha não descarta nada. Na batalha do chefe, a equipe e a ordem de habilidades ficam travadas (DEV-73); durante o Altar, tudo é recusado (HUNT10)                                                                                                                                                                                       |
| Evolução e HP                                   | Evoluir deixa o Digimon com o HP cheio da espécie nova                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Convidados                                      | Lista de `@` e IDs do Discord na tabela `allowlist`, mantida pelo responsável; a lista vale a cada entrada, e sair dela fecha a conta sem apagar                                                                                                                                                                                                                                                                                                                                                         |
| Histórico                                       | 30 dias guardados (o fim de um Altar, para sempre), uma linha de vitórias por mapa a cada hora, gravação no máximo uma vez por minuto e até 100 linhas novas por conta em cada uma; ausência conta a partir de 10 min                                                                                                                                                                                                                                                                                    |
| DNA das linhas iniciais                         | Nenhum mapa do Digimundo: vêm do grupo inicial e do ovo do parceiro na trilha do Tamer, e a do Gabumon também do chefe do Mapa 3 (decisão do responsável, DEV-39)                                                                                                                                                                                                                                                                                                                                        |
| Altar no Alpha                                  | Níveis 20 e 75 e acesso pela conta 15 e 60, os da baseline MVP (HUNT7, HUNT9; DEV-46)                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Desconexão no Altar                             | Só conta a batalha que acaba até 20 s depois da última requisição (`HUNT_LINK_MS`); passou disso, o Altar termina na última vitória contada. O cliente pergunta a cada 10 s (DEV-46)                                                                                                                                                                                                                                                                                                                     |
| Desmaiado na sequência                          | Fica fora até o fim do Altar, a convenção do simulador na HUNT10; poção não revive (DEV-46)                                                                                                                                                                                                                                                                                                                                                                                                              |
| Poções da entrada                               | Gastas mesmo com a poção automática desligada, e nunca restituídas, nem por falha técnica (HUNT10; DEV-46)                                                                                                                                                                                                                                                                                                                                                                                               |
| Impasse no Altar                                | A batalha sem vencedor em 120 s encerra a sequência como a derrota, sem gastar ticket (DEV-05, DEV-46)                                                                                                                                                                                                                                                                                                                                                                                                   |
| Altar e relógios de chefe                       | O Altar é zona de combate: o tempo fora de combate da HUNT6 só corre depois que a equipe volta ao Hub, e a ausência de mais de 1 min zera os relógios como no Digimundo                                                                                                                                                                                                                                                                                                                                  |
| Aprimorar sem proteção                          | A confirmação da BAL4 só aparece quando a tentativa pode quebrar o ovo (do +5 em diante); antes disso a proteção não tem efeito                                                                                                                                                                                                                                                                                                                                                                          |
| Casas decimais                                  | O HP fica inteiro: cura fracionária e HP do level up sobem para o inteiro seguinte (ECO37, VIT1, BAL3, DEV-41). A XP-B e a XP-Alpha de cada abate são arredondadas para cima, com duas casas, no crédito, e o 3× do chefe do Digimundo multiplica o valor já arredondado (XP10, DEV-41)                                                                                                                                                                                                                  |
| Linha da Silphymon                              | Fica na linha do primeiro pai, como a Paildramon                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Fusão                                           | Um preset bloqueado guarda o Digimon consumido até a edição; o resultado nasce sem favorito                                                                                                                                                                                                                                                                                                                                                                                                              |
| Liberar um Digimon                              | 1.000 bits por qualquer um, sem olhar nível, estágio, grade ou tamanho (decisão do responsável, 2026-12-23); favorito e o último da conta não saem (DEV-76)                                                                                                                                                                                                                                                                                                                                              |
| XP de conta e Tamer no Alpha                    | O Tamer ativo recebe por abate a mesma XP-Alpha de cada Digimon, por decisão do responsável (2026-12-22), à frente do GDD; a conta segue na XP-B da 0.53 (XP9, XP10, T12; DEV-47)                                                                                                                                                                                                                                                                                                                        |
| Reserva na Jogress                              | A reserva de XP dos dois componentes vai somada para a do resultado, sem virar XP de progressão. A média nunca passa de C(100), porque cada componente para nele (J4, XP5; DEV-47)                                                                                                                                                                                                                                                                                                                       |
| Tamanho na tela por estágio                     | O game design não define. Cada espécie é desenhada um pouco fora da própria arte para os estágios lerem como degraus: `(alvo do estágio ÷ peso do desenho)^0,6`, nunca além de 20% para mais ou para menos, com alvos 54, 80 e 99 para Rookie, Champion e Ultimate. O peso é a raiz dos pixels opacos do desenho parado. O tamanho de nascimento multiplica por cima (DEV-50)                                                                                                                            |
| Requisito da Jogress                            | Componentes no nível 75, o da baseline MVP, mesmo com o Ultimate convencional no 45 (J7; DEV-47)                                                                                                                                                                                                                                                                                                                                                                                                         |
| Digimon acima do 100                            | A migration `0022_alpha_xp_reserve` leva ao nível 100 quem passou dele, com a experiência excedente na reserva e o HP cheio                                                                                                                                                                                                                                                                                                                                                                              |
| Progressão offline                              | Mantido no alfa por decisão do responsável (DEV-40). Offline começa 2 min depois da última requisição; a cota renova à meia-noite de Brasília; a metade é arredondada para baixo a cada acerto; a batalha começada antes do fim da cota termina e conta inteira; um acerto olha no máximo 3 dias para trás                                                                                                                                                                                               |
| Derrota no Digimundo                            | 14 s até a batalha seguinte, online ou offline: 2,4 s para a palavra, 10 s de contagem (decisão do responsável) e 1,6 s para a equipe voltar andando. Todos os Digimon da conta são curados, como no Hub (decisão do responsável). Trocar a equipe durante a contagem recomeça na hora (DEV-75)                                                                                                                                                                                                          |
| Sessão                                          | 30 dias                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Ângulo de visão                                 | Diagonal: aliados de costas, virados para cima-esquerda; inimigos de frente, virados para baixo-direita                                                                                                                                                                                                                                                                                                                                                                                                  |
| Sprite de Tamer ausente                         | Davis e Ken não têm sprite próprio em `assets/img/tamer`; os dois usam `uniforme_preto`                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Hub                                             | A cidade é o `mainCity` com a grade de andar dele. Jijimon abre a Loja, Elecmon os Ovos, Leomon os Altares e a ponte os Mapas, nos lugares escolhidos com o responsável no protótipo; só o Tamer anda, sem a equipe. Zoom do Digimundo: 1,00× no PC e 0,75× no celular                                                                                                                                                                                                                                   |
| Hub com o Digimundo rodando                     | Ir ao Hub para o Digimundo, como antes: o Tamer não fica na cidade enquanto a equipe luta no Digimundo (DEV-52)                                                                                                                                                                                                                                                                                                                                                                                          |
| Tamer em campo                                  | O game design não define. O Tamer ativo fica atrás da equipe em toda batalha, no tamanho do Hub (1,00× a arte), só como encenação. Chama só o aliado que começa uma habilidade (decisão do responsável), pula duas vezes na vitória e anda 190 ms atrás da equipe. No celular a luta desliza até 26 px para a esquerda para ele caber (DEV-53)                                                                                                                                                           |
| Retrato da conta                                | O game design não define. O jogador escolhe entre os Tamers e as espécies dos Digimon que a conta tem; sem escolha, é o Tamer ativo. O retrato escolhido fica depois que o Digimon sai da coleção (fusão, evolução ou liberação). Skins não existem (DEV-53, DEV-54)                                                                                                                                                                                                                                     |
| Ovo e DNA por linha                             | A família do ovo pintado e do frasco de DNA de cada linha (`lineArt`, em `packages/content`) foi escolhida pelo desenvolvimento (DEV-43)                                                                                                                                                                                                                                                                                                                                                                 |
| Pontos de partida                               | Iniciais no nível 5 e grade C, com aprimoramento +0 (DEV-18)                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Forma repetida na equipe                        | Quem sai abre a vaga no fim e os de trás sobem uma posição (DEV-19)                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Limite na equipe                                | Na borda do limite, empate total tira todos os empatados: com Dracomon de nível 22, 20 e 20, saem os dois de 20 (H24)                                                                                                                                                                                                                                                                                                                                                                                    |
| Cura contínua                                   | Os ticks do instante saem antes do resto, com as curas, aliados primeiro (C14, PC05)                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Ordem dentro do lote                            | No básico, as reações do alvo saem antes da passiva do próprio atacante, dos impactos adicionais dele e do Sangramento. Numa habilidade, as reações esperam o último efeito do executor, porque nada divide um multihit (H22). Uma camada arma na hora e já protege um impacto seguinte do mesmo instante. Camada própria e do Gogmamon da mesma linha no mesmo impacto: vale a mais forte, e as duas se gastam (PC02; DEV-66)                                                                           |
| Cura das passivas                               | Cura contínua e cura de passiva arredondam como a de habilidade; sem HP faltante, não registram cura. A anticura com apropriação (D64) desvia a parte impedida delas também; a transferência é uma cura nova, com o T.K. da equipe da Lillymon e sem o bônus de quem curou (TK1) (DEV-48)                                                                                                                                                                                                                |
| EHP da Sting Strike                             | Além do HP atual, da DEF, da afinidade, da resistência a dano direto e do escudo (PC10), o EHP passa pelo bônus de dano do Tamer, pela passiva de dano da Paildramon, pela Sacred Barrier e pelas guardas próprias do alvo (DEV-55)                                                                                                                                                                                                                                                                      |
| Thunder Focus                                   | Conta os básicos seguidos no mesmo inimigo desde a última habilidade; vale se o alvo da habilidade, na aplicação, é esse inimigo e a conta chegou a 2. Trocar de alvo recomeça em 1 e a habilidade zera (DEV-56)                                                                                                                                                                                                                                                                                         |
| Contra-ataque e carga                           | A carga do Grudge arma depois de todos os básicos do instante, para não fortalecer um básico simultâneo (GOB-B). O contra-ataque da Retribution sai logo depois do impacto que o dispara (PC02), no primeiro inimigo vivo e sem Provocação, mesmo com a Etemon atordoada ou no meio de uma habilidade da equipe (DEV-57)                                                                                                                                                                                 |
| Envenenamento                                   | Nenhuma Purificação ou imunidade toca o Envenenamento (H34; DEV-58)                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Contra-ataque, Retaliação e impactos adicionais | Os impactos adicionais contam como básico recebido para os modificadores de dano e para os contadores de impactos recebidos (camadas, carga, contra-ataque da Etemon), não para os contadores do atacante. Contra-ataque e Retaliação são dano direto: das reduções de básico, só o Vínculo Dracônico os corta (COR-A, DRU-A), e uma Retaliação pode responder a um contra-ataque (DEV-61)                                                                                                               |
| Recarga da Retaliação                           | O HP perdido durante a recarga de 1,8 s é descartado. Com vários agressores no mesmo instante, a Retaliação vai ao primeiro impacto resolvido na ordem da PC02 (DEV-62)                                                                                                                                                                                                                                                                                                                                  |
| Swift Wings e Provocação                        | O impacto adicional da Swift Wings respeita a Provocação e a marca da Mephistomon, como o primeiro da Aerial Arrows (HAW-B; DEV-63)                                                                                                                                                                                                                                                                                                                                                                      |
| ATK dos impactos adicionais                     | O % sobre o ATK do básico natural passa pelos multiplicadores de dano das passivas do atacante, como um básico (M2R02, M2C02; DEV-65)                                                                                                                                                                                                                                                                                                                                                                    |
| Textos de tela sem termo                        | "Direct DMG Res Down" para a resistência a dano direto reduzida, "Habilidade Ativa" e "Habilidade Passiva" na ficha, e os nomes "Gabumon Black" e "Rapidmon" (DEV-71)                                                                                                                                                                                                                                                                                                                                    |
| Ordem de habilidades e a equipe                 | Enquanto for igual à ordem de campo, a ordem de habilidades acompanha toda mudança da equipe. Depois de editada, fica como está: quem entra herda a vez de quem saiu, e quem entra numa vaga dispara por último (DEV-73)                                                                                                                                                                                                                                                                                 |

## Fases de construção

Cada fase termina num PR para `main` e deixa o projeto com testes verdes.

0. **Fundação:** monorepo pnpm, TypeScript estrito, Biome, Vitest, pacotes vazios e CI.
1. **Combate:** atributos, mitigação, afinidade e a batalha determinística com energia, sequência de
   habilidades e as sete categorias de efeito, em `packages/game`, por TDD.
2. **Ovos e coleção:** Data, troca, aprimoramento, incubadora, chocagem, evolução e fusão, em
   `packages/game`, por TDD.
3. **Digimundo:** acerto, limite offline, HP persistente, poções, derrota, experiência, chefes, mapa
   de recursos e o conteúdo da Ilha File com esquema validado.
4. **Servidor:** banco, Discord, lista de convidados, conta com grupo inicial e todas as rotas do jogo.
5. **Assets:** o script de preparo, o manifesto e a medição de memória.
6. **Cliente:** telas em React no PC e no celular, encenação em PixiJS, resumo da volta e créditos.
7. **Conformidade com o GDD 0.40:** o motor, o conteúdo, o servidor e o cliente nas regras da 0.40;
   o que ela deixa em aberto entra como provisório e vira item em `docs/GAME-DESIGN-FEEDBACK.md`.
8. **Conformidade com o GDD 0.45:** economia, ovos, incubação, progressão, offline, desafio, equipe e
   presets da 0.41 à 0.45, absorvendo o PR #17; as decisões do responsável de 2026-12-03 (poções em
   sequência e oito Tamers no alfa); e a calibração provisória das recompensas por inimigo.
9. **Conformidade com o GDD 0.47:** HP derivado, chefes do Digimundo, Mapa 1 com as cinco linhas
   novas, Champions com supressão e anticura, Jogress, a economia aprovada por abate e as convenções
   BAL.
10. **Conformidade com o GDD 0.51:** as regras de combate H18 a H36, os Ultimate do Mapa 1, os Mapas
    2 e 3 com as suas linhas e os seus chefes, os bosses da B5 à B7, as duas Dracomon na equipe e o
    elenco de 64 formas, da 0.48 à 0.51.
11. **Conformidade com o GDD 0.53:** recompensas pela XP-B e pela ECO33, níveis por encontro e acesso
    por nível de conta, poções da ECO10, derrota para chefe da B7.1, fila de ovos de chefe, dez presets
    bloqueáveis e as regras de combate D13, C14, C15, H4, H10, H33 e T24, da 0.52 à 0.53.
12. **Conformidade com o GDD 1.3:** Altares por ticket da 0.54 no lugar da caverna; progressão Alpha
    da 1.1 (nível máximo 100, reserva de XP, XP-Alpha e evolução no 20 e no 45); as oito passivas
    dos Rookie iniciais, a TT-A e as habilidades candidatas GC01 a GC03 da 1.2 e da 1.3.
13. **Conformidade com o GDD 1.5:** GC01 a GC03 aprovados, as habilidades e passivas dos Champion
    iniciais (CH01 a CH08), o T.K. nas curas de passiva (TK1) e as auras por linha (PAS21) da 1.4; a
    classificação por elemento e subespécie da 1.5 entra na ficha com um cadastro provisório (DEV-51).
14. **Conformidade com o GDD 1.9:** os Ultimate iniciais da 1.6 (UT01 a UT07) e as quinze formas do
    Mapa 1 da 1.7 à 1.9 (M1R, M1C e M1U), com o DoT linear e o Envenenamento; status de qualquer
    origem nas passivas (PAS14), o Digital Hazard como DEF↓ e ATK↑ (PAS22), o T.K. na cura desviada
    (TK1 na D64) e o cadastro oficial da classificação.
15. **Conformidade com o GDD 1.18:** as fichas Alpha das 64 formas pela ALN8, sem a ELN; as regras
    complementares PC01 a PC12; as passivas dos Mapas 2 e 3, com as reações logo depois do impacto e
    a encenação delas no cliente (camada, impacto adicional, Retaliação, ATK em sequência e aura); e
    a localização PT-BR da 1.18 na tela, da 1.10 à 1.18.
16. **Alfa 1:** hospedagem e os testers jogando.

## Roteiro depois do MVP

Ficou fora do MVP por escopo, não por decisão de produto. O código do MVP não fecha a porta para
nenhum destes.

| Etapa      | O que entra                                                                                                                                                                                                            |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alfa 2     | Ranking pelo maior nível de Tamer, com empate para quem chegou primeiro. Mercado (abaixo). Chat global e de guilda, com denúncia, silêncio e banimento pelo responsável. Guilda com nome, líder, até 20 membros e chat |
| Beta       | Entrar com Google; inscrição com fila de espera; mais áreas da Ilha File e as regiões seguintes dos dados                                                                                                              |
| Depois     | Ver as ideias guardadas abaixo                                                                                                                                                                                         |
| Lançamento | Vendas, só depois de confirmar o alcance da permissão de uso da marca; trava de idade                                                                                                                                  |

**Mercado (Alfa 2).** Não existe troca direta entre jogadores; tudo passa pelo mercado, em bits.

- Vende-se: ovos (com grade e aprimoramento visíveis), Digimon fora da equipe, chips e proteções.
  DNA e energia não.
- Contra a inflação:
  - imposto sobre a venda, cobrado do vendedor e destruído;
  - taxa de anúncio pequena e sem devolução;
  - anúncio que expira em 48 h;
  - limite de anúncios ativos por jogador.
- Fora do mercado, poções e o custo da fusão também tiram bits do jogo.

**Ideias guardadas:**

- Treino: o jogador põe Digimon fora da equipe para treinar e ganhar nível, gastando um recurso novo,
  talvez fome ou amizade, para não virar spam.
- Trilha de progressão da conta: mais incubadoras, limite offline maior.
- Requisitos de evolução no estilo Digimon World e missões de evolução (GDD 9).
- Estágio Mega e fusões de três ou mais Digimon.
- Rodízio de chefes por mapa.
- Equipamentos para Digimon e Tamer.
- Versão brilhante (shiny).
- Compra de Tamers e outras opções de Cash Shop, a decidir pelo game design (GDD 12.20).
