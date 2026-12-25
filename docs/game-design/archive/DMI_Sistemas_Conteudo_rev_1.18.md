# Digital Masters Idle — Sistemas e Conteúdo

**Revisão 1.18 | Alpha/Beta — 64 fichas ratificadas**

Documentos oficiais: [Digimon e Combate](Digimon_Combate_rev_1.18.md), [Sistemas e Conteúdo](DMI_Sistemas_Conteudo_rev_1.18.md), [Fórmulas Universais](Digimon_Formulas_Universais_rev_1.18.md), [Localização](DMI_Localizacao_rev_1.18.md), [Resumo PR](https://github.com/guilhermedkdk/digital-masters-idle/pull/38).

**Mapa de referências:** a numeração original do GDD é preservada: §§3–7 e Apêndice A em Digimon e Combate (exceto AQ-O1–AQ-O7 e BAL1–BAL4, em Sistemas e Conteúdo §7); §§2, 8–12 em Sistemas e Conteúdo. Referências legadas a GDD designam esse conjunto de dois documentos. IDs permanecem estáveis.

## 1. Convenções e autoridade

Aplicam-se as convenções e estados de aprovação de [Digimon e Combate §1](Digimon_Combate_rev_1.18.md). Este documento é a referência operacional para conteúdo, aquisição, progressão e economia.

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

Evolução, qualidade e Jogress: ver [Digimon e Combate §7](Digimon_Combate_rev_1.18.md).

**AQ-O1** — **Aprovado.** 100 DNA da espécie + 1.000 Bits por ovo dessa espécie, sorteio de grade uma vez na conversão, INV17.

**AQ-O2** — **Aprovado.** 1 DNA → 1 energia genérica de aprimoramento, sem Bits, válida para todos os ovos no MVP. Conversão alternativa à criação de ovo; não receber ambos. Famílias específicas fora do MVP.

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

**AQ-O4** — **Aprovado.** Tabela de custos e chances por tentativa. +1 a +5 sem quebra. Custos não cumulativos; energia genérica consumida em cada tentativa. Probabilidades mutuamente exclusivas, sem distinção D–S. Ver Q12/ECO24/BAL4 e Fórmulas.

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

**BAL2** — **Aprovado.** Em vitória, cada integrante vivo ao início recebe integralmente a XP base aplicável, inclusive se derrotado durante a luta; desmaiados antes do início não recebem XP. Conta e Tamer ativo recebem uma vez cada, independentemente da quantidade de integrantes elegíveis (XP9). No MVP o valor x é idêntico entre progressões; a integração da nova XP de Digimon com conta/Tamer no Alpha permanece em aberto (XP10). KO mútuo integral PvE é derrota, sem recompensa de vitória.

**BAL3** — **Aprovado.** Tamanho individual persistido com duas casas decimais, arredondando sempre para cima qualquer fração além da segunda casa (teto decimal). Aplicar no resultado persistido da operação, não em etapas intermediárias. Mesma política para média de tamanho J5, XP média J4 e cura fracionária ECO37. Utilizar tamanho persistido nos atributos e INV13.

**BAL4** — **Aprovado.** checkbox de proteção antes da tentativa de aprimoramento. Se desmarcada, exigir pop-up de confirmação antes de tentar sem proteção. Se marcada e estoque insuficiente, mostrar pop-up de aviso; não executar tentativa desprotegida silenciosamente. Se o jogador optar por prosseguir sem proteção, aplicar confirmação de tentativa desprotegida. Proteção consumida somente se impedir quebra, com regressão de um nível conforme ECO24; energia paga em cada tentativa executada. Não consumir recursos ao cancelar. Fluxo de interface e atomicidade a homologar.

## 8. Progressão e jornada

**XP1** — **Aprovado.** XP no MVP: Digital World convencional e bosses intermitentes de Digital World. Altars por tickets não concedem XP (HUNT11). PvP sem XP no MVP.

**XP3** — **Aprovado (Alpha/Beta).** Digimon: nível inteiro 1–100, level up automático; XP excedente armazenada conforme XP5. Conta e Tamer fora desta revisão, sem novo cap.

**XP4** — **Aprovado.** Curva universal quadrática nas Fórmulas, ID XP4; mesmos custos para conta, Tamer e Digimon. Conta e cada Tamer começam Nv1; starters Nv5, eclodidos Nv1 (BAL1). XP acumulada inicial correspondente ao nível, sem parcial (XP5).

**XP8** — **Aprovado (meta Alpha/Beta).** Starter Nv5 → Nv20 em 1–2 dias e Nv5 → Nv100 em 14–21 dias. Perfil de referência: 6 h online/dia, 6 h offline/dia a 50% (hipótese, PROG12–14), 300 abates por hora equivalente, conteúdo apropriado. Meta de quatro níveis/h permanece exclusiva da baseline MVP; não é meta vigente para Digimon no Alpha. Tempos por nível não incluem materiais ou interrupções; validar com conteúdo real.

**XP9** — **Aprovado.** XP base integral a cada Digimon elegível, sem divisão por contribuição ou número de integrantes; conta e Tamer ativo recebem uma vez cada, não nx (BAL2). Alpha permite power leveling pelas regras normais, sem penalidade por diferença de nível. Valores de crédito de conta/Tamer não recalibrados nesta rodada (XP10).

**XP10** — **Aprovado (Alpha/Beta).** XP de Digimon por abate convencional depende exclusivamente do nível inimigo M: XP-Alpha (XP-B dividido por 2,7 + 8,9 × max(0,(M−5)/95)), conforme Fórmulas §5. Normalizador 95 fixo até revisão deliberada; precisão de duas casas decimais, ponto de arredondamento a homologar. Boss de Digital World 3× por integrante (HUNT3); Altar sem XP (HUNT11). Conta/Tamer: impacto e política de crédito na transição a avaliar separadamente; preservar regra de distribuição XP9/BAL2 e baseline XP-B para essas progressões até revisão explícita.

**XP5** — **Aprovado.** Preservar todo excedente após level up; múltiplos níveis por crédito até o cap. Inicialização sem parcial: conta/Tamer Nv1=0, starter Nv5=5.340, eclodido Nv1=0. Alpha: XP de progressão do Digimon limitada a C(100), todo excesso (inclusive último crédito) persistido integralmente em reserva ilimitada e sem expiração, sem efeito de poder; XP histórica total = progressão + reserva. Uso futuro da reserva (prestígio/aumento de cap) não aprovado; não converter automaticamente. J4/J10: regra de média preservada para XP de progressão; tratamento da reserva na fusão em aberto, não descartar nem converter por inferência. Precisão de crédito e persistência a homologar.

**XP7** — **Aprovado.** Elegibilidade resolvida por BAL2; XP de derrota não inferida.

Conta, cada Tamer e cada Digimon têm progressões distintas. Regra de crédito único preservada (XP9/BAL2); integração dos valores de XP-Alpha nas progressões de conta/Tamer em aberto. Ausência de Tamer ativo não gera crédito de Tamer. Jogress J4/J10 não ajusta retroativamente XP de conta/Tamers.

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

**PROG11** — **Adiado (pós-MVP).** Digital World offline fora do MVP; direção para eventual Alpha.

**PROG12** — **Adiado (pós-MVP).** No eventual Alpha, somente Digital World convencional offline, sem bosses/combate avançado.

**PROG13** — **Adiado (pós-MVP).** Referência provisória Alpha: 50% das recompensas do Digital World efetivo.

**PROG14** — **Adiado (pós-MVP).** Referência provisória Alpha: 6 h/dia por conta.

**PROG15** — **Adiado (pós-MVP).** Benefício pago futuro fora do MVP; possibilidade de 100% das recompensas offline, sem preço ou cota adicional definidos.

**PROG16** — **Adiado (pós-MVP).** Referência provisória Alpha: poções consumidas integralmente.

**PROG17** — **Adiado (pós-MVP).** Referência provisória Alpha: derrota integral interrompe Digital World offline, recuperação no Hub e sem reinício automático.

**PROG18** — **Adiado (pós-MVP).** Referência provisória Alpha: renovação diária em horário fixo do servidor, sem acumular saldo; horário/fuso em aberto.

**PROG19** — **Adiado (pós-MVP).** Referência provisória Alpha: início automático ao desconectar durante Digital World; desconexão durante boss leva a Digital World automático sem bosses, detalhes a definir.

**PROG20** — **Adiado (pós-MVP).** Referência provisória Alpha: entrega automática ao reconectar, com relatório.

No MVP só há Digital World enquanto o jogo está aberto e conectado; desconexão não produz recompensas nem progresso de combate. Incubação continua em tempo real (INV12). HUNT6 rege desconexões e relógios de Digital World; HUNT10 rege desconexão na Altar. Regras offline provisórias não são requisitos de implementação do MVP.

## 9. Economia e recursos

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

**ECO12** — **Aprovado.** Converter DNA em energia genérica (1:1) sem custo em Bits. Eclosão gratuita, aprimoramento com energia e, quando aplicável, proteção.

**ECO13 / ECO13.1** — **Aprovado.** Metas brutas de Digital World comum: 3.000/9.000/24.000 Bits/h, respectivamente Rookie nível 5, Champion nível 20 e Ultimate nível 75. Solo, tamanho 100%, sem modificadores, conteúdo apropriado e otimizado para cada referência, não necessariamente mesmo mapa. Altars adicionais separadas.

**ECO14** — **Aprovado.** Bits e DNA creditados à conta uma vez por inimigo abatido, sem multiplicação pelo número de Digimons da equipe; equipe ganha eficiência por abates. Não altera crédito integral de XP por Digimon.

**ECO15** — **Aprovado.** Meta de custo operacional de poções de 10–25% da receita bruta em Digital World apropriado, principalmente early game. Não é regra de cobrança, limite, imposto, nem obrigação. Equipes eficientes podem gastar menos, conteúdo difícil mais; custos tendem a ficar triviais em níveis altos. Sem indexação automática de preço por nível.

**ECO18** — **Aprovado.** DNA da espécie desejada: 150 unidades/h como referência central de aquisição inicial (100 em 40 min); faixa desejada 100–200/h, correspondente a 60–30 min, não garantia.

**ECO19** — **Aprovado.** DNA com drops frequentes e baixa variabilidade, evitando frustração antes da conversão de ovos. Probabilidade e quantidade por abate ECO34; produtividade efetiva a validar.

**ECO21** — **Aprovado.** Evolução convencional para Champion: 20 chips, além do nível mínimo 20.

**ECO22** — **Aprovado.** Evolução convencional para Ultimate: 90 chips; nível mínimo segue E11 (45 Alpha, 75 na baseline MVP). Requisitos particulares e Jogress permanecem separados. Recalibração dos custos no Alpha pendente.

**ECO24** — **Aprovado.** Consumir uma proteção somente quando uma rolagem de quebra é efetivamente impedida; ovo preservado e aprimoramento atual −1 (piso zero). Sucesso/falha simples não consomem proteção. Energia gasta em toda tentativa, sem mudança de chances.

**ECO25** — **Aprovado.** Chips e proteções obtidos na mesma atividade de desafio evolutivo, sem necessidade de escolher um recurso em detrimento do outro.

**ECO26** — **Adiado.** Diferenciação econômica por dificuldade/atributo da Altar somente no Alpha. No MVP as seis Altars têm recompensas idênticas; aceitar ausência de vantagem econômica direta na dificuldade superior (HUNT11).

**ECO27** — **Aprovado.** A conta inicia com 1.000 Bits.

**ECO28** — **Aprovado.** A conta inicia com 20 Small HP Potions.

**ECO29** — **Aprovado.** Demais poções, DNA de todas as espécies, energia genérica, chips evolutivos, proteções de ovos e tickets de Altar começam zerados.

**ECO30** — **Aprovado.** Bits e recursos econômicos são compartilhados pela conta, independentemente do Digimon ou Tamer equipado; não há saldos individuais desses recursos. A progressão individual de XP permanece inalterada.

**ECO31** — **Aprovado.** Sem limite de armazenamento definido pelo game design para Bits, DNA, energia genérica, chips evolutivos, proteções de ovos, poções e tickets de Altar (HUNT8).

**ECO32** — **Aprovado (referência de validação).** 300 abates creditáveis/h em Digital World convencional (12 s/abate equivalente), sujeito a homologação. A referência anterior de 180 abates/h em Digital World de desafio está substituída para a Altar por tickets; produtividade será medida por entradas, vitórias e recompensas.

**ECO33** — **Aprovado.** Recompensas de Bits por nível inimigo: 8–11 no N1 e 950–1.050 no N200, duas retas sem teto; limites inteiros e sorteio uniforme inclusivo conforme Fórmulas §7. Metas ECO13 preservadas; validação integrada pendente.

**ECO34** — **Aprovado.** Inimigo convencional de Digital World concede DNA próprio: rolagem única 60% de 1, 30% de 2, 10% de 3; sem zero. Pesos iguais PVE2/PVE5; produtividade efetiva a validar.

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

**INV3** — **Aprovado.** Reciclagem de ovos em energia genérica, por grade, inclusive seleção múltipla; tabela abaixo.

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

**INV16** — **Aprovado.** Liberação/eliminação de Digimon não implementada no MVP; ao tentar usar a função, apresentar notificação de funcionalidade ainda não implementada. Prever qualitativamente compensação futura pela eliminação, sem valor/material aprovado.

**INV17** — **Aprovado.** Inventário cheio impede conversão em ovo sem consumir DNA/Bits; recompensas de marcos aguardam resgate. Todos os ovos de boss entram em fila de resgate, mesmo havendo espaço; espécie, grade e +0 definidos no drop e persistidos sem novo sorteio. Sem expiração; ordem de aquisição (mais antigos primeiro). Tela acessível ao clicar no relógio do boss explica funcionamento do encontro e inclui botão Resgatar ovos. Resgate transfere até preencher capacidade disponível; restantes ficam na fila; se já cheio ao clicar, pop-up informa inventário cheio. Digital World e acumulação continuam; atomicidade/idempotência a homologar. Escopo global/por mapa da fila na interface a definir.

| Grade | Energia retornada | Tempo de incubação (vigente) |
| --- | ---: | ---: |
| D | 10 | 30 min |
| C | 20 | 1 h 20 min |
| B | 30 | 3 h 30 min |
| A | 50 | 9 h |
| S | 100 | 24 h |

Tempos aprovados na tabela, não extrapolar para SS/SSS. Ovo +0..+10 pode entrar em incubadora livre, libera imediatamente vaga do inventário; uma incubadora permite 100 ovos na mochila mais um incubando. Incubação continua mesmo desconectado, eclode automaticamente para coleção ilimitada, sem equipar. Tamanho sorteado na faixa do grade/aprimoramento e persistido conforme BAL3; eclodido Nv1 HP cheio (BAL1); grade original preservado. Recompensa de ovo não é perdida nem marcada resgatada se não houver vaga. Favoritos não podem ser reciclados enquanto protegidos; descarte de Digimon fora do MVP.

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

**B7.1** — **Aprovado.** Derrota/desistência contra boss de Digital World: Hub, ressurreição de todos e cura integral gratuita, retomada manual, zerar relógio daquele boss. Vitória: retorno automático ao mapa, HP atual mantido, poções e descarte de efeitos Digi-C11/ECO10, novo ciclo HUNT5. Desistência equivale a derrota. Item de ressurreição em luta fora do MVP. Possível aumento de drops/chances em vitórias consecutivas: direção futura, não implementar agora.

**PVE1** — **Aprovado.** inimigos e jogadores compartilham a mesma definição por forma, orçamento, distribuição, atributos, nível, tamanho, afinidade, intervalos, energia, habilidades e fórmulas; no Alpha, também as passivas conforme PAS17. Não criar multiplicador oculto exclusivo de inimigos. Parâmetros do encontro (nível, tamanho, quantidade, passivas aplicáveis e configuração explícita) podem variar. Digital World convencional permanece sem skills e sem barra, com básicos e, no Alpha, passivas aplicáveis; Altars/bosses usam combate avançado; Digital World offline fora do MVP. Inimigos comuns dos três mapas têm tamanho 100% (PVE20).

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

**PVE23** — **Aprovado.** No MVP, bosses evoluídos de Digital World têm as mesmas regras de recompensas dos demais: 5 DNA e 5% ovo por integrante, vinculados ao Rookie de origem (Icemon→Gotsumon; Garurumon→Gabumon), grade universal; HUNT2–HUNT4, com chance de ticket por mapa HUNT8. Multiplicadores de XP/Bits iguais, valores absolutos dependem do nível. Para eventual Alpha, revisar drops pelo nível do mapa, não necessariamente pelo estágio do boss. Sem aumento especial no MVP.

**TERM1** — **Aprovado.** Digital World = mapas convencionais de XP, Bits e DNA com bosses intermitentes. Altar = dungeon/desafio de entrada limitada por ticket, voltada a recursos evolutivos, não Digital World irrestrito. Ver HUNT7/HR1–HC3. Não transferir automaticamente regras de boss de Digital World às Altars.

**HUNT1** — **Aprovado.** Espécies de boss de Digital World têm aquisição inicialmente vinculada aos bosses no MVP; outras fontes de DNA podem surgir futuramente. Não impor exclusividade permanente.

**HUNT2** — **Aprovado.** Na vitória, cada integrante de boss de Digital World concede 5 DNA próprios garantidos e rola independentemente 5% para um ovo da própria espécie. Possível drop de dois ovos na mesma vitória de boss duplo. Ovo direto destinado à fila de resgate, com distribuição universal D/C/B/A/S = 49/30/15/5/1%, aprimoramento +0, sem custo de conversão nem consumo de DNA; regras usuais de inventário, aprimoramento e incubação. Nenhum pity aprovado. 20 vitórias concedem 100 DNA por espécie quando há um integrante daquela espécie por boss (10 vitórias para os dois Dracomon), suficientes para converter um ovo mediante custo vigente de 1.000 Bits; não é garantia de ovo direto. Todos os ovos vão à fila de resgate INV17, inclusive com espaço disponível.

**HUNT3** — **Aprovado.** Na vitória de boss de Digital World, cada integrante concede 5× os Bits convencionais correspondentes ao próprio nível e 3× sua XP base; regras de crédito universais preservadas. Valores de Bits conforme ECO33; XP base aplicável conforme XP10 (XP-B MVP; XP-Alpha para Digimon Alpha).

**HUNT4** — **Aprovado.** Bosses de Digital World não concedem chips nem proteção; concedem ticket conforme HUNT8, além de HUNT2/3. Recompensas de Altar em HUNT11; não aplicar por analogia recompensas de boss de Digital World.

**HUNT5** — **Aprovado.** Aprovado para bosses de Digital World: a cada 10 minutos completos de Digital World ativo online, rolagem independente de 66%; sem aparecimento garantido/pity. Em falha, iniciar novo ciclo; em sucesso, novo ciclo após o encontro. Não contar tempo durante combate de boss, offline ou fora de atividade elegível. Tutorial fora do MVP. Não aplicar este relógio automaticamente às Altars por tickets.

**HUNT6** — **Aprovado.** Relógios próprios de cada mapa de Digital World, não transferíveis. Pausar ao sair do mapa; não avançar durante boss ou desconexão. Ausência offline >60 s ou fora de qualquer zona de combate elegível >600 s zera TODOS os relógios da conta. Troca direta entre mapas elegíveis não transfere nem zera progresso. Durante desconexão, sem Digital World, recompensa ou progresso de combate no MVP. Desconexão durante boss ≤60 s preserva estado para retomada; >60 s = derrota, retorno ao Hub B7.1. Não acumular rolagens offline. Na reconexão após Digital World comum, permitir retomada da atividade. Fronteira exata da rolagem/desconexão e persistência transacional a homologar.

No eventual Alpha, desconexão poderá iniciar Digital World offline sem bosses (PROG11–20, adiados). Não implementar antecipadamente.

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

**HUNT8** — **Aprovado.** Ticket universal, saldo inicial zero, compartilhado por conta, ilimitado e sem expiração. Única fonte no MVP: vitória contra boss de Digital World, uma rolagem independente das rolagens de ovos/DNA por vitória da dupla (não por integrante), concedendo um ticket com chance M1 15%, M2 25%, M3 35%. Meta de referência de 1 ticket/h, não garantia; taxas por mapa aprovadas, cálculo nas Fórmulas §7. Exigir saldo ≥1 para iniciar. Cada vitória de Altar consome exatamente um ticket; derrota, desistência, desconexão e falha técnica não consomem. Sem compra, recompensa periódica ou outras fontes no MVP.

**HUNT9** — **Aprovado.** Desbloqueio simultâneo das três Altars Rookie com conta Nv15 e das três Champion com conta Nv60. Apenas nível de conta; sem requisito de vitória anterior, restrição de estágio, cooldown ou limite diário. Formação válida de um a três Digimon, conforme INV7/H24/J13, inclusive desfalcada.

**HUNT10** — **Aprovado.** Preparar formação, ordem de skills e Tamer antes da confirmação de entrada; bloquear alterações durante o desafio. Na primeira entrada, reviver Digimon desmaiados com 1 HP; utilizar poções disponíveis na prioridade ECO10 (maior categoria, ordem de campo) para tentar atingir 100% HP, independentemente do limiar normal; se estoque insuficiente, avisar e permitir entrada com HP restante. Poções efetivamente consumidas constituem custo de preparação; restituição por falha técnica a homologar. Selecionar número X de vitórias desejadas ou repetir até consumir todos os tickets. Contabilizar apenas vitórias; interromper na primeira derrota, desistência, desconexão, falha técnica, saldo insuficiente ou meta cumprida. Entre vitórias de uma sequência, não retornar ao Hub: manter HP atual, descartar efeitos, aplicar poções conforme transição aprovada (Digi-C11/ECO10; recuperação por poções), 2 s em condições normais; energia reinicia E60 em cada combate. Desmaiados não são revividos por poções; ressurreição com 1 HP na preparação inicial. Convenção do simulador: nas repetições, desmaiados permanecem indisponíveis até Hub (validar aplicação de B5 na homologação). Ao encerrar a sequência, retorno ao Hub com ressurreição e cura integral gratuita. Desconexão durante Altar encerra imediatamente, sem tolerância de 60 s de HUNT6: sem progresso offline, ticket preservado e sem recompensa se tentativa não concluída; reconexão no Hub. Falha técnica comprovada preserva/restitui ticket. Vitória já consolidada não pode ser duplicada; consumo e entrega de recompensa devem integrar transação única, idempotência e casos de corrida a homologar por Desenvolvimento/QA. Não aplicar B4 (retorno automático ao Digital World) a Altars.

**HUNT11** — **Aprovado.** Toda vitória concede duas rolagens independentes: (a) quantidade TOTAL de chips genéricos, 1/2/3/4/5 com probabilidades 40/30/15/10/5%; (b) uma proteção de ovo com chance 33%, nenhuma com 67%. Mínimo 1 chip (não somar um chip extra à tabela); máximo 5 chips e 1 proteção simultaneamente. Mesma distribuição nas seis Altars. Sem XP, Bits, DNA, ovos, tickets ou outras recompensas de Altar; sem pity, sem recompensa parcial e sem recompensa na derrota/desistência. Nenhuma diferenciação de drops no MVP; revisão no Alpha (ECO26).

**HUNT12** — **Aprovado.** Interface própria de Altars. Antes da confirmação, mostrar composição, formação, skills, nível, tamanho, custo, recompensas e probabilidades exatas; energia inicial pode ser omitida (B6 universal). Pop-up informa consumo somente após vitória e permite configurar X vitórias ou todos os tickets. Aviso de HP incompleto HUNT10. Relatório de conclusão: resultado, duração, recompensas, tickets restantes e opção de repetir.

**HUNT13** — **Aprovado (referência de validação).** Medir ciclo completo de obtenção de tickets, preparação e combate, não somente tempo em Altar. Faixas preliminares de vitória (mesmo estágio/nível e condições comparáveis; não critérios rígidos): equipe em desvantagem 5–30%; trio aleatório 100% tamanho 35–65%; equipe preparada com counters 75–95%; equipe otimizada com tamanho elevado 95–100%. Prioridade de intervenção: formação/ordem, composição, nível/tamanho mediante aprovação, ficha individual somente por problema universal. Aceitar menor produtividade que metas antigas e ausência de incentivo econômico direto à dificuldade superior no MVP; revisão no Alpha. H5 (validação integrada) pendente para Desenvolvimento e QA, incluindo HC2-A e economia de tickets. Não confundir aprovação de parâmetros com homologação.


## 12. Estado de implementação e pendências

64/64 fichas Alpha aprovadas; PC01–PC12 ratificadas conceitualmente. HT01–HT16 e PA01–PA14 permanecem aguardando implementação, balanceamento e testes; backlog no PR Summary. Não inferir homologação do motor nem aprovação de conteúdo novo. PS21 dispensada; nenhuma nova simulação nesta revisão. Cleanse genérico e Redirect sobre seletores complexos serão especificados quando houver ficha. Conteúdo Mega, novas Jogress, plataformas, comércio/RMT e outras expansões não são aprovados por esta revisão.

**SIM1:** preservar simulador, roster, exportação de fichas e testes reproduzíveis; limite computacional é censura, não derrota.
