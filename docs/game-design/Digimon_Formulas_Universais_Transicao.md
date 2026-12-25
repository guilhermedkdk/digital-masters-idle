# Digital Masters Idle — Fórmulas Universais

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

Base: Fórmulas 1.14 (pacote anterior preservado separadamente). Referência complementar: [Digimon e Combate](Digimon_Combate.md). Fichas e parâmetros individuais vigentes estão na seção 5 do GDD, pelos IDs de habilidade; não duplicar ficha. As expressões abaixo preservam os limites e estados de aprovação da origem; identidades analíticas não são novas regras. Estados: aprovado, candidato, proposta, em aberto, substituído, adiado. Toda duração em segundos, salvo indicação de minutos/horas; porcentagens como frações nas equações; pp = pontos percentuais. Nível inteiro N≥1; tamanho s em porcentagem, não fração. Coeficientes de ATK/SKI adimensionais; HP/dano/escudo/atributos em pontos; energia por ação em pontos de barra; frequências em ações/s. Variáveis naturais não incluem efeitos temporários.

**Autoridade:** GDD §5 contém as fichas Alpha e seletores; Localization contém as traduções. EN é referência técnica. Fórmulas universais e expressões operacionais abaixo prevalecem sobre controles históricos arquivados.


## Compatibilidade matemática — implementação relatada de 23/12/2026

DEV-47: no candidato, para cada inimigo recompensado, XP_Tamer = XP_Digimon aplicável (XP-Alpha), crédito único; XP_Conta = XP-B, crédito único. Multiplicadores de conteúdo existentes não foram reportados como alterados. Sem recálculo retroativo. XP02 aprova unificação futura; migração pendente, §5 contém regra-alvo.

DEV-75: acrescentar 14 s de espera real por derrota com retomada automática no modelo de produtividade do candidato, além do tempo de combate e demais transições, sem dupla contagem da encenação. Não assumir 10 s como custo total. Cura gratuita após derrota reduz consumo de poções; não há taxa de derrota medida. HUNT5 mantém 600 s ativos; fila de boss e espera por clique podem aumentar duração do ciclo. Aba em segundo plano conta como online; offline existente conforme relato, parâmetros completos não confirmados. Nenhuma curva de drops alterada.

DEV-76: receita bruta por liberação = 1.000 Bits no candidato; ovo DNA custa 1.000 Bits, logo saldo líquido em Bits do ciclo aquisição/liberação = 0 antes de outros custos, e ovo gratuito gera +1.000 Bits. DNA e tempo de incubação não são recuperados. Valor não ratificado.


## 1. Atributos, nível, tamanho, evolução e mitigação

**Escopo:** Alpha/Beta; MVP 0.54 arquivado. Fichas Alpha completas, 64/64. Sem ELN operacional; ALN8 vigente. Dados de testes e decisões anteriores no PR Summary.

**Digi-P1** — **Aprovado (Alpha/Beta).** Nível de Digimon inteiro de 1 a 100; MVP 0.54 ilimitado. Conta/Tamer fora da alteração.

**Digi-P2** — **Aprovado.**

$$G(N)=\left(1+\frac{N-1}{K_G}\right)^P$$

Aprovado (P2–P3): $K_G=50$, $P=1{,}5$. Cap de Digimon 100 no Alpha (Digi-P1), evolução preserva nível, ganhos automáticos sem distribuição manual. Fórmula de XP aprovada na 0.41: $XP(N)=10(N+9)^2$ (XP4), distinta de G(N).

**Digi-P3** — **Aprovado.** Crescimento automático sem distribuição manual, G(N) de P2.

**Digi-O1** — **Aprovado.** B0=200; orçamento natural em pontos de atributo.

**Digi-O2** — **Aprovado.** Pesos iguais de VIT, ATK, SKI e DEF; distribuições D_i não negativas, soma 1.

**Digi-O3** — **Aprovado.**

$$B=B_0\,G(N)\,E\,Q\,F_f$$

$$C_{i,\mathrm{nat}}=B D_i,\qquad \sum_{i=1}^{m}D_i=1,\quad D_i\geq0$$

$m=4$ (VIT, ATK, SKI e DEF); $E$ representa evolução e $Q=q(s)=s/100$ o multiplicador de tamanho confirmado. Aprovado como base inicial (O1–O3, E3): $B_0=200$, pesos iguais, $E=1/1{,}5/2{,}25$ para Rookie/Champion/Ultimate. Não usar multiplicador direto da letra. Ver Q15/AQ-O3 no GDD. Para o multiplicador de forma, ver Digi-E6. Não há multiplicador de Raridade. Aplicação de equipamentos/buffs/debuffs permanece em aberto. Não transferir automaticamente para E ou Q a diferença de poder que antes vinha de R.

**Digi-E3** — **Aprovado.** Multiplicador de estágio E=1/1,5/2,25 para Rookie/Champion/Ultimate, referência inicial. Não multiplicar novamente fichas já escaladas.

**Digi-E6** — **Aprovado.** F_f=1 para formas convencionais. Paildramon e Silphymon têm F_f=1,5 conforme J1/J13. Outras formas excepcionais têm multiplicador definido individualmente quando aprovado.

**VIT1** — **Aprovado.** HP_max=2×VIT_efetiva, não entra no orçamento; não aplicar tamanho/estágio novamente. HP atual: evolução/eclosão/Jogress = máximo; level up conserva HP percentual: HP_atual' = HP_max_novo × HP_atual_antigo / HP_max_antigo, fora de efeitos temporários de combate. Transições entre lutas conservam HP atual, descartam efeitos; cura Hub B7.1; Fragmentação H23/H28. Migração HP salvo e interação de mudanças durante combate a homologar.

Tamanho Q9: **Conversão confirmada:** para tamanho $s$ expresso em pontos percentuais (80 a 180):

$$q(s)=\frac{s}{100},\qquad C_{i,\mathrm{nat}}(s)=C_{i,\mathrm{nat}}(100)q(s)$$

Aplicar uniformemente a VIT, ATK, SKI e DEF naturais; derivar HP máximo conforme VIT1, sem aplicar tamanho novamente. Ex.: 80/130/180 = 0,80/1,30/1,80; razão extrema 1,80/0,80=2,25. Sem lambda ou pesos específicos. Não aplicar tamanho duas vezes. Mesma forma, nível, tamanho e demais variáveis iguais produzem mesmo resultado independentemente da grade, upgrade ou caminho evolutivo. Proposta: não alterar automaticamente intervalo, energia, coeficientes ou hitbox. Efeitos de equipamentos/buffs ainda pendentes.

**Digi-M1** — **Aprovado.** Cada básico tem coeficiente, intervalo e energia próprios. Dano bruto = ATK efetiva × c_b. Efeito absoluto de skill = SKI efetiva × c_s. Valores individuais no GDD; a base de prototipagem 100% ATK não é nova ratificação de tempos antigos.

**Digi-M2** — **Aprovado.**

$$r=m_{\max}\frac{D}{K_D+D},\qquad X_{\mathrm{final}}=X_{\mathrm{bruto}}(1-r)$$

$D=DEF$ efetiva é a defesa única confirmada para ambos os tipos de dano no MVP. Distinção de básicos e skills confirmada; não confundir tipo de dano com escalador. Modelo aprovado como base inicial (M2):

$$K_D=K_{D0}G(N_{def})^\gamma\left(\frac{G(N_{atk})}{G(N_{def})}\right)^\delta$$

Parâmetros aprovados para balanceamento inicial: $K_{D0}=40$, $\gamma=0{,}90$, $\delta=1$, $m_{\max}=0{,}90$. Aprovados para Digimon (M2). K não depende de tamanho nem evolução.  K não depende de tamanho, estágio, grade ou nível do conteúdo. FRC global descartado.

**Digi-M3** — **Aprovado (meta).** PvP entre equivalentes de nível alto deve durar mais que no início; validar com equipes reais; não impor timeout.

## 2. Afinidades e modificadores de Tamer

**Digi-AF1** — **Aprovado.** Vaccine > Virus > Data > Vaccine.

**Digi-AF2** — **Aprovado.** Free incluído; correção unilateral AF9.

**Digi-AF3** — **Aprovado.** Multiplicadores convencionais ratificados por AF6/AF7.

**Digi-AF4** — **Aprovado.** Afinidade afeta exclusivamente dano por par (básico, skill ofensiva, DoT/Bleed), não cura, escudo, controle ou energia.

**Digi-AF5** — **Aprovado.** Sem afinidade elemental no MVP.

**Alpha 1.5 — Classificação ratificada.** Elemento e subespécie são propriedades independentes da afinidade, conforme GDD §4.2 e [cadastro das 64 formas, Apêndice A do GDD](Digimon_Combate.md). Não aplicar multiplicador, resistência, bônus de composição ou efeito econômico por essas propriedades até aprovação de regras específicas.

**Digi-AF6** — **Aprovado.** Modelo recíproco para convencionais, não Free.

**Digi-AF7** — **Aprovado.** Vantagem 1,20; desvantagem 1/1,20; neutro 1.

**Digi-AF8** — **Aprovado.** Sem bônus de composição de afinidade.

**AF9** — **Aprovado (corrigido 0.22).** Free ofensivo 1,10 contra convencionais; entrada neutra 1; Free×Free 1. Selecionar um único multiplicador.

| Atacante / alvo | Vaccine | Data | Virus | Free |
|---|---:|---:|---:|---:|
| Vaccine | 1 | 1/1,20 | 1,20 | 1 |
| Data | 1,20 | 1 | 1/1,20 | 1 |
| Virus | 1/1,20 | 1,20 | 1 | 1 |
| Free | 1,10 | 1,10 | 1,10 | 1 |

Aplicar multiplicador A sobre dano após mitigação, antes de escudo. Tamers GDD T15/T20/T23–T28: Tai ATK×1,08; Matt dano×1,20 sob debuff de propriedade (não por quantidade, stun sozinho não qualifica); Davis dano×1,05; Ken tempos execução/aplicação×0,80, não duração; Takato frequência×1,05 sem compensação; Henry básicos recebidos×0,90; T.K. cura de skills e passivas em combate×1,20 (TK1/T26/PAS16 Alpha; MVP somente skills), não poções/Hub/recuperação entre batalhas; Kari escudo inicial×1,20. Apenas ativo, não escalam com nível. Tamers calculados primeiro, coexistem com modificadores diretos e de atributos. Incorporar ATK/SKI/DEF efetivos no dano bruto e mitigação; fatores diretos multiplicativos aplicáveis antes do escudo. H32/C14 no GDD; H10/PC01: A_ef=A_base×(1+b−d) para mesma propriedade de atributo; fatores de categorias distintas conforme regras específicas. Homologação técnica pendente.

## 3. Energia, temporizadores e indicadores

**D13 (GDD) — Aprovado; referência cruzada.**

Nos combates com skills, barra coletiva de 100 pontos, energia inicial bilateral 60/100 (B6) salvo exceção explícita. Ações básicas concluídas válidas geram energia por ação (não hit/alvo); sem alvo ou interrompida não gera. Resolver todas ações válidas do instante antes do gatilho; frações preservadas; ao atingir 100, consumir tudo inclusive excedente, executar fila C16, sem recarga entre skills; ambas equipes podem iniciar simultaneamente. Básicos aliados pausados com progresso preservado durante sequência, efeitos continuam; inimigos agem salvo controle. Derrotados ignorados; C15 mantém janela de skill cancelada por stun; H14 encerra pendências no fim da batalha. Digital World convencional sem energia ou skills.

**D13 / C13 (GDD) — Referência analítica de validação, não regra de resolução:** geração durante fase de básicos

Os Digimon vivos atacam independentemente na fase de carga. Os derrotados contribuem zero. Se a energia por ataque é $e_i$ e o intervalo de básico é $T_i>0$, sem interrupções:

$$EPS_i=\frac{e_i}{T_i},\qquad \dot{E}\approx\sum_{i\in V}EPS_i$$

$V$ é o conjunto de Digimon vivos e aptos a atacar, assumido constante para a aproximação.

EPS é um indicador derivado durante a fase de básicos, não atributo aprovado. Intervalo e energia por ação são parâmetros independentes.

$$T_{\mathrm{carga}}\approx\frac{E_{\max}-E_0}{\dot{E}}$$

Para $\dot E>0$, com $E_0$ a energia inicial e $0\leq E_0<E_{\max}$ (no início de combate com skills, $E_0=60$ bilateral salvo exceção explícita B6). Esta é uma aproximação de taxa contínua; o tempo real depende dos instantes discretos de ataques, simultaneidade, acertos, interrupções e regras de excedente. Não implica SPD existente.

Se a sequência for estritamente serial, sem pausas adicionais, e cada skill durar $s_i$, então:

$$T_{\mathrm{seq}}=\sum_{i=1}^{3}s_i,\qquad T_{\mathrm{ciclo}}\approx T_{\mathrm{carga}}+T_{\mathrm{seq}}$$

Durante a sequência, a geração por básicos é zero. Os temporizadores dos básicos são pausados durante a sequência e retomados ao final com o progresso preservado (C13). A soma das durações inclui apenas skills executadas; se todos sobreviverem são três. A aproximação não resolve derrotas durante execução, fim de ondas ou simultaneidade. Para uma fase sem interrupções, iniciada com temporizadores zerados e primeiros básicos após um intervalo completo, o total potencial de energia em tempo t é $\sum_{i\in V}e_i\lfloor t/T_i\rfloor$; o primeiro instante em que atinge a capacidade determina o gatilho, sujeito à política de resolução simultânea. Modelo discreto candidato, não especificação de desempate.

### Indicadores derivados

Para uma ação básica de dano positivo constante, sem interrupções: $DPS_{\mathrm{básico}}=D_{\mathrm{final}}/T$. No Digital World MVP, sob alvos disponíveis e sem interrupções, DPS da equipe pode ser aproximado por soma dos DPS básicos dos vivos; em combates com skills, o DPS depende da sequência, do tempo ocupado por skills, dos efeitos e dos alvos. Não usar a fórmula isolada como previsão de desempenho real. Uma simulação discreta será necessária.

C13/C15/C16: progresso normalizado q preservado durante pausa; efeitos reais não pausam. H25: frequência efetiva = (1+b_freq)(1+b_Takato)(1−r_slow)/I, I em segundos; intervalo efetivo inverso; maior haste, maior Slow, fatores separados. Energia por ação não muda com frequência, salvo D93.1; passivas com condição própria podem modificar a contribuição por ação (PA-B), sem transformar frequência em energia por hit. D29 stun preserva progresso. C14: cura/escudo antes de dano simultâneo; buffs/debuffs aplicados ou expirados no mesmo instante não afetam aquele dano. Ordem e reações C14/PAS20 ratificadas; homologação técnica pendente. IC1/D91 seletor de maior frequência ignora pausa de skill/stun, considera modificadores, empate ordem de campo.

## 4. Escalonamento de efeitos

**Digi-H7** — **Aprovado (Alpha).** Escalonar intensidade diretamente pela SKI efetiva; duração fixa por ficha; efeitos múltiplos conforme H14 e ALN6 (GDD).

**H13** — **Substituído (Alpha/Beta; vigente na baseline MVP 0.54).** ELN com normalização por G(N), K0 e saturação universal não integra a arquitetura-alvo do Alpha. Fórmula histórica integral em `archive/Digimon_Formulas_Universais_rev_0.54.md`, §4. Não migrar automaticamente os parâmetros legados.

**ALN1** — **Aprovado (Alpha).** Não normalizar intensidade de skills pelo crescimento G(N), K0, nível do adversário ou tamanho. SKI efetiva já contém os fatores naturais e modificadores pertinentes.

**ALN2** — **Aprovado (Alpha).** Para efeitos absolutos, $V=c\,SKI_{ef}$, em pontos de dano bruto, cura, escudo ou equivalente, com coeficiente individual adimensional. Para percentuais, contribuição direta de SKI conforme ALN3; preservar unidades, mitigação e afinidade pertinentes.

**ALN3** — **Aprovado (Alpha).** Modelos permitidos para intensidade percentual (em pontos percentuais): $I=k\,SKI_{ef}$ ou $I=I_0+k\,SKI_{ef}$; com limite quando aplicável, $I=\min(I_{max}, I_0+k\,SKI_{ef})$. $k$ em pp por ponto de SKI; $I_0$ e $I_{max}$ em pp. Para usar como fração multiplicativa, dividir I por 100. Coeficientes não negativos, calibrados por ficha; não há coeficiente universal. Aplicação de modificadores e persistência conforme categoria; DoT/Bleed recalculados conforme H15/H33.

**ALN8 — Aprovado (Alpha, 1.11).** Intensidades percentuais em pp: base I0 arredondada ao inteiro mais próximo (HALF_UP); coeficiente k em pp por ponto de SKI truncado para quatro casas decimais, k'=floor(10000k)/10000; teto inteiro preservado. Usar exatamente esses coeficientes no motor e na interface, dividindo a intensidade por 100 apenas para obter fração. Sem arredondamento intermediário obrigatório da intensidade calculada. Coeficientes diretos de dano/cura/escudo já padronizados não mudam. Âncoras antigas são referências de calibragem, não fórmulas operacionais. Aplicação retroativa a todas as fichas Alpha; baseline MVP 0.54 e resultados históricos preservados.

**ALN4** — **Aprovado (Alpha).** Durações fixas em segundos por habilidade/efeito; não escalar automaticamente com SKI, tamanho ou nível. Podem mudar por estágio mediante aprovação. Preservar efeitos definidos até fim da batalha e regras de ticks/expiração.

**ALN5 — Aprovado.** Limites por ficha e categoria, conforme valores operacionais da §8.1 e GDD §5. Preservar cap cumulativo de 75% de Fragmentation (H28). Evitar saturação precoce em calibragens futuras.

**Digi-H9** — **Aprovado (Alpha).** DoT temporizado pode ser absoluto ($D_{bruto,tick}=c\,SKI_{ef}$) ou percentual ($D_{bruto,tick}=HP_{max,original}\,I/100$, com I conforme ALN3). Duração/intervalo fixos por ficha; coeficientes por ficha, não substituir automaticamente efeitos vigentes. Dano após DEF = bruto × (1−M), afinidade/modificadores e escudo normalmente. H15: aplicações independentes, primeiro tick após intervalo, último inclusive quando coincide com expiração, sem parcial; recalcular mitigação e modificadores por tick; aplicador vivo usa atributos efetivos atuais, derrotado usa naturais escalados, sem buffs/debuffs temporários; persiste após derrota até expiração ou fim da batalha. H23/H28: HP máximo antes de Fragmentação.


H16 (GDD): e_gerada=e_vigente(1−r_supressao), maior intensidade, descartar menor H10, preservar frações; não drena barra nem altera frequência ou sequência iniciada. D63 drena e'=max(0,e−20) sem transferir. D93.1 e_vigente=6 sob buff próprio, caso contrário 18.


Com $p$ a fração de penetração e $D_{ef}$ a DEF efetiva após modificadores, $D'=D_{ef}(1-p)$ e $M'=0,90D'/(K_D+D')$; dano após mitigação = dano bruto × (1−M'), com afinidade e passivas aplicáveis nas posições já previstas. Para D65, p=0,10, bruto=3×SKI efetiva. Sem penetração, p=0.

Se $d\ge0$ é o dano que alcançaria o alvo após mitigação, afinidades e demais multiplicadores, $S\ge0$ é a absorção restante do escudo ativo e $m\ge1$ é o fator de dano contra escudo, então:

$$A=\min(S,md),\qquad S'=S-A,\qquad D_{HP}=\max(0,d-A/m).$$

Limitar HP perdido ao HP atual; m=1,5 nos ticks de Lillymon, m=1 nos efeitos sem bônus. Ex.: d=100, S=90, m=1,5 → escudo absorve 90 e HP perde até 40; sem escudo HP perde até 100. H19 não altera os coeficientes de DoT; $d_{bruto}=q\,HP_{max,alvo}$ com HP máximo original antes de Fragmentation e q=I/100 conforme ficha vigente.

Para cura sob H17, sejam $h$ a cura bruta após modificadores do aplicador, $F$ o HP faltante antes da aplicação e $r$ a intensidade efetiva da anticura. Cura sem anticura $C_0=\min(F,h)$; cura real $C_1=\min(F,h(1-r))$; cura efetivamente impedida $I=\max(0,C_0-C_1)$. Se a anticura efetiva que impediu a cura é de Lillymon viva, quantidade candidata à apropriação $A_c=0,5I$. Para o aliado vivo de menor HP atual/HP máximo, com falta $F_a$ e anticura efetiva $r_a$, recuperação real $\min(F_a,A_c m_{TK}(1-r_a))$. Aplicar m_TK=1,20 se T.K. ativo na equipe de Lillymon, senão 1; não reaplicar bônus do aplicador original nem disparar outra apropriação. Ex.: h=100 e F≥100, r=0,5 → 50 curados e 25 candidatos à transferência. Se F=30, cura de 50 já preencheria a falta e I=0. Anticuras não somam intensidades; desempate de fontes concorrentes elegíveis à apropriação conforme H4.

H21–H22: contador de aplicações bem-sucedidas por combate; Golemon e Gogmamon conforme tabela ALN. Multihit fixo descarta restantes se alvo morrer; aleatório sorteia entre vivos a cada impacto; mitigação por impacto, sem energia adicional de skill.

H23/H28 (GDD): F_c=max(aplicações convencionais), F_a'=min(0,75,F_a+f), F_ef=max(F_c,F_a), HP_disponível=HP_original(1−F_ef), HP_atual'=min(HP_atual,HP_disponível). Clamp não é dano, não passa por escudo; cura limitada, VIT/escudo inalterados. Fim combate restaura máximo sem cura automática. Intensidades Alpha conforme tabela ALN; Cyberdramon cap agregado 75%.

H26 (GDD): dano dependente de HP atual e máximo disponível na aplicação. D76 = SKI[1,6+1,6(1−HP_atual/HP_disponível)]; D81 = SKI[2+1,8(1−HP_atual/HP_disponível)]; HP é do executor. H27/SIN3: par Coredramon Azul/Verde ou Wingdramon/Groundramon vivo, multiplicador 0,85 apenas básicos recebidos pelos dois, não terceiro, não cumulativo, inclusive Digital World.

D50/Paildramon: EHP restante = (HP_atual+escudo_restante)/[(1−M)A] no caso multiplicativo simples; incluir todos fatores pertinentes. Se não linear, refletir dano bruto necessário para eliminar. D_n=1,8 SKI×0,8^(n−1), reavaliar sobreviventes após eliminação, encerrar no primeiro não letal ou sem alvos; sem energia extra; desempate EHP por H4; sincronização a homologar.

H29–H31: D78 n-ésimo impacto no mesmo inimigo = 0,40 SKI[1+0,10(n−1)]; D82 inimigo =0,55 SKI[1+0,10(n−1)], aliado escudo=SKI[0,25+0,06(n−1)]; n=1..6, por alvo/cast, H22/H11. D82 seis disparos todos vivos inclusive executor; D78 inimigos somente.

D84: para uma ação básica concluída do alvo em t, cada aplicação j ativa contribui $D_{bruto,j}=0{,}95 SKI_{ef,j}$; aplicar M2, afinidade e modificadores pertinentes por instância e H11 em sequência. Soma bruta para uma aplicação e k ativações enquanto alvo vivo = $0{,}95 SKI_{ef}k$ sob SKI constante. k depende das ações efetivamente concluídas, não de $\lfloor 8/I\rfloor$ universal: pausas, stun, Slow, haste e fase do relógio mudam o número de ações. Não adicionar ticks artificiais nem energia por Bleed. SKI efetiva recalculada por ativação enquanto aplicador vivo; após derrota, usar SKI natural escalada sem buffs/debuffs temporários. Básico exatamente na expiração não aciona Bleed; não alterar H15 ou aplicar H32 a esse dano.
### 4.1. Passivas e TT-A dos Rookie iniciais (Alpha 1.3)

Referência canônica das fichas: GDD §5.1.2. PAS10–PAS20/PAS18.1 definem escopo, independência, simetria e aplicação; os multiplicadores a seguir formalizam seleções ratificadas, sem alterar orçamentos naturais, seletores ou tempos originais. Seja $H=HP_{atual}/HP_{max,disp}$, em fração para uma entidade viva; $HP_{max,disp}=HP_{max,original}(1-F_{ef})$ conforme H23/H28; $HP_{faltante}=\max(0,HP_{max,disp}-HP_{atual})$. Para condições de HP, usar o estado pertinente ao evento; ordenação de reações simultâneas conforme C14/PAS20.

| Passiva aprovada | Expressão operacional |
| --- | --- |
| AG-C | Multiplicador de dano próprio de básico $m=1,10$ se $H_{executor}\ge0,70$, caso contrário 1. |
| GA-C3 ajustada | Por básico válido, $X\sim Bernoulli(0,40)$; se sucesso e alvo sobrevivente/elegível, DEF Down de 0,10 por 4 s, após o dano disparador. H10/PAS19/PAS20, sem retroatividade. |
| VE-E | Multiplicador do dano direto próprio (básicos e skills) $m=1,10$ se $H_{alvo}\ge0,70$, caso contrário 1; não estender a DoT/Bleed. |
| WO-B | Enquanto Wormmon vivo, multiplicador de dano básico recebido pelos aliados (inclui Wormmon) $m=0,92$ se o atacante estiver sob Slow de qualquer origem; caso contrário 1. |
| GU-A | Multiplicador de dano próprio de básico $m=1,15$ se $H_{executor}\le0,50$, caso contrário 1. |
| TE-B revisada | Cada 3 básicos concluídos, curar o aliado vivo de menor $H$ (inclui executor) conforme a expressão PAS18/PAS18.1 abaixo, com $q=0,05$. |
| PA-B | $e_{vigente}=16+3\mathbf{1}[\exists\ outro\ aliado\ vivo: H\le0,50]$; $e_{gerada}=e_{vigente}(1-r_{supressao})$. Apenas em combate com energia; frações preservadas. |
| SA-C | Enquanto Salamon viva, $m=0,90$ ao dano direto recebido por aliado protegido por qualquer escudo ativo; caso contrário 1. H32: após mitigação/afinidade e antes de escudo. Exclui DoT/Bleed; não aumenta a capacidade nominal do escudo. |

Multiplicadores acima representam dano/energia, não alteração direta de ATK/DEF salvo DEF Down de GA-C3. Aplicar os modificadores pertinentes do motor, preservando H10/H32/C14. PAS21 revisada: não duplicar benefícios coletivos sobrepostos da mesma linhagem; maior intensidade elegível quando comparáveis. Linhagens distintas podem coexistir, respeitando H10/PAS19 e limites; detalhes de combinação e Jogress a homologar.

**PAS18/PAS18.1/PAS16 — Aprovados (Alpha).** Para cura passiva de percentual $q$, alvo vivo, durante combate:

$$h=q\,HP_{max,disp}\,m_{TK},\qquad H_{efetiva}=\min(HP_{faltante},h(1-r_{anticura})).$$

Sem anticura, $r_{anticura}=0$. Usar HP máximo disponível, não original; sem SKI do aplicador, com $m_{TK}=1,20$ se T.K. ativo em combate, senão 1, sem energia adicional decorrente da cura. Recuperação passiva entre batalhas não sofre anticura (PAS16); somente quando uma ficha específica for aprovada para esse contexto. Gentle Breeze (Terriermon): $q=0,05$; Gentle Winds (Gargomon): $q=0,06$, contador de básicos por batalha; reinicia na transição. Ex.: HP disponível 200, falta 40, Terriermon sem T.K., anticura 50% → 5 HP curados; sem anticura → 10 HP. Com T.K., respectivamente 6 e 12 HP. A cura não ultrapassa a falta. Não altera o mecanismo de apropriação de cura de Lillymon D64, derivado de skill.

**H14-A/TT-A — Aprovados (Alpha).** Stun fixo 1,2 s no primeiro inimigo vivo e HoT de 3 s em aliado vivo de menor $H$, selecionado no início do efeito, incluindo executor. Ticks aos 1, 2 e 3 s após aplicação; sem cura no instante zero. Para cada tick, cura bruta $h=0,15\,SKI_{ef}$, vezes 1,20 se T.K. ativo; aplicar H17 e limitar ao HP faltante; sem reviver. Total nominal 0,45 SKI (0,54 com T.K.) se SKI constante, todos ticks resolvidos e sem desperdício/anticura. Encerrar com fim de batalha conforme H14. HoT conforme PC05: aplicações independentes cumulativas, SKI dinâmica e natural após derrota, pulso final na expiração.
**TK1 — Aprovado (Alpha, Modelo B).** Multiplicar cura de skills e passivas durante combate por 1,20 antes de H17. Não afeta poções, Hub ou recuperação entre encontros; não altera Kari/T27. Aplica-se também à nova cura por apropriação D64 (revisão 1.9).

**GC01–GC03 — Aprovados (Alpha).** GDD §5.1.3: Blue Blaster DEF Down min(60;18 + 0,0650 × SKI) pp por 4,5 s; Sticky Net Slow min(60;19 + 0,0629 × SKI) pp por 4 s; Digital Hazard aplica dois status independentes por 6 s conforme PAS22: DEF Down min(85;29 + 0,1657 × SKI) pp; ATK Up conforme razão DEF/ATK naturais escalados. Dividir por 100 ao usar como fração. A aprovação é por ficha, não por categoria.

### 4.2. Champion iniciais — CH01–CH08 (Alpha 1.4)

Fichas canônicas GDD §5.3.1. H representa HP percentual disponível em fração. Intensidades percentuais em pp, SKI efetiva. Multiplicadores de dano não modificam ATK persistente; debuffs H10/PAS19/PAS20.

| ID | Fórmula ativa | Fórmula passiva |
| --- | --- | --- |
| CH01 | D=1,80 SKI por inimigo vivo | m=1,15 para básico próprio se H≥0,70 |
| CH02 | DEF Down min(60;21 + 0,0450 × SKI) pp, 5 s, coletivo | Bernoulli(0,40) por básico válido; DEF Down 0,12 por 4 s no alvo sobrevivente, após dano |
| CH03 | D=2,20 SKI, primeiro inimigo vivo | m=1,15 dano direto próprio se H do alvo≥0,70 |
| CH04 | ATK Down min(60;18 + 0,0400 × SKI) pp, 5 s, primeiro inimigo vivo | m=0,92 básico recebido se Stingmon vivo e atacante sob Slow ou ATK Down de qualquer origem; uma aplicação mesmo com ambos |
| CH05 | ATK Up min(40;15 + 0,0650 × SKI) pp, 6 s próprio | m=1+0,30(1−H) se 0<H≤0,50; caso contrário 1; apenas básicos próprios |
| CH06 | Stun 1,5 s; 3 ticks de h=0,15 SKI × m_TK no mesmo aliado escolhido; H17 | Cada 3 básicos, PAS18 com q=0,06, aliado vivo de menor H; q×m_TK=0,072 com TK1 |
| CH07 | D=1,00 SKI + h=0,525 SKI por aliado vivo, aplicar TK1/H17 | e=(16+4·indicador de outro aliado vivo H≤0,50)·(1−r_supressão); H16; sem energia no Digital World |
| CH08 | D=1,20 SKI + escudo=0,525 SKI por aliado vivo, 5 s; T27 | m=0,88 dano direto recebido se Gatomon viva e alvo com escudo ativo; H32 |

Dano bruto antes da mitigação; demais seletores/tempos no GDD. Multiplicador padrão 1 sem condição elegível. HoT nominal 0,45 SKI ou 0,54 SKI com T.K., sem desperdício/anticura e SKI constante. PAS21: para mesma linhagem e benefício sobreposto comparável, usar maior intensidade elegível por evento (por exemplo, Salamon/Gatomon: max(0,10;0,12)=0,12, não somar). Não usar esse máximo universal entre linhagens diferentes. H10 permanece para efeitos de status; auras distintas independentes de dano multiplicam; mesma propriedade H10; Jogress considera ambas as linhagens de origem (PC06).

### 4.3. Ultimate iniciais — UT01–UT07 (Alpha 1.6)

Fichas canônicas GDD §5.5.2; H em fração do HP máximo disponível, SKI efetiva, intensidades em pp. Dano bruto antes da mitigação; condições avaliadas por evento conforme regras universais e homologação pendente.

| ID | Fórmula ativa | Fórmula passiva |
| --- | --- | --- |
| UT01 | D=2,00 SKI por inimigo vivo + 1,00 SKI ao sobrevivente prioritário 2→1→3 | m_out=1,10 e m_in=0,90 para básicos próprios/recebidos se H≥0,70 |
| UT02 | DEF Down geral min(60;19 + 0,0320 × SKI) pp; prioritário min(60;29 + 0,0320 × SKI) pp; 5,5 s | Bernoulli(0,40) por básico válido; DEF Down 0,15 por 4 s no alvo sobrevivente após dano; H10/PAS19/PAS20 |
| UT03 | D_n=1,80 SKI×0,8^(n−1), D50 | b_freq=0,10 por 4 s após eliminação pessoal direta; H25/H10; I=1,8/1,10≈1,63636 s sem outros modificadores; energia por básico 25 antes de H16 |
| UT04 | ATK Up min(50;18 + 0,0500 × SKI) pp; DEF Up min(15;5 + 0,0120 × SKI) pp, 6 s | m_out=1,20 para básico próprio se H≤0,50; m_in=0,90 para dano direto recebido se H≤0,25 |
| UT05 | Stun 1,7 s; HoT 3 ticks de h=0,15 SKI×m_TK no mesmo aliado escolhido; H17 | Cada 3 básicos, PAS18 com q=0,10 se H do alvo≤0,30, senão q=0,06; TK1 e H17 |
| UT06 | D=1,20 SKI + h=0,40 SKI por aliado vivo, TK1/H17 | e=(16+5·indicador de outro aliado vivo H≤0,50)·(1−r_supressão); H16; sem energia no Digital World |
| UT07 | D=1,40 SKI + escudo=0,40 SKI por aliado vivo, 5 s; T27 | m=0,85 dano direto recebido se Angewomon viva e alvo com escudo ativo; H32/PAS21 |

Multiplicador padrão 1 sem condição elegível. PAS21 entre Salamon/Gatomon/Angewomon: máximo elegível entre 0,10/0,12/0,15, não soma. Relentless Momentum é haste própria, não altera coeficiente básico ou energia por ação; duração corre durante sequência. Rapidmon segue PC05 para HoT, sem dano coletivo e sem marca. EHP D50 inclui resistências diretas elegíveis; implementação exata a homologar. Demais limites e seletores no GDD.

### 4.4. Rookie do Mapa 1 — M1R01–M1R05 (Alpha 1.7)

Fichas canônicas GDD §5.2.1. SKI efetiva, H = fração de HP máximo disponível; HP0 = HP máximo original antes de Fragmentação. Intensidades em pp, dividir por 100 para aplicar como fração. Dano bruto antes de mitigação, afinidade e escudo. Multiplicadores somente no evento elegível.

| ID | Fórmula ativa | Fórmula passiva |
| --- | --- | --- |
| M1R01 | D=1,80 SKI | Bernoulli(0,30) após básico válido; supressão r=0,15 por 3 s no alvo sobrevivente; e_gerada=e_vigente×(1−r), H16/H10/PAS19/PAS20 |
| M1R02 | I=min(10;3 + 0,0095 × SKI) pp; D_tick=HP0×I/100; 5 ticks nominais de 1 s | C=0,02 HPmax_disponível do aliado vivo de menor H se básico contra inimigo sob Poison de qualquer origem (M1R02-R); com TK1 C=0,024 HPmax_disponível antes de anticura e limite de HP faltante |
| M1R03 | D=1,70 SKI | n=contador de básicos válidos da batalha; m_basic=1,30 se n múltiplo de 3, senão 1; sem alteração de energia/frequência |
| M1R04 | I=min(13;7 + 0,0088 × SKI) pp; D_tick=HP0×I/100; 6 ticks nominais de 1 s | m_basic=1,20 se H_alvo≤0,50 antes do impacto, senão 1 |
| M1R05 | I=min(70;31 + 0,1243 × SKI) pp; ATK Down por 5 s, sem dano | 3 básicos recebidos geram 1 carga; m_basic=1,30 ao consumir, senão 1; máximo 1 carga, recebimentos enquanto armado descartados; sem golpe/energia extra |

### 4.5. Champion do Mapa 1 — M1C01–M1C05 (Alpha 1.8)

GDD §5.4.1 é canônico. SKI efetiva; H conforme PAS18.1; HP0 = HP máximo original antes de Fragmentação. Dano bruto, mitigar normalmente. I em pp.

| ID | Fórmula ativa | Fórmula passiva |
| --- | --- | --- |
| M1C01 | D=1,60 SKI; sobrevivente: r=min(60;31 + 0,0567 × SKI)/100 por 5 s | Bernoulli(0,40) por básico válido, r=0,15 por 3 s após o dano; H10/H16 |
| M1C02 | I=min(14;7 + 0,0081 × SKI); D_tick=HP0×I/100, 5 ticks de 1 s; r_anticura=0,50 enquanto Poison ativo | q=0,03 do HP máximo disponível do aliado vivo de menor H, se básico contra alvo sob Poison de qualquer origem; q=0,036 com T.K. antes de anticura |
| M1C03 | D=2,00 SKI | e_vigente=20+3×indicador de último básico válido contra o mesmo indivíduo; e_gerada=e_vigente(1−r_supressao); reiniciar por batalha ou troca de alvo |
| M1C04 | I=min(13;7 + 0,0064 × SKI); D_tick=HP0×I/100, 6 ticks de 1 s por inimigo vivo na aplicação | m_basic=1,25 se H_alvo≤0,50 antes do impacto, senão 1 |
| M1C05 | D=1,40 SKI; sobrevivente: ATK Down min(60;23 + 0,0851 × SKI) pp, 5 s | Após 3 básicos recebidos, 1 carga; m_basic=1,40 ao consumir, senão 1. Máximo 1 carga; recebimentos enquanto armado descartados |

#### 4.5.1. PAS14, PAS22 e Poison (revisão 1.8)

Condições de presença de status não filtram origem, mas preservam a categoria; exigências de ação pessoal permanecem. PAL-A e TOG-A exigem exclusivamente Poison ativo, com q=0,02/0,03; Poison Ivy e Needle Spray são Poison; demais DoTs não ativam essas passivas, salvo categoria explicitamente definida. Temptation é Poison.

Digital Hazard: c=min(85;29 + 0,1657 × SKI)/100; por 6 s aplicar DEF Down de c e ATK Up de c×DEF_natural_escalada/ATK_natural_escalado (atributos naturais escalados sem buffs). Ambas categorias H10; não empilhar a DEF Down com Blue Blaster. Matt reconhece DEF Down autoaplicada. Imunidade/Cleanse de DEF Down não remove ATK Up; efeitos independentes (PC07). Crimson Roar: ATK Up próprio; Assault Balancer: ATK Up e DEF Up próprios, conforme coeficientes CH05/UT04 existentes; status comuns, sem alterar intensidades. Ver GDD PAS22. Não alterar passivas GU-A/GRO-B/WGR-B.
## 5. Experiência e progressão

**XP4 (GDD) — Aprovado; equação.** nível inteiro $N\ge1$; custo do nível N ao N+1:

$$X(N)=\begin{cases}10(N+9)^2 & N<100\\120000 & N\ge100\end{cases}$$

XP03: segundo regime apenas para conta e Tamers; Digimon cap 100.

XP base 1.000, constante de progressão 10, expoente 2. Custo inteiro exato para níveis inteiros, sem arredondamento necessário. Não é a curva de poder $G(N)=(1+(N-1)/50)^{1,5}$, que permanece inalterada. Level up automático; cap de Digimon 100 no Alpha. A curva quadrática permanece até Nv100; XP03 substitui o custo posterior para conta/Tamer. A expressão acumulada derivada, tomando zero XP acumulada no nível 1, é:

Para L≤100:

$$C(L)=\sum_{n=1}^{L-1}10(n+9)^2=\frac{10}{6}[(L+8)(L+9)(2L+17)-9\cdot10\cdot19].$$

$C(L)=C(100)+120000(L-100)$ para L>100 (conta/Tamer). $C(1)=0$, $C(L+1)-C(L)=X(L)$. Custo acumulado de a até b≥a: $C(b)-C(a)$. XP5: inicializar sem parcial, conta/Tamer/eclodido Nv1=0 e starter Nv5=C(5)=5.340. Preservar excedentes e permitir múltiplos level ups. Precisão de inteiros grandes e algoritmo a homologar.

**XP10 (GDD) — Aprovado; XP-B (baseline MVP e referência de cálculo Alpha).** Para nível inteiro N do inimigo convencional, base de XP por abate:

$$x(N)=\frac{\sum_{k=0}^{3}10(N+9+k)^2}{300}=\frac{4N^2+84N+446}{30}.$$

Identidade: 300 abates de inimigos de nível N concedem exatamente $C(N+4)-C(N)$ antes de arredondamento. XP8 meta MVP solo 4 níveis/h em conteúdo apropriado, substituída para Digimon Alpha; não escalar pelo jogador. Precisão de duas casas decimais; ponto exato de arredondamento do crédito por abate/combate a homologar (não arredondar intermediários sem necessidade). Boss de Digital World: 3× base por integrante, HUNT3; Altar por ticket concede zero XP (HUNT11).

**XP-Alpha (XP10) — Aprovado para Digimon; unificação futura conta/Tamer XP02.** Nível inimigo inteiro $M\ge1$; não depende do nível do jogador.

$$x_\alpha(M)=\frac{x(M)}{2{,}5364219200190843+8{,}360798180803648\max(0,(M-5)/95)}.$$

Normalizador 95 fixo (não recalcular automaticamente em aumento de cap); b=2,5364219200190843; a=8,360798180803648 (XP01, escala proporcional 0,93941552593). Mesma regra de precisão de XP10. Boss Digital World 3× por integrante; Altar 0. Power leveling permitido.

**XP5/XP3 (GDD) — Aprovado.** $P=C(100)=4.254.690$; starter tem $C(5)=5.340$, logo falta 4.249.350 XP até cap. Para crédito não negativo $q$, com XP de progressão $u$ e reserva $z$: $u'=\min(P,u+q)$, $z'=z+\max(0,u+q-P)$; nível $L=\max\{n\in[1,100]\cap\mathbb{Z}:C(n)\le u'\}$. Reserva integral, ilimitada, sem expiração ou poder; XP histórica total $u'+z'$. Uso futuro e tratamento da reserva em Jogress pendentes. Não efetuar conversão automática.

XP9/BAL2: por vitória, cada Digimon vivo ao início recebe integralmente a XP aplicável, mesmo se derrotado durante luta; conta e Tamer ativo recebem uma vez cada, não nx. MVP: x idêntico. XP02: unificação futura aprovada; candidato mantém conta XP-B temporariamente e Tamer igual ao Digimon. Sem XP para quem começou desmaiado; KO mútuo integral PvE = derrota sem recompensa de vitória. XP4 vale para todas progressões.

**XP8 / XP01 — Referência de calibragem, não garantia.** 6 h online + 6 h offline a 50% = 9 h equivalentes/dia; 300 abates/h. Cenário de dez mapas com níveis 1–5, 11–15, ..., 91–95 e acesso hipotético nos níveis de conta 1,11,...91; conta/Tamer/Digimon unificados, starter Nv5. Sem bosses, materiais, interrupções ou tempo de Altar. Média de XP por mapa = média de x_alpha(M) nos cinco níveis; integrar tempo por faixa de XP de conta. Marcos estimados do starter: Nv20 1,5955 d; Nv45 5,0735 d; Nv70 10,0557 d; Nv100 18 d. Tamer Nv100 18,0142 d. M10 média aproximada 138,94 XP/abate. XP03: Nv100→10000 requer 1.188.000.000 XP; a 300 abates/h 24/7, cerca de 1.188 dias adicionais (3,30 anos totais incluindo 18 dias iniciais). Mapas futuros podem reduzir o prazo. Cenário não aprova conteúdo ou acesso dos mapas futuros.

J4–J6/BAL3: $A(x)=\lceil100x\rceil/100$ (teto decimal; qualquer fração além da segunda casa arredonda para cima, somente no resultado persistido). XP_resultado=A((XP_1+XP_2)/2), incluindo parcial; recuperar nível via C(L)≤XP<C(L+1), conservar resto até cap XP3/XP5; reserva dos componentes em aberto no Alpha. Conta/Tamer sem débito/crédito. Tamanho resultante=A((s_1+s_2)/2), grade menor cuja faixa natural Q15 contém tamanho persistido; limites GDD J6. J8 custo mínimo chips= custo evolução convencional×número componentes; Paildramon e Silphymon 180 chips, sem Bits, componentes Champion≥75 na baseline MVP; requisito Alpha em aberto (J7). Ambos HP cheio. Aplicar teto decimal também ao tamanho sorteado e cura fracionária ECO37, respeitando limites de HP/faixa.

## 6. Qualidade, aprimoramento e probabilidade

**Faixas e aprimoramento:** para grade $g$, faixa inicial $[L_g,U_g]$, largura $W_g=U_g-L_g$ e $u\in\{0,\ldots,10\}$:

$$d_g=W_g/10,\qquad L(g,u)=L_g+u d_g,\qquad U(g,u)=U_g,\qquad A(g,u)=W_g(1-u/10)$$

Q13/BAL3: uniforme na faixa disponível, persistir duas casas decimais com teto decimal BAL3; não aplicar automaticamente fórmula de sorteio inteiro. Em +10 faixa colapsa em U. E[s]=(L+U)/2 para distribuição uniforme simétrica; para discreta uniforme inclusiva com passo h, P(teto)=1/((U−L)/h+1) se divisível, somente modelo analítico, não nova regra de RNG. AQ-O3 chances D/C/B/A/S=0,49/0,30/0,15/0,05/0,01. Sob sorteios independentes sem pity, P(≥1 S em k)=1−0,99^k.

**Aprimoramento:** indexar por destino j=u+1 de 1 a 10. Falha simples f_j=0,05(j−1), quebra d_j=0,04 max(0,j−5), sucesso p_j=1−f_j−d_j. Portanto +10 é 0,35/0,45/0,20. Custo por tentativa c_j conforme tabela, não fórmula geométrica. Para j≥7, c_j=100+50(j−6). Energia consumida em todos os resultados; quebra protegida regride o nível atual em 1, sem alterar probabilidades. Grade não altera taxas no MVP.

$$P(\text{avançar antes de destruir}\mid u)=\frac{p_{s,u}}{p_{s,u}+p_{d,u}}$$

$$P(\text{chegar a +10 com o mesmo ovo}\mid +0)=\prod_{u=0}^{9}\frac{p_{s,u}}{p_{s,u}+p_{d,u}}$$

Com custo fixo por tentativa $c_u$, custo esperado na etapa até sucesso ou destruição é $c_u/(p_{s,u}+p_{d,u})$. A garantia de tamanho máximo é condicional a atingir +10.

**Modelo candidato com proteção:** para política fixa de proteção por etapa, $a_u\in\{0,1\}$ (1=proteger), probabilidades fixas e tentativas independentes, probabilidade $h_u$ de chegar a +10 com o mesmo ovo:

$$h_{10}=1,\qquad h_u=p_{s,u}h_{u+1}+p_{f,u}h_u+p_{d,u}a_u h_{\max(0,u-1)}$$

Destruição desprotegida contribui zero. Se há proteção em todas as etapas de risco, estoque ilimitado e chance de sucesso positiva em cada etapa, $h_u=1$; não há garantia de número máximo de tentativas. Para custo esperado até +10 ou destruição, usar recorrência análoga com custo esperado por tentativa somado; com estoque finito incluir o estoque no estado. Consumo somente ao impedir destruição aprovado (ECO24); custo esperado da proteção na tentativa é $a_u p_{d,u} c_{prot}$. A hipótese de consumir a cada tentativa protegida está descartada. Probabilidades e custos de energia aprovados em AQ-O4 no GDD; custo de aquisição em tempo depende da produtividade, não há preço em Bits aprovado.

ECO24/BAL4: proteção somente consumida se quebra impedida; u→max(0,u−1); energia sempre paga quando tentativa executada. Checkbox/avisos conforme GDD. Tabela de custo/chances AQ-O4 no GDD; não duplicar tabela.

Derivação analítica totalmente protegida (ECO24): para destino j=1..10 com p_j e d_j da tabela AQ-O4 no GDD, seja e_j o custo esperado incremental de atingir +j partindo de +(j−1), com retorno após regressões; e_0=0. Se r_j é o custo esperado de uma tentativa, então e_j=(r_j+d_j e_{j−1})/p_j. Total desde +0 = soma de e_j. Para energia, r_j=c_j; para proteções, r_j=d_j; para número de tentativas com risco, r_j=1 se j≥6 e 0 nos demais casos. Sob proteção ilimitada ativa em todas as etapas de risco e tentativas independentes, resultados calculados: 3.023,7458879 energia, 1,739787477 proteções e 13,23514428 tentativas de risco esperadas para +10. Probabilidade de não precisar de proteção = Q_10=0,31905094 (AQ-O4). Com estoque finito, incluir quantidade restante no estado; não há garantia de sucesso sem reposição. Os valores não incluem custo do ovo nem tempo de aquisição.

## 7. Economia, drops, relógios e Digital World offline

ECO30 saldo por recurso/conta = inicial + créditos − débitos, sem duplicar por integrante; ECO31 sem teto para acumuláveis. GDD ECO27–ECO29 saldos iniciais. DNA/ovo ECO11/AQ-O1, 100 DNA + 1.000 Bits; DNA/energia por subespécie ECO12/AQ-O2, 1:1. ECO14 recursos uma vez por inimigo, XP independente.

ECO32/34: $R_h=A_h pQ$ para abates/h A_h, probabilidade p, quantidade Q; distribuição múltipla $R_h=A_h\sum p(q)q$. DNA02: para mapa inteiro m≥1, X∈{1,2,3} com P={0,6;0,3;0,1}; k=3(m−1), q=k div 10, r=k mod 10; Y~Bernoulli(r/10), independente de X. Drop D=X+q+Y; P(D=d)=(1−r/10)P(X=d−q)+(r/10)P(X=d−q−1), com P(X fora do suporte)=0. E[D]=1,5+0,3(m−1); Var(D)=0,45+(r/10)(1−r/10). Produtividade total A_h E[D]; por espécie com peso w, A_h w E[D]; tempo estimado para 100 DNA = 100/(A_h w E[D]) horas (aproximação de longo prazo, não tempo exato de primeira passagem). M1 a 300 abates/h: 450 DNA/h total, 150/h por espécie equiprovável. M10 a 100 abates/h hipotéticos: 420/h total, 140/h por espécie. Não aplicar a HUNT2; tabela M1–M10 no GDD ECO34. Energia 1:1 compete com conversão em ovos; sem drop direto. Produtividade real a homologar. $P(≥1)=1-(1-p)^n$, $E[X]=np$ para n tentativas independentes. Metas ECO13/ECO18 não são garantias. Metas antigas ECO17/20/23 e taxas ECO35/36 substituídas. Altar por tickets: produtividade conforme HUNT8/11/13 abaixo, sem usar 180 abates/h. ECO37: cura 100/300/800/2000 HP ou 50% HP máximo (Ultimate); preços 30/75/180/375/600. Cura fracionária persistida com A(x), limitada a HP faltante; não revive. Auto Potion ECO9/10: limiar padrão 100%, passos 10 pp, ordem de campo, consumir maior categoria disponível repetidamente até limiar ou estoque esgotado; instantâneo no intervalo entre combates.

**ECO33 / BIT03-B / ECO-P01 — Aprovado.** Para nível inteiro N≥1, B(N)=130+2,5(N−1). Sortear inteiro uniforme inclusivo entre a=floor(0,9B) e b=ceil(1,1B); média (a+b)/2=B, pois B é inteiro ou semi-inteiro. Implementação inteira: k=260+5(N−1), a=floor(9k/20), b=ceil(11k/20). Sem teto; arredondamento pode ampliar marginalmente ±10%. Boss: multiplicadores BOSS04 por integrante e soma. Exemplos N1 117–143; N100 339–416; N200 564–691.

**BIT01/BIT02 — Modelo de manutenção.** Para e inimigos/batalha, A abates/h, P custo médio de poção por batalha, r Revives/batalha de preço R: custo/h=A(P+rR)/e; receita/h=A B; poupança=1−custo/receita; mínimo B=2(P+rR)/e para meta 50%. Referência A=300, r=1, R=50, tamanho 160%, perda nominal 25% HP, uma poção; e=1,2/1,8 no M1 pré/pós-eclosão, 7/3 M2/M3 e hipótese para M4–10. Não é teste de combate. REV01: preços 50/500/1000, cura 1/50/100%; regras operacionais pendentes. OFF01: receita offline 50%, custo integral; para h online e f offline (f≤6), receita=A B(h+0,5f), custo=A(P+rR)(h+f)/e. Não assumir que revive de 1% e uma poção bastem para recuperar a equipe.

HUNT2/3/5/6: aplicar fórmulas e regras BOSS01–07 na seção revisão 1.20 abaixo.

HUNT8/11/13: p_m(s) conforme BOSS05; taxa de tickets/h = 3600 w p_m(s)/(600+t_b+t_e), com t_e atraso operacional até iniciar encontro automático, t_b duração média, w probabilidade de vitória. Teto ideal 6p_m(s). Uma rolagem por vitória.

HUNT11: quantidade total de chips $C\in\{1,2,3,4,5\}$ com probabilidades $(0,40;0,30;0,15;0,10;0,05)$; proteção $P\sim Bernoulli(0,33)$ independente de C. $E[C]=2,10$, $E[P]=0,33$, $P(C=5,P=1)=0,0165$. Não adicionar chip garantido à quantidade sorteada. Vitória consome um ticket; resultado malsucedido consome zero e não paga recompensa. XP e Bits iguais a zero.

Se $v$ é o número de vitórias recompensadas por hora total de jogo (incluindo obtenção, preparação, derrotas e transições), produtividade = $2,10v$ chips/h e $0,33v$ proteções/h. A longo prazo sem estoque prévio, $v$ não supera tickets obtidos/h; tentativas fracassadas afetam tempo e poções, não consumo de ticket. Modelo analítico sem estoque inicial: se $\lambda$ é taxa de tickets por hora de Digital World (incluindo bosses), $w>0$ taxa de vitória de tentativa de Altar e $d$ tempo médio de tentativa em segundos incluindo preparação/transições, então $v=1/(1/\lambda+d/(3600w))$, sob tentativas independentes e taxas estacionárias; não é garantia nem regra de RNG. Para $w=0$, $v=0$.

| Referência ideal (sem tempo de boss/Altar) | M1 | M2 | M3 |
|---|---:|---:|---:|
| Tickets/h (streak máximo) | 0,900 | 1,200 | 1,500 |
| Chips/h | 1,8900 | 2,5200 | 3,1500 |
| Proteções/h | 0,29700 | 0,39600 | 0,49500 |

A $v=1$, custo/produtividade: 20/2,10=9,52 h para Champion, 90/2,10=42,86 h para Ultimate, 180/2,10=85,71 h para Jogress; 1/0,33=3,03 h por proteção. Razões de médias de longo prazo, não tempos exatos de primeira passagem; não incluem marcos de conta/Tamer, estoque ou variação aleatória. Recalibração no Alpha; H5 validação integrada pendente. Preparação inicial da Altar: ressuscitar com 1 HP, usar poções ECO37/ECO10 visando 100%; entre repetições HP mantido, poções, efeitos descartados, 2 s; Hub apenas ao encerrar, cura integral gratuita (HUNT10).

 **OFF01 / PROG11–20 — Parâmetros aprovados.** Offline convencional 6 h/dia, 50% das recompensas e consumo integral; sem boss/Altar. Reconexão, reset e falta de consumíveis pendentes. Incubação INV12 preservada.

PROG2–PROG6: marcos conta {10,20,…,100}, Tamer {25,50,75,100}; resgate manual único se nível≥marco e não resgatado, sem expiração. Tabelas no GDD. INV3/INV10 valores de reciclagem/incubação no GDD; curva 30×48^(g/4) min apenas inspiração, usar tempos aprovados discretos, não extrapolar.


## 8. Expressões operacionais complementares — Alpha

Regras de seleção, eventos, elegibilidade e controles: GDD §3/§4.3 (PC01–PC12).

- H10/PC01: A_ef=A_base×(1+b−d), b e d maiores elegíveis da mesma propriedade; manter fatores distintos conforme H25/H27/H32.
- PAS21/PC06: m_dano=produto dos multiplicadores independentes de linhagens distintas; redundantes da mesma linhagem: maior intensidade elegível. Mesmo atributo/categoria: H10, sem soma.
- PC05: HoT conforme H15/H17, recálculo por pulso; H35/PC09 abaixo.


H35 / PC09: R é a reserva nominal persistente do combate, C=1,5×SKI efetiva atual. Ao variar SKI, preservar R integralmente, mesmo se R>C. Para perda elegível d≥0, R'=max(R,min(C,R+0,5d)); se R≥C, não há novo acúmulo até consumo ou aumento do teto acima de R. Dano bruto na aplicação bem-sucedida de Vulcan's Hammer = 1,6×SKI efetiva na aplicação + R; consumir integralmente R e reiniciar em zero. O teto vigente limita novos acúmulos; não recalcular retroativamente a reserva, não limitar o golpe a 3,1×SKI atual quando houver reserva preservada. Cura não diminui R; cancelamento não consome. Somente HP realmente perdido por dano direto após mitigação/escudo, sem overkill, DoT, Bleed, Fragmentation ou dano evitado/absorvido. Reset ao fim da batalha.

PC08 / elegibilidade Black (Virus Presence, Virus Aura, Virus Soul): avaliada individualmente e dinamicamente por aliado vivo, incluindo fonte. Desativam o benefício apenas Debuffs que alterem diretamente atributos fundamentais/derivados ou a execução, alvo, dano ou geração de energia dos básicos: ATK Down, DEF Down, SKI Down, Slow, Stun, Taunt válido, Energy Suppression e autoaplicações destas categorias. Fragmentation, Bleed, Poison, Burn, DoT, Anti-Heal (modifica cura recebida, não atributo nem básico), marca de seleção de Mephistomon, penetração de DEF, drenagem instantânea e dano instantâneo não desativam a aura. Novas categorias devem ser classificadas pelo mesmo critério antes de uso; não ampliar por analogia. A Purificação e Imunidade das habilidades Black continuam restritas a DEF Down. A condição não redefine o catálogo geral de Debuffs.

### 8.1. ALN8 — valores operacionais

I em pp, SKI efetiva; c = aplicações bem-sucedidas anteriores na luta. ATK_natural/DEF_natural = atributos escalados sem status.

| Forma | Campo | Expressão |
|---|---|---|
| Gabumon | I | `min(60;18+0.0650*SKI)` |
| Wormmon | I | `min(60;19+0.0629*SKI)` |
| Guilmon | I | `min(85;29+0.1657*SKI)` |
| Guilmon | ATK_GAIN | `I*DEF_natural/ATK_natural` |
| Garurumon | I | `min(60;21+0.0450*SKI)` |
| Stingmon | I | `min(60;18+0.0400*SKI)` |
| Growlmon | I | `min(40;15+0.0650*SKI)` |
| WereGarurumon | I | `min(60;19+0.0320*SKI)` |
| WarGrowlmon | I | `min(50;18+0.0500*SKI)` |
| WarGrowlmon | DEF_I | `min(15;5+0.0120*SKI)` |
| Palmon | I | `min(10;3+0.0095*SKI)` |
| Impmon | I | `min(13;7+0.0088*SKI)` |
| Goblimon | I | `min(70;31+0.1243*SKI)` |
| Kabuterimon | I | `min(60;31+0.0567*SKI)` |
| Togemon | I | `min(14;7+0.0081*SKI)` |
| Devimon | I | `min(13;7+0.0064*SKI)` |
| Ogremon | I | `min(60;23+0.0851*SKI)` |
| MegaKabuterimon | I | `min(70;35+0.0519*SKI)` |
| Lillymon | I | `min(16;7+0.0057*SKI)` |
| Mephistomon | I | `min(15;8+0.0043*SKI)` |
| Etemon | I | `min(60;10+0.1062*SKI)` |
| Gotsumon | I | `min(60;26+0.1491*SKI)` |
| Monodramon | I | `min(20;9+0.0310*SKI)` |
| Golemon | I | `min(70;26+0.1065*SKI+10*c)` |
| Strikedramon | I | `min(50;22+0.0452*SKI)` |
| Coredramon Azul | I | `min(50;21+0.0355*SKI)` |
| Gogmamon | I | `min(80;36+0.0745*SKI+10*c)` |
| Cyberdramon | I | `min(40;17+0.0292*SKI)` |
| Wingdramon | I | `min(60;31+0.0226*SKI)` |
| Gomamon | I | `min(55;37+0.0828*SKI)` |
| Ikkakumon | I | `min(60;37+0.0497*SKI)` |
| Icemon | I | `min(60;31+0.0678*SKI)` |
| Zudomon | I | `min(65;36+0.0465*SKI)` |
| Meteormon | I | `min(40;16+0.0450*SKI)` |

### 8.2. Fórmulas específicas restantes

M2R01/M2C01: multiplicador de camada = 0,70; M2R02: D_extra=0,50×ATK_snapshot, ENG nominal=6. M2R03/M2C03: ATK Up=min(0,15 ou 0,20;0,05c) com c básicos anteriores consecutivos no mesmo alvo; H10. M2R04: Baby Breath ×1,30 quando outro Dracomon vivo; M2C02: cada extra 0,25×ATK_snapshot, ENG nominal=3. M2C04/M2C05: 0,85 para dano básico recebido pelo par elegível. Todos seletores, tempos e condições no GDD §5.

**Expressões operacionais:** I em pp, converter I/100 para fração. GOG-B multiplica dano básico pré-escudo por 0,70 (próprio) ou 0,85 (aliado) quando camada armada e fonte viva; caso contrário 1. GAR-B: dano bruto de cada extra = 0,25 ATK_snapshot; energia nominal extra = 0,25 × 12 = 3. CYB-B: buff de ATK em fração = min(0,25; 0,05c), c = básicos anteriores consecutivos contra o mesmo alvo. DRU-A: multiplicador 0,85 quando condição satisfeita, senão 1. H28: F_a' = min(0,75; F_a + I/100), F_ef=max(F_a,F_c).

GDD §5.2.4. Marching Fishes: r=min(55;37+0,0828 SKI)/100; dano direto elegível ×(1−r), 5 s. Cold Recoil: dano bruto min(0,20 ΔHP;0,25 ATK efetivo), cooldown 1,8 s, condições e ordem conforme GDD; sem recursão. Open Wounds: dano bruto básico ×1,15 se alvo tem Bleed ativo. Dark Purge GB1 revisada: escudo bruto 0,50 SKI somente na ausência de DEF Down em aliados vivos, duração 5 s; caso contrário Cleanse seletivo, sem escudo. Virus Presence: DEF Up efetiva = max(buff DEF Up elegível, 0,15 se fonte viva e beneficiário elegível, senão 0); não soma. Catálogo e ressalvas no GDD. ALN8 preservada.

GDD §5.4.3. Harpoon Torpedo: D=1,60 SKI; r=min(60;37+0,0497 SKI)/100, 5 s; Frigid Recoil D=min(0,25 ΔHP;0,30 ATK), cooldown 1,8 s, demais condições M3R01. Dash Double Claw: D=1,20 SKI; Bleed 0,95 SKI por ação natural do alvo, 8 s; Exposed Wounds multiplica dano bruto básico por 1,20 se Bleed ativo. Black Hole: Cleanse até dois, ou escudo 0,75 SKI por 5 s; aura DEF Up=max(buff elegível,0,20 se condição satisfeita, senão 0). Iceball Bomb: D=1,60 SKI; Slow=min(60;31+0,0678 SKI)/100 por 5 s; Frost Armor aplica Slow 0,25 por 4 s no quarto impacto básico recebido, sem mitigação. Frequência sob Slow = frequência vigente × (1−r), conforme H25/H10. Seletores e condições no GDD.

GDD §5.6.3. Zudomon: R'=max(R,min(1,5 SKI; R+0,5 ΔHP elegível)), D_skill=1,6 SKI+R; resistência r=min(65;36+0,0465 SKI)/100 por 6 s; Freezing Recoil D=min(0,30 ΔHP;0,35 ATK), intervalo mínimo 1,8 s. MachGaogamon: D=1,25 SKI, Bleed=1,00 SKI por ação natural do alvo, 8 s; básico ×1,25 se Bleed ativo. WereGarurumon (Black): Cleanse coletivo ou imunidade DEF Down + escudo 0,30 SKI por aliado vivo, 5 s; aura DEF Up=max(buff elegível;0,25 se condição satisfeita, senão 0). Meteormon: frequência própria ×3, energia própria 6 por básico durante 8 s; demais aliados frequência ×[1+min(40;16+0,0450 SKI)/100]; Time Distortion a cada três básicos naturais concluídos, Slow 0,25 por 4 s no inimigo mais rápido. Silphymon: D82 preservada, D_n=0,55 SKI[1+0,10(n−1)], S_n=SKI[0,25+0,06(n−1)]; Guardian Barrage a cada quatro básicos naturais concluídos, D_extra=0,25 ATK, S_extra=0,10 SKI por 5 s, E_extra=0. H11, H22, H29–H36 e condições do GDD aplicáveis. ALN8 preservada.


HoT: para cada aplicação independente j, pulso h_j=c_j SKI_ef(t) m_TK, ou SKI natural escalada após derrota; cura efetiva=min(HP_faltante,h_j(1-r_anticura)); último pulso na expiração. Frequência e energia de Meteormon conforme D93.1; H10 e H25. EHP: menor dano bruto necessário para abater, com fatores do golpe, incluindo escudo; fórmula linear conforme D50. Ver GDD §5 para demais coeficientes específicos e condições; evitar duplicar fichas.
