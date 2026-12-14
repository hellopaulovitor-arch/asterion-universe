# Bíblia do Universo — v0.7 (`Consolidação Editorial Vigente`)

> **Documento vigente primário:** esta `v0.7` consolida todo o patrimônio criativo de `v0.1`, `v0.5`, `v0.6`, do catálogo vivo do Card Game (`ricsclf/cronicas-da-arena@febf33d`) e da história atualizada do RPG (`ricsclf/rpg-cronicas-da-arena/historia.md@7625c89`), aplicando a **correção canônica de remoção de Vampiros e Lobisomens (`DEC-001`)**.
>
> **Rigor de estatuto:** cada bloco abaixo traz explicitamente seu estatuto no [`docs/registro-central-de-decisoes.md`](./registro-central-de-decisoes.md) — **Canônico**, **Proposta (`provisorio`)**, **Hipótese (`hipotese`)**, **Em aberto** ou **Descontinuado**. Nunca trate uma proposta ou hipótese como cânone fechado, e **nunca altere mecânicas nem balanceamento dos jogos a partir deste texto (`DEC-007`)**.

---

## 1. Identidade do Universo, Estética e Visibilidade

- **Estética e direção artística oficial (`Canônico · DEC-010`):** **fantasia pós-apocalíptica arcana** — civilizações de base medieval erguidas sobre os vestígios monumentais, rúnicos e tecnológicos de um império antigo mais avançado, com observatórios astronômicos, mecanismos celestes e natureza retomando territórios abandonados. Referências complementares: pintura digital de *League of Legends / Legends of Runeterra*, hierarquia tática de interface de *Overwatch* e apresentação editorial do *Universo de League of Legends*.
- **Gênero e tom literário (`Proposta · DEC-012`):** **fantasia metafísica pós-imperial** (evolução proposta na v0.6 preservando integralmente a estética pós-apocalíptica arcana), articulando mistérios cosmológicos, conflitos religiosos, disputas políticas, dilemas morais e exploração de ruínas ancestrais.
- **Período atual do Card Game (`Canônico · DEC-005`):** **Ano 137 após a Queda do Império** (`Ano 0` = morte do último soberano sem sucessor reconhecido). O mundo não está descobrindo a magia pela primeira vez: está redescobrindo fragmentos de saberes perdidos.
- **Nome operacional × marca definitiva (`Em aberto · DEC-022`):** **Guerra das Cinco Coroas** segue como nome operacional do Card Game (sem forçar a existência de cinco potências políticas), enquanto o RPG e os repositórios originais operam sob *Crônicas da Arena*. A marca unificada definitiva aguarda decisão conjunta.
- **Governança de sigilo e visibilidade atual (`Canônico · DEC-008` / `Em aberto · DEC-027`):** Os verbetes separam `status`, `visibility` (`public` | `private`) e `nature` (`fact` | `perspective` | `hypothesis`). Em `2026-12-14`, o repositório central encontra-se **temporariamente público no GitHub** por decisão consciente para agilizar a colaboração entre Paulo e Ricardo; portanto, `visibility: private` funciona hoje como **filtro editorial de exportação (`dist/public/` × `dist/private/`)**, devendo o cofre de spoilers do RPG ser privatizado ou isolado antes de qualquer divulgação pública (`DEC-027`).

---

## 2. Cosmologia, Metafísica e Conhecimento

### 2.1 Ressonância Cósmica — Modelo C (`Proposta de Paulo aguardando Ricardo · DEC-011`)
- A **energia ancestral** é uma força natural que permeia todo o universo; sua concentração, afinidade e manifestação dependem da interação dinâmica entre os **corpos celestes** e o planeta — base da **astrologia arcana**.
- Leis fundamentais propostas: **Universalidade**, **Ressonância**, **Afinidade**, **Canalização** e **Desequilíbrio** (sua exploração excessiva gera alterações ambientais, biológicas e mágicas). A energia não é intrinsecamente boa ou má.
- A possibilidade de **múltiplas luas** multiplicando fenômenos astronômicos permanece como **hipótese aberta (`DEC-020`)**.

### 2.2 Tratado dos Primeiros Princípios (`Proposta · DEC-012`)
Consolidado em [`tratado-dos-primeiros-principios.md`](./tratado-dos-primeiros-principios.md) (`fil-primeiros-principios`):
- Propõe articular, com inspiração na filosofia clássica (Platão, Aristóteles e Plotino) sem copiar a história terrestre: **Primeiro Princípio** (Uno / Primeiro Motor não movido), domínio inteligível das **Formas/arquétipos estruturais**, mediação entre **potência e ato**, **causas finais**, **Logos e harmonia das esferas**, e a relação entre **essência, matéria, alma e consciência**.
- Mantém **explicitamente em aberto (`DEC-027`)** se o Primeiro Princípio possui personalidade, vontade consciente ou natureza divina cultuável, bem como as tensões entre formas fixas × surgimento de novas espécies e teleologia × livre-arbítrio.

### 2.3 Cosmognosia (`Proposta · DEC-013`)
- Nome provisório da tradição intelectual unificada que reúne filosofia, metafísica, lógica, observação empírica, astrologia arcana, alquimia e engenharia arcana (`fil-cosmognosia`).
- No cenário, razão especulativa e experimentação material não nascem necessariamente divorciadas como ciência materialista moderna.

### 2.4 Grande Calamidade como Crise Ontológica (`Hipótese · DEC-018`)
- Explora a energia ancestral como ligação ativa entre a dimensão metafísica (potência/forma) e a matéria, interpretando a **Grande Calamidade** não apenas como contaminação física, mas como uma **crise ontológica progressiva** que altera essências e propriedades estáveis da realidade (`mag-crise-ontologica`).

---

## 3. Cronologia Estrutural e Regressão Pós-Imperial

1. **Era Imperial — Coroa Primordial / *Asterion* (`Canônico no marco · DEC-005`; nome *Asterion* `Proposta · DEC-014`):** civilização imperial antiga que unificou povos e atingiu engenharia, alquimia, medicina e manipulação ontológica/energética muito superiores às do presente. Origem da unificação permanece aberta.
2. **A Grande Calamidade — processo contínuo e ativo (`Canônico · DEC-005`):** a exploração excessiva da energia ancestral desencadeou deterioração progressiva ambiental, biológica e mágica (dando origem a novas criaturas e possivelmente novas espécies inteligentes). Para conter os efeitos, o império ergueu **barreiras mágicas e estruturas de contenção**, tornando-se dependente da mesma energia que ameaçava o mundo. **A Calamidade segue ativa no presente.** O grau de consciência das antigas autoridades sobre esses riscos segue em aberto (`DEC-026`).
3. **A Queda do Império — Ano 0 (`Canônico · DEC-005`):** a morte do último soberano sem sucessor reconhecido fragmentou o império já fragilizado pela Calamidade e precipitou uma **regressão tecnológica e intelectual** (`evt-regressao-tecnologica`), com perda de grande parte do saber imperial — parcialmente preservado pelos Anões em bibliotecas, oficinas e estruturas antigas. A causa da morte do último soberano segue em aberto (`DEC-026`).
4. **Presente do Card Game — Ano 137 (`Canônico · DEC-005`):** disputa pelo controle das ruínas, dos fragmentos de conhecimento imperial e do futuro da energia ancestral no mundo fragmentado.

---

## 4. Identidade Linguística e Onomástica (`Proposta · DEC-014`)

Detalhada em [`guia-linguistico-e-onomastico.md`](./guia-linguistico-e-onomastico.md):
- Propõe **Asterion** para o antigo Império e **Astérico** para seu idioma de base (inspiração estrutural no protoindo-europeu, grego antigo, avéstico e línguas clássicas), com fragmentação dialetal após o Ano 0 em registros rúnicos anões, terminologia alquímica élfica e fórmulas rituais humanas/eterianas.
- **Saudação imperial proposta:** *"Que os astros te guiem"* — forma provisória em Astérico: **"Astra te varen"**, com variações culturais por povo.
- **Ponto de atenção aberto (`DEC-025`):** resolver a colisão nominal de *Asterion* na lista de nomes candidatos do RPG (`historia.md@7625c89`).

---

## 5. Estrutura Política, Povos Ativos e Descontinuações

**Princípio canônico estrutural (`DEC-004`):** separar rigorosamente **espécie**, **facção jogável**, **organização**, **cultura**, **religião** e **afinidade**. As *Cinco Coroas* ou o trio de grandes potências não congelam o número de povos existentes ou futuros do universo.

### 5.1 As Três Grandes Potências Políticas (`Canônico · DEC-002`)
1. **Humanos (`civ-velaria-coroa-humana`):** controlam região central de extração energética herdada do império; organizam-se em torno da preservação, da estabilidade e da continuidade da vida sob forte influência do **Culto Solar** (`rel-culto-solar`). O conflito moral em torno da manutenção das barreiras com crianças dotadas de afinidade mágica permanece restrito à camada privada (`mag-verdade-oculta-das-barreiras`).
2. **Elfos (`civ-verdemora-elfos`):** detêm conhecimento avançado da relação entre energia ancestral, organismos vivos e ciclos naturais; praticam a **alquimia** associada ao refinamento energético (**Elixir**). Relação entre extração do Elixir e Grande Calamidade em aberto (`DEC-026`).
3. **Anões (`civ-cidadelas-de-ferrolume`):** potência tecnológica e engenheira do mundo atual; preservaram bibliotecas, oficinas rúnicas, artefatos e estruturas imperiais após a Queda (embora nem sempre compreendam todos os princípios herdados), tendendo a leituras matemáticas e científicas dos fenômenos celestes.

### 5.2 Povos no Núcleo Ativo em Desenvolvimento (`Canônico na entrada ativa · DEC-003`)
4. **Eterianos (`civ-eterianos`):** humanos transformados biologicamente e magicamente pela energia ancestral que preservaram plena inteligência e ergueram uma sociedade organizada própria. Regidos pelo **Culto Lunar** (`rel-culto-lunar`), não se enxergam como humanos corrompidos, mas como seres que transcenderam limites antigos. Uma **organização eteriana** atua ativamente para **disseminar a Grande Calamidade** como evolução necessária (`DEC-009`), permanecendo em aberto se todos os eterianos concordam ou se há movimentos internos contrários (`DEC-026`).
5. **Orcs (`civ-orcs`):** incorporados ao núcleo ativo com organização predominantemente tribal (comunidades, clãs e territórios independentes) e **afinidade noturna**, **sem serem inerentemente malignos**. Sua **hipótese de origem** aponta para populações élficas transformadas pela energia ancestral (`DEC-020`), estando cultura, instituições políticas e história própria em desenvolvimento.

### 5.3 Horizonte de Expansão (`Hipóteses · DEC-019`)
- **Forjados (`civ-forjados`):** seres artificiais conscientes possivelmente originados das tecnologias imperiais (dependência eventual da energia solar/celeste e origem em aberto).
- **Abissais (`civ-abissais`):** possível civilização aquática inteligente associada a oceanos, marés e influência lunar.
- **Elementais (`cre-elementais`):** seres constituídos pelos próprios elementos naturais (fogo, água, terra, ar), talvez gerados pela concentração direta de energia ancestral na matéria.
- **Criaturas fantásticas:** dragões (**preferencialmente criaturas propriamente ditas, nunca humanoides draconianos**), lobos gigantes, monstros ancestrais e fauna transformada pela Calamidade.

### 5.4 Descontinuação Canônica (`Canônico · DEC-001`)
- **Vampiros e Lobisomens** (*Domínios da Casa Véspera*, *Confederação das Alcateias*, *Vigília do Vau*, *Maera*, *Iven*, *Vau da Lua*) foram **oficialmente descontinuados do universo ativo por decisão conjunta dos criadores (`DEC-001`)**.
- Seus registros permanecem integralmente preservados nos arquivos históricos com `status: descontinuado` e `editorial_tier: descontinuado` até a execução planejada das migrações do Card Game ([`docs/plano-migracao-narrativa-card-game.md`](./plano-migracao-narrativa-card-game.md)) e do Capítulo II do RPG ([`docs/plano-adaptacao-rpg.md`](./plano-adaptacao-rpg.md)).

---

## 6. Religiões e Pluralismo Filosófico (`DEC-009` + `Proposta DEC-012/013`)

- O universo **não** adota dualismo absoluto bem×mal nem reduz uma espécie inteira a uma única ideologia (`fil-escolas-de-finalidade`):
  - **Culto Solar (Humano · `Canônico · DEC-009`):** vincula o Sol à vitalidade, preservação e contenção da criação.
  - **Culto Lunar (Eteriano · `Canônico · DEC-009`):** vincula a Lua à transformação, transcendência e evolução contínua.
  - **Hipótese de tronco imperial comum:** ambos podem ter nascido da cisão de uma antiga tradição imperial de culto astral após a Calamidade.
  - **Correntes filosóficas e dissidentes em estudo:** harmonização natural (Elfos), racionalismo técnico-material (Anões), tradicionalismos orcs e movimentos dissidentes internos (*Irmandade dos Sem-Coroa*, *Os Esquecidos*, *Ordem da Raiz Partida*, *Irmandade das Correntes Quebradas*).

---

## 7. Sistema de Magia e Relógio Compartilhado

- **Base compartilhada (`Proposta Modelo C · DEC-011` + `DEC-005`):** todas as práticas mágicas dos dois jogos derivam da **energia ancestral**.
- **Seis manifestações propostas (v0.5 Seção 18):**
  1. Magia biológica (canalização por organismos com afinidade);
  2. Alquimia (refinamento material, como o *Elixir*);
  3. Engenharia arcana (runas, mecanismos e estruturas anãs/imperiais);
  4. Magia elemental (interação com elementos naturais);
  5. Transformação biológica (mutações induzidas pela exposição energética);
  6. Contenção (barreiras estabilizadoras da Calamidade).
- **Relógio de 24h no Card Game:** instrumento central de identidade que reflete as variações da Ressonância Cósmica entre dia (`06h–17h59`), noite (`18h–23h59`) e madrugada/meia-noite (`00h–05h59`). Humanos e Elfos preservam afinidade diurna; **Eterianos** e **Orcs** herdam, no planejamento de migração (`DEC-016`), o protagonismo mecânico das faixas noturnas. **Relação numérica/narrativa exata entre `Elixir` e `MP` segue em aberto (`DEC-026`).**

---

## 8. Integração entre Card Game, RPG e Enciclopédia

### 8.1 Card Game (`Proposta Estratégica DEC-015` + `Plano DEC-016` · Código Intacto por `DEC-007`)
- Catálogo vivo auditado (`main@febf33d`): `135` cartas (`90` capangas, `45` feitiços), `10` heróis principais + `Maera` (Tutorial Fase 4).
- **Eixo estratégico proposto (`relatorio-estrategico-card-game.md`):** valorizar a **disputa pelo tempo** (hoje concentrada em apenas `19/135` cartas), separar taxonomia de espécie/facção/organização/afinidade, tratar cartas como **possibilidades de intervenção (potência→ato)** e migrar narrativamente as `54` cartas e heróis descontinuados para **Eterianos e Orcs** preservando os IDs e o balanceamento do Ricardo.

### 8.2 RPG — Campanha no Reino Humano (`Canônico na estrutura · DEC-006` · Cap. II em adaptação `DEC-017`)
> **Camada de spoiler (`visibility: private` / `rpg-historia-2026-12-14.md`):** o resumo completo abaixo consolida a autoria atualizada de Ricardo (`7625c89`) para alinhamento da equipe. Nenhuma parte sigilosa vai para `dist/public/`.
- **Protagonistas e mentor:** irmãos órfãos salvos após uma falha na barreira mágica e criados como filhos no vilarejo inicial pelo **Comandante Aldric** (herói humano do Card Game); o irmão/irmã mais velho tem gênero oposto ao do protagonista, e na maior parte do jogo os irmãos aventuram-se **juntos** sob liderança de Aldric (a irmã é **ladina**).
- **Os 3 Capítulos:**
  - **Capítulo 1 (*Irmãos aventureiros*):** missões pelo vilarejo e fora dele até uma luta final contra uma **heroína elfa do Card Game** (`DEC-024`), construindo afeto genuíno pelo vilarejo, irmã e reino.
  - **Capítulo 2 (*O Vale Disputado*):** aldeia humana de fronteira entre duas facções não-inocentes, introduzindo o **sistema de reputação** e culminando no combate contra o herói do lado rejeitado (**em adaptação pós-`DEC-001` via [`docs/plano-adaptacao-rpg.md`](./plano-adaptacao-rpg.md) para substituir Vampiros e Lobisomens**).
  - **Capítulo 3 (*O arco da irmã*):** desaparecimento da irmã, investigação dos abusos, combate contra a líder d'**Os Esquecidos** revelando ser a própria irmã; reencontro breve até a morte dela em combate contra força do reino liderada por **Aldric**.
- **O segredo e o dilema moral:** a ordem de magos e a Coroa extraem a energia vital de crianças com afinidade mágica para manter a barreira (reduzindo drasticamente sua expectativa de vida); resgatar as crianças provoca **enfraquecimento real da barreira** (novas criaturas, alterações mágicas, ruínas despertando). A irmã supõe que os criadores originais tinham outra solução, sem saber da **revelação tardia**: o sacrifício protege a humanidade de um **mal ancestral maior** — segredo que Aldric só descobre ao virar comandante.
- **Conflito filosófico dos três e queda do protagonista:** *Irmã* (nenhuma vida inocente deve ser sacrificada) × *Aldric* (algumas vidas por milhares) × *Protagonista após a perda* (qualquer sacrifício é aceitável para destruir o sistema). Frio, lúcido e estrategista, o protagonista **destrói conscientemente o vilarejo inicial** com consequências permanentes — tornando-se espelho trágico de quem combatia.
- **Sistemas originais preservados (`DEC-007`):** turnos estritos estilo *DragonFable* (sem reação no turno inimigo), desbloqueio gradual de `Hab1–Hab5` em 4 fases iniciais e classes *Guardião, Ladino, Feiticeiro e Druida*.

---

## 9. Conflito Fundamental e Próximos Passos

O antigo império caiu; a **Calamidade permaneceu**. O mundo depende da própria energia ancestral que ameaça dissolver sua estabilidade: os **Humanos** buscam preservar a ordem, os **Eterianos** buscam acelerar a transformação, e os demais povos disputam recursos, memória e destino.

**Decisões pendentes para aprovação conjunta Paulo + Ricardo:** ver lista objetiva em [`docs/alinhamento-editorial-paulo-ricardo.md`](./alinhamento-editorial-paulo-ricardo.md) e fichas completas em [`docs/registro-central-de-decisoes.md`](./registro-central-de-decisoes.md) (`DEC-011` a `DEC-027`).
