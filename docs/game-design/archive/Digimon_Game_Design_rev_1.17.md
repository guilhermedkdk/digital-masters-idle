# Digital Masters Idle — Game Design Consolidado

**Revisão 1.17 | 19/12/2026 | Alpha/Beta — 64 fichas ratificadas**

Documentos complementares: [Universal Formulas](Digimon_Formulas_Universais_rev_1.17.md), [Localization](DMI_Localizacao_rev_1.17.md), [PR Summary](https://github.com/guilhermedkdk/digital-masters-idle/pull/38).

## 1. Convenções e autoridade

**Escopo:** Alpha/Beta, 64/64 fichas aprovadas. MVP 0.54 arquivado e congelado. GDD contém regras vigentes; parâmetros matemáticos em Universal Formulas, traduções exclusivamente em Localization, decisões históricas e backlog no PR Summary. Aprovação de design não equivale a implementação ou homologação.

Aprovado = decisão explícita vigente, inclusive parâmetros iniciais revisáveis; Candidato = solução em avaliação; Proposta = recomendação não ratificada; Em aberto = decisão pendente; Substituído = não implementar, consultar histórico somente se necessário; Adiado = fora do MVP, referência para etapa futura, sem implementação vigente. Em entradas aprovadas, condições marcadas como pendentes ou propostas não são aprovação. Os prefixos históricos Digi- são mantidos nos IDs das rodadas iniciais (C1 etc. são abreviações do mesmo ID). IDs de aquisição AQ-O1–AQ-O7 distinguem-se dos O1–O3 de orçamento. Referências às seções 12.xx e 3.xx da 0.51 são referências de origem, não numeração vigente. A regra explícita mais recente prevalece, não a proposta mais recente. Fichas de referência não equivalem a homologação do motor.

**Nomenclatura:** EN é a referência técnica, ASCII; nomes PT-BR somente no documento Localization. Identidade técnica = ID mecânico + forma, nunca apenas nome textual. Draconic Bond II/III compartilhados entre ramificações. Renomear não altera a família mecânica.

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

## 3. Combate e efeitos

**Digi-C1** — **Aprovado.** Básicos automáticos independentes, temporizador individual.

**Digi-C2** — **Aprovado.** Todos os básicos aliados suspendem durante toda a sequência de skills; inimigos continuam salvo controle impeditivo.

**Digi-C3** — **Aprovado.** Energia por básico varia conforme ficha; barra coletiva (D13).

**Digi-C4** — **Aprovado.** Ordem livre; formação e sequência são independentes (C16).

**Digi-C5** — **Aprovado.** Slot 1 é frente; alvo padrão primeiro inimigo vivo, salvo exceções de skill/Taunt.

**Digi-C6** — **Aprovado.** Sobreviventes continuam; derrotado não gera energia nem executa skill; ignorar slots derrotados.

**Digi-C7** — **Aprovado.** Digital World convencional apenas básicos, sem energia/skills; no Alpha, passivas cujas condições forem atendidas também operam (PAS12/PAS17). Bosses intermitentes usam avançado. Skills reduzidas no Digital World não aprovadas.

**Digi-C9** — **Aprovado.** Energia por ação concluída, não por hit/alvo; passivas podem alterar a contribuição individual (PA-B no Alpha), respeitando D13/H16.

**Digi-C10.1** — **Aprovado.** ATK para básicos, SKI para skills, DEF única; ver M1/M2/H7/H14 nas Fórmulas.

**Digi-C10.2** — **Aprovado.** Tanque/DPS/Suporte funções, composição livre.

**Digi-C11** — **Aprovado.** Intervalo entre encontros de no mínimo 2 s (2 s em condições normais; atrasos técnicos possíveis). Processamento instantâneo de poções, sem tempo adicional por unidade (ECO9/ECO10). HP atual preservado nas transições normais, inclusive Digital World↔boss; efeitos temporários descartados ao fim da batalha. Saída voluntária para Hub com cura completa; derrota/desistência de boss conforme B7/B7.1.

**Digi-C12** — **Aprovado.** Digital World convencional só básicos e, no Alpha, passivas aplicáveis, sem energia. Todo combate com energia começa bilateralmente em 60/100, salvo determinação explícita em contrário (B6).

**Digi-A1** — **Aprovado.** Quatro atributos VIT/ATK/SKI/DEF após VIT1; HP derivado.

**Digi-A2** — **Aprovado.** Sem SPD; intervalo próprio da ficha, não cooldown/AGI.

**Digi-A3** — **Aprovado.** Composição de até três livre quanto a funções, sujeita a INV7/J13/H24.

**D13** — **Aprovado.** Barra coletiva de 100 pontos, frações preservadas internamente. Ações básicas concluídas e válidas geram energia; ação interrompida ou sem alvo válido não gera. Resolver todas as ações válidas do mesmo instante antes do gatilho; atingidos 100, consumir toda energia, inclusive excedente, executar fila sem recarga entre skills; básicos voltam a gerar após fim da sequência. Ambas equipes atingindo 100 simultaneamente iniciam suas sequências. Energia inicial B6.

**C13** — **Aprovado.** Pausa/retomada do progresso normalizado dos básicos (q); não avançar durante sequência; efeitos continuam em tempo real.

**C14** — **Aprovado.** Básicos simultâneos de lados opostos são válidos mesmo se o executor for derrotado pelo impacto adversário simultâneo. Dentro de cada equipe, resolver básicos simultâneos sequencialmente e redirecionar cada ação ao próximo inimigo vivo quando o anterior morrer; sem transferir excedente de dano de um golpe. Sem alvo válido, não aplicar nem gerar energia. Ordenar básicos da mesma equipe por maior frequência efetiva, depois menor slot. Cura e escudo simultâneos ao dano são resolvidos antes do dano; buffs/debuffs aplicados ou expirados no mesmo instante não influenciam aquele dano (novo efeito só afeta eventos posteriores; efeito expirado não conta). Preservar exceções de resolução sequencial H22 e fim de batalha H14. KO mútuo integral em PvE é derrota sem recompensa de vitória; PvP: empate técnico; efeitos de Ranking e recompensas a definir. Reações seguem a ordem dos impactos originadores, após o impacto. Preservar ações simultâneas válidas; cancelar demais eventos no fim da batalha. Homologação técnica pendente.

**C15** — **Aprovado.** Interrupção antes da aplicação cancela o efeito, sem liberar a janela temporal original. Se o aliado estiver atordoado ao iniciar seu slot, a skill permanece cancelada mesmo se o stun expirar antes da aplicação prevista; toda a janela de windup/execução transcorre. Não cancelar toda a fila por stun em área: avaliar cada executor em seu slot. Efeitos já aplicados não são revertidos; básicos preservam progresso D29/C13. Animação de básico e casos de interrupção concorrente a homologar. Fim da batalha H14 interrompe toda execução pendente.

**C16** — **Aprovado.** Formação e ordem de skills são permutações independentes, ambos os lados e todos os estágios. Slots fixos não renumerados após morte; ignorar derrotados. Dupla 4 configurações, trio 36. Ordem de campo é padrão se não configurada outra. Presets e persistência INV14; fim de batalha H14.

**Digi-H2** — **Aprovado.** Dano direto, cura, escudo, buff, debuff, controle, dano contínuo; Bleed reativo separado do DoT por H33; categorias adicionais H18–H36.

**Digi-H3** — **Aprovado.** No Alpha, intensidade escala diretamente com SKI e duração é fixa (ALN1–ALN8, Fórmulas §4). H14 regula efeitos múltiplos; H14-A autoriza especificamente Terrier Tornado (TT-A) no Alpha.

**Digi-H4** — **Aprovado.** Seletores próprios por efeito; exceções declaradas por skill. Em empate após aplicar o seletor específico, comparar lexicograficamente: maior nível, maior tamanho, maior grade original do ovo, vantagem ofensiva de afinidade do executor contra alvo inimigo, maior HP percentual, maior HP absoluto; empate total por ordem de campo. Desconsiderar afinidade quando não houver relação ofensiva pertinente. Seletor/desempate explícito de ficha prevalece; não substituir INV13 nem sorteios uniformes. Entidades sem grade original são ordenadas abaixo de qualquer grade válida neste desempate.

**Digi-H5** — **Aprovado.** Instante de aplicação relativo ao cast; efeitos em tempo real; cancelar efeitos ainda não aplicados após derrota do executor. Não reverter efeitos já aplicados.

**Digi-H6** — **Aprovado.** Empilhamento pela natureza do efeito; ver H9–H12, H15, H28, H33.

**Digi-H10** — **Aprovado.** Buff/debuff de mesma propriedade, direção e categoria: maior intensidade prevalece, sem soma. Mais forte substitui e apaga o menor mesmo se durar menos; mais fraco é descartado, sem efeito latente. Igual intensidade: renovar apenas se a nova duração superar a restante; caso contrário manter vigente. Propriedades distintas e direções opostas coexistem; para mesma propriedade de atributo, combinar aditivamente: A_ef=A_base×(1+b−d). Categorias distintas seguem regras específicas. Escudos H11, controle H12, DoT/Bleed H15/H33 e Fragmentação H23/H28 têm regras específicas.

**Digi-H11** — **Aprovado.** Comparar capacidade inicial do novo escudo com absorção restante do vigente; maior prevalece, menor descartado definitivamente, independentemente da duração. Empate exato mantém vigente sem renovar duração; nunca somar. Absorção pós-modificadores de dano; prioridade sobre dano simultâneo C14.

**Digi-H12** — **Aprovado.** Nome/ID da categoria mecânica do efeito (não nome da skill) determina sua classe. Categorias distintas não se sobrescrevem mesmo quando desempenham função idêntica; impedimento permanece enquanto ao menos uma categoria impeditiva estiver ativa. Na mesma categoria, controle não soma duração: intensidade primeiro, duração restante versus nova no desempate; empate exato mantém vigente conforme H10. Não há proteção adicional contra permalock nesta etapa; validar na homologação.

**H14** — **Aprovado.** Uma skill por forma; a partir de Champion, múltiplos efeitos permitidos. Rookie de efeito único por execução, inclusive bifurcação D85. Cada efeito tem seletor, escalonamento, instante e empilhamento próprios; no Alpha, ALN1–ALN8 substituem o escalonamento de duração. Regra de efeito único Rookie preservada, exceto H14-A no Alpha; Cancelamento por interrupção/derrota permanece. O fim da batalha interrompe toda ativação, inclusive efeitos subsequentes, hits ou cadeia pendentes; não reverter efeitos resolvidos. Cura e escudo simultâneos ao dano têm prioridade (C14); respeitar ordem/condições explícitas de efeitos sequenciais da ficha.

**H15** — **Aprovado.** DoT temporizado: aplicações independentes; primeiro tick após intervalo configurado, último inclusive quando coincide com expiração, sem tick parcial. Recalcular mitigação e modificadores a cada tick, inclusive atributos do aplicador enquanto vivo; após sua derrota, usar atributos naturais do aplicador escalados por nível, tamanho, estágio e fator de forma, sem buffs/debuffs temporários. Efeito permanece após derrota do aplicador, termina com a batalha. Inicialmente sem limite artificial de aplicações, sujeito a homologação. HP máximo original H23/H28, H9/ALN2; H13 somente referência MVP; escudo normalmente salvo exceção. Não criar snapshot de SKI. HoT: aplicações independentes cumulativas, SKI efetiva a cada pulso, natural escalada após derrota do aplicador, alvo fixado na aplicação; último pulso inclusive na expiração, sem parcial; TK1/H17 e fim da batalha aplicáveis (PC05).

**H16** — **Aprovado.** Supressão reduz contribuição individual para barra coletiva: $e_{gerada}=e_{vigente}(1-r_{supressao})$ (intensidade da ficha vigente). Preservar frações; não remover energia acumulada nem mudar frequência ou cancelar sequência. Maior intensidade, sem soma ou efeitos latentes (H10). D93.1 define contribuição vigente de Meteormon.

**H17** — **Aprovado.** anticura: $H_{efetiva}=\min(HP_{faltante}, H_{apos\ modificadores\ do\ aplicador}(1-r_{anticura}))$. No MVP atua sobre cura recebida por habilidade em combate; no Alpha inclui curas de passivas em combate (PAS16). Não atua em poções, escudos ou recuperação entre batalhas. Efeitos simultâneos não somam intensidades, prevalece o mais forte (H10); empate entre fontes elegíveis à apropriação por D64 usa H4; não altera curas passadas. Togemon vincula anticura de 50% ao veneno aplicado; aplicações independentes de DoT não implicam acumular anticura. Ver D64 para apropriação de Lillymon.

**H18** — **Aprovado.** Penetração de DEF: aplicar somente ao cálculo de dano do efeito que possui penetração, sobre a DEF efetiva após modificadores de DEF, antes da mitigação universal M2. Não é debuff, não altera a DEF persistente nem beneficia outros atacantes. Ex.: Thunder Javelin considera 90% da DEF efetiva; sua penetração não se aplica aos básicos de MegaSeadramon.

**H19** — **Aprovado.** Dano adicional contra escudos: aplicar o multiplicador exclusivamente ao dano absorvido pelo escudo após mitigação, afinidade e demais modificadores de dano pertinentes. O excedente que alcança HP não recebe o bônus. Escudo continua sendo absorção normal não cumulativa, segundo H11. Não equivale a ignorar escudo.

**H20** — **Aprovado.** Dois tipos de manipulação de alvo: **Taunt** (somente ataques básicos) e **Redirect** (seleção de alvo de skills). Para básicos, prioridade: Taunt válido de provocador vivo > redirecionamento especial próprio de Mephistomon válido > primeiro inimigo vivo pela formação. Taunt não muda seletores de skill nem DoTs já aplicados, não cancela a marca de Death Cloud, e termina na morte do provocador. A forma Redirect está aprovada como categoria, não como efeito de Etemon. Entre provocadores vivos válidos, prevalece o aplicado mais recentemente; empate simultâneo por H4. Redirect é categoria definida, sem ficha implementada; AoE/suporte serão especificados quando houver ficha. Homologação de implementação pendente.

**H21** — **Aprovado.** Contador individual de aplicações bem-sucedidas por habilidade e combate; crescimento limitado na ficha; expirar buff não zera contador; interromper antes do efeito não incrementa; fim do combate zera. Buff ativo segue regra de maior intensidade.

**H22** — **Aprovado.** Multihit sequencial no instante de aplicação, sem janelas adicionais de interrupção; dano, mitigação, afinidade e escudo por impacto; sem energia adicional. Alvo fixo: descartar restante se morrer. Alvo aleatório: novo sorteio independente entre vivos a cada hit.

**H23** — **Aprovado.** Fragmentação reduz HP máximo disponível, não VIT. Limita HP atual ao novo máximo; cura respeita limite; não altera escudo. Aplicações convencionais não somam, prevalece maior intensidade; fim do combate restaura máximo original sem cura automática. DoT usa HP máximo anterior à Fragmentação. Perda por clamp não é dano direto nem absorvida pelo escudo.

**H24** — **Aprovado.** Dracomon até dois, bônus de Baby Breath condicionado ao outro vivo. No MVP, sinergia declarada na skill; no Alpha, direção de separação em passiva (PAS3/PAS4), passiva Draconic Bond I ratificada; sem duplicar benefício.

**H25** — **Aprovado.** Aceleração multiplica frequência natural, preservando progresso do básico; não altera energia por ataque, salvo D93.1. Buffs de frequência prevalecem pelo mais forte; Takato e lentidão são fatores multiplicativos distintos.

**H26** — **Aprovado.** Multiplicador de dano por HP atual/faltante avaliado na aplicação; usar máximo efetivamente disponível inclusive após Fragmentação.

**H27** — **Aprovado.** Efeito condicional contínuo não depende da execução; condição reavaliada conforme combate. SIN3 conforme fichas D75/D76 e D80/D81; não duplicar efeito. No MVP incorporado à descrição da skill; no Alpha direção de campo separado de passiva (PAS3/PAS4), migração específica ratificada para Coredramon em 1.11 e Wingdramon/Groundramon em 1.12.

**H28** — **Aprovado.** estado convencional F_c=max(aplicações convencionais) e cumulativo F_a'=min(0,75,F_a+f), por alvo e combate; F_ef=max(F_c,F_a), HP disponível=HP original×(1−F_ef), HP atual limitado ao disponível; sem alteração de VIT/escudo, DoT sobre HP original; cura limitada ao disponível; fim do combate restaura máximo sem cura automática. Piso 25% do HP original para Cyberdramon (cap 75% fragmentado) aprovado. Não soma com convencional.

**H29** — **Aprovado.** Multihit global de Silphymon: sorteio uniforme independente entre todos os vivos por hit; inimigo recebe dano, aliado escudo. H22; não intercalar ações inimigas; encerrar impactos quando batalha termina.

**H30** — **Aprovado.** Contador por alvo e por execução, reinicia a cada cast; dano/escudo crescem linearmente por repetição, coeficientes na ficha D82; escudos não cumulativos, H11.

**H31** — **Aprovado.** Executor incluído entre os possíveis alvos aliados do multihit global.

**H32** — **Aprovado.** Resistência direta multiplica por (1−r_res) após mitigação/afinidade e antes do escudo. Não altera DEF ou HP máximo, não soma reaplicações e não atua em DoT/Bleed. Intensidade e duração conforme ficha Alpha; não usar ELN. Prioridade de modificadores: efeitos de Tamer primeiro, modificadores diretos de dano em segundo lugar, modificadores de atributos em terceiro como hierarquia conceitual; coexistem, não se anulam. Incorporar atributos efetivos antes do cálculo de dano bruto e DEF/mitigação; fatores diretos multiplicativos conforme condições H27/T20/H32. Ordem aritmética completa e regressão a homologar (Fórmulas §2/4).

**H33** — **Aprovado.** Cada aplicação independente de Bleed aciona uma vez por básico concluído do alvo, depois do dano e energia do básico; não por hit, skill ou ação interrompida. Sem energia extra. Duração em tempo real inclusive nas pausas, sem ativação se básico coincidir com expiração. Recalcular SKI efetiva/modificadores e mitigação por ativação enquanto aplicador vivo; após derrota, usar atributos naturais escalados sem modificadores temporários (H15), mantendo efeito até expiração ou fim da luta. Coeficiente/duração na ficha; não impor D84 a todos os Bleeds. Ordem de múltiplas ativações e casos concorrentes a homologar.

**H34** — **Aprovado.** Distinguir Cleanse genérico (remoção de debuffs adquiridos durante combate; catálogo de categorias elegíveis a definir quando houver ficha dessa classe) e Cleanse seletivo (somente categorias especificadas pela habilidade). D85, GB-C1 e D92 permanecem exclusivamente DEF Down; não ampliar automaticamente. H10 elimina efeitos latentes da mesma categoria. Sem alteração de DEF Up nem restauração retroativa.

**GB-R** — **Aprovado (escopo específico).** Cleanse seletivo de DEF Down, alvos e bifurcação conforme D85 e H34.

**H35 — Aprovado.** H35 / PC09: R é a reserva nominal persistente do combate, C=1,5×SKI efetiva atual. Ao variar SKI, preservar R integralmente, mesmo se R>C. Para perda elegível d≥0, R'=max(R,min(C,R+0,5d)); se R≥C, não há novo acúmulo até consumo ou aumento do teto acima de R. Dano bruto na aplicação bem-sucedida de Vulcan's Hammer = 1,6×SKI efetiva na aplicação + R; consumir integralmente R e reiniciar em zero. O teto vigente limita novos acúmulos; não recalcular retroativamente a reserva, não limitar o golpe a 3,1×SKI atual quando houver reserva preservada. Cura não diminui R; cancelamento não consome. Somente HP realmente perdido por dano direto após mitigação/escudo, sem overkill, DoT, Bleed, Fragmentation ou dano evitado/absorvido. Reset ao fim da batalha.

**H36** — **Aprovado.** enquanto vigente, bloquear novas aplicações da categoria indicada pela skill (D92: DEF Down), sem impedir dano direto nem outras categorias da mesma skill. Não restaurar dano passado ou remover efeitos retroativamente; debuff bloqueado não é armazenado para aplicação posterior. Homologar reaplicação e expiração simultânea; não presumir imunidade global a debuffs.

## 4. Afinidades, atributos e parâmetros universais

As equações de atributos, VIT1, mitigação, afinidades, energia e ALN estão nas Fórmulas Universais, pelos IDs Digi-O1–O3, Digi-P1–P3, Digi-E3/E6, Digi-M1–M3, Digi-AF1–AF8, AF9, Digi-H7–H9 e H13. Não há Raridade nem SPD; o poder não depende diretamente da letra do ovo nem de multiplicador oculto de conteúdo.

**Digi-E4** — **Aprovado.** Sobreposição de orçamento entre estágios por tamanho é desejada.

**Digi-E5** — **Aprovado.** Evolução pode reduzir atributos individuais desde que aumente orçamento total.

**ALN6** — **Aprovado (Alpha).** Efeitos binários/comportamentais podem permanecer fixos (Stun, Cleanse, imunidade, Taunt, seletores). A skill como um todo deve possuir pelo menos um componente relevante dependente de SKI; não obrigar todo componente a escalar. Conciliação com H14 em cada ficha; sem aprovação automática de efeitos adicionais.

**ALN7** — **Aprovado (Alpha).** Calibrar cada habilidade considerando estágio, nível, tamanho, SKI, frequência, duração e abrangência; testar sinergias, limites e casos extremos. ALN1–ALN5 nas Fórmulas §4.

**PAS1/PAS2:** MachGaogamon mantém seletor de Winning Knuckle; a passiva Deep Wounds não altera a seleção natural de básicos. A variante de perseguição não integra as fichas vigentes.

**PAS3** — **Aprovado (direção experimental).** Uma passiva por forma em todos os estágios (Modelo C), campo próprio separado da skill ativa. Desmembrar sinergias existentes sem duplicar efeitos. Funcionamento em Digital World comum e interações entre passivas definidos por ficha, respeitando PAS10–PAS20 e PVE1.

**PAS4 — Aprovado.** Orçamento híbrido: preservar, adicionar ou redistribuir poder conforme testes, sem aumento automático de atributos naturais. Revisar skill e passiva em conjunto. A evolução das passivas deve preservar continuidade de identidade mecânica, sem exigir mero aumento de multiplicador.

### 4.1. Passivas — princípios Alpha ratificados

**PAS10** — **Aprovado (Alpha).** Cada passiva deve possuir identidade mecânica própria, evitando ser apenas extensão desnecessária do texto da skill. O teste de independência é diretriz de design, não exige que toda condição seja satisfeita sem a própria skill.

**PAS11** — **Aprovado (Alpha).** Passivas de Digimon podem atuar em combate, transições entre encontros, produtividade e outros sistemas de gameplay. Não ratifica automaticamente bônus econômicos nem altera as regras dos Tamers.

**PAS12** — **Aprovado (Alpha).** Passivas podem ser especializadas por conteúdo; não é obrigatório funcionar em todos os conteúdos.

**PAS13** — **Aprovado (Alpha).** Monitorar desempenho por conteúdo para evitar superioridade universal ou irrelevância sistemática. Avaliar abates/h, Bits líquidos/h, autonomia, utilidade em combate avançado e diversidade de composição; esses indicadores são instrumentos de validação, não metas numéricas novas.

**PAS14** — **Aprovado (Alpha, revisado 1.8).** Quando uma passiva exige a presença de efeito positivo ou negativo sobre um indivíduo, verifica a existência e a categoria do efeito, independentemente de sua origem (o próprio afetado, aliado, adversário ou outra fonte válida). Não altera categoria, intensidade, duração ou natureza do efeito; não elimina requisitos explícitos de ação pessoal do portador da passiva. Aplicação retroativa a todas as fichas Alpha, inclusive WO-B, ST-A, SA-C/GAT-A/AW-A e PAL-A/TOG-A. Poison é uma categoria específica de DoT, não sinônimo de todo dano periódico.

**PAS15** — **Aprovado (Alpha).** Avaliar separadamente benefícios econômicos, produtividade, consumo de recursos e exploração/abuso; não aprovar bônus de drops, XP ou Bits por analogia.

**PAS16** — **Aprovado (Alpha).** Anticura afeta curas realizadas durante o combate, incluindo passivas (H17); não afeta poções ou recuperação pós-batalha. T.K. amplifica em 20% as curas de skills e passivas durante combate (TK1/T26 Alpha); não amplifica recuperação entre batalhas, Hub ou poções.

**PAS17** — **Aprovado (Alpha).** Inimigos também possuem as passivas das suas formas quando as condições são satisfeitas, respeitando PVE1. Passivas econômicas/de gameplay só operam quando a entidade e o contexto forem elegíveis; não presumir concessão de recompensas aos inimigos. Reavaliar encontros após migração.

**PAS18** — **Aprovado (Alpha).** Curas de passivas escalam em percentual do HP máximo do alvo, não em SKI do aplicador. Curas ativas permanecem conforme suas fichas e ALN. Não converte automaticamente efeitos de apropriação derivados de skills (D64).

**PAS18.1** — **Aprovado (Alpha).** A referência das curas passivas é o HP máximo disponível após Fragmentação (H23/H28). Limitar cura ao HP faltante, sem reviver; aplicar H17/PAS16 em combate.

**PAS19** — **Aprovado (Alpha).** Debuffs oriundos de passivas usam as mesmas categorias, sobreposição, Cleanse e imunidade dos debuffs oriundos de skills; H10/H12/H34/H36. Não criar uma categoria separada para acumular passiva com skill de mesma propriedade/direção. Ex.: Piercing Instinct e Blue Blaster são DEF Down.

**PAS20** — **Aprovado (Alpha).** Efeito disparado por básico não modifica retroativamente o dano do próprio ataque disparador. Preservar C14 quanto a eventos de mesmo instante. Reações após impacto originador, na ordem dos eventos originadores (C14); não executar após encerramento da batalha, salvo ações simultâneas já válidas.

**PAS21 — Aprovado (Alpha, revisão por linhagem).** A restrição de acúmulo de auras passivas tem como finalidade impedir que a utilização simultânea de diferentes estágios ou formas da mesma linhagem evolutiva duplique benefícios coletivos sobrepostos da mesma identidade mecânica. O critério é a relação evolutiva entre as fontes, e não simplesmente a categoria ou o atributo afetado. Se duas formas da mesma linhagem concederem benefícios coletivos sobrepostos, não somar suas contribuições redundantes, mesmo quando suas condições ou a descrição do efeito diferirem. Para benefícios diretamente comparáveis, prevalece a maior intensidade elegível por alvo/evento; a fonte inferior pode voltar a atuar quando a superior deixar de ser elegível. Digimon de linhagens distintas podem conceder benefícios coletivos semelhantes ou complementares (por exemplo, DEF Up e resistência a dano), inclusive ao mesmo aliado, desde que respeitem H10/PAS19 para efeitos de status e os limites e regras próprios de cada mecânica. Não há proibição universal de coexistência por categoria, nem autorização para ignorar os limites de segurança. Mesma linhagem: efeitos distintos não redundantes podem coexistir. Linhagens distintas: H10 para mesma categoria de atributo, multiplicação para modificadores de dano independentes. Jogress considera ambas as linhagens de origem para redundância. Homologação técnica pendente. Ex.: Salamon/Gatomon com escudo ativo → prevalece 12%, não 22% aditivos ou 20,8% multiplicativos; Wormmon/Stingmon contra inimigo com Slow → apenas 8%. Stingmon e Gatomon são de linhagens distintas e suas condições podem coexistir. A revisão não altera a regra de prevalência de debuffs/buffs temporários H10/PAS19 nem proíbe montar equipes com formas distintas da mesma linhagem.

**PAS22 — Aprovado (Alpha, 1.8).** Digital Hazard aplica DEF Down e ATK Up ao próprio Guilmon, Crimson Roar aplica ATK Up ao próprio Growlmon, Assault Balancer aplica ATK Up e DEF Up ao próprio WarGrowlmon. São status convencionais, sujeitos a H10, PAS14, T24, imunidades e Cleanse da categoria. Em Digital Hazard, preservar GC03: c = min(85; 29 + 0,1657 × SKI)/100, duração 6 s; DEF Down de c e ATK Up de c × DEF_natural_escalada/ATK_natural_escalado, ambas calculadas sem usar DEF já reduzida. Não acumular com status de mesma propriedade/direção. Efeitos independentes: bloquear/remover DEF Down não impede/remove ATK Up. Bloodlust, Unleashed Fury e Last Stand inalteradas.


**H14-A** — **Aprovado (Alpha).** Exceção específica a H14: Terrier Tornado (TT-A) aplica Stun e HoT na mesma execução. Não libera genericamente skills Rookie com dois efeitos; nenhum dano direto é adicionado.

### 4.2. Classificação elemental e de subespécies — Alpha

**Direcionamento 1.6 — Aprovado.** Elementos e subespécies são classificações estruturais para organização e possíveis requisitos de acesso a conteúdo. Não implementar triângulo elemental, vantagens/desvantagens ou multiplicadores de combate por elemento/subespécie no escopo atual. Afinidades vigentes preservadas. DNA é individualizado por espécie (AQ-O1/ECO11), não genérico nem compartilhado por subespécie; nenhuma alteração em quantidades, drops, custos ou ovos. Requisitos concretos de conteúdo ainda não definidos.

**Classificação (Alpha) — Aprovada.** Cada forma possui um elemento e uma subespécie, independentes da afinidade Vaccine/Data/Virus/Free. A classificação pode mudar durante a evolução. Elementos: Fire, Light, Ice, Wind, Lightning, Earth, Water, Wood, Steel, Neutral, Darkness. Subespécies: Aquatic, Demon, Insect, Celestial, Beast, Dragon, Plant, Rock, Bird, Fire. Celestial substitui Mutante na lista de subespécies; Mutante é excluída do jogo, não apenas deixada vazia. A tabela ratificada das 64 formas consta no cadastro incorporado ao final deste GDD (Apêndice A). A classificação não altera afinidades, fichas, atributos, habilidades, DNA, ovos, economia ou fórmulas de combate; eventuais interações mecânicas dependem de aprovação específica. Digi-AF5 permanece vigente no MVP.

| ID | Decisão aprovada |
| --- | --- |
| CLASS01 | WereGarurumon normal: Ice; Gabumon (Black), Garurumon (Black) e WereGarurumon (Black): Darkness. |
| CLASS02 | Angemon, MagnaAngemon e Angewomon: Celestial; Patamon, Salamon e Gatomon permanecem Beast. |
| CLASS03 | Rapidmon: Steel/Beast. |
| CLASS04 | MegaSeadramon: Lightning/Aquatic. |
| CLASS05 | Etemon: Darkness/Beast. |
| CLASS06 | Gogmamon: Earth/Rock. |
| CLASS07 | MetalGreymon e WarGrowlmon: Fire/Dragon. |


### 4.3. Regras complementares PC01–PC12

| PC | Decisão vigente |
|---|---|
| PC01 / H10 | Para mesma propriedade de atributo: A_ef=A_base×(1+b−d), com maior Buff e maior Debuff elegíveis; efeitos de categorias distintas seguem regras próprias (H25, H27, H32). |
| PC02 / C14, C15, PAS20 | Básicos simultâneos por equipe: maior frequência efetiva, depois menor slot. Ações básicas simultâneas opostas válidas mesmo sob KO simultâneo; sem alvo válido, sem dano/energia. Cura e escudo antes de dano simultâneo; efeitos novos não retroagem e expirados não contam. Reações após impacto originador, ordenadas pelos eventos originadores; preservar ações simultâneas válidas, cancelar demais eventos ao fim do combate. |
| PC03 / C14 | KO mútuo integral: PvE derrota sem recompensa de vitória; PvP empate técnico. Ranking e recompensas do empate a definir no design PvP. |
| PC04 / H20 | Taunt válido de fonte viva > marca válida de Mephistomon > seleção natural. Entre provocadores, aplicação mais recente; empate simultâneo H4. Derrota do provocador encerra sua provocação. Não afeta skills; marca permanece se válida. Redirect é categoria distinta, sem ficha implementada; regras de AoE/suporte quando houver ficha. |
| PC05 / H15, H17 | HoT independente e cumulativo; alvo fixado na aplicação, SKI efetiva em cada pulso, natural escalada após derrota do aplicador; último pulso válido na expiração. Anticura e limite HP faltante por pulso, TK1; sem reviver, encerra com batalha. |
| PC06 / PAS21 | Mesma linhagem: maior benefício redundante elegível, outros efeitos distintos podem coexistir. Linhagens distintas: H10 para mesma categoria de atributo, multiplicação para modificadores independentes de dano; Jogress considera ambas as linhagens de origem para redundância. |
| PC07 / PAS22 | Digital Hazard: DEF Down e ATK Up independentes; purificar/bloquear DEF Down não remove/impede ATK Up. |
| PC08 | Catálogo restrito Black abaixo. |
| PC09 / H35 | Reserva nominal preservada quando teto SKI diminui; consumo integral e novo teto vigente, ver H35. |
| PC10 / H4, D50, IC1, D91, MET-B | Grade ausente abaixo de grade válida no desempate; menor HP absoluto/percentual conforme ficha. Frequência efetiva não zerada por pausa/stun. EHP: HP atual, DEF, afinidade, resistências diretas e escudo pertinentes ao golpe; menor dano bruto necessário para abater; H4 salvo exceção explícita. |
| PC11 / SIL-A | Extra ofensivo primeiro, inimigo vivo aleatório respeitando Taunt; escudo depois, aliado vivo aleatório incluindo executor. Sem energia extra. Se batalha encerrar no impacto, não aplicar escudo. Dual Sonic Arrow mantém sorteio global H29–31. |
| PC12 / H12 | Sem proteção adicional contra controles consecutivos por ora; avaliar em homologação, sem resistência crescente/imunidade pós-controle/cap novo. |

PC08 / elegibilidade Black (Virus Presence, Virus Aura, Virus Soul): avaliada individualmente e dinamicamente por aliado vivo, incluindo fonte. Desativam o benefício apenas Debuffs que alterem diretamente atributos fundamentais/derivados ou a execução, alvo, dano ou geração de energia dos básicos: ATK Down, DEF Down, SKI Down, Slow, Stun, Taunt válido, Energy Suppression e autoaplicações destas categorias. Fragmentation, Bleed, Poison, Burn, DoT, Anti-Heal (modifica cura recebida, não atributo nem básico), marca de seleção de Mephistomon, penetração de DEF, drenagem instantânea e dano instantâneo não desativam a aura. Novas categorias devem ser classificadas pelo mesmo critério antes de uso; não ampliar por analogia. A Purificação e Imunidade das habilidades Black continuam restritas a DEF Down. A condição não redefine o catálogo geral de Debuffs.

Ver H35 para a fórmula de reserva preservada.

## 5. Elenco e fichas Alpha — 64 formas

Todos os valores abaixo são vigentes, N1, tamanho 100%. HP máximo = 2 VIT. F=1 convencional; Paildramon/Silphymon F=1,5 já embutido no orçamento 675. Intervalo em segundos / ENG por básico natural. Execução/aplicação em segundos. Afinidade, elemento e subespécie no Apêndice A; efeitos por ficha abaixo. H = HP atual/HP máximo disponível. SKI/ATK efetivos. Coeficientes de ALN em pp. IDs originais e auxiliares preservados; não atribuir D86–D89.

| Forma | IDs | VIT/ATK/SKI/DEF | HP | ATK Interval / ENG | Cast / Application | Active Skill (EN) | Passive Skill (EN) |
|---|---|---|---:|---|---|---|---|
| Agumon | D11/D12 | 65/65/35/35 | 130 | 2/10 | 1.5/1 | Pepper Breath | Fighting Spirit |
| Gabumon | D11/D12 | 60/45/65/30 | 120 | 1.5/15 | 1.2/0.8 | Blue Blaster | Piercing Instinct |
| V-mon | D15 | 55/55/50/40 | 110 | 1.8/12 | 1.4/0.9 | Veemon Headbutt | First Impact |
| Wormmon | D15 | 50/40/75/35 | 100 | 1.5/14 | 1.2/0.7 | Sticky Net | Entangling Threads |
| Guilmon | D21/D37 | 55/85/30/30 | 110 | 2.2/8 | 1.3/0.9 | Digital Hazard | Bloodlust |
| Terriermon | D22 | 55/40/55/50 | 110 | 1.2/12 | 1.2/0.7 | Terrier Tornado | Gentle Breeze |
| Patamon | D30–D32/D62 | 50/35/80/35 | 100 | 1.4/16 | 1.3/0.9 | Hidden Power | Call of Hope |
| Salamon | D30–D32/D62 | 65/40/50/45 | 130 | 1.8/12 | 1.2/0.7 | Sacred Protection | Sacred Barrier |
| Greymon | D44/CH01 | 100/95/55/50 | 200 | 2.1/10 | 1.7/1.1 | Mega Flame | Warrior Spirit |
| Garurumon | D44/CH02 | 85/70/100/45 | 170 | 1.4/15 | 1.3/0.8 | Fox Fire | Piercing Fangs |
| ExVeemon | D45/CH03 | 85/85/75/55 | 170 | 1.8/12 | 1.5/1 | Vee Laser | Sudden Impact |
| Stingmon | D45/CH04 | 75/65/110/50 | 150 | 1.4/14 | 1.2/0.7 | Spiking Strike | Binding Threads |
| Growlmon | D46/CH05 | 95/105/45/55 | 190 | 2.3/8 | 1.4/0.9 | Crimson Roar | Unleashed Fury |
| Gargomon | D46/CH06 | 80/60/85/75 | 160 | 1.2/12 | 1.3/0.7 | Dumdum Uppercut | Gentle Winds |
| Angemon | D47/CH07 | 75/65/110/50 | 150 | 1.4/16 | 1.5/1 | Heaven's Knuckle | Voice of Hope |
| Gatomon | D47/CH08 | 95/70/65/70 | 190 | 1.6/12 | 1.3/0.8 | Lightning Paw | Sacred Shield |
| MetalGreymon | D48/UT01 | 150/140/80/80 | 300 | 2/10 | 1.8/1.2 | Giga Destroyer | Iron Courage |
| WereGarurumon | D48/UT02 | 130/105/140/75 | 260 | 1.5/15 | 1.5/0.9 | Kaiser Nail | Piercing Claws |
| Paildramon | D50/UT03 | 175/190/190/120 | 350 | 1.8/25 | 1.6/1 | Sting Strike | Relentless Momentum |
| WarGrowlmon | D48/UT04 | 145/155/65/85 | 290 | 2.4/8 | 1.6/1 | Assault Balancer | Last Stand |
| Rapidmon (verde) | D48/UT05 | 120/90/130/110 | 240 | 1.2/12 | 1.5/0.9 | Golden Triangle | Emergency Breeze |
| MagnaAngemon | D48/UT06 | 140/95/125/90 | 280 | 1.4/16 | 1.7/1.1 | Heaven's Gate | Choir of Hope |
| Angewomon | D48/UT07 | 125/105/140/80 | 250 | 1.6/12 | 1.5/1 | Heaven's Charm | Sacred Bulwark |
| Tentomon | D52/M1R01 | 75/35/35/55 | 150 | 1.8/12 | 1.3/0.8 | Super Shocker | Static Interference |
| Palmon | D53/M1R02 | 55/45/65/35 | 110 | 1.4/16 | 1.2/0.8 | Poison Ivy | Parasitic Vines |
| Betamon | D54/M1R03 | 50/60/50/40 | 100 | 1.4/10 | 1.4/0.9 | Electric Shock | Electric Rhythm |
| Impmon | D55.1–D55.3/M1R04 | 50/55/70/25 | 100 | 1.5/15 | 1.2/0.8 | Night of Fire | Cruel Intent |
| Goblimon | D56/M1R05 | 70/65/30/35 | 140 | 2/10 | 1.3/0.8 | Goblin Strike | Resentment |
| Kabuterimon | D57/M1C01 | 110/60/50/80 | 220 | 1.8/12 | 1.5/1 | Electro Shocker | Energy Interference |
| Togemon | D58/M1C02 | 80/65/105/50 | 160 | 1.6/15 | 1.4/0.9 | Needle Spray | Parasitic Thorns |
| Seadramon | D59/M1C03 | 80/75/95/50 | 160 | 1.6/20 | 1.5/1 | Ice Arrow | Glacial Focus |
| Devimon | D60/M1C04 | 75/80/110/35 | 150 | 1.6/15 | 1.5/1 | Death Claw | Evil Intent |
| Ogremon | D61/M1C05 | 105/100/50/45 | 210 | 2.1/10 | 1.5/0.9 | Pummel Whack | Grudge |
| MegaKabuterimon | D63/M1U01 | 155/85/75/135 | 310 | 1.8/12 | 1.6/1 | Horn Buster | Electrostatic Armor |
| Lillymon | D64/M1U02 | 120/80/170/80 | 240 | 1.5/16 | 1.5/0.9 | Temptation | Parasitic Blossoms |
| MegaSeadramon | D65/M1U03 | 125/90/180/55 | 250 | 1.9/22 | 1.8/1.2 | Thunder Javelin | Thunder Focus |
| Mephistomon | D66/M1U04 | 125/90/180/55 | 250 | 1.6/18 | 1.5/1 | Death Cloud | Demonic Intent |
| Etemon | D67/M1U05 | 180/110/55/105 | 360 | 2/12 | 1.5/0.9 | Love Serenade | Retribution |
| Gotsumon | D68/M2R01 | 80/30/25/65 | 160 | 2/12 | 1.2/0.7 | Stone Guard | Rocky Shell |
| Hawkmon | D69/M2R02 | 45/65/55/35 | 90 | 1.4/12 | 1.3/0.8 | Feather Slash | Swift Wings |
| Monodramon | D70/M2R03 | 55/70/40/35 | 110 | 1.8/10 | 1.4/0.9 | Crack Bite | Ceaseless Assault |
| Dracomon | D71/M2R04 | 55/55/50/40 | 110 | 1.7/12 | 1.4/0.9 | Baby Breath | Draconic Bond I |
| Golemon | D72/M2C01 | 115/45/35/105 | 230 | 2/12 | 1.4/0.9 | Rock Guard | Crystalline Shell |
| Aquilamon | D73/M2C02 | 65/95/90/50 | 130 | 1.5/12 | 1.5/1 | Blast Rings | Aerial Arrows |
| Strikedramon | D74/M2C03 | 85/105/55/55 | 170 | 1.8/10 | 1.5/0.9 | Strike Fang | Relentless Assault |
| Coredramon Azul | D75/AZ1/M2C04 | 75/70/105/50 | 150 | 1.3/14 | 1.4/0.9 | Blue Flare Breath | Draconic Bond II |
| Coredramon Verde | D76/VD3/M2C05 | 100/105/55/40 | 200 | 2/11 | 1.5/1 | Green Flare Breath | Draconic Bond II |
| Gogmamon | D77/M2U01 | 165/50/65/170 | 330 | 2/12 | 1.6/1 | Crystal Guard | Guardian Shell |
| Garudamon | D78/M2U02 | 100/135/145/70 | 200 | 1.5/12 | 1.7/1.1 | Wing Blade | Aerial Barrage |
| Cyberdramon | D79/M2U03 | 125/150/85/90 | 250 | 1.8/10 | 1.7/1.1 | Erase Claw | Unstoppable Assault |
| Wingdramon | D80/M2U04 | 110/100/165/75 | 220 | 1.3/14 | 1.6/1 | Blaze Sonic Breath | Draconic Bond III |
| Groundramon | D81/M2U05 | 145/145/80/80 | 290 | 2/11 | 1.7/1.1 | Blaze Terra Breath | Draconic Bond III |
| Silphymon | D82/M2U06 | 100/175/330/70 | 200 | 1.8/22 | 1.5/0.9 | Dual Sonic Arrow | Guardian Barrage |
| Gomamon | D83/M3R01 | 70/60/30/40 | 140 | 1.8/12 | 1.2/0.7 | Marching Fishes | Cold Recoil |
| Gaomon | D84/M3R02 | 50/65/50/35 | 100 | 1.3/12 | 1.3/0.8 | Double Backhand | Open Wounds |
| Gabumon (Black) | D85/M3R03 | 55/60/40/45 | 110 | 1.5/10 | 1.2/0.7 | Dark Purge | Virus Presence |
| Ikkakumon | IK1/M3C01 | 105/85/50/60 | 210 | 1.8/12 | 1.5/0.9 | Harpoon Torpedo | Frigid Recoil |
| Gaogamon | GG1/M3C02 | 75/95/75/55 | 150 | 1.3/12 | 1.5/0.9 | Dash Double Claw | Exposed Wounds |
| Garurumon (Black) | GB-C1/M3C03 | 85/90/60/65 | 170 | 1.4/10 | 1.3/0.8 | Black Hole | Virus Aura |
| Icemon | IC1/M3C04 | 110/55/55/80 | 220 | 1.8/12 | 1.5/0.9 | Iceball Bomb | Frost Armor |
| Zudomon | D90/M3U01 | 155/125/80/90 | 310 | 1.8/12 | 1.7/1.1 | Vulcan's Hammer | Freezing Recoil |
| MachGaogamon | D91/M3U02 | 110/140/120/80 | 220 | 1.3/12 | 1.6/1 | Winning Knuckle | Deep Wounds |
| WereGarurumon (Black) | D92/M3U03 | 130/155/75/90 | 260 | 1.4/10 | 1.5/0.9 | Shadow Purification | Virus Soul |
| Meteormon | D93/D93.1/M3U04 | 120/185/70/75 | 240 | 3/18 | 1.5/0.9 | Galactic Flare | Time Distortion |

### 5.1 Rookie — iniciais

#### 5.1.1. Atributos e tempos

Ver tabela §5.


#### 5.1.2. Efeitos vigentes

| Forma | Skill ativa Alpha | Passiva aprovada | Digital World comum |
| --- | --- | --- | --- |
| Agumon | Pepper Breath: 250% SKI, primeiro inimigo vivo; preservada | AG-C — Fighting Spirit: +10% dano de básicos enquanto o próprio HP for ≥70% | Sim |
| Gabumon | Blue Blaster: DEF Down, primeiro inimigo vivo; ALN GC01 aprovado | GA-C3 ajustada — Piercing Instinct: 40% de chance por básico de aplicar DEF Down de 10% por 4 s ao alvo atingido | Sim |
| V-mon | Veemon Headbutt: 180% SKI, primeiro inimigo vivo; preservada | VE-E — First Impact: +10% dano direto próprio de básicos e skills contra alvos com HP ≥70% | Sim |
| Wormmon | Sticky Net: Slow em todos inimigos vivos; ALN GC02 aprovado | WO-B — Entangling Threads: enquanto vivo, equipe (inclui executor) recebe 8% menos dano básico de inimigos afetados por Slow de qualquer origem | Condicional a fonte externa de Slow |
| Guilmon | Digital Hazard: DEF Down e ATK Up autoaplicados equivalentes à conversão de DEF natural em ATK; ALN GC03/PAS22 aprovados | GU-A — Bloodlust: +15% dano de básicos enquanto o próprio HP for ≤50% | Sim |
| Terriermon | TT-A — Terrier Tornado: Stun de 1,2 s e HoT 3×15% SKI; aprovado | TE-B revisada — Gentle Breeze: a cada 3 básicos concluídos, cura 5% do HP máximo disponível do aliado vivo com menor HP percentual, inclui executor | Sim |
| Patamon | Hidden Power: 90% SKI de cura instantânea ao aliado vivo de menor HP percentual, inclui executor; preservada | PA-B — Call of Hope: +3 energia por básico enquanto pelo menos outro aliado vivo tiver HP ≤50% | Não (sem energia) |
| Salamon | Sacred Protection: escudo de 105% SKI ao primeiro aliado vivo, inclui executor, 5 s; preservada | SA-C — Sacred Barrier: enquanto viva, aliados com qualquer escudo ativo recebem 10% menos dano direto, independentemente da fonte do escudo | Condicional a fonte externa de escudo |

As oito passivas são aplicáveis em bosses de Digital World e Altars quando suas condições são atendidas. Aquelas condicionadas a fonte externa não têm essa fonte garantida no Digital World atual. O escudo ativo de qualquer origem é condição de SA-C (inclusive se proteger a própria Salamon); a resistência termina quando não houver escudo ou Salamon deixar de estar viva. Não altera a capacidade nominal de absorção; H32 aplica o multiplicador antes do escudo. Aplicar PAS21 revisada por linhagem; detalhes de homologação permanecem pendentes.

**GA-C3 ajustada — Aprovada.** Um sorteio por básico válido que atinge o alvo; redução aplica-se ao alvo sobrevivente, não retroage ao golpe. H10/PAS19: quebra mais forte substitui mais fraca; fraca não renova forte; intensidades iguais seguem duração restante. Imunidade/Cleanse de DEF Down afetam ambas as fontes. A intenção é ampliar o gap para Blue Blaster e permitir mais básicos durante a janela de vulnerabilidade. Matt (T24) reconhece DEF Down de passiva segundo a condição de debuff de propriedade; avaliar efeito integrado no Digital World.

**TT-A / H14-A — Aprovada.** Terriermon assume função de suporte controlador/protetor. Terrier Tornado aplica Stun de 1,2 s ao primeiro inimigo vivo e HoT ao aliado vivo com menor HP percentual (inclui executor). Selecionar o aliado na aplicação, manter o mesmo alvo durante a duração; três ticks a cada 1 s, primeiro após 1 s e último aos 3 s; sem cura imediata, sem dano direto. Cada tick cura 15% SKI, total nominal 45% SKI, limitado ao HP faltante; sem reviver. Execução/aplicação 1,2/0,7 s preservadas. T.K. vigente amplifica o HoT de skill; anticura aplica-se. C14/H14 preservados; HoT conforme PC05; homologação técnica pendente.

**TE-B — Aprovada, revisada.** Cada terceiro básico concluído de Terriermon cura o aliado elegível de menor HP percentual, incluindo o próprio executor, em 5% do HP máximo disponível. Contador reinicia por batalha; sem cura de derrotados ou energia adicional pela cura. Não se baseia em SKI, recebe bônus de T.K. em combate conforme TK1 (6% com T.K.), sujeita a anticura. PAS18/PAS18.1. Monitorar escalonamento do HP do alvo em estágios mistos, economia de poções e coexistência com Bloodlust.

**PA-B — Aprovada.** Enquanto outro aliado vivo estiver com HP ≤50%, contribuição nominal de Patamon é 19 em vez de 16 por básico válido, independentemente de quantos aliados satisfaçam a condição. H16 aplica supressão à contribuição vigente; não cria energia no Digital World comum. Sem ganho adicional por executar Hidden Power. 

**Filosofia aprovada.** Agumon/Gabumon: dupla vanilla/mid-range, favorecendo respectivamente manutenção de HP e exploração coletiva de vulnerabilidade. V-mon: pressão de abertura; Wormmon: proteção via controle; Guilmon: poder sob risco e escolhas de sustentação; Terriermon: sustentação gradual e interrupção; Patamon: reação energética a aliados críticos; Salamon: proteção consistente via escudos de fontes diversas. Preservar diferenças de utilidade por conteúdo sem tornar uma forma universalmente obrigatória.

#### 5.1.3. ALN GC01–GC03

| Forma/skill | Intensidade aprovada em pp (SKI efetiva) | Duração | Seletor/efeito preservado |
| --- | --- | --- | --- |
| Gabumon — Blue Blaster (GC01) | min(60; 18 + 0,0650 × SKI) | 4,5 s | DEF Down no primeiro inimigo vivo |
| Wormmon — Sticky Net (GC02) | min(60; 19 + 0,0629 × SKI) | 4 s | Slow em todos os inimigos vivos |
| Guilmon — Digital Hazard (GC03) | min(85; 29 + 0,1657 × SKI) | 6 s | DEF Down e ATK Up próprios independentes (PAS22), sem dano direto |


### 5.2 Rookie — Digital World

#### 5.2.1. Map 1

| ID / forma | Skill ativa Alpha | Passiva Alpha | Digital World comum |
| --- | --- | --- | --- |
| M1R01 Tentomon | Super Shocker: dano direto 180% SKI | TEN-A — Static Interference: 30% de chance por básico válido de suprimir em 15% a geração individual de energia do alvo sobrevivente durante 3 s | Não (sem energia) |
| M1R02 Palmon | Poison Ivy: DoT min(10; 3 + 0,0095 × SKI)% do HP máximo original por tick de 1 s, 5 s | PAL-A — Parasitic Vines: ao concluir básico contra inimigo sob Poison de qualquer origem, cura 2% do HP máximo disponível do aliado vivo de menor H, incluindo executora | Condicional a Poison |
| M1R03 Betamon | Electric Shock: dano direto 170% SKI | BET-B — Electric Rhythm: cada terceiro básico válido e concluído causa 30% mais dano | Sim |
| M1R04 Impmon | Night of Fire: DoT min(13; 7 + 0,0088 × SKI)% do HP máximo original por tick de 1 s, 6 s (curva revisada) | IMP-B — Cruel Intent: +20% dano básico contra alvo com H ≤ 0,50 | Sim |
| M1R05 Goblimon | Goblin Strike: ATK Down min(70; 31 + 0,1243 × SKI)%, 5 s; sem dano direto | GOB-B — Resentment: após receber três básicos, armazena uma carga que fortalece o próximo básico próprio em 30% | Sim |

**Regras de execução:**

- TEN-A: supressão individual H16/H10/PAS19, sem drenagem de energia acumulada, sem cancelamento de sequência ou soma com supressões de mesma categoria. PAS20: não retroage ao ataque disparador. Aplicação/renovação após impacto conforme C14/PAS20, somente com fonte e alvo vivos, batalha em andamento; não há rolagem no Digital World sem energia.
- PAL-A: condição de Poison ativo de qualquer origem avaliada antes do básico (M1R02-R; exclui Burn, outros DoTs e Bleed); seleção do destinatário vivo na reação após impacto conforme C14/PAS20, H4, cura limitada ao HP faltante, sem reviver, sem cura depois do fim da batalha. Não exige sobrevivência do alvo atingido se Palmon estiver viva e a batalha prosseguir. TK1 multiplica por 1,20 (2,4% HP antes de anticura); PAS16/PAS18/PAS18.1. Não é apropriação de cura D64, nem concede anticura ou bônus contra escudos.
- BET-B: contador por batalha, cada terceiro básico válido recebe multiplicador 1,30 antes da mitigação; não é golpe adicional, não aumenta frequência ou energia por básico. Reinicia por batalha.
- IMP-B: H do alvo antes do impacto; multiplicador 1,20 somente para dano básico, não para DoT ou skill. Não antecipa a marca de Mephistomon.
- GOB-B: uma única carga armazenada, novos básicos recebidos enquanto armado não contam; depois de consumir a carga, reiniciar contagem. Conta básicos recebidos inclusive absorvidos por escudo se Goblimon sobreviver. Reações conforme C14/PAS20, sem fortalecer retroativamente um básico simultâneo; não cria golpe ou energia adicional. Reinicia por batalha.
- H15/Digi-H9: DoT temporizado com aplicações independentes, primeiro tick em t+1 s, último inclusive no vencimento, sem dano imediato; intensidade e mitigação recalculadas por tick, aplicador derrotado usa atributos naturais escalados, efeitos persistem até expiração ou fim de batalha. Aplicar ALN8 aos coeficientes finais. C14, H20 e reações concorrentes ainda a homologar: convenções de laboratório não substituem regras universais aprovadas.

#### 5.2.2. Identificadores e atributos

Ver tabela §5.


#### 5.2.3. Map 2

| ID / forma | Skill ativa Alpha | Passiva Alpha |
| --- | --- | --- |
| M2R01 Gotsumon | Stone Guard: DEF própria +min(60;26 + 0,1491 × SKI)%, 5 s | GOT-B — Rocky Shell: a cada três impactos básicos recebidos, reduz em 30% o dano do próximo básico; uma camada, impacto protegido não conta para próxima camada |
| M2R02 Hawkmon | Feather Slash: dois impactos de 85% SKI, primeiro inimigo vivo fixado na aplicação; descartar restantes se morrer | HAW-B — Swift Wings: a cada quatro básicos naturais concluídos, básico adicional imediato contra primeiro inimigo vivo, 50% dano e energia (6 pontos nominais), sem reiniciar relógio nem incrementar contador próprio |
| M2R03 Monodramon | Crack Bite: 120% SKI ao primeiro inimigo vivo; sobrevivente recebe Fragmentação convencional min(20;9 + 0,0310 × SKI)%, até fim do combate | MON-B — Ceaseless Assault: +5% ATK após cada básico consecutivo contra mesmo indivíduo, até 15%; primeiro básico sem bônus; reinicia antes de atacar outro alvo; skill não reinicia sequência; H10, maior buff prevalece |
| M2R04 Dracomon | Baby Breath: 180% SKI ao primeiro inimigo vivo | DRA-A — Draconic Bond I: permite até dois Dracomon na equipe; +30% dano de Baby Breath se outro Dracomon aliado vivo na aplicação; sem benefício de básicos/energia, outras formas não ativam |

Contadores reiniciam por combate. GOT-B coexiste com Stone Guard; mitigação multiplicativa antes do escudo, impactos absorvidos contam. HAW-B usa snapshot de ATK da ação natural; impacto adicional elegível para reações por impacto, não é nova ação natural para Bleed; sem alvo vivo não executa. Energia sujeita às regras gerais. MON-B não soma com buff externo de ATK; prevalece o maior, cargas vinculadas ao alvo. DRA-A legalidade na montagem, não permite três; não duplicar multiplicador na skill. 

#### 5.2.4. Map 3

| ID / forma | Skill ativa | Passiva |
| --- | --- | --- |
| M3R01 Gomamon | Marching Fishes (1,2/0,7): resistência própria a dano direto min(55;37+0,0828×SKI)%, 5 s, H32 | GOM-B — Cold Recoil |
| M3R02 Gaomon | Double Backhand (1,3/0,8): Bleed no primeiro inimigo vivo, 95% SKI por básico natural concluído do alvo, 8 s, aplicações independentes cumulativas, H33 | GAO-A — Open Wounds: +15% dano bruto de básicos contra alvo com Bleed ativo de qualquer origem; não amplifica Bleed |
| M3R03 Gabumon (Black) | Dark Purge (1,2/0,7): GB1 revisada, Cleanse seletivo DEF Down no aliado afetado de menor HP absoluto; na ausência de afetados, escudo de 50% SKI no aliado vivo de menor HP absoluto, 5 s | GAB-BK-A — Virus Presence: +15% DEF individual aos aliados vivos sem efeito negativo elegível enquanto fonte viva |

Cold Recoil: 20% do HP efetivamente perdido por dano direto sobrevivido, teto 25% ATK efetivo por reação, cooldown 1,8 s. Agressor original e Gomamon devem estar vivos; resolve após impacto originador conforme C14/PAS20, antes de nova sequência, descarta se combate encerrado. Não é básico nem skill, não gera energia, não dispara retaliações recursivas; exclui DoT, Bleed, Fragmentação e absorção por escudo. Dano bruto passa pela mitigação convencional. Ordem conforme C14/PAS20; homologação técnica pendente.

Dark Purge: ambos seletores incluem executor, empate por ordem de campo; ramos mutuamente exclusivos (H14); escudo conforme H11 e Kari. Escudo de 50% SKI somente no ramo sem Cleanse. Virus Presence: condição dinâmica individual, não soma com DEF Up da mesma categoria (maior prevalece). Elegibilidade: catálogo PC08 em §4.3. Derrota da fonte encerra aura. PAS21 e concorrência: homologação técnica pendente. PAS22: remover DEF Down de Guilmon preserva ATK Up e restaura a aura se não houver outro Debuff elegível.

### 5.3 Champion — iniciais

#### 5.3.1. Efeitos vigentes

| ID / forma | Skill ativa Alpha | Passiva Alpha | Digital World comum |
| --- | --- | --- | --- |
| CH01 Greymon | Mega Flame: 180% SKI a cada inimigo vivo | GR-A — Warrior Spirit: +15% dano próprio de básicos se H ≥ 0,70 | Sim |
| CH02 Garurumon | Fox Fire: DEF Down a todos os inimigos vivos, min(60; 21 + 0,0450 × SKI)%, 5 s | GAR-A — Piercing Fangs: 40% chance por básico válido de DEF Down 12% no alvo sobrevivente, 4 s; H10/PAS19/PAS20 | Sim |
| CH03 ExVeemon | Vee Laser: 220% SKI ao primeiro inimigo vivo | EX-A — Sudden Impact: +15% dano direto próprio (básicos e skills) contra alvo H ≥ 0,70; exclui DoT/Bleed | Sim |
| CH04 Stingmon | Spiking Strike: ATK Down no primeiro inimigo vivo, min(60; 18 + 0,0400 × SKI)%, 5 s | ST-A — Binding Threads: enquanto vivo, equipe incluindo executor recebe 8% menos dano básico de inimigo sob Slow ou ATK Down de qualquer origem; uma única redução mesmo se ambos ativos | Condicional a fonte externa |
| CH05 Growlmon | Crimson Roar: ATK Up próprio, min(40; 15 + 0,0650 × SKI)%, 6 s; sem conversão DEF | GRO-B — Unleashed Fury: +30(1−H)% de dano básico se 0 < H ≤ 0,50; zero acima de 50%; 15% no limiar, aproxima 30% quando HP tende a zero | Sim |
| CH06 Gargomon | Dumdum Uppercut: Stun 1,5 s ao primeiro inimigo vivo; HoT em um aliado vivo de menor H (inclui executor), 3 ticks de 15% SKI aos 1/2/3 s, total nominal 45% SKI; sem dano direto | GARG-A — Gentle Winds: a cada 3 básicos concluídos, cura 6% do HP máximo disponível do aliado vivo de menor H (inclui executor) | Sim |
| CH07 Angemon | Heaven's Knuckle: 100% SKI primeiro inimigo vivo + cura instantânea 52,5% SKI por aliado vivo, inclui executor | AN-A — Voice of Hope: +4 pontos de energia por básico válido se pelo menos outro aliado vivo H ≤ 0,50; base 16, total nominal 20; H16 | Não |
| CH08 Gatomon | Lightning Paw: 120% SKI primeiro inimigo vivo + escudo 52,5% SKI por aliado vivo, inclui executor, 5 s | GAT-A — Sacred Shield: enquanto viva, aliados (inclui executor) com qualquer escudo ativo recebem 12% menos dano direto; H32; exclui DoT/Bleed | Condicional a escudo externo |

Gargomon segue TT-A na seleção fixa do alvo do HoT e na ausência de cura no instante zero; contador de básicos reinicia por batalha; não revive. TK1/PAS16/PAS18/PAS18.1 aplicam-se. HoT conforme PC05; homologação técnica pendente. Gatomon e Stingmon seguem PAS21 revisada. Nomes EN conforme tabela §5. Os seletores e o desempate universal H4 seguem vigentes. Nenhum novo efeito ofensivo/defensivo foi aprovado por analogia para outras formas.

### 5.4 Champion — Digital World

#### 5.4.1. Map 1

| ID / forma | Skill ativa Alpha | Passiva Alpha | Digital World comum |
| --- | --- | --- | --- |
| M1C01 Kabuterimon | Electro Shocker: 160% SKI de dano direto; sobrevivente recebe supressão min(60; 31 + 0,0567 × SKI)%, 5 s (GC06 ajustado) | KAB-A — Energy Interference: 40% chance por básico válido de suprimir 15% da geração individual de energia do alvo sobrevivente por 3 s | Não |
| M1C02 Togemon | Needle Spray: Poison min(14; 7 + 0,0081 × SKI)% HP máximo original por tick de 1 s, 5 s; anticura fixa 50% enquanto ativo | TOG-A — Parasitic Thorns: básico contra alvo sob Poison de qualquer origem cura 3% HP máximo disponível do aliado vivo de menor H, inclui executor (M1C02-R) | Condicional a Poison |
| M1C03 Seadramon | Ice Arrow: 200% SKI de dano direto | SEA-B — Glacial Focus: +3 energia a partir do segundo básico consecutivo contra o mesmo indivíduo | Não |
| M1C04 Devimon | Death Claw: DoT min(13; 7 + 0,0064 × SKI)% HP máximo original por tick de 1 s, 6 s, cada inimigo vivo na aplicação | DEV-A — Evil Intent: +25% dano básico próprio contra alvo H≤0,50 | Sim |
| M1C05 Ogremon | Pummel Whack: dano 140% SKI; sobrevivente recebe ATK Down min(60; 23 + 0,0851 × SKI)%, 5 s | OGR-A — Grudge: após 3 básicos recebidos, armazena uma carga que fortalece o próximo básico próprio em 40% | Sim |

**Operação:** KAB-A segue TEN-A/H10/H16/PAS19/PAS20, sem drenagem ou cancelamento de sequência; prevalece maior supressão. TOG-A segue PAL-A revisada: Poison apenas, qualquer origem, estado anterior ao básico; cura após impacto originador conforme C14/PAS20, TK1/PAS16/PAS18/PAS18.1/H4, sem reviver ou curar após fim da batalha. TOG-A com T.K. = 3,6% HP antes de anticura. Needle Spray não causa dano imediato nem bônus contra escudo. SEA-B: memória do último alvo de básico válido, mantém durante pausas/skills; trocar de indivíduo ou começar batalha reinicia. Energia nominal 20→23, aplicar H16, não gera energia no Digital World. DEV-A verifica H antes do impacto, não modifica DoT. Death Claw é DoT não Poison; sem dano imediato. OGR-A segue GOB-B (uma carga máxima, recebimentos enquanto armado descartados, reinício após consumo, sem golpe ou energia extra, impacto absorvido por escudo conta se sobreviver). Poison Ivy/Needle Spray são Poison; Temptation é Poison (M1U02); Night of Fire/Death Claw/Death Cloud não são Poison. H15 e homologação C14/H20 mantidas.

#### 5.4.2. Map 2

| ID / forma | Skill ativa Alpha | Passiva Alpha |
| --- | --- | --- |
| M2C01 Golemon | Rock Guard: DEF própria +min(70; 26 + 0,1065 × SKI + 10c)%, 5 s; c=aplicações bem-sucedidas anteriores, H21 | GOL-A / GOT-B — Crystalline Shell: três impactos básicos recebidos formam uma camada; reduz em 30% o próximo básico recebido; consumo não conta para próximo ciclo |
| M2C02 Aquilamon | Blast Rings: quatro impactos de 50% SKI, sorteio independente uniforme entre inimigos vivos, repetição permitida, H22 | AQU-B revisada — Aerial Arrows: após quatro básicos naturais concluídos, dois impactos adicionais de 25% do dano básico e 25% da energia nominal cada (3 pontos cada); primeiro frontal prioritário, segundo aleatório uniforme entre vivos, inclusive primeiro se vivo |
| M2C03 Strikedramon | Strike Fang: 160% SKI primeiro inimigo vivo; sobrevivente recebe Fragmentação convencional min(50; 22 + 0,0452 × SKI)%, até fim do combate, H28 | STR-B — Relentless Assault: +5 pp de ATK após cada básico consecutivo contra mesmo indivíduo, máximo 20%; primeiro sem bônus, quinto atinge teto; troca de alvo zera antes do impacto, skill não reinicia; H10 maior buff prevalece |
| M2C04 Coredramon Azul | Blue Flare Breath: 180% SKI primeiro inimigo vivo; frequência própria de básicos +min(50; 21 + 0,0355 × SKI)% por 5 s, H25 | COR-A — Draconic Bond II: 15% menos dano básico recebido enquanto parceiro Coredramon Verde vivo na equipe |
| M2C05 Coredramon Verde | Green Flare Breath: SKI × [1,6 + 1,6(1−H)] primeiro inimigo vivo, H26, H avaliado na aplicação | COR-A — Draconic Bond II: 15% menos dano básico recebido enquanto parceiro Coredramon Azul vivo na equipe |

GOL-A preserva GOT-B integralmente: impactos absorvidos por escudo contam, uma camada, mitigação multiplicativa antes do escudo, coexistência com Rock Guard. Contadores por batalha. AQU-B: primeiro impacto respeita prioridade universal Taunt/Mark; segundo respeita Taunt, sorteia entre sobreviventes após o primeiro; se nenhum vivo, descartar impacto e energia respectivos. Snapshot ATK da ação natural; cada impacto elegível a reações de básico, sem nova ação natural/contador/relógio. RNG independente para o sorteio na PS17. Energia conforme regras gerais. STR-B não soma com buffs externos de ATK; H10. COR-A desmembra SIN3 exclusivamente para os dois Champion: ambos vivos e com passiva ativa; não beneficia terceiro, não acumula, não mitiga skills/DoT/Bleed, cessa na derrota de parceiro; multiplicador 0,85 após mitigação/afinidade e antes de escudos. Ultimate D80/D81 migrados na 1.12 por DRU-A; sem transferência automática entre estágios. 

#### 5.4.3. Map 3

| ID / forma | Skill ativa | Passiva |
| --- | --- | --- |
| M3C01 Ikkakumon | Harpoon Torpedo (1,5/0,9): 160% SKI primeiro inimigo vivo; resistência própria a dano direto min(60;37+0,0497×SKI)%, 5 s | IKK-A — Frigid Recoil: 25% HP perdido, teto 30% ATK, cooldown 1,8 s |
| M3C02 Gaogamon | Dash Double Claw (1,5/0,9): 120% SKI primeiro inimigo vivo; sobrevivente recebe Bleed 95% SKI por básico natural concluído, 8 s, aplicações independentes cumulativas H33 | GAOG-A — Exposed Wounds: +20% dano bruto básico contra alvo com Bleed de qualquer origem |
| M3C03 Garurumon (Black) | Black Hole (1,3/0,8): GB-C-A, Cleanse DEF Down até dois aliados afetados de menor HP absoluto; se nenhum, escudo 75% SKI ao primeiro aliado vivo, 5 s | GBK-C-A — Virus Aura: +20% DEF individual aos aliados vivos sem efeito negativo elegível, fonte viva |
| M3C04 Icemon | Iceball Bomb (1,5/0,9): 160% SKI ao inimigo de maior frequência efetiva de básicos; sobrevivente recebe Slow min(60;31+0,0678×SKI)%, 5 s | ICE-B — Frost Armor: três impactos básicos recebidos armam camada; quarto consome e aplica Slow 25% por 4 s ao agressor |

IKK-A segue condições de Cold Recoil M3R01: perda positiva de HP direto, ambos vivos na reação, agressor original, resolução após impacto originador conforme C14/PAS20, sem energia, recursão ou periodicidade; dano bruto sujeito a mitigação. GAOG-A não amplifica Bleed; inativa no Digital World sem fonte de Bleed. Black Hole inclui executor, empate por ordem de campo, ramos exclusivos, sem escudo por capacidade de Cleanse restante; H11/Kari. Aura segue catálogo e prevalência de M3R03, não soma. ICE-B não mitiga dano: conta impactos básicos adicionais elegíveis e absorvidos por escudo; consumo não conta para próximo ciclo; ambos devem sobreviver, maior Slow prevalece H10, ações prontas não anuladas. Contadores por combate. Ramificação Icemon/Meteormon separada da identidade de mitigação Gotsumon/Golemon. 

### 5.5 Ultimate — iniciais e Jogress

#### 5.5.1. Atributos e tempos

Ver tabela §5.


#### 5.5.2. Efeitos vigentes

| ID / forma | Skill ativa Alpha | Passiva Alpha | Digital World comum |
| --- | --- | --- | --- |
| UT01 MetalGreymon | Giga Destroyer: 200% SKI a cada inimigo vivo, depois 100% SKI adicional ao sobrevivente prioritário 2→1→3 | MG-B — Iron Courage: +10% dano básico próprio e −10% dano básico recebido enquanto H ≥ 0,70 | Sim |
| UT02 WereGarurumon | Kaiser Nail: DEF Down coletiva min(60;19 + 0,0320 × SKI)%, por 5,5 s; alvo prioritário 2→1→3 recebe 10 pp adicionais, limitado a 60%; sem dano direto | WG-A — Piercing Claws: 40% chance por básico válido de DEF Down 15% no alvo sobrevivente, por 4 s; H10/PAS19/PAS20 | Sim |
| UT03 Paildramon | Sting Strike: 180% SKI ao inimigo de menor EHP restante; repetir após eliminação pessoal contra próximo sobrevivente de menor EHP, multiplicando dano por 0,8 a cada repetição | PD-B — Relentless Momentum: após eliminação pessoal com dano direto de básico ou skill, +10% frequência própria por 4 s; renova sem acumular, energia por básico permanece 25 | Sim |
| UT04 WarGrowlmon | Assault Balancer: ATK Up próprio min(50;18 + 0,0500 × SKI)% e DEF Up próprio min(15;5 + 0,0120 × SKI)%, ambos por 6 s; sem dano direto | WGR-B — Last Stand: +20% dano básico próprio quando H ≤ 0,50; adicionalmente −10% dano direto recebido quando H ≤ 0,25 | Sim |
| UT05 Rapidmon (verde) | Golden Triangle: Stun 1,7 s priorizando inimigo vivo com skill em execução e efeito ainda pendente, fallback primeiro inimigo vivo; HoT em um aliado vivo de menor H, inclui executor, 3 ticks de 15% SKI aos 1/2/3 s, total nominal 45% SKI; sem dano direto ou marca mecânica | RAP-B — Emergency Breeze: a cada 3 básicos concluídos, cura o aliado vivo de menor H (inclui executor) em 6% do HP máximo disponível, ou 10% se H ≤ 0,30 | Sim |
| UT06 MagnaAngemon | Heaven's Gate: 120% SKI ao primeiro inimigo vivo + cura instantânea 40% SKI por aliado vivo, inclui executor | MA-A — Choir of Hope: +5 energia por básico válido se pelo menos outro aliado vivo H ≤ 0,50; base 16, total nominal 21; H16 | Não |
| UT07 Angewomon | Heaven's Charm: 140% SKI ao primeiro inimigo vivo + escudo 40% SKI por aliado vivo, inclui executora, 5 s | AW-A — Sacred Bulwark: enquanto viva, aliados (inclui executora) com qualquer escudo ativo recebem 15% menos dano direto, exclui DoT/Bleed; H32/PAS21 | Condicional a escudo externo |

**Operação e limites.** Kaiser Nail aplica um único DEF Down por alvo; prioridade de slots fixos conforme C16. Piercing Claws não retroage ao golpe disparador. Relentless Momentum segue H25/H10; sem transferência a aliados, sem energia extra por eliminação, não contar eliminações de terceiros nem prolongar batalha encerrada. A cadeia de Sting Strike preserva D50/H22; EHP considera resistências elegíveis e escudo, com homologação do seletor pendente. Last Stand não altera ATK/DEF persistentes por si só; os buffs da skill continuam independentes. Rapidmon segue TT-A/CH06 para alvo fixo do HoT, ausência de cura inicial, H4 para empate de casts, contador por batalha, sem reviver, TK1/H17/PAS18/PAS18.1; com T.K. a cura passiva equivale a 7,2% ou 12%, e HoT a 54% SKI nominal. HoT conforme PC05; C14/H20/PAS20 definidos; homologação técnica pendente. Choir of Hope não gera energia no Digital World nem durante o dano sofrido por aliado. Sacred Bulwark não acumula com Sacred Barrier/Sacred Shield, prevalece maior intensidade elegível por PAS21; Jogress conforme PAS21/PC06.

### 5.6 Ultimate — Digital World e Silphymon

#### 5.6.1. Map 1

- **M1U01 — MegaKabuterimon (MKA-B, Electrostatic Armor):** Horn Buster: 160% SKI ao primeiro inimigo vivo; drena até 20 de energia coletiva mesmo se o alvo morrer, sem transferência ou cancelamento de sequência. Sobrevivente: supressão individual min(70;35 + 0,0519 × SKI)%, 5 s. Passiva: recebe 10% menos dano direto de inimigos sob supressão energética de qualquer origem.
- **M1U02 — Lillymon (LIL-A, Parasitic Blossoms):** Temptation: Poison no primeiro inimigo vivo, 5 s, ticks de 1 s, min(16;7 + 0,0057 × SKI)% do HP máximo original por tick; +50% efetividade exclusivamente contra escudos (H19), anticura 50% enquanto ativo, apropriação de 50% da cura efetivamente impedida conforme D64/H17 e TK1 revisada. Básico contra alvo sob Poison de qualquer origem cura 4% do HP máximo disponível do aliado vivo de menor H, inclui executora; TK1/PAS14/16/18/18.1 e H4. Condição anterior ao básico; sem reviver ou curar após fim da batalha.
- **M1U03 — MegaSeadramon (MSEA-A, Thunder Focus):** Thunder Javelin: 300% SKI primeiro inimigo vivo, penetração de 10% da DEF efetiva nesse impacto. Após pelo menos dois básicos consecutivos contra o alvo da skill desde a última aplicação de skill, +15% de dano da skill (345% SKI); consome condição na skill. Contador reinicia na troca de alvo ou aplicação de skill.
- **M1U04 — Mephistomon (MEP-A, Demonic Intent):** Death Cloud: todos os inimigos vivos na aplicação, DoT 6 s, ticks de 1 s, min(15;8 + 0,0043 × SKI)% do HP máximo original por alvo, sem dano inicial. Marca somente último inimigo vivo; redireciona exclusivamente próprios básicos enquanto marca e DoT ativos e ambos vivos; Taunt prevalece, marca retorna se válida; sem remarcação automática, sem afetar skills ou aliados. Passiva: +30% dano básico contra alvo com H≤0,50 antes do impacto.
- **M1U05 — Etemon (ETE-A revisada, Retribution):** Love Serenade: ATK Down coletivo min(60;10 + 0,1062 × SKI)%, 5 s; Taunt coletivo 3 s somente básicos, sem dano direto; Taunt termina na derrota de Etemon, ATK Down permanece. A cada três básicos recebidos, contra-ataca primeiro inimigo vivo (prioridade 1→2→3) com 40% do dano bruto de básico normal; intervalo mínimo 3 s. Contador satura em três durante cooldown; próximo impacto elegível após intervalo pode disparar reação. Sem energia, alteração do temporizador natural ou disparo de outros contra-ataques/passivas de básico; Etemon e alvo vivos; afinidade, mitigação e escudos normais. Processamento conforme C14/PAS20; homologação técnica pendente.

#### 5.6.2. Map 2

| ID / forma | Skill ativa | Passiva |
| --- | --- | --- |
| M2U01 Gogmamon | Crystal Guard (1,6/1,0): DEF própria +min(80; 36 + 0,0745 × SKI + 10c)%, aliados vivos recebem metade, 6 s; c=aplicações bem-sucedidas anteriores, H21 | GOG-B — Guardian Shell: três impactos básicos recebidos por Gogmamon formam camada própria de 30% e uma camada de 15% para cada aliado vivo |
| M2U02 Garudamon | Wing Blade (1,7/1,1): seis impactos aleatórios independentes entre inimigos vivos, n-ésimo por alvo na execução = 0,40 SKI × [1+0,10(n−1)] | GAR-B — Aerial Barrage: quarto básico natural concluído gera dois impactos adicionais, cada um 25% de dano básico e energia, ambos com sorteio independente entre inimigos vivos |
| M2U03 Cyberdramon | Erase Claw (1,7/1,1): 200% SKI primeiro inimigo vivo; sobrevivente recebe Fragmentação cumulativa min(40; 17 + 0,0292 × SKI)%, cap cumulativo 75%, até fim do combate, H28 | CYB-B — Unstoppable Assault: +5 pp ATK após cada básico consecutivo contra mesmo indivíduo, teto 25%; primeiro sem bônus, sexto atinge teto; mudança de alvo zera, skill não reinicia, H10 |
| M2U04 Wingdramon | Blaze Sonic Breath (1,6/1,0): 200% SKI primeiro inimigo vivo; frequência própria +min(60; 31 + 0,0226 × SKI)% por 6 s, H25 | DRU-A — Draconic Bond III: 15% menos dano básico recebido enquanto Groundramon aliado vivo com passiva ativa |
| M2U05 Groundramon | Blaze Terra Breath (1,7/1,1): SKI × [2 + 1,8(1−H)] primeiro inimigo vivo, H26 | DRU-A — Draconic Bond III: 15% menos dano básico recebido enquanto Wingdramon aliado vivo com passiva ativa |

**GOG-B:** somente os impactos básicos recebidos pelo próprio Gogmamon alimentam o contador; impactos absorvidos por escudo contam. Ao terceiro impacto não protegido, armar camada própria e uma por aliado vivo, sem empilhar ou renovar camada já armada. Cada beneficiário consome sua camada no próximo impacto básico recebido; multiplicadores 0,70 próprio e 0,85 aliado, após mitigação/afinidade e antes do escudo. O impacto que consome a camada própria não conta para o próximo ciclo. Benefício aliado exige fonte viva; desaparece funcionalmente na derrota de Gogmamon. Não mitiga skill/DoT/Bleed. Contadores por combate. Coexistência com Crystal Guard; sobreposição de linhagens segue PAS21, não homologada nesta bateria. 

**GAR-B:** dois extras após cada quarto básico natural concluído (100% + 25% + 25%); sorteios uniformes independentes entre sobreviventes, Taunt prevalece; alvo pode repetir. Snapshot de ATK da ação natural; 3 pontos nominais de energia por extra, sujeitos a modificadores e regras gerais; sem energia em Digital World comum, sem energia para impacto descartado. Cada extra elegível a reações por impacto, não constitui ação natural adicional para Bleed; não incrementa contador natural nem reinicia relógio. **CYB-B:** H10 maior buff de ATK prevalece; H28 estados convencional e cumulativo não somam, prevalece maior. **DRU-A:** SIN3/H27 desmembrado, 0,85 somente para básicos dos dois parceiros vivos com passiva ativa, inclusive extras e contra-ataques elegíveis e Digital World; não beneficia terceiro, não acumula, não protege skills/DoT/Bleed, não cruza estágios. Perda do parceiro encerra proteção. ALN8 vigente; sem mudanças de economia, aquisição ou conteúdo.

#### 5.6.3. Map 3 e Silphymon

| ID / forma | Skill ativa | Passiva |
| --- | --- | --- |
| M3U01 Zudomon | Vulcan's Hammer (1,7/1,1): 160% SKI + reserva H35 ao primeiro inimigo vivo; resistência própria min(65;36+0,0465×SKI)%, 6 s | ZUD-A — Freezing Recoil: 30% HP perdido, teto 35% ATK, intervalo mínimo 1,8 s |
| M3U02 MachGaogamon | Winning Knuckle (1,6/1,0): 125% SKI ao inimigo de maior frequência efetiva; sobrevivente recebe Bleed 100% SKI por básico natural concluído, 8 s, H33 | MACH-A — Deep Wounds: +25% dano bruto básico contra alvo com Bleed de qualquer origem |
| M3U03 WereGarurumon (Black) | Shadow Purification (1,5/0,9): GB-U-A, se algum aliado vivo tem DEF Down, purifica todos os afetados; senão imunidade coletiva a novas DEF Down e escudo de 30% SKI por aliado vivo, ambos 5 s | GBK-U-A — Virus Soul: +25% DEF individual aos aliados vivos sem efeito negativo elegível, fonte viva |
| M3U04 Meteormon | Galactic Flare (1,5/0,9): frequência própria +200%, energia própria 6 por básico durante efeito; demais aliados vivos +min(40;16+0,0450×SKI)% frequência; 8 s, sem dano direto | MET-B — Time Distortion: a cada três básicos naturais concluídos, Slow 25% por 4 s no inimigo vivo de maior frequência efetiva |
| M2U06 Silphymon | Dual Sonic Arrow (1,5/0,9): seis impactos globais D82/H29–H31, dano 0,55 SKI×[1+0,10(n−1)] ou escudo SKI×[0,25+0,06(n−1)], 5 s | SIL-A — Guardian Barrage: a cada quatro básicos naturais concluídos, impacto básico adicional de 25% ATK em inimigo vivo aleatório e escudo de 10% SKI em aliado vivo aleatório, 5 s; nenhum dos efeitos gera energia |

ZUD-A segue condições de Cold Recoil M3R01/IKK-A, sem recursão; o mesmo HP perdido pode alimentar H35 e Recoil. Reserva H35 segue PC09, consumida na aplicação bem-sucedida; não depende de resistência ativa. MACH-A mantém seletor natural de básicos e não amplifica Bleed. GB-U-A inclui executor, ramos exclusivos; imunidade não retroativa H36, escudos H11, sem escudo ou imunidade no ramo de purificação. Aura segue catálogo e prevalência M3R03, sem soma. MET-B não causa dano nem energia adicional; contador por combate, somente básicos naturais concluídos, H10/H25; D93.1 preservada, sem compensação energética para aliados ou Takato. SIL-A sorteia uniformemente entre vivos de cada lado, inclui executor no sorteio aliado; escudo H11, impacto adicional não é nova ação natural, não incrementa contador nem ativa Bleed como ação adicional; energia extra zero inclusive no PvP. SIL-A: impacto ofensivo primeiro, respeita Taunt; depois escudo se batalha continuar (PC11). Regras universais de seleção e reações permanecem aplicáveis; homologação técnica pendente. Contadores por combate.  Sem alteração de aquisição, economia ou baseline MVP.


**D82 / J7–J8:** Aquilamon + Gatomon, ambos Champion Nv≥75 na baseline MVP, 180 chips, sem Bits/material adicional; mínimo Alpha pendente (PA04). Dual Sonic Arrow sorteia entre todos vivos, incluindo executor, sem intercalar ações. **D50:** EHP a cada impacto, H4; cadeia termina no primeiro não letal ou fim de batalha. **D86–D89:** não atribuídos. **H27/SIN3:** par exato mesmo estágio, sem beneficiar terceiro. **D93.1:** 6 ENG por básico apenas durante Haste próprio de Galactic Flare, 18 fora; sem compensação Takato ou aliados.

## 6. Tamers

**T1** — **Aprovado.** Tamer escolhido entra no roster de Tamers; pode ser trocado posteriormente.

**T2** — **Aprovado.** Benefícios gerais, desenhados intencionalmente para sinergia com o parceiro canônico, sem exigência de espécie ou linha.

**T3** — **Aprovado.** Progressão individual do Tamer por nível; somente nível no escopo inicial.

**T5** — **Aprovado.** Um Tamer ativo por equipe; os demais permanecem no roster.

**T6** — **Aprovado.** Passivas no MVP exclusivamente de combate, conforme 0.31; efeitos econômicos/XP/poções não fazem parte das passivas vigentes.

**T7** — **Aprovado.** Uma passiva única fixa por Tamer, não escala com nível; nível é progressão e trilha de marcos.

**T8** — **Aprovado.** Somente o Tamer ativo recebe XP nas atividades elegíveis.

**T9** — **Aprovado.** Níveis de Tamer ilimitados.

**T11** — **Aprovado.** Troca somente fora de combate.

**T12** — **Aprovado.** Fontes de XP iguais às dos Digimon na baseline MVP; crédito único XP9/BAL2, não agregado. Impacto de XP-Alpha em Tamer não avaliado nesta rodada.

**T13** — **Aprovado.** Marcos únicos por Tamer/conta, resgate manual sem expiração, PROG3/5/6.

**T14** — **Aprovado.** Somente o Tamer ativo concede a passiva.

**T15** — **Aprovado.** Tai: +8% ATK (correção 0.31), não +10%.

**T20** — **Aprovado.** Henry: −10% dano recebido de básicos inimigos; não reduz skill/DoT.

**T23** — **Aprovado.** Takato +5% frequência, energia por básico inalterada.

**T24** — **Aprovado.** Matt +20% dano contra alvo com debuff de propriedade, não por quantidade; stun, Poison, Burn, Bleed e outros controles sem redução de propriedade não qualificam por si só.

**T25** — **Aprovado.** Ken −20% execução e instante relativo de aplicação de skills; duração do efeito não alterada.

**T26** — **Aprovado.** MVP 0.54: +20% cura exclusivamente de skills. Alpha/Beta: substituição de escopo por TK1 (Modelo B), +20% cura de skills e passivas em combate; não poções, Hub ou recuperação entre batalhas.

**T27** — **Aprovado.** Kari +20% capacidade inicial de absorção dos escudos aplicados.

**T28** — **Aprovado.** Davis +5% dano geral; Henry mantém redução de básicos. Valores fixos.

**TK1** — **Aprovado (Alpha, Modelo B).** T.K. multiplica por 1,20 toda cura produzida por skills e passivas durante combate (inclui Digital World), antes de anticura e limite de HP faltante. Exclui poções, Hub e recuperação entre encontros. Gentle Breeze de Terriermon: 5% → 6%; de Gargomon: 6% → 7,2%; HoT de 15% SKI/tick → 18% SKI/tick. T27/Kari inalterada. Apropriação de cura D64: aplicar TK1 da equipe de Lillymon à nova aplicação de cura, antes da anticura e limite de HP faltante; não reaplicar bônus do aplicador original.

## 7. Evolução, qualidade, aquisição e Jogress

**Digi-E1** — **Aprovado.** Evolução ordinária permanente; nível e tamanho preservados.

**Digi-E2** — **Aprovado.** Ovo gera Rookie; Champion/Ultimate exigem nível/material; convergência de formas equivalente sob mesmas variáveis (E8–E11).

**E7** — **Aprovado (escopo MVP).** Silphymon usa os mesmos requisitos e custos de Paildramon, com receita Aquilamon + Gatomon (J7/J8). Detalhes de futuras fusões em aberto, fora do MVP.

**E8** — **Aprovado.** Evolução sempre exige nível e material.

**E9** — **Aprovado.** Chips genéricos no MVP (ECO21/22); arquitetura suporta chips específicos de elemento sem confundir afinidade.

**E10** — **Aprovado.** Arquitetura admite requisitos adicionais materiais ou não materiais por linha, não presumir implementação. Gotsumon possui dois caminhos evolutivos distintos e permanentes, escolhidos na evolução Champion (Digi-E1).

**E11** — **Aprovado (Alpha/Beta).** Rookie 1; starter 5; Champion 20; Ultimate 45; Mega 70. Cap de Digimon 100 (Digi-P1/XP3). Requisitos de material continuam E8/ECO21–22; Mega: nível aprovado, fichas, materiais e implementação em aberto. MVP 0.54 permanece 20/75/200 provisório.

Linhas Rookie → Champion → Ultimate: Agumon → Greymon → MetalGreymon; Gabumon → Garurumon → WereGarurumon; V-mon → ExVeemon, Wormmon → Stingmon, ExVeemon + Stingmon → Paildramon; Guilmon → Growlmon → WarGrowlmon; Terriermon → Gargomon → Rapidmon; Patamon → Angemon → MagnaAngemon; Salamon → Gatomon → Angewomon; Gomamon→Ikkakumon→Zudomon; Gaomon→Gaogamon→MachGaogamon; Gabumon (Black)→Garurumon (Black)→WereGarurumon (Black); Gotsumon→Icemon→Meteormon (Insekimon), em paralelo a Golemon→Gogmamon.

Linhas Mapa 1: Tentomon→Kabuterimon→MegaKabuterimon; Palmon→Togemon→Lillymon; Betamon→Seadramon→MegaSeadramon; Impmon→Devimon→Mephistomon; Goblimon→Ogremon→Etemon. Mapa 2: PVE18/PVE19. Silphymon Aquilamon+Gatomon, requisitos J7/J8. Ramificações permanentes de Gotsumon e Dracomon conforme E10/PVE19.

**Digi-Q1** — **Aprovado.** Qualidade = grade do ovo, aprimoramento e tamanho; não multiplicador de grade.

**Digi-Q2** — **Aprovado.** Aprimoramento eleva limite inferior da faixa, mantém superior.

**Digi-Q3** — **Aprovado.** Grade imutável, faixas sobrepostas, equivalência pelo tamanho final.

**Digi-Q4** — **Aprovado.** Falha e quebra no MVP; AQ-O4/ECO24/BAL4.

**Digi-Q5** — **Aprovado.** +10 garante tamanho máximo se alcançado.

**Digi-Q6** — **Aprovado.** Tamanho imutável pós-eclosão (ratificação AQ-O6).

**Digi-Q7** — **Aprovado.** Tamanho preservado na evolução.

**Digi-Q8** — **Aprovado.** Mesma forma/nível/tamanho/demais variáveis, equivalência independente do ovo/caminho.

**Digi-Q9** — **Aprovado.** Tamanho 80–180% multiplica uniformemente os atributos; sem lambda.

**Digi-Q10** — **Aprovado.** Representação visual do tamanho.

**Digi-Q12** — **Aprovado.** Sucesso +1, falha mantém, quebra destrói; proteção converte em regressão de um nível.

**Digi-Q13** — **Aprovado.** Sorteio uniforme na faixa disponível, precisão BAL3.

**Digi-Q14** — **Aprovado.** D–S 30 pp, 3 pp por upgrade, S teto160%; SS/SSS futuras, menores faixas.

**Digi-Q15** — **Aprovado.** Faixas na tabela AQ-O3; SS/SSS não disponíveis MVP.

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

**J1** — **Aprovado.** Paildramon conserva ficha final D50 e F=1,5. Orçamento natural de referência 675 no nível 1, tamanho 100%; não aplicar F novamente ao dano. Multiplicador de outras formas excepcionais a definir.

**J2** — **Aprovado.** fusão permanente e irreversível, os dois componentes deixam de existir como unidades utilizáveis; preservar a proveniência da fusão (incluindo grades dos componentes), sem reutilizá-los. Não há separação no MVP. Se qualquer componente for favorito, pop-up de confirmação com aviso de consumo permanente; botão Confirmar indisponível por 5 s com contagem regressiva visível, Cancelar disponível.

**J3** — **Aprovado.** Paildramon ocupa uma única posição de combate. Ocupação configurável por forma para futuras Jogress, não generalizar uma posição para todas.

**J4** — **Aprovado.** XP acumulada individual do resultado = média aritmética das XP acumuladas dos componentes, incluindo progresso parcial. Determinar nível pela curva universal e conservar o resto de XP parcial; no Alpha aplicar cap XP3/XP5; destino da reserva excedente dos componentes em aberto; persistir a média com duas casas decimais, teto decimal BAL3. Não somar níveis. XP da conta e dos Tamers não diminui nem recebe novo crédito pela operação.

**J5** — **Aprovado.** tamanho resultante = média aritmética dos tamanhos individuais, arredondada a duas casas decimais para cima (BAL3); não há bônus de tamanho além da fórmula natural. Ex.: 100% + 160% → 130%.

**J6** — **Aprovado.** grade resultante = menor grade cujo intervalo natural inclusivo contém o tamanho resultante. Não herdar automaticamente o menor grade dos componentes. Guardar grades dos componentes como proveniência; grade do resultado usado em INV13. D 80–110%, C 110,01–122%, B 122,01–135%, A 135,01–148%, S 148,01–160% (faixas de classificação de Jogress, NÃO novas faixas de eclosão). SS 160,01–170% e SSS 170,01–180% somente quando disponíveis futuramente. Ex.: SSS 180% + D 110% → 145%, A, exemplo futuro. Grade não é multiplicador de poder.

**J7** — **Aprovado.** Paildramon: ExVeemon + Stingmon; Silphymon: Aquilamon + Gatomon. Ambos componentes Champion nível ≥75 na baseline MVP, fora de combate, sem boss específico ou materiais exclusivos no MVP. Requisito específico de Jogress para Alpha em aberto; não reduzir automaticamente a 45.

**J8** — **Aprovado.** custo mínimo universal em chips = custo convencional de evolução para o estágio de destino × número de componentes (pode haver requisitos adicionais em futuras fusões). Paildramon e Silphymon custam exatamente 180 chips (2 × 90), sem Bits nem outros materiais. Os 40 chips das duas evoluções anteriores são independentes; total de 220 chips desde os dois Rookie. Não generalizar a disponibilidade de fusões com mais de dois componentes.

**J9** — **Aprovado.** sucesso determinístico (100% se requisitos satisfeitos), prévia do resultado, materiais e aviso de irreversibilidade antes da confirmação.

**J10** — **Aprovado.** rejeitada a proposta de registro histórico adicional da XP descartada pela média. Não criar saldo ou contabilização extra dessa XP; a soma das XP dos Digimon atuais pode divergir da XP da conta/Tamers após Jogress. Preservar a XP destas duas progressões sem ajuste retroativo. Não confundir proveniência da fusão com contabilidade da XP não herdada.

**J11** — **Aprovado.** componentes retirados da formação, referências aos componentes nos presets invalidadas, Paildramon entregue à coleção e equipado manualmente. Não substituir automaticamente referências ou slots; validar a transação fora de combate.

**J12** — **Aprovado.** quantidade ilimitada de Jogress na coleção; INV7 permanece, formas idênticas não podem coexistir na mesma party. Sem limite de fusões por conta.

**J13** — **Aprovado.** Jogress distintas coexistem no limite três slots sem penalidade por quantidade; formas idênticas proibidas, exceção Dracomon. Paildramon/Silphymon F=1,5 e um slot; outras configuráveis, sem progressão obrigatória de F/slots. Sem novos Mega.

Fusão atômica: verificar requisitos, consumir componentes/chips e entregar uma instância com HP cheio. XP média e favoritos conforme J4/J2. Estado favorito do resultado a homologar; não inferir herança automática. Ver Fórmulas J4–J8.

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

## Apêndice A — Cadastro de classificação das 64 formas

### Decisões CLASS01–CLASS07

| ID | Decisão aprovada |
| --- | --- |
| CLASS01 | WereGarurumon normal: Ice; Gabumon (Black), Garurumon (Black) e WereGarurumon (Black): Darkness. |
| CLASS02 | Angemon, MagnaAngemon e Angewomon: Celestial; Patamon, Salamon e Gatomon permanecem Beast. |
| CLASS03 | Rapidmon: Steel/Beast. |
| CLASS04 | MegaSeadramon: Lightning/Aquatic. |
| CLASS05 | Etemon: Darkness/Beast. |
| CLASS06 | Gogmamon: Earth/Rock. |
| CLASS07 | MetalGreymon e WarGrowlmon: Fire/Dragon. |

## Critério

Fire como subespécie identifica seres de natureza flamejante, não qualquer Digimon com elemento Fire. Não há obrigação de preencher todas as categorias.

## Classificação por grupo e forma

### Iniciais

| Digimon | Estágio | Afinidade DMI | Elemento | Subespécie |
| --- | --- | --- | --- | --- |
| Agumon | Rookie | Vaccine | Fire | Dragon |
| Greymon | Champion | Vaccine | Fire | Dragon |
| MetalGreymon | Ultimate | Vaccine | Fire | Dragon |
| Gabumon | Rookie | Data | Ice | Beast |
| Garurumon | Champion | Data | Ice | Beast |
| WereGarurumon | Ultimate | Data | Ice | Beast |
| V-mon | Rookie | Free | Light | Dragon |
| ExVeemon | Champion | Free | Light | Dragon |
| Paildramon | Ultimate | Free | Light | Dragon |
| Wormmon | Rookie | Free | Darkness | Insect |
| Stingmon | Champion | Free | Darkness | Insect |
| Guilmon | Rookie | Virus | Fire | Dragon |
| Growlmon | Champion | Virus | Fire | Dragon |
| WarGrowlmon | Ultimate | Virus | Fire | Dragon |
| Terriermon | Rookie | Vaccine | Wind | Beast |
| Gargomon | Champion | Vaccine | Wind | Beast |
| Rapidmon | Ultimate | Vaccine | Steel | Beast |
| Patamon | Rookie | Vaccine | Wind | Beast |
| Angemon | Champion | Vaccine | Light | Celestial |
| MagnaAngemon | Ultimate | Vaccine | Light | Celestial |
| Salamon | Rookie | Vaccine | Light | Beast |
| Gatomon | Champion | Vaccine | Light | Beast |
| Angewomon | Ultimate | Vaccine | Light | Celestial |

### Mapa 1

| Digimon | Estágio | Afinidade DMI | Elemento | Subespécie |
| --- | --- | --- | --- | --- |
| Tentomon | Rookie | Vaccine | Lightning | Insect |
| Kabuterimon | Champion | Vaccine | Lightning | Insect |
| MegaKabuterimon | Ultimate | Vaccine | Lightning | Insect |
| Palmon | Rookie | Data | Wood | Plant |
| Togemon | Champion | Data | Wood | Plant |
| Lillymon | Ultimate | Data | Wood | Plant |
| Betamon | Rookie | Virus | Water | Aquatic |
| Seadramon | Champion | Data | Ice | Aquatic |
| MegaSeadramon | Ultimate | Data | Lightning | Aquatic |
| Impmon | Rookie | Virus | Darkness | Demon |
| Devimon | Champion | Virus | Darkness | Demon |
| Mephistomon | Ultimate | Virus | Darkness | Demon |
| Goblimon | Rookie | Virus | Darkness | Demon |
| Ogremon | Champion | Virus | Darkness | Demon |
| Etemon | Ultimate | Virus | Darkness | Beast |

### Mapa 2

| Digimon | Estágio | Afinidade DMI | Elemento | Subespécie |
| --- | --- | --- | --- | --- |
| Gotsumon | Rookie | Data | Earth | Rock |
| Golemon | Champion | Data | Earth | Rock |
| Gogmamon | Ultimate | Data | Earth | Rock |
| Hawkmon | Rookie | Free | Wind | Bird |
| Aquilamon | Champion | Free | Wind | Bird |
| Garudamon | Ultimate | Free | Fire | Bird |
| Monodramon | Rookie | Vaccine | Wind | Dragon |
| Strikedramon | Champion | Vaccine | Fire | Dragon |
| Cyberdramon | Ultimate | Vaccine | Darkness | Dragon |
| Dracomon | Rookie | Data | Fire | Dragon |
| Coredramon Azul | Champion | Vaccine | Fire | Dragon |
| Wingdramon | Ultimate | Vaccine | Wind | Dragon |
| Coredramon Verde | Champion | Virus | Fire | Dragon |
| Groundramon | Ultimate | Virus | Earth | Dragon |
| Silphymon | Ultimate | Free | Wind | Bird |

### Mapa 3

| Digimon | Estágio | Afinidade DMI | Elemento | Subespécie |
| --- | --- | --- | --- | --- |
| Gomamon | Rookie | Vaccine | Water | Aquatic |
| Ikkakumon | Champion | Vaccine | Water | Aquatic |
| Zudomon | Ultimate | Vaccine | Water | Aquatic |
| Gaomon | Rookie | Data | Wind | Beast |
| Gaogamon | Champion | Data | Wind | Beast |
| MachGaogamon | Ultimate | Data | Wind | Beast |
| Gabumon (Black) | Rookie | Virus | Darkness | Beast |
| Garurumon (Black) | Champion | Virus | Darkness | Beast |
| WereGarurumon (Black) | Ultimate | Virus | Darkness | Beast |
| Icemon | Champion | Data | Ice | Rock |
| Meteormon (Insekimon) | Ultimate | Data | Earth | Rock |
