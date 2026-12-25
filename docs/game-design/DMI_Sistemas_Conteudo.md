# Digital Masters Idle — Sistemas e Conteúdo

**Revisão 1.20 | 25/12/2026 | Alpha/Beta — 64 fichas ratificadas**

## Revisão 1.20 — deliberações de bosses e ENE04 (25/12/2026)

Aprovado para desenvolvimento; não implica implementação ou homologação. Prevalece sobre referências históricas de MVP/Alpha incompatíveis. BOSS01–05 e BOSS07 ratificados; BOSS06 (dificuldade/composição) adiado. Chips continuam universais até deliberação específica.

- BOSS01: encontro automático ao completar 600 s de atividade online elegível no mapa; sem clique, sem sorteio, sem backlog. Proposta operacional para homologação: concluir e pagar batalha convencional corrente antes de iniciar boss; não bloquear automação com pop-up de compra. Novo ciclo após resolução do boss. Sem bosses offline.
- BOSS02: por integrante, DNA da espécie Rookie de origem, média (m+4) × [1+0,5 min(1,(s−1)/29)], s é número da vitória atual no streak de volume, começando em 1. Inteiro garantido e Bernoulli da fração. Sem drop direto de energia.
- BOSS03: ovo +0 por integrante, sorteio independente com p=0,05+0,005(m−1), M1–M10. Fila INV17. Grade por contador e de vitórias anteriores desde último reset de qualidade: e=0–143 D/C/B/A/S 49/30/15/5/1; 144–287 C/B/A/S pesos 30/15/5/1 normalizados por 51; 288–431 B/A/S pesos 15/5/1 por 21; 432–575 A/S pesos 5/1 por 6; ≥576 S garantido se houver drop. Ambos os ovos usam estado anterior à recompensa; após consolidar drops, se houver S, e=0, senão e+=1. Ovo S por conversão não reseta. Grades convencionais preservadas. A fronteira usa vitórias anteriores, conforme tabela ratificada.
- BOSS04: XP por integrante = XP convencional aplicável ao nível × [3+min(s−1,9)/9]; Bits = sorteio convencional do nível × [5+2 min(s−1,9)/9]. Crédito universal preservado; arredondamento final conforme precisão vigente, detalhes de crédito inteiro a homologar.
- BOSS05: uma rolagem independente por vitória, p=0,10+0,05(m−1)+0,0025 min(s,20), M1–M10; primeira vitória já recebe 0,25 pp; M10 máximo 60%. Expansão além M10 pendente. Ticket universal, demais regras HUNT8 preservadas.
- BOSS07: dois contadores vinculados ao mapa, volume e qualidade; vitórias acumuladas, não necessariamente consecutivas. Derrotas comuns/boss não avançam nem resetam. Hub, Altar, entrada/saída e vigência do farm offline preservam. Offline sem farm ativo por mais de 3600 s reseta ambos; até 3600 s preserva. Troca efetiva de mapa reseta ambos, mediante pop-up mostrando bônus e progresso de qualidade, cancelamento imediato e confirmação bloqueada 5 s. Cancelar não reseta. Drop S direto reseta somente qualidade. Persistência/atomicidade e relógio após esgotar cota offline a homologar (contar período sem farm ativo).
- HUNT6/BOSS07-E: relógio de disponibilidade por mapa pausa fora de atividade elegível, inclusive Hub, outro mapa e offline; ausência contínua ≥600 s reseta o relógio daquele mapa; retorno antes disso retoma. Não transferir progresso. Não avançar durante boss. Esta tolerância não altera buffs, streaks nem automaticamente a regra de retomada de combate interrompido por desconexão (homologar separadamente).
- ENE04: DNA é recurso por espécie, energia de aprimoramento por subespécie (não elemento), distinta da energia de combate ENG. Converter 1 DNA em 1 energia da subespécie do Rookie correspondente, sem Bits; reciclar ovo na subespécie do Rookie do ovo, quantidades INV3 preservadas; aprimorar ovo exclusivamente com energia correspondente. Sem energia genérica para novas operações. Dez categorias aprovadas no cadastro: Aquatic, Demon, Insect, Celestial, Beast, Dragon, Plant, Rock, Bird, Fire. Migração de saldo genérico legado pendente de decisão; não apagar nem converter arbitrariamente. Custos e chances preservados. Chips evolutivos permanecem universais até decisão sobre especialização, fontes, receitas e migração.


Documentos oficiais: [Digimon e Combate](Digimon_Combate.md), [Sistemas e Conteúdo](DMI_Sistemas_Conteudo.md), [Fórmulas Universais](Digimon_Formulas_Universais_Transicao.md), [Localização](DMI_Localizacao.md), [Índice](Digimon_Game_Design_Consolidado.md).

**Mapa de referências:** a numeração original do GDD é preservada: §§3–7 e Apêndice A em Digimon e Combate (exceto AQ-O1–AQ-O7 e BAL1–BAL4, em Sistemas e Conteúdo §7); §§2, 8–12 em Sistemas e Conteúdo. Referências legadas a GDD designam esse conjunto de dois documentos. IDs permanecem estáveis.


## Estado da implementação — 23/12/2026 (candidato a publicação)

Fonte: dmi-mudancas-2026-12-23.md, Parte 2; Parte 1 apenas para detalhar o comportamento relatado. Esta seção distingue implementação relatada de design ratificado. As regras anteriores citadas abaixo continuam como referência de design até deliberação; não são descrição fiel do candidato. Não houve inspeção de código nem homologação nesta revisão.

- **DEV-75 — divergência de B7/B7.1, PROG11–20 e recuperação:** derrota no Digital World convencional ou boss, inclusive offline quando aplicável, cura gratuitamente todos os Digimon da coleção e retoma o mesmo mapa. Contagem visível 10 s; espera real relatada 14 s incluindo encenação. Recompensas anteriores preservadas; derrota não paga vitória. Derrota contra boss zera sua barra. Retorno ao Hub também cura toda a coleção. Custo direto nulo e recuperação gratuita temporária ratificados; duração relatada e risco de exploração a homologar.
- **Online/offline — divergência de HUNT6/PROG11–20:** aba aberta em segundo plano/minimizada rende integralmente e avança barra do boss; fechamento, suspensão, desligamento, perda de conexão ou descarte da aba contam como offline. Farm offline relatado como existente; OFF01 ratifica cota e multiplicador; reconexão pendente. Não inferir avanço de barra offline.
- **HUNT5 — fluxo histórico relatado (substituído pelo acionamento automático 1.20):** botão de boss enfileira encontro após terminar e pagar a batalha corrente; sem poções, oferecer compra ou prosseguir. Se equipe cair antes de iniciar boss, barra permanece cheia e é necessário solicitar novamente. Disponibilidade garantida de 600 s preservada.
- **DEV-47 — divergência de BAL2/XP9/XP10:** Tamer ativo recebe a mesma XP por inimigo que cada Digimon (crédito único); conta mantém XP-B por enquanto, pois desbloqueia mapas. XP e níveis existentes não são recalculados. Unificação futura ratificada em XP02; migração pendente.
- **DEV-73 — formação:** arrastar cartas altera posição; fila de skills independente; troca/retirada de Digimon na mesa. Alterar equipe, posição ou Tamer no Digital World convencional reinicia encontro com novos inimigos, sem pagamento do encontro interrompido. Evolução de integrante em campo reinicia encontro. Durante boss, equipe, posições e fila bloqueadas; tentativa de troca de Tamer ainda conta como desistência. Ratificação pendente; não estender automaticamente a Altars.
- **DEV-76 — divergência de INV16:** liberação permanente por 1.000 Bits, com confirmação; proibida para integrante da equipe, favorito ou último Digimon. Valor ratificado em 24/12; ver INV16.
- **Jogress:** interface removida temporariamente no candidato, sem novo local ou data. Receitas e regras de design preservadas; decisão de publicar sem acesso à fusão pendente.
- **DEV-74 — Knowledge Book / Livro do Conhecimento:** espécies já possuídas ou derrotadas, atributos, ativa e passiva; preenchimento retrospectivo parcial. Gabumon comum derrotado anteriormente pode exigir nova vitória. Papéis tanque/DPS/suporte dependem de classificação das 64 formas, ainda não entregue. Coleção destaca integrantes e mostra ativa/passiva na prévia.
- **Admin:** consulta de contas convidadas, Digimon, ovos, itens, presença e histórico; ações retidas 30 dias, término de cada Altar indefinidamente segundo relato. Comunicação aos jogadores e política de retenção pendentes de decisão; não equivale a aprovação jurídica.
- **Desempenho:** candidato limitado a 30 FPS sem opção. Teste em monitor 144 Hz, percentual de um núcleo, Digital World ativo: Chrome 74→22, Edge 96→35, Brave 62→23, Firefox 144→53. Resultados relatados, não garantia universal. Melhorias responsivas, sombras, barra de poções, menu de incubadora e animação Rapidmon relatadas.


## 1. Convenções e autoridade

Aplicam-se as convenções e estados de aprovação de [Digimon e Combate §1](Digimon_Combate.md). Este documento é a referência operacional para conteúdo, aquisição, progressão e economia.

## 2. Visão, escopo e elenco inicial

**Confirmado:** o time decidiu migrar de One Piece para Digimon, como jogo de fã. Segundo o responsável, a equipe obteve permissão da Bandai e direitos de uso das imagens. O escopo da permissão não foi verificado aqui; regras anteriores de RMT, comércio e monetização não devem ser presumidas autorizadas nem mantidas automaticamente. Não se está avaliando juridicamente a licença neste documento.

**Confirmado:** foco em jogo idle de celular. **Candidatos herdados:** navegador/computador, Digital World automático como loop central, bosses/dungeons mais longos, PvP e multiplayer, otimização e tempo investido relevantes. Confirmar se a visão permanece.

**Princípio de design recomendado para reaproveitamento:** o poder é inerente ao personagem; a dificuldade é inerente ao desafio. O conteúdo não deve alterar arbitrariamente o dano de uma ação em condições idênticas. O FRC global havia sido descartado e não é reintroduzido nesta transição.

**D1** — **Aprovado.** Escolha de grupo temático inicial e um Tamer associado; Terriermon é parceiro de Guilmon. A escolha não impõe composição permanente.

**D2** — **Aprovado.** Priorizar coerência temática com a obra, sem aprovação em bloco de sugestões de grupos.

**D3** — **Aprovado.** Grupos inspirados no anime, Tamers distintos favorecem o parceiro sem exigir sua presença; quatro duplas vigentes abaixo.

**D4** — **Em aberto.** Investigação de alternativas de grupos iniciais e disponibilidade de assets; não inferir disponibilidade nem novos starters. Shoutmon/Ballistamon, Starmons e Cutemon permanecem candidatos condicionados a assets (0.51 §12.18–12.19), não requisitos do MVP.

**D5** — **Aprovado.** Direção de escopo condicionada à disponibilidade de sprites/animações; verificar inventário real de assets.

**D6** — **Aprovado.** Patamon + Salamon integra os iniciais.

| Grupo | Digimon | Tamers | Identidade |
| --- | --- | --- | --- |
| Adventure | Agumon / Gabumon | Tai / Matt | Bruiser + debuff DEF |
| Adventure 02 | V-mon / Wormmon | Davis / Ken | Versatilidade Free + lentidão |
| Tamers | Guilmon / Terriermon | Takato / Henry | Básicos, Berserk e interrupção |
| Esperança e Luz | Patamon / Salamon | T.K. / Kari | Cura e escudo |

**PROG10** — **Aprovado.** Os oito Tamers estão disponíveis no MVP. Aquisição/desbloqueio de novos Tamers fica fora do MVP.

## 7. Aquisição, aprimoramento e regras de progressão associadas

Evolução, qualidade e Jogress: ver [Digimon e Combate §7](Digimon_Combate.md).

**AQ-O1** — **Aprovado.** 100 DNA da espécie + 1.000 Bits por ovo dessa espécie, sorteio de grade uma vez na conversão, INV17.

**AQ-O2** — **Aprovado.** 1 DNA → 1 energia de aprimoramento da subespécie do Rookie correspondente, sem Bits, conforme ENE04; alternativa à criação de ovo.

**AQ-O3** — **Aprovado.** Distribuição e faixas abaixo. Sorteio uniforme dentro da faixa após aprimoramento; sem pity aprovado.

| Grade | Chance de conversão MVP | Faixa +0 | Faixa +5 | Tamanho +10 |
| --- | ---: | --- | --- | ---: |
| D | 49% | 80–110 | 95–110 | 110 |
| C | 30% | 92–122 | 107–122 | 122 |
| B | 15% | 105–135 | 120–135 | 135 |
| A | 5% | 118–148 | 133–148 | 148 |
| S | 1% | 130–160 | 145–160 | 160 |
| SS | 0% (futuro) | 150–170 | 160–170 | 170 |
| SSS | 0% (futuro) | 170–180 | 175–180 | 180 |

**AQ-O4** — **Aprovado.** Tabela de custos e chances por tentativa preservada. +1 a +5 sem quebra; consumir energia da subespécie do ovo em cada tentativa. Probabilidades mutuamente exclusivas, sem distinção D–S. Ver Q12/ECO24/BAL4 e Fórmulas.

| Destino | Energia/tentativa | Sucesso | Falha | Quebra |
| --- | ---: | ---: | ---: | ---: |
| +1 | 10 | 100% | 0% | 0% |
| +2 | 15 | 95% | 5% | 0% |
| +3 | 25 | 90% | 10% | 0% |
| +4 | 40 | 85% | 15% | 0% |
| +5 | 65 | 80% | 20% | 0% |
| +6 | 100 | 71% | 25% | 4% |
| +7 | 150 | 62% | 30% | 8% |
| +8 | 200 | 53% | 35% | 12% |
| +9 | 250 | 44% | 40% | 16% |
| +10 | 300 | 35% | 45% | 20% |

**AQ-O5** — **Aprovado.** Proteção disponível na Altar; não exigir pagamento real. ECO24/BAL4 definem consumo e seleção.

**AQ-O6** — **Aprovado.** Eclosão gratuita +0..+10 via incubação INV10–12, não imediata. Sorteio uniforme e tamanho permanente; Rookie nível 1 (BAL1).

**AQ-O7** — **Aprovado.** Starters predeterminados nível 5, tamanho 100%, grade C (maior compatível), sem sorteio. Upgrade técnico inicial não inferido. Três slots desbloqueados desde início.

**BAL1** — **Aprovado.** Eclodidos Nv1 com HP cheio; starters Nv5 com HP cheio. Jogress segue J4 e nasce com HP cheio. Level up conserva percentual de HP atual; evolução recupera integralmente o HP (VIT1).

**BAL2** — **Aprovado.** Em vitória, cada integrante vivo ao início recebe integralmente a XP base aplicável, inclusive se derrotado durante a luta; desmaiados antes do início não recebem XP. Conta e Tamer ativo recebem uma vez cada, independentemente da quantidade de integrantes elegíveis (XP9). No MVP o valor x é idêntico entre progressões; a unificação futura de XP-Alpha está aprovada (XP10); conta XP-B temporária no candidato. KO mútuo integral PvE é derrota, sem recompensa de vitória.

**BAL3** — **Aprovado.** Tamanho individual persistido com duas casas decimais, arredondando sempre para cima qualquer fração além da segunda casa (teto decimal). Aplicar no resultado persistido da operação, não em etapas intermediárias. Mesma política para média de tamanho J5, XP média J4 e cura fracionária ECO37. Utilizar tamanho persistido nos atributos e INV13.

**BAL4** — **Aprovado.** checkbox de proteção antes da tentativa de aprimoramento. Se desmarcada, exigir pop-up de confirmação antes de tentar sem proteção. Se marcada e estoque insuficiente, mostrar pop-up de aviso; não executar tentativa desprotegida silenciosamente. Se o jogador optar por prosseguir sem proteção, aplicar confirmação de tentativa desprotegida. Proteção consumida somente se impedir quebra, com regressão de um nível conforme ECO24; energia paga em cada tentativa executada. Não consumir recursos ao cancelar. Fluxo de interface e atomicidade a homologar.

## 8. Progressão e jornada

**XP1** — **Aprovado.** XP no MVP: Digital World convencional e bosses intermitentes de Digital World. Altars por tickets não concedem XP (HUNT11). PvP sem XP no MVP.

**XP3** — **Aprovado (Alpha/Beta).** Digimon: nível inteiro 1–100, level up automático; XP excedente armazenada conforme XP5. Conta e Tamer fora desta revisão, sem novo cap.

**XP4** — **Aprovado.** XP01/XP02/XP03: custo 10(N+9)² até Nv100; a partir de N=100, 120.000 XP por nível exclusivamente para conta e Tamers, sem cap. Digimon cap 100, reserva XP5. Inicialização e crédito conforme XP5/XP9.

**XP8** — **Aprovado (meta Alpha/Beta).** Starter Nv5 → Nv20 em 1–2 dias e Nv5 → Nv100 em 14–21 dias. Perfil de referência: 6 h online/dia, 6 h offline/dia a 50% (OFF01, PROG12–14), 300 abates por hora equivalente, conteúdo apropriado. Meta de quatro níveis/h permanece exclusiva da baseline MVP; não é meta vigente para Digimon no Alpha. Tempos por nível não incluem materiais ou interrupções; validar com conteúdo real.

**XP9** — **Aprovado.** XP base integral a cada Digimon elegível, sem divisão por contribuição ou número de integrantes; conta e Tamer ativo recebem uma vez cada, não nx (BAL2). Alpha permite power leveling pelas regras normais, sem penalidade por diferença de nível. Unificação futura aprovada (XP10).

**XP10** — **Aprovado.** XP01/XP02: XP-Alpha = XP-B / [2,5364219200190843 + 8,360798180803648 × max(0,(M−5)/95)]. Unificar futuramente o crédito base de conta, Tamer e Digimon; candidato DEV-47 mantém conta XP-B temporariamente, Tamer igual ao Digimon, sem recálculo retroativo. Normalizador 95 fixo; precisão e migração a homologar. Boss conforme BOSS04, Altar zero.

**XP5** — **Aprovado.** Preservar todo excedente após level up; múltiplos níveis por crédito até o cap. Inicialização sem parcial: conta/Tamer Nv1=0, starter Nv5=5.340, eclodido Nv1=0. Alpha: XP de progressão do Digimon limitada a C(100), todo excesso (inclusive último crédito) persistido integralmente em reserva ilimitada e sem expiração, sem efeito de poder; XP histórica total = progressão + reserva. Uso futuro da reserva (prestígio/aumento de cap) não aprovado; não converter automaticamente. J4/J10: regra de média preservada para XP de progressão; tratamento da reserva na fusão em aberto, não descartar nem converter por inferência. Precisão de crédito e persistência a homologar.

**XP7** — **Aprovado.** Elegibilidade resolvida por BAL2; XP de derrota não inferida.

Conta, cada Tamer e cada Digimon têm progressões distintas. Regra de crédito único preservada (XP9/BAL2); integração futura de XP-Alpha em conta/Tamer aprovada; migração pendente. Ausência de Tamer ativo não gera crédito de Tamer. Jogress J4/J10 não ajusta retroativamente XP de conta/Tamers.

**PROG1** — **Aprovado.** Início hands-on, exploração, reorganização e otimização; sem cliques repetitivos ou penalizar idle; autonomia crescente.

**PROG2** — **Aprovado.** Trilha de conta a cada 10 níveis até 100 no MVP; níveis ilimitados.

**PROG3** — **Aprovado.** Trilha de cada Tamer a cada 25 níveis até 100 no MVP.

**PROG4** — **Aprovado.** Recompensas de conta da tabela aprovada abaixo.

**PROG5** — **Aprovado.** Resgate manual único por conta/marco ou conta/Tamer/marco, sem expiração; não reiniciar ao trocar Tamer.

**PROG6** — **Aprovado.** Recompensas Tamer da tabela abaixo, ovo A parceiro no nível 100; entrega +0 sem custo de DNA/Bits, resgate manual único sem expiração, respeitando INV17.

**PROG7** — **Aprovado.** Coleções temáticas com recompensas pós-MVP.

**PROG9** — **Aprovado.** Sem obrigações diárias ou sequência de login no MVP.

| Nível da conta | Recompensa |
| ---: | --- |
| 10 | 20 Small HP Potions |
| 20 | 2.000 Bits |
| 30 | 10 chips evolutivos |
| 40 | 20 Medium HP Potions |
| 50 | 5.000 Bits |
| 60 | 20 chips evolutivos |
| 70 | 20 Large HP Potions |
| 80 | 10.000 Bits |
| 90 | 30 chips evolutivos |
| 100 | 1 proteção de ovo |

| Nível de cada Tamer | Recompensa |
| ---: | --- |
| 25 | 2.000 Bits |
| 50 | 10 chips evolutivos |
| 75 | 5.000 Bits |
| 100 | 1 ovo grade A do parceiro canônico |

| Tamer | Espécie do ovo A |
| --- | --- |
| Tai | Agumon |
| Matt | Gabumon |
| Davis | V-mon |
| Ken | Wormmon |
| Takato | Guilmon |
| Henry | Terriermon |
| T.K. | Patamon |
| Kari | Salamon (Rookie da linha de Gatomon) |

Totais da conta até 100: 17.000 Bits, 60 chips, 60 poções (20 de cada Small/Medium/Large), uma proteção. Cada Tamer: 7.000 Bits, 10 chips, um ovo A. Caso os oito estejam disponíveis e completem as trilhas: 73.000 Bits, 140 chips, 60 poções, uma proteção e oito ovos A no total combinado. São créditos únicos, não drops recorrentes. Entrega do ovo A +0 sem custo de DNA/Bits, faixa 118–148, conforme PROG6/INV17. Não conceder ovo S, nem sortear novamente o grade garantido.

**PROG8** — **Adiado (pós-MVP).** Tutorial/jornada guiada fora do MVP; direção de referência na revisão 0.52 arquivada.

**PROG11** — **Aprovado.** Offline convencional relatado no candidato; OFF01 aprova parâmetros abaixo, implementação/homologação pendentes.

**PROG12** — **Aprovado.** Somente Digital World convencional offline; sem bosses ou Altares offline.

**PROG13** — **Aprovado.** OFF01: 50% das recompensas convencionais online.

**PROG14** — **Aprovado.** OFF01: limite de 6 h/dia por conta.

**PROG15** — **Adiado (pós-MVP).** Benefício pago futuro fora do MVP; possibilidade de 100% das recompensas offline, sem preço ou cota adicional definidos.

**PROG16** — **Aprovado.** OFF01: consumo integral de poções e, quando implementados, Revives; sem desconto offline.

**PROG17** — **Adiado (pós-MVP).** Referência provisória Alpha: derrota integral interrompe Digital World offline, recuperação no Hub e sem reinício automático.

**PROG18** — **Adiado (pós-MVP).** Referência provisória Alpha: renovação diária em horário fixo do servidor, sem acumular saldo; horário/fuso em aberto.

**PROG19** — **Adiado (pós-MVP).** Referência provisória Alpha: início automático ao desconectar durante Digital World; desconexão durante boss leva a Digital World automático sem bosses, detalhes a definir.

**PROG20** — **Adiado (pós-MVP).** Referência provisória Alpha: entrega automática ao reconectar, com relatório.

OFF01 prevalece sobre a baseline sem offline. Aba aberta em segundo plano rende integralmente; offline convencional conforme PROG11–16. Reconexão, reset diário e falta de consumíveis ainda pendentes; incubação em tempo real INV12; relógios de boss não avançam offline.

## 9. Economia e recursos

**POT01 / ECO-P02–04 — Aprovado.** Preservar preços e curas ECO37, conversão 100 DNA + 1.000 Bits ECO11 e liberação INV16. Nenhum outro serviço pago em Bits aprovado atualmente; não abrir revisão geral de preços.

**REV01/REV02 — Aprovado para implementação futura.** Revives de 1%/50%/100% do HP máximo por 50/500/1.000 Bits. O primeiro permite retomar sem interromper o farm. Substituir recuperação gratuita quando o sistema estiver pronto; até lá DEV-75 tem custo direto zero. Nomes, prioridade, momento de uso, falta de estoque, derrota total, Hub e integração com Altares ainda pendentes. Não inferir implementação.

**BIT02 — Referência de teste.** Linhagem Gabumon → Garurumon → WereGarurumon → MetalGarurumon teórico, tamanho 160%; Mega projetado com 675 pontos e distribuição proporcional ao Ultimate, não ficha aprovada. Cenário: 300 abates/h, uma poção e um Revive de 50 Bits por batalha, recuperação nominal de 25% HP por poção. Não é medição de combate; não pressupõe que 1% de revive + uma poção restaure saúde suficiente. Sem necessidade de testar tamanhos menores nesta etapa.


**ECO1** — **Aprovado.** Bits é a moeda convencional.

**ECO2** — **Aprovado.** Bits no MVP: Digital World convencional e bosses de Digital World, além dos marcos de progressão aprovados. Altars por tickets não concedem Bits (HUNT11).

**ECO3** — **Aprovado.** Consumo de Bits no MVP: compra de poções e conversão de DNA em ovos. Não incluir outros consumíveis de loja neste escopo inicial; tickets exclusivamente por bosses de Digital World (HUNT8).

**ECO4** — **Aprovado.** Poções de cura absoluta e uma poção percentual final de 50% do HP máximo.

**ECO5** — **Aprovado.** Comércio entre jogadores fora do MVP.

**ECO6** — **Aprovado.** Moeda premium e Cash Shop fora do MVP.

**ECO7** — **Aprovado.** Cinco categorias de poções, valores vigentes ECO37.

**ECO8** — **Aprovado.** Preços de 30/75/180/375/600 Bits, parâmetros iniciais aprovados, revisáveis após validação integrada.

**ECO9** — **Aprovado.** Auto Potion global da party, com ativação e limiar de HP restante por slider em incrementos de 10 pontos percentuais, padrão 100%. MVP não permite escolher prioridade de poções (ECO10); configuração personalizada prevista para Alpha/Beta, fora do MVP.

**ECO10** — **Aprovado.** Somente entre combates, nunca durante luta. Priorizar aliados vivos em ordem de campo, recuperando cada um até atingir ou superar o limiar ECO9 ou acabar estoque, depois passar ao próximo. Consumir sempre maior categoria disponível: Ultimate → Superior → Large → Medium → Small, mesmo se outra categoria curar mais ou houver desperdício. Não reviver, não exceder HP disponível, não comprar automaticamente. Sem estoque, não interromper automaticamente Digital World. Consumo instantâneo, sem ampliar intervalo normal de 2 s (Digi-C11). Prioridade personalizável será revisada no Alpha.

**ECO11** — **Aprovado.** Converter 100 DNA de uma espécie em um ovo dessa espécie custa também 1.000 Bits, independentemente do grade sorteado.

**ECO12** — **Aprovado.** Conversão 1:1 em energia da subespécie correspondente, sem Bits. Eclosão gratuita; aprimoramento com energia correspondente e proteção quando aplicável.

**ECO13 / ECO13.1** — **Aprovado.** BIT01: referência de poupança online de pelo menos 50% da receita bruta após manutenção simulada; substitui metas brutas antigas de 3.000/9.000/24.000 Bits/h. Não é garantia individual.

**ECO14** — **Aprovado.** Bits e DNA creditados à conta uma vez por inimigo abatido, sem multiplicação pelo número de Digimons da equipe; equipe ganha eficiência por abates. Não altera crédito integral de XP por Digimon.

**ECO15** — **Aprovado.** BIT01: dimensionar manutenção de poções e Revives em conjunto; meta de poupança online de 50%. Sem indexação automática; validar consumo real.

**ECO18** — **Aprovado.** DNA da espécie desejada: 150 unidades/h como referência central de aquisição inicial (100 em 40 min); faixa desejada 100–200/h, correspondente a 60–30 min, não garantia.

**ECO19** — **Aprovado.** DNA com drops frequentes e baixa variabilidade, evitando frustração antes da conversão de ovos. Probabilidade e quantidade por abate ECO34; produtividade efetiva a validar.

**ECO21** — **Aprovado.** Evolução convencional para Champion: 20 chips, além do nível mínimo 20.

**ECO22** — **Aprovado.** Evolução convencional para Ultimate: 90 chips; nível mínimo segue E11 (45 Alpha, 75 na baseline MVP). Requisitos particulares e Jogress permanecem separados. Recalibração dos custos no Alpha pendente.

**ECO24** — **Aprovado.** Consumir uma proteção somente quando uma rolagem de quebra é efetivamente impedida; ovo preservado e aprimoramento atual −1 (piso zero). Sucesso/falha simples não consomem proteção. Energia gasta em toda tentativa, sem mudança de chances.

**ECO25** — **Aprovado.** Chips e proteções obtidos na mesma atividade de desafio evolutivo, sem necessidade de escolher um recurso em detrimento do outro.

**ECO26** — **Adiado.** Diferenciação econômica por dificuldade/atributo da Altar somente no Alpha. No MVP as seis Altars têm recompensas idênticas; aceitar ausência de vantagem econômica direta na dificuldade superior (HUNT11).

**ECO27** — **Aprovado.** A conta inicia com 1.000 Bits.

**ECO28** — **Aprovado.** A conta inicia com 20 Small HP Potions.

**ECO29** — **Aprovado.** Demais poções, DNA de todas as espécies, energia por subespécie, chips evolutivos, proteções de ovos e tickets de Altar começam zerados.

**ECO30** — **Aprovado.** Bits e recursos econômicos são compartilhados pela conta, independentemente do Digimon ou Tamer equipado; não há saldos individuais desses recursos. A progressão individual de XP permanece inalterada.

**ECO31** — **Aprovado.** Sem limite de armazenamento definido pelo game design para Bits, DNA, energia por subespécie, chips evolutivos, proteções de ovos, poções e tickets de Altar (HUNT8).

**ECO32** — **Aprovado (referência de validação).** 300 abates creditáveis/h em Digital World convencional (12 s/abate equivalente), sujeito a homologação. A referência anterior de 180 abates/h em Digital World de desafio está substituída para a Altar por tickets; produtividade será medida por entradas, vitórias e recompensas.

**ECO33** — **Aprovado.** BIT03-B/ECO-P01: média B(N)=130+2,5(N−1), sem teto; sorteio uniforme inclusivo de floor(0,9B) a ceil(1,1B). Média exata; arredondamento pode ampliar marginalmente a faixa. Boss conforme BOSS04. Ver Fórmulas §7.

**ECO34 / DNA01 / DNA02-A–C** — **Aprovado.** Cada inimigo convencional abatido concede DNA da própria espécie, uma vez à conta (ECO14), sem zero. Preservar sorteio base X=1/2/3 com 60/30/10%. Para mapa de índice inteiro m≥1, bônus b=0,3(m−1); conceder floor(b) unidades garantidas e uma unidade adicional com probabilidade b−floor(b), em sorteio independente de X. Média 1,5+0,3(m−1). Objetivo: compensar batalhas mais longas na progressão, sem garantia de produtividade por hora. M1 inalterado; pesos de espécies PVE2/PVE5 preservados. Não aplicar aos bosses (HUNT2) nem aos Altares. Mapas futuros são projeções, não aprovação de conteúdo. Homologação de produtividade pendente.

| Mapa | 1 DNA | 2 DNA | 3 DNA | 4 DNA | 5 DNA | 6 DNA | Média |
|---|---:|---:|---:|---:|---:|---:|---:|
| M1 | 60% | 30% | 10% | — | — | — | 1,50 |
| M2 | 42% | 39% | 16% | 3% | — | — | 1,80 |
| M3 | 24% | 48% | 22% | 6% | — | — | 2,10 |
| M4 | 6% | 57% | 28% | 9% | — | — | 2,40 |
| M5 | — | 48% | 36% | 14% | 2% | — | 2,70 |
| M6 | — | 30% | 45% | 20% | 5% | — | 3,00 |
| M7 | — | 12% | 54% | 26% | 8% | — | 3,30 |
| M8 | — | — | 54% | 33% | 12% | 1% | 3,60 |
| M9 | — | — | 36% | 42% | 18% | 4% | 3,90 |
| M10 | — | — | 18% | 51% | 24% | 7% | 4,20 |

**DNA03 / ENE01–02 — Aprovado.** Preservar grades universais AQ-O3, fontes de energia exclusivamente por conversão de DNA e reciclagem de ovos (AQ-O2/INV3), conversão 1:1 e valores de reciclagem vigentes. Sem drop direto de energia.

**ENE03 — Em observação.** Preservar custos, chances e proteções de AQ-O4–5. Relato do MVP: um jogador obteve três ou quatro ovos +10 usando apenas uma proteção; não constitui estimativa populacional. Medir tentativas, quebras, energia, proteções e tempo por sucesso antes de alterar regras.

**ENE04 — Futuro.** Discutir segregação da energia por subespécie de Digimon; nenhuma taxonomia, migração de estoques ou regra de conversão especializada aprovada. Energia genérica permanece vigente.

**INC01 — Em análise pela equipe.** Possível incubadora adicional; INV11 permanece vigente, sem alteração de capacidade ou tempos.

**DNA04 — Adiado.** Sustentabilidade integrada, demanda por Digimon fortes e Marketplace serão avaliados quando houver conteúdo e dados suficientes.

**ECO37** — **Aprovado.** Valores de cura e preços vigentes abaixo. Cura fracionária persistida com duas casas decimais, arredondando para cima conforme BAL3, limitada ao HP faltante. Ultimate cura 50% do HP máximo derivado.

| Poção | Cura vigente | Preço Bits |
|---|---:|---:|
| Small HP Potion | 100 HP | 30 |
| Medium HP Potion | 300 HP | 75 |
| Large HP Potion | 800 HP | 180 |
| Superior HP Potion | 2.000 HP | 375 |
| Ultimate HP Potion | 50% HP máximo derivado | 600 |

Altar por tickets deve ser acessível antes da evolução-alvo, com dificuldade e produtividade a validar. Sustentabilidade: sem novas restrições econômicas no MVP; medir produtividade, custo de poções, energia/h e tempos de aquisição/aprimoramento. Não confundir metas/h com garantias.

## 10. Inventário, coleção e incubação

**INV1** — **Aprovado.** Recursos acumuláveis organizados por categoria, sem limite de quantidade ou pilha (ECO30–31); estoque compartilhado por conta.

**INV2** — **Aprovado.** Inventário de ovos com capacidade de 100 ovos simultâneos, excluindo ovos em incubadoras.

**INV3** — **Aprovado.** Reciclagem de ovos em energia da subespécie do Rookie do ovo, por grade, inclusive seleção múltipla; tabela abaixo.

**INV4** — **Aprovado.** Retorno independente do aprimoramento; não devolver DNA, Bits ou energia investidos. Ex.: D +2 e D +0 retornam igualmente 10 energias.

**INV5** — **Aprovado.** Armazenamento de Digimon ilimitado, incluindo os equipados.

**INV6** — **Aprovado.** Duplicatas permitidas na coleção; cada Digimon tem identidade individual persistente.

**INV7** — **Aprovado.** Party de até três Digimon de formas atuais distintas. Mesma linhagem em formas diferentes é permitida; duas cópias da mesma forma são proibidas mesmo com tamanho/grade/nível distintos, salvo exceção explícita H24 (Dracomon até dois). Jogress distintas coexistem conforme J13.

**INV8** — **Aprovado.** Ovos e Digimon favoritos protegidos contra descarte acidental. Jogress de favorito exige confirmação reforçada J2 (5 s).

**INV9** — **Aprovado.** Dez presets de equipes por conta no MVP (desenvolvimento em paralelo com UI).

**INV10** — **Aprovado.** Incubação por grade conforme tabela abaixo; substitui eclosão imediata.

**INV11** — **Aprovado.** Uma incubadora disponível inicialmente por conta; incubadoras adicionais e forma de aquisição a definir futuramente.

**INV12** — **Aprovado.** Incubação gratuita, em tempo real, inclusive com jogo fechado, independente do Digital World; ovo em incubação deixa de ocupar o inventário. Não pode ser retirado, aprimorado ou reciclado. Eclosão automática disponibiliza Digimon na coleção, sem equipá-lo automaticamente.

**INV13** — **Aprovado.** Após evolução que gere formas duplicadas na formação, resolver por nível, tamanho, grade original, nessa ordem; empate total remove ambas. Sem aviso prévio; pop-up de motivo após remoção exige fechamento manual. A retirada afeta somente a formação, sem remover o Digimon da coleção nem alterar XP, tamanho, grade ou evolução. Preserve os slots dos demais e a independência entre formação e ordem de skills (C16). Não use ordem de aquisição, slot ou identidade como desempate adicional.

**INV14** — **Aprovado.** Preset guarda identidades individuais, formação, ordem de skills, Tamer e auto potion (limiar global e ativação; prioridade fixa ECO10 no MVP). Aplicação fora de combate. Impedir duplicata de forma ao editar, salvo H24; se preset se tornar inválido por evolução/Jogress ou outra perda de elegibilidade, bloquear aplicação integral e permitir correção; não aplicar parcialmente. Informar conflito, preservar configuração até edição. Dez presets INV9.

**INV15** — **Aprovado.** ECO16 revisado: 30–60 min para obter o primeiro ovo (DNA e Bits), antes da incubação. Sem exceção de incubação para o primeiro ovo.

**INV16** — **Aprovado.** DEV-76/ECO-P03: liberação permanente por 1.000 Bits, com confirmação; não permitir integrante equipado, favorito ou último Digimon. Não devolver DNA, energia ou tempo. Valor preservado.

**INV17** — **Aprovado.** Inventário cheio impede conversão em ovo sem consumir DNA/Bits; recompensas de marcos aguardam resgate. Todos os ovos de boss entram em fila de resgate, mesmo havendo espaço; espécie, grade e +0 definidos no drop e persistidos sem novo sorteio. Sem expiração; ordem de aquisição (mais antigos primeiro). Tela acessível ao clicar no relógio do boss explica funcionamento do encontro e inclui botão Resgatar ovos. Resgate transfere até preencher capacidade disponível; restantes ficam na fila; se já cheio ao clicar, pop-up informa inventário cheio. Digital World e acumulação continuam; atomicidade/idempotência a homologar. Escopo global/por mapa da fila na interface a definir.

| Grade | Energia retornada | Tempo de incubação (vigente) |
| --- | ---: | ---: |
| D | 10 | 30 min |
| C | 20 | 1 h 20 min |
| B | 30 | 3 h 30 min |
| A | 50 | 9 h |
| S | 100 | 24 h |

Tempos aprovados na tabela, não extrapolar para SS/SSS. Ovo +0..+10 pode entrar em incubadora livre, libera imediatamente vaga do inventário; uma incubadora permite 100 ovos na mochila mais um incubando. Incubação continua mesmo desconectado, eclode automaticamente para coleção ilimitada, sem equipar. Tamanho sorteado na faixa do grade/aprimoramento e persistido conforme BAL3; eclodido Nv1 HP cheio (BAL1); grade original preservado. Recompensa de ovo não é perdida nem marcada resgatada se não houver vaga. Favoritos não podem ser reciclados enquanto protegidos; liberação conforme INV16.

Exemplos: Gabumon + Garurumon + WereGarurumon é permitido; Garurumon + Garurumon não. Evolução permanente não é bloqueada por colisão de forma. Após evoluir, comparar as duas identidades que agora compartilham a mesma forma atual: (1) remover a de menor nível; (2) se níveis iguais, remover a de menor tamanho; (3) se ambos iguais, remover a de menor grade original do ovo (D<C<B<A<S no MVP); (4) se todos iguais, retirar as duas. A retirada é somente da formação, nunca da coleção, sem perda de XP, tamanho, grade ou evolução. Não usar ordem de aquisição, slot ou identidade como desempate adicional. O pop-up posterior informa motivo da remoção por sobreposição e precisa ser fechado manualmente. Não há aviso prévio de conflito. Preservar slots dos demais integrantes e independência entre formação e ordem de habilidades (C16).

Presets referenciam ID do indivíduo, não espécie; validar INV14 na edição e aplicação. UI/UX e atomicidade de validação a homologar.

## 11. PvE — Digital World, Altar e bosses

**B1** — **Aprovado.** Bosses intermitentes usam combate avançado; energia inicial B6; Altars por tickets também usam combate avançado.

**B2** — **Aprovado.** Gatilho por tempo ativo de Digital World, não por abates; HUNT5/HUNT6.

**B3** — **Aprovado.** Derrota exclusivamente por desistência ou equipe toda desmaiada; sem timeout automático. KO mútuo integral em PvE = derrota sem recompensa de vitória (C14/BAL2). Destino B7/B7.1.

**B4** — **Aprovado.** Vitória de boss intermitente retorna automaticamente ao Digital World anterior.

**B5** — **Aprovado (desmaio); Substituído (tamanho Altar).** ID histórico homônimo: desmaiados indisponíveis até recuperação no Hub, exceto preparação inicial da Altar HUNT10; vitória/poção comum não revive; item de ressurreição fora do MVP. O tamanho antigo de boss de Altar não é vigente; 120% conforme HR1–HC3. Preservar distinção dos dois sentidos do ID.

**B6** — **Aprovado.** Regra universal: todo combate com energia começa bilateralmente em 60/100, salvo determinação explícita em contrário. Digital World convencional não tem energia nem skills. Testes de balanceamento usam E60 bilateral; não testar E0 ou assimetria sem pedido explícito.

**B7** — **Aprovado.** Boss de Digital World: derrota/desistência retorna ao Hub e recuperação B7.1; vitória retorna ao Digital World B4. Altar: regras específicas HUNT10/HUNT11, incluindo retorno ao Hub apenas ao encerrar sequência e ticket consumido somente na vitória.

**PVE18** — **Aprovado.** Mapa 2 montanhoso; Digital World com Gotsumon, Hawkmon e Monodramon; boss com dois Dracomon idênticos Rookie Nv15, tamanho 100%, E60 bilateral; formação e ordem de skills indiferentes. Caminhos: Gotsumon→Golemon→Gogmamon; Hawkmon→Aquilamon→Garudamon; Monodramon→Strikedramon→Cyberdramon; Dracomon→Coredramon Azul→Wingdramon ou Coredramon Verde→Groundramon. Nenhuma Jogress além de Paildramon e Silphymon aprovada no MVP.

**PVE19** — **Aprovado.** DNA e ovo únicos de Dracomon, escolha irreversível entre os caminhos no momento da evolução Champion. Boss concede 10 DNA totais garantidos e duas rolagens independentes de ovo de 5% (9,75% de ao menos um, 0,25% de dois), conforme HUNT2. Diferenciação visual dos dois Rookie é proposta de arte, não alteração de stats/afinidade.

**PVE20** — **Aprovado.** Níveis inteiros por encontro de Digital World convencional: M1 1–5, M2 10–15, M3 20–25, sorteio uniforme de um nível compartilhado por todos os inimigos do encontro. Tamanho 100%, todos Rookie. Acesso por nível mínimo da conta: 1/10/20 respectivamente. Pesos e quantidade PVE2/PVE5/PVE6/PVE14.

**B7.1** — **Aprovado.** Vitória retorna automaticamente ao mapa, HP mantido, poções e descarte de efeitos conforme Digi-C11/ECO10; derrota conforme DEV-75 vigente, sem recompensa, novo ciclo. Derrota não reseta streak. Desistência equivale a derrota.

**PVE1** — **Aprovado.** inimigos e jogadores compartilham a mesma definição por forma, orçamento, distribuição, atributos, nível, tamanho, afinidade, intervalos, energia, habilidades e fórmulas; no Alpha, também as passivas conforme PAS17. Não criar multiplicador oculto exclusivo de inimigos. Parâmetros do encontro (nível, tamanho, quantidade, passivas aplicáveis e configuração explícita) podem variar. Digital World convencional permanece sem skills e sem barra, com básicos e, no Alpha, passivas aplicáveis; Altars/bosses usam combate avançado; Digital World offline conforme OFF01. Inimigos comuns dos três mapas têm tamanho 100% (PVE20).

**PVE2** — **Aprovado.** composição, formação e ordem de skills sorteadas independentemente por padrão; conteúdo explicitamente desenhado pode sobrescrever a geração. Espécies de cada mapa com pesos exatos iguais (1/3), sem reposição dentro do encontro convencional; nível compartilhado sorteado PVE20. A formação e a ordem de skills permanecem independentes, conforme C16.

**PVE3/PVE4** — **Aprovado.** Três espécies Rookie em cada um dos três mapas convencionais. M1 floresta: Tentomon Vaccine, Palmon Data, Betamon Virus; M2 PVE18; M3 PVE21. Nove espécies comuns; limite não imposto aos bosses/Altars.

**PVE5** — **Aprovado.** encontros convencionais sem formas repetidas, exceto exceções explicitamente desenhadas. Para as três espécies, há 7 subconjuntos não vazios, 15 formações consecutivas distintas e 51 configurações com ordens de skills independentes. Pesos iguais sem reposição PVE2.

**PVE6/PVE14** — **Aprovado.** antes da primeira eclosão da conta, probabilidades do Digital World Mapa 1 de 1/2/3 inimigos = 80%/20%/0%; após a primeira eclosão, marco permanente, 35%/50%/15%. Médias de 1,2 e 1,8 inimigo por encontro. Não exigir equipar o Digimon para alterar a distribuição. Mapas 2 e 3: 0/2⁄3/1⁄3 para 1/2/3 inimigos respectivamente, média 7/3. A regra de primeira eclosão aplica-se exclusivamente ao M1.

**PVE7/PVE12/PVE13/PVE13.1/PVE13.2** — **Aprovado.** Boss M1 Goblimon posição 1, Impmon posição 2, ambos Rookie nível 5 tamanho 100%; skill Impmon→Goblimon; energia 60/100 bilateral. Não programar derrota obrigatória; drops HUNT2–4, frequência HUNT5.

**PVE8–PVE11** — **Aprovado (direção).** Linhas do Mapa 1 conforme fichas finais D52–D67; direção qualitativa de supressão coletiva/ignorar escudo substituída pelas fichas individuais (D57/D64). Betamon transição para maior dependência de SKI; Impmon backline por marca em Mephistomon; Goblimon ATK Down, Ogremon dano/ATK Down, Etemon coletivo/Taunt. Não reintroduzir candidatos superados.

**PVE21** — **Aprovado.** gelo/neve; Digital World convencional de Gomamon (Vaccine), Gaomon (Data) e Gabumon (Black) (Virus), todos Rookie no intervalo Nv20–25 conforme PVE20. Público-alvo: equipes Champion; acesso com Rookie permitido, assumindo risco, respeitado o nível mínimo de conta 20 (PVE20), sem exigir evolução Champion.

**PVE22** — **Aprovado.** Boss M3 Icemon Data + Garurumon convencional Data, Champion nível 25 (afinidade atualizada D44 na 0.53). PVE22.1/22.2 e B6. IceDevimon reservado para futuro via Impmon/DemiDevimon, sem receita aprovada.

**PVE22.1** — **Aprovado.** Ambos nível 25, tamanho 120%; Icemon posição 1, Garurumon posição 2.

**PVE22.2** — **Aprovado.** Ordem de skills Fox Fire (Garurumon) → Iceball Bomb (Icemon), energia inicial bilateral 60/100 (B6).

**PVE23** — **Aprovado.** Bosses evoluídos concedem DNA e ovos do Rookie de origem (Icemon→Gotsumon; Garurumon→Gabumon); aplicar HUNT2/3/8 conforme mapa e streak.

**TERM1** — **Aprovado.** Digital World = mapas convencionais de XP, Bits e DNA com bosses intermitentes. Altar = dungeon/desafio de entrada limitada por ticket, voltada a recursos evolutivos, não Digital World irrestrito. Ver HUNT7/HR1–HC3. Não transferir automaticamente regras de boss de Digital World às Altars.

**HUNT1** — **Aprovado.** Espécies de boss de Digital World têm aquisição inicialmente vinculada aos bosses no MVP; outras fontes de DNA podem surgir futuramente. Não impor exclusividade permanente.

**HUNT2** — **Aprovado.** Aplicar BOSS02/03 da revisão 1.20: DNA por integrante, ovos independentes, Egg Streak e fila INV17.

**HUNT3** — **Aprovado.** Aplicar BOSS04 da revisão 1.20: multiplicadores sobre recompensas convencionais do nível de cada integrante.

**HUNT4** — **Aprovado.** Bosses de Digital World não concedem chips nem proteção; concedem ticket conforme HUNT8, além de HUNT2/3. Recompensas de Altar em HUNT11; não aplicar por analogia recompensas de boss de Digital World.

**HUNT5** — **Aprovado.** Disponibilidade garantida e acionamento automático após 600 s ativos online, conforme BOSS01; sem backlog; novo ciclo após resolução. Não aplicar a Altars.

**HUNT6** — **Aprovado.** Relógios por mapa, pausa fora de atividade elegível, reset após ausência contínua de 600 s; sem avanço offline ou durante boss. Ver BOSS07-E. Desconexão durante encontro: regra de retomada a homologar separadamente.

Offline convencional conforme OFF01; reconexão e demais detalhes PROG17–20 pendentes.

### 11.1 Altars por tickets

**HUNT7** — **Aprovado.** Seis desafios de entrada limitada por ticket universal: três Rookie e três Champion, separados por afinidade Vaccine/Data/Virus. Uma única batalha avançada contra a dupla fixa do mesmo estágio, Nv20/Nv75 (baseline MVP; níveis das Altars e acessos do Alpha a revisar, não alterar por analogia com E11), tamanho 120%, E60 bilateral (B6). Sem ondas preliminares no MVP. Preparação por counters de afinidade e mecânicos; não exigir trio integral de vantagem. Regras operacionais HUNT8–HUNT13; não aplicar relógio de Digital World nem taxas antigas ECO35/36.

| ID | Estado | Dificuldade / atributo | Frente (slot 1) | Retaguarda (slot 2) | Ordem de skills | Identidade |
|---|---|---|---|---|---|---|
| **HR1** | Aprovado | Rookie Vaccine | Tentomon | Terriermon | 2→1 | Interrupção de Terriermon; Tentomon protege e causa dano (baseline MVP sem supressão). Alpha: TEN-A suprime energia; recalibragem da Altar pendente. |
| **HR2** | Aprovado | Rookie Data | Gotsumon | Gaomon | 1→2 | DEF e Bleed |
| **HR3** | Aprovado | Rookie Virus | Guilmon | Betamon | 1→2 | Pressão ofensiva |
| **HC1** | Aprovado | Champion Vaccine | Greymon | Angemon | 1→2 | Dano coletivo e cura |
| **HC2** (HC2-A) | Aprovado | Champion Data | Golemon | Seadramon | 1→2 | Defesa progressiva e burst |
| **HC3** (CV2) | Aprovado | Champion Virus | Coredramon Verde | Garurumon (Black) | 2→1 | Proteção da frente e dano crescente com HP faltante do executor |

Fichas vigentes §5; nenhum bônus oculto de boss (PVE1). Composições aprovadas para design, não homologação definitiva de dificuldade. Validar em E60 bilateral conforme B6, incluindo HC2-A ainda não simulada na rodada de seleção.

**HUNT8** — **Aprovado.** Ticket universal por conta, inicial zero, ilimitado, sem expiração; uma rolagem independente por vitória conforme BOSS05; fonte exclusiva bosses de Digital World.

**HUNT9** — **Aprovado.** Desbloqueio simultâneo das três Altars Rookie com conta Nv15 e das três Champion com conta Nv60. Apenas nível de conta; sem requisito de vitória anterior, restrição de estágio, cooldown ou limite diário. Formação válida de um a três Digimon, conforme INV7/H24/J13, inclusive desfalcada.

**HUNT10** — **Aprovado.** Preparar formação, ordem de skills e Tamer antes da confirmação de entrada; bloquear alterações durante o desafio. Na primeira entrada, reviver Digimon desmaiados com 1 HP; utilizar poções disponíveis na prioridade ECO10 (maior categoria, ordem de campo) para tentar atingir 100% HP, independentemente do limiar normal; se estoque insuficiente, avisar e permitir entrada com HP restante. Poções efetivamente consumidas constituem custo de preparação; restituição por falha técnica a homologar. Selecionar número X de vitórias desejadas ou repetir até consumir todos os tickets. Contabilizar apenas vitórias; interromper na primeira derrota, desistência, desconexão, falha técnica, saldo insuficiente ou meta cumprida. Entre vitórias de uma sequência, não retornar ao Hub: manter HP atual, descartar efeitos, aplicar poções conforme transição aprovada (Digi-C11/ECO10; recuperação por poções), 2 s em condições normais; energia reinicia E60 em cada combate. Desmaiados não são revividos por poções; ressurreição com 1 HP na preparação inicial. Convenção do simulador: nas repetições, desmaiados permanecem indisponíveis até Hub (validar aplicação de B5 na homologação). Ao encerrar a sequência, retorno ao Hub com ressurreição e cura integral gratuita. Desconexão durante Altar encerra imediatamente, sem tolerância de 60 s de HUNT6: sem progresso offline, ticket preservado e sem recompensa se tentativa não concluída; reconexão no Hub. Falha técnica comprovada preserva/restitui ticket. Vitória já consolidada não pode ser duplicada; consumo e entrega de recompensa devem integrar transação única, idempotência e casos de corrida a homologar por Desenvolvimento/QA. Não aplicar B4 (retorno automático ao Digital World) a Altars.

**HUNT11** — **Aprovado.** Toda vitória concede duas rolagens independentes: (a) quantidade TOTAL de chips genéricos, 1/2/3/4/5 com probabilidades 40/30/15/10/5%; (b) uma proteção de ovo com chance 33%, nenhuma com 67%. Mínimo 1 chip (não somar um chip extra à tabela); máximo 5 chips e 1 proteção simultaneamente. Mesma distribuição nas seis Altars. Sem XP, Bits, DNA, ovos, tickets ou outras recompensas de Altar; sem pity, sem recompensa parcial e sem recompensa na derrota/desistência. Nenhuma diferenciação de drops no MVP; revisão no Alpha (ECO26).

**HUNT12** — **Aprovado.** Interface própria de Altars. Antes da confirmação, mostrar composição, formação, skills, nível, tamanho, custo, recompensas e probabilidades exatas; energia inicial pode ser omitida (B6 universal). Pop-up informa consumo somente após vitória e permite configurar X vitórias ou todos os tickets. Aviso de HP incompleto HUNT10. Relatório de conclusão: resultado, duração, recompensas, tickets restantes e opção de repetir.

**HUNT13** — **Aprovado (referência de validação).** Medir ciclo completo de obtenção de tickets, preparação e combate, não somente tempo em Altar. Faixas preliminares de vitória (mesmo estágio/nível e condições comparáveis; não critérios rígidos): equipe em desvantagem 5–30%; trio aleatório 100% tamanho 35–65%; equipe preparada com counters 75–95%; equipe otimizada com tamanho elevado 95–100%. Prioridade de intervenção: formação/ordem, composição, nível/tamanho mediante aprovação, ficha individual somente por problema universal. Aceitar menor produtividade que metas antigas e ausência de incentivo econômico direto à dificuldade superior no MVP; revisão no Alpha. H5 (validação integrada) pendente para Desenvolvimento e QA, incluindo HC2-A e economia de tickets. Não confundir aprovação de parâmetros com homologação.


## 12. Estado de implementação e pendências

64/64 fichas Alpha aprovadas; PC01–PC12 ratificadas conceitualmente. HT01–HT16 e PA01–PA14 permanecem aguardando implementação, balanceamento e testes; backlog no PR Summary. Não inferir homologação do motor nem aprovação de conteúdo novo. PS21 dispensada; nenhuma nova simulação nesta revisão. Cleanse genérico e Redirect sobre seletores complexos serão especificados quando houver ficha. Conteúdo Mega, novas Jogress, plataformas, comércio/RMT e outras expansões não são aprovados por esta revisão.

**SIM1:** preservar simulador, roster, exportação de fichas e testes reproduzíveis; limite computacional é censura, não derrota.
