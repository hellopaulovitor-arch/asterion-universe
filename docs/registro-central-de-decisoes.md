# Registro Central de Decisões e Hierarquia Documental (`v0.7`)

Este documento é a **fonte de governança editorial vigente** do repositório `cinco-coroas-universe`. Ele estabelece:
1. A **hierarquia obrigatória de documentos** para humanos e agentes de IA (evitando que rascunhos antigos sejam lidos como cânone atual).
2. O **registro auditado de todas as decisões, propostas, hipóteses e pendências (`DEC-001` a `DEC-027`)**, diferenciando rigorosamente o que foi **decidido em conjunto pelos dois criadores** do que permanece em proposta, hipótese ou aberto.

---

## 1. Hierarquia Documental Obrigatória (Ordem de Autoridade)

Antes de gerar texto, carta, diálogo, missão ou código narrativo, qualquer agente deve obedecer à ordem abaixo:

| Nível | Camada / Arquivo | Papel editorial | Regra para agentes de IA |
|---|---|---|---|
| **1. Constituição & Protocolo** | [`AGENTS.md`](../AGENTS.md), [`CANON.md`](../CANON.md) | Regras imutáveis de governança, classificação e barreira de sigilo. | **Obrigatório.** Seguir sem exceção. |
| **2. Bíblia Vigente & Registro de Decisões** | [`docs/biblia-do-universo-v0.7.md`](./biblia-do-universo-v0.7.md), [`docs/registro-central-de-decisoes.md`](./registro-central-de-decisoes.md) | Síntese atual do universo com selo exato de estatuto por bloco (`Canônico`, `Proposta`, `Hipótese`, `Em aberto`, `Descontinuado`). | **Fonte vigente primária.** Sempre verificar o `DEC-xxx` antes de tratar algo como fato fechado. |
| **3. Verbetes Ativos & Pontes** | `lore/**/*.md` (`status != descontinuado`), `games/*/mappings.json` | Dados estruturados e validados pelo schema (`canonico`, `provisorio`). | Usar somente verbetes ativos; respeitar `visibility: private` para exportação. |
| **4. Planos & Auditorias de Apoio** | `docs/auditoria-inconsistencias-narrativas.md`, `docs/matriz-de-rastreabilidade.md`, `docs/plano-adaptacao-rpg.md`, `docs/plano-migracao-narrativa-card-game.md`, `docs/alinhamento-editorial-paulo-ricardo.md`, docs especializados da v0.6 | Rastreabilidade, propostas detalhadas e roteiros de transição sem tocar nos jogos. | Consultar para contexto técnico e opções em aberto — nunca impor como regra sem aprovação registrada. |
| **5. Histórico Superado & Descontinuados** | [`sources/*`](../sources/README.md), [`docs/biblia-do-universo-v0.6.md`](./biblia-do-universo-v0.6.md), [`docs/auditoria-narrativa.md`](./auditoria-narrativa.md), verbetes `lore/*` com `status: descontinuado` | Memória preservada das iterações anteriores (`v0.1`, `v0.5`, `v0.6`, Vampiros, Lobisomens, Maera, Iven, Vau da Lua). | **Proibido usar como cânone vigente.** Consultar apenas para auditoria histórica e mapeamento de legado. |

---

## 2. Legenda dos Estatutos Editoriais

Não classificar tudo como `provisorio` e não inventar aprovações:

| Estatuto | Significado exato |
|---|---|
| **`canonico`** | Decisão confirmada pelos **dois criadores (Paulo Vitor + Ricardo)** ou diretriz editorial confirmada conjuntamente. Não deve ser alterada sem nova aprovação bicameral. |
| **`provisorio`** | **Proposta** estruturada (de reuniões, de um dos criadores, da v0.6 ou desta v0.7) que aguarda ratificação conjunta explícita em PR antes de virar cânone. |
| **`hipotese`** | Conceito exploratório ou horizonte de expansão (`nature: hypothesis`) mantido em estudo, sem obrigatoriedade narrativa imediata. |
| **`em-aberto`** | Questão ou detalhe explicitamente indefinido que depende de escolha entre opções ou resposta futura de Paulo e/ou Ricardo. |
| **`descontinuado`** | Elemento retirado do universo ativo por decisão canônica (`DEC-001`), preservado integralmente apenas para histórico e planejamento de migração nos jogos. |

---

## 3. Índice Rápido (`DEC-001` a `DEC-027`)

| ID | Título resumido | Estatuto | Data | Aprovação |
|---|---|---|---|---|
| `DEC-001` | Descontinuação canônica de Vampiros e Lobisomens no universo ativo | `canonico` | 2026-12-14 | **Paulo + Ricardo** |
| `DEC-002` | Humanos, Elfos e Anões como as três grandes potências políticas | `canonico` | 2026-12-13 | **Paulo + Ricardo** |
| `DEC-003` | Eterianos e Orcs integrados à estrutura narrativa ativa | `canonico` | 2026-12-13 | **Paulo + Ricardo** |
| `DEC-004` | Separação estrita entre espécie, facção, organização, cultura, religião e afinidade + expansibilidade | `canonico` | 2026-12-13 | **Paulo + Ricardo** |
| `DEC-005` | Grande Calamidade contínua ≠ Queda do Império (Ano 0), Regressão Tecnológica e Ano 137 | `canonico` | 2026-12-13 | **Paulo + Ricardo** |
| `DEC-006` | Estrutura dramática e autoria do RPG no Reino Humano (`Aldric`, irmãos, 3 capítulos, queda moral) | `canonico` | 2026-12-14 | **Paulo + Ricardo** (Ricardo autor + Paulo validação macro) |
| `DEC-007` | Preservação integral de mecânicas, IDs e código dos jogos na camada editorial | `canonico` | 2026-12-13 | **Paulo + Ricardo** |
| `DEC-008` | Governança bicameral, classificação em 3 eixos e política consciente de visibilidade pública atual | `canonico` | 2026-12-14 | **Paulo Vitor** (governança operacional) + **Paulo + Ricardo** (PRs) |
| `DEC-009` | Culto Solar humano, Culto Lunar eteriano, organização eteriana pró-Calamidade e ausência de bem×mal absoluto | `canonico` | 2026-12-13 | **Paulo + Ricardo** |
| `DEC-010` | Direção artística mãe: estética pós-apocalíptica arcana (*LoL/LoR* + *Overwatch*) | `canonico` | 2026-12-13 | **Paulo + Ricardo** |
| `DEC-011` | Cosmologia — Modelo C (Ressonância Cósmica, energia ancestral e influência dos astros) | `provisorio` | 2026-12-13 | **Paulo Vitor** (aguarda ratificação de Ricardo) |
| `DEC-012` | Identidade de fantasia metafísica pós-imperial e Tratado dos Primeiros Princípios | `provisorio` | 2026-12-13 | Proposta de Paulo / revisão conjunta |
| `DEC-013` | Tradição intelectual unificada provisória: Cosmognosia | `provisorio` | 2026-12-13 | Proposta v0.6 (aguarda Paulo + Ricardo) |
| `DEC-014` | Identidade linguística imperial: *Asterion*, *Astérico* e *"Que os astros te guiem"* / *"Astra te varen"* | `provisorio` | 2026-12-13 | Proposta v0.6 (aguarda Paulo + Ricardo) |
| `DEC-015` | Direção estratégica do Card Game: disputa pelo tempo, taxonomia multidimensional e cartas como potência→ato | `provisorio` | 2026-12-13 | Proposta v0.6 (aguarda Paulo + Ricardo) |
| `DEC-016` | Plano de migração narrativa do Card Game (`v1..vs9`→Eterianos, `w1..ws9`→Orcs) preservando mecânicas | `provisorio` | 2026-12-14 | Proposta v0.7 (aguarda Paulo + Ricardo) |
| `DEC-017` | Alternativas de adaptação para o Capítulo II do RPG (*O Vale Disputado*) pós-`DEC-001` | `provisorio` | 2026-12-14 | Proposta v0.7 (decisão crítica com Ricardo) |
| `DEC-018` | Hipótese da Grande Calamidade como crise ontológica das essências e propriedades do real | `hipotese` | 2026-12-13 | Em estudo (v0.6) |
| `DEC-019` | Horizonte de expansão: Forjados, Abissais, Elementais, dragões (criaturas reais) e monstros ancestrais | `hipotese` | 2026-12-13 | Paulo + Ricardo (interesse registrado na v0.5, sem aprovação final de entrada) |
| `DEC-020` | Origem élfica dos Orcs e múltiplas luas no sistema astral | `hipotese` | 2026-12-13 | Em estudo (v0.5) |
| `DEC-021` | Propostas pontuais não confirmadas listadas por Ricardo em `historia.md@7625c89` | `hipotese` | 2026-12-14 | Ricardo (explicitamente marcadas "não tratar como decisão") |
| `DEC-022` | Identidade definitiva da marca do universo (*Guerra das Cinco Coroas* vs *Crônicas da Arena*) | `em-aberto` | 2026-12-13 | Pendente (Paulo + Ricardo) |
| `DEC-023` | Posição cronológica exata do RPG (em relação ao Ano 137) e ponte temporal com Comandante Aldric | `em-aberto` | 2026-12-14 | Pendente (Paulo + Ricardo) |
| `DEC-024` | Qual heroína elfa fecha o Capítulo I do RPG e sua motivação narrativa | `em-aberto` | 2026-12-14 | Pendente (Paulo + Ricardo) |
| `DEC-025` | Nomes definitivos de personagens/locais do RPG e desambiguação de `Asterion` | `em-aberto` | 2026-12-14 | Pendente (Paulo + Ricardo) |
| `DEC-026` | *Os Esquecidos* × *Sem-Coroa*, alternativa aos sacrifícios, sequestro de outras espécies, dissidências eterianas e relação *Elixir* × *MP* | `em-aberto` | 2026-12-14 | Pendente (Paulo + Ricardo) |
| `DEC-027` | Natureza pessoal/divina do Primeiro Princípio e privatização/cofre de spoilers antes do lançamento | `em-aberto` | 2026-12-14 | Pendente (Paulo + Ricardo) |

---

## 4. Fichas Completas das Decisões (`DEC-001` a `DEC-027`)

### Bloco A — Decisões Canônicas Confirmadas (`status: canonico`)

#### `DEC-001` — Descontinuação canônica de Vampiros e Lobisomens no universo ativo
- **Decisão:** Descontinuar **Vampiros** e **Lobisomens** do universo narrativo ativo, mantendo **Humanos, Elfos, Anões, Eterianos e Orcs** como foco de desenvolvimento e preservando registros antigos como históricos (`status: descontinuado`) sem apagar nem alterar de imediato o código dos jogos.
- **Status editorial:** `canonico` (verbetes afetados de Vampiros/Lobisomens/Maera/Iven/Vau da Lua assumem `status: descontinuado`).
- **Origem e evidência:** Correção editorial formal da solicitação v0.7 (*"A remoção dos vampiros e lobisomens foi decidida pelos criadores e deve ser tratada como decisão canônica, não como possibilidade em revisão"*), superando o estado anterior de "em revisão" da `sources/biblia-do-universo-v0.5.md` Seção 16 e `D4`/`D5`/`D9`.
- **Data:** `2026-12-14`.
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo**.
- **Documentos e jogos afetados:** `docs/biblia-do-universo-v0.7.md`, `docs/plano-migracao-narrativa-card-game.md`, `docs/plano-adaptacao-rpg.md`, `lore/civilizacoes/civ-casa-vespera-vampiros.md`, `civ-confederacao-das-alcateias.md`, `char-maera.md`, `char-iven.md`, `loc-vau-da-lua.md`, `org-vigilia-do-vau.md`, `games/card-game/mappings.json`, `ricsclf/cronicas-da-arena` (planejado), `ricsclf/rpg-cronicas-da-arena` Cap. II (planejado).
- **Dependências e pendências:** Executar posteriormente, em etapas próprias nos repositórios dos jogos, a migração do Capítulo II do RPG (`DEC-017`) e das `54` cartas / `4` heróis / Tutorial Fases 3–4 do Card Game (`DEC-016`).

#### `DEC-002` — Humanos, Elfos e Anões como as três grandes potências políticas
- **Decisão:** Consolidar **Humanos** (ordem/barreiras/Culto Solar), **Elfos** (alquimia/Elixir/ciclos naturais) e **Anões** (tecnologia/bibliotecas/oficinas pós-imperiais) como as três principais potências políticas que reivindicam a herança do antigo império, sem forçar a existência de cinco coroas políticas para justificar o nome provisório do card game.
- **Status editorial:** `canonico`.
- **Origem e evidência:** Reuniões Paulo + Ricardo consolidadas em `sources/biblia-do-universo-v0.5.md` (Seções 6, 7, 8, 9), diretriz da Seção 2 do plano v0.5 (*"Humanos, elfos e anões constituem as três grandes potências"*) e confirmação na v0.7.
- **Data:** `2026-12-13` (ratificado em `2026-12-14`).
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo**.
- **Documentos e jogos afetados:** `docs/biblia-do-universo-v0.7.md`, `CANON.md`, `civ-velaria-coroa-humana.md`, `civ-verdemora-elfos.md`, `civ-cidadelas-de-ferrolume.md`, Card Game e RPG.
- **Dependências e pendências:** Desacoplada da marca definitiva do universo (`DEC-022`). Nomes civis/políticos específicos (ex.: *Velária*) permanecem em aberto no RPG (`DEC-025`).

#### `DEC-003` — Eterianos e Orcs integrados ao núcleo ativo
- **Decisão:** Incorporar **Eterianos** (humanos transformados pela energia ancestral que mantiveram inteligência, possuem sociedade organizada e abrigam uma organização que busca disseminar a Calamidade) e **Orcs** (comunidades/clãs com afinidade noturna, não inerentemente malignos) na estrutura narrativa ativa do universo.
- **Status editorial:** `canonico` (quanto à presença ativa; detalhes internos seguem em aberto/hipótese).
- **Origem e evidência:** Reuniões Paulo + Ricardo (`sources/biblia-do-universo-v0.5.md` Seções 10 e 11) + priorização de núcleo ativo + correção canônica `DEC-001`.
- **Data:** `2026-12-13` (promovido a `canonico` com `DEC-001` em `2026-12-14`).
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo**.
- **Documentos e jogos afetados:** `lore/civilizacoes/civ-eterianos.md`, `lore/civilizacoes/civ-orcs.md`, `docs/biblia-do-universo-v0.7.md`, planos de adaptação do RPG e Card Game.
- **Dependências e pendências:** Definir dissidências internas dos Eterianos (`DEC-026`), confirmar ou descartar origem élfica dos Orcs (`DEC-020`) e desenvolver cultura/instituições políticas dos Orcs.

#### `DEC-004` — Separação taxonómica e expansibilidade estrutural
- **Decisão:** Separar rigorosamente **espécie**, **facção jogável**, **organização**, **cultura**, **religião** e **afinidade energética** em todos os verbetes e futuras classificações de cartas; projetar o universo para receber novas espécies e povos sem contradição retroativa.
- **Status editorial:** `canonico`.
- **Origem e evidência:** Diretriz de governança Fase 1 (item 4), `AGENTS.md` (regra 5), `schemas/entry.schema.ts` (`taxonomySchema`) e diretriz v0.7 item 1.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo**.
- **Documentos e jogos afetados:** `CANON.md`, `AGENTS.md`, `schemas/entry.schema.ts`, `lore/**/*.md`, futura taxonomia das cartas (`DEC-015`).
- **Dependências e pendências:** Aplicar essa taxonomia na futura atualização do Card Game (`DEC-015`).

#### `DEC-005` — Grande Calamidade contínua ≠ Queda do Império (Ano 0), Regressão Tecnológica e Ano 137
- **Decisão:** A **Grande Calamidade** (processo progressivo e ainda ativo no presente, nascido da exploração excessiva da energia ancestral) e a **Queda do Império** (`Ano 0`, morte do último soberano sem sucessor reconhecido) são acontecimentos distintos e encadeados que desencadearam **regressão tecnológica e intelectual** (preservada parcialmente pelos Anões). Preservar **Ano 137 pós-Queda** como período atual do Card Game.
- **Status editorial:** `canonico`.
- **Origem e evidência:** Diretriz conjunta Fase 1 (item 3), `sources/biblia-do-universo-v0.5.md` (Seções 1, 3, 4, 5, 9) e `sources/biblia-do-universo-v0.1.md`.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo**.
- **Documentos e jogos afetados:** `evt-grande-calamidade.md`, `evt-queda-da-coroa.md`, `evt-regressao-tecnologica.md`, `games/card-game/mappings.json`, `games/rpg/mappings.json`.
- **Dependências e pendências:** Definir o quanto as antigas autoridades imperiais conheciam dos riscos, a causa da morte do último soberano e a posição exata do RPG nessa linha do tempo (`DEC-023`).

#### `DEC-006` — Autoria e estrutura dramática do RPG no Reino Humano (`historia.md@7625c89`)
- **Decisão:** Ambientar o RPG no **Reino Humano**, preservando integralmente a autoria de **Ricardo** e sua estrutura dramática atualizada (`historia.md@7625c89`): abertura pós-falha da barreira, **Comandante Aldric** (herói humano do Card Game) como mentor que salvou e criou os dois irmãos órfãos; irmãos aventurando-se **juntos** (irmã mais velha **ladina** de gênero oposto ao protagonista); campanha em **3 capítulos** (*Cap. 1 Irmãos aventureiros* contra heroína elfa, *Cap. 2 O Vale Disputado* com sistema de reputação, *Cap. 3 O arco da irmã*); **Os Esquecidos**; extração da energia vital de crianças com afinidade reduzindo sua expectativa de vida e **enfraquecimento real da barreira** ao resgatá-las; hipótese da irmã; revelação tardia do mal ancestral maior (conhecido por Aldric só ao virar comandante, desconhecido pela irmã); conflito filosófico dos três e **queda moral fria, lúcida e estratégica** do protagonista culminando na destruição consciente do vilarejo inicial.
- **Status editorial:** `canonico` (para a estrutura dramática principal, mantendo Cap. 2 em adaptação pós-`DEC-001` via `DEC-017` e mantendo as "propostas não confirmadas" de Ricardo em `DEC-021`).
- **Origem e evidência:** `ricsclf/rpg-cronicas-da-arena/historia.md` (`commit 7625c89`, `2026-12-14`), espelhado em `sources/rpg-historia-2026-12-14.md` + `sources/biblia-do-universo-v0.5.md` Seção 20 (*"A história original de Ricardo será preservada em seus acontecimentos centrais"*).
- **Data:** `2026-12-14`.
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo**.
- **Documentos e jogos afetados:** `docs/plano-adaptacao-rpg.md`, `docs/biblia-do-universo-v0.7.md`, `lore/personagens/char-aldric.md`, `lore/organizacoes/org-os-esquecidos.md`, `lore/magia/mag-verdade-oculta-das-barreiras.md`, `lore/geografia/loc-vale-disputado.md`, `games/rpg/mappings.json`.
- **Dependências e pendências:** `DEC-017` (adaptação Cap. II sem Vampiros/Lobisomens), `DEC-023` (data exata e ponte com Aldric), `DEC-024` (heroína elfa Cap. I) e `DEC-025` (nomes).

#### `DEC-007` — Preservação de mecânicas, balanceamento e autonomia de código dos jogos
- **Decisão:** O repositório `cinco-coroas-universe` atua exclusivamente como referência narrativa e editorial. **Nenhuma regra numérica, custo, atributo, DEF consumível do Card Game ou classe/atributo/combate do RPG pode ser alterada por documentação editorial.**
- **Status editorial:** `canonico`.
- **Origem e evidência:** `AGENTS.md` (regra 6), `sources/biblia-do-universo-v0.5.md` (Seção 19), `docs/relatorio-estrategico-card-game.md` e instruções contínuas de Paulo e Ricardo.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo**.
- **Documentos e jogos afetados:** `AGENTS.md`, `CANON.md`, `games/*/mappings.json`, `docs/plano-migracao-narrativa-card-game.md`, `docs/plano-adaptacao-rpg.md`.
- **Dependências e pendências:** Nenhuma mudança nos jogos sem autorização e ciclo próprio nos repositórios `ricsclf/cronicas-da-arena` e `ricsclf/rpg-cronicas-da-arena`.

#### `DEC-008` — Governança bicameral, 3 eixos editoriais e política consciente de visibilidade pública
- **Decisão:** Somente **Paulo Vitor + Ricardo** promovem conteúdo a `canonico`; verbetes separam `status`, `visibility` (`public` | `private`) e `nature` (`fact` | `perspective` | `hypothesis`). Em `2026-12-14`, Paulo optou conscientemente por manter `hellopaulovitor-arch/cinco-coroas-universe` temporariamente **público** para agilizar a colaboração com Ricardo, assumindo o risco de exposição dos arquivos `private`/`sources` no GitHub enquanto `visibility: private` opera como **filtro editorial de exportação (`dist/public/`)**, com compromisso pendente de privatizar ou isolar spoilers antes da divulgação pública (`DEC-027`).
- **Status editorial:** `canonico` (para a regra editorial e ciência operacional).
- **Origem e evidência:** `CANON.md` + decisão explícita de Paulo Vitor em `2026-12-14` após verificação da visibilidade pública via `gh api`.
- **Data:** `2026-12-13` (adendo de visibilidade em `2026-12-14`).
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo** (governança) / **Paulo Vitor** (visibilidade temporária pública em `hellopaulovitor-arch`).
- **Documentos e jogos afetados:** `AGENTS.md`, `CANON.md`, `README.md`, `scripts/lib/canon.ts`, `.github/workflows/canon-ci.yml`.
- **Dependências e pendências:** `DEC-027` (privatizar repositório ou remover spoilers antes do lançamento/comunidade).

#### `DEC-009` — Culto Solar, Culto Lunar e ausência de dualismo moral absoluto
- **Decisão:** O universo rejeita divisão absoluta entre bem×mal ou luz×trevas. Humanos articulam o **Culto Solar** (foco em preservação, ordem e vitalidade); Eterianos articulam o **Culto Lunar** (foco em transformação e transcendência), e existe uma organização eteriana que busca disseminar a Grande Calamidade como evolução necessária.
- **Status editorial:** `canonico` (quanto à existência dos dois cultos e da organização eteriana; detalhes teológicos e dissidências seguem em aberto).
- **Origem e evidência:** `sources/biblia-do-universo-v0.5.md` Seções 7, 10 e 17.
- **Data:** `2026-12-13` (confirmado na auditoria `2026-12-14`).
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo**.
- **Documentos e jogos afetados:** `lore/religioes/rel-culto-solar.md`, `lore/religioes/rel-culto-lunar.md`, `lore/civilizacoes/civ-eterianos.md`, `lore/civilizacoes/civ-velaria-coroa-humana.md`.
- **Dependências e pendências:** Definir se os dois cultos derivam de uma tradição imperial única e quais correntes eterianas se opõem à disseminação da Calamidade (`DEC-026`).

#### `DEC-010` — Direção artística compartilhada (estética pós-apocalíptica arcana)
- **Decisão:** Adotar a estética **pós-apocalíptica arcana** como direção visual unificada entre Card Game, RPG e enciclopédia (ruínas monumentais antigas, arquitetura medieval erguida sobre vestígios imperiais, mecanismos celestes e natureza retomando ruínas; referências artísticas de *League of Legends / Legends of Runeterra* + hierarquia tática de *Overwatch*).
- **Status editorial:** `canonico`.
- **Origem e evidência:** Diretriz Fase 1 item 7, `sources/biblia-do-universo-v0.5.md` Seção 21 e `docs/guia-editorial-e-visual.md`.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Paulo Vitor + Ricardo**.
- **Documentos e jogos afetados:** `docs/guia-editorial-e-visual.md`, `docs/biblia-do-universo-v0.7.md`, ambos os jogos.
- **Dependências e pendências:** O adendo de gênero literário **"fantasia metafísica pós-imperial"** (v0.6) ainda aguarda ratificação em `DEC-012`.

---

### Bloco B — Propostas Editoriais Estruturadas (`status: provisorio`)

#### `DEC-011` — Cosmologia: Modelo C — Ressonância Cósmica
- **Decisão:** A **energia ancestral** permeia todo o cosmos e tem intensidade, afinidade e manifestação moduladas pela interação entre corpos celestes e o planeta, fundamentando a astrologia arcana e justificando diegeticamente o relógio compartilhado de 24h do Card Game, sob cinco leis (*Universalidade, Ressonância, Afinidade, Canalização, Desequilíbrio*).
- **Status editorial:** `provisorio`.
- **Origem e evidência:** Escolha explícita de Paulo Vitor na v0.5 (*"A última decisão de Paulo foi a escolha do modelo C — Ressonância Cósmica"*) + `sources/biblia-do-universo-v0.5.md` Seções 2, 18 e 19.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Paulo Vitor** (aguarda concordância explícita de **Ricardo** para virar `canonico`).
- **Documentos e jogos afetados:** `lore/magia/mag-ressonancia-cosmica.md`, `docs/biblia-do-universo-v0.7.md`, `docs/card-design-bible-rfc.md`, `games/card-game/mappings.json`.
- **Dependências e pendências:** Aprovação de Ricardo + integração mecânico-narrativa entre `Elixir`, `MP` e as 6 manifestações (`DEC-026`).

#### `DEC-012` — Fantasia metafísica pós-imperial e Tratado dos Primeiros Princípios
- **Decisão:** Consolidar a identidade de **fantasia metafísica pós-imperial** (sobre a estética pós-apocalíptica arcana já aprovada) e adotar um alicerce ontológico inspirado na filosofia clássica (**Formas** de Platão, **Primeiro Motor Imóvel** / **potência e ato** / **causas finais** de Aristóteles, **Emanação do Uno** de Plotino, **Logos** e harmonia das esferas, articulando essência, matéria, alma e consciência).
- **Status editorial:** `provisorio`.
- **Origem e evidência:** Diretriz v0.6, `docs/tratado-dos-primeiros-principios.md`, `lore/filosofias/fil-primeiros-principios.md` e `lore/filosofias/fil-escolas-de-finalidade.md`.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Proposta atribuída a Paulo Vitor / discussão v0.6** (aguarda deliberação conjunta Paulo + Ricardo).
- **Documentos e jogos afetados:** `docs/tratado-dos-primeiros-principios.md`, `docs/biblia-do-universo-v0.7.md`, `lore/filosofias/*.md`.
- **Dependências e pendências:** Arbitrar incompatibilidades registradas em `docs/tratado-dos-primeiros-principios.md` e responder `DEC-027` (natureza pessoal ou impessoal do Primeiro Princípio).

#### `DEC-013` — Cosmognosia como tradição intelectual unificada
- **Decisão:** Propor **Cosmognosia** como tradição intelectual pré e pós-imperial que integra filosofia, metafísica, lógica, observação empírica, astrologia arcana, alquimia e engenharia arcana — evitando transpor "ciência moderna positivista" ao cenário.
- **Status editorial:** `provisorio`.
- **Origem e evidência:** Diretriz v0.6 item 3 e `lore/filosofias/fil-cosmognosia.md`.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Proposta v0.6** (aguarda Paulo + Ricardo).
- **Documentos e jogos afetados:** `lore/filosofias/fil-cosmognosia.md`, `docs/biblia-do-universo-v0.7.md`.
- **Dependências e pendências:** Aprovação nominal de *Cosmognosia* e detalhamento dos remanescentes anões/élficos/humanos.

#### `DEC-014` — Identidade linguística imperial (`Asterion`, `Astérico`, *"Astra te varen"*)
- **Decisão:** Adotar provisoriamente **Asterion** para o antigo Império (harmonizando com o termo de trabalho *Coroa Primordial*), **Astérico** para seu idioma erudito de inspiração indo-europeia/grega/avéstica, raízes etimológicas compartilhadas e a saudação *"Que os astros te guiem"* (*"Astra te varen"*) com variações culturais.
- **Status editorial:** `provisorio`.
- **Origem e evidência:** Diretriz v0.6 item 5, `docs/guia-linguistico-e-onomastico.md` e `lore/cronologia/evt-imperio-asterion.md`.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Proposta v0.6** (aguarda Paulo + Ricardo).
- **Documentos e jogos afetados:** `docs/guia-linguistico-e-onomastico.md`, `lore/cronologia/evt-imperio-asterion.md`, `docs/auditoria-inconsistencias-narrativas.md`.
- **Dependências e pendências:** Resolver colisão nominal com *Asterion* na lista de nomes candidatos do RPG (`DEC-025`) e definir relação entre *Asterion* e *Coroa Primordial*.

#### `DEC-015` — Estratégia do Card Game e Card Design Bible (`Q1`–`Q7`)
- **Decisão:** Posicionar a **disputa pelo tempo (relógio de 24h)** como eixo estratégico diferenciador do Card Game (auditando que hoje apenas `19/135` cartas citam ciclo/horário e `3` manipulam o relógio), adotar **taxonomia multidimensional** nas cartas, concebê-las diegeticamente como **possibilidades de intervenção (potência→ato)** e responder às 7 questões da `Card Design Bible` sem alterar o código atual.
- **Status editorial:** `provisorio`.
- **Origem e evidência:** `docs/card-design-bible-rfc.md` (v0.5), `docs/relatorio-estrategico-card-game.md` (v0.6) e auditoria do catálogo `febf33d`.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Proposta v0.5/v0.6** (aguarda deliberação conjunta Paulo + Ricardo).
- **Documentos e jogos afetados:** `docs/card-design-bible-rfc.md`, `docs/relatorio-estrategico-card-game.md`, futuro roadmap de coleções de `ricsclf/cronicas-da-arena`.
- **Dependências e pendências:** Fechar `Q1`–`Q7` (quem é o jogador, o que são cartas/batalhas no mundo) em etapa conjunta futura.

#### `DEC-016` — Plano de migração narrativa do Card Game (Vampiros→Eterianos, Lobisomens→Orcs)
- **Decisão:** Estabelecer matriz completa de equivalência para re-tematizar as `27` cartas de Vampiros (`v1..v18`, `vs1..vs9`) + `noctis`/`dracula` para **Eterianos**, e as `27` cartas de Lobisomens (`w1..w18`, `ws1..ws9`) + `fenris`/`luna`/`Maera`/Tutorial Fases 3–4 para **Orcs**, preservando fórmulas, custos e compatibilidade de IDs sem editar código nesta etapa.
- **Status editorial:** `provisorio` (o **plano específico de substituição de cartas/nomes** é proposta v0.7 sujeita a aprovação conjunta, decorrente da decisão canônica `DEC-001`).
- **Origem e evidência:** Diretriz v0.7 item 4 + auditoria direta de `ricsclf/cronicas-da-arena/index.html@febf33d`.
- **Data:** `2026-12-14`.
- **Aprovação dos criadores:** **Proposta editorial v0.7** (execução em código depende de aprovação conjunta Paulo + Ricardo).
- **Documentos e jogos afetados:** `docs/plano-migracao-narrativa-card-game.md`, `games/card-game/mappings.json`.
- **Dependências e pendências:** Escolher nomes definitivos dos 4 heróis sucessores, decidir o destino do Tutorial Fase 4 (ex.: substituir Maera/Vau da Lua por figura Orc) e agendar implementação em `ricsclf/cronicas-da-arena`.

#### `DEC-017` — Opções de adaptação do Capítulo II do RPG (*O Vale Disputado*)
- **Decisão:** Preservar o arco dramático de *O Vale Disputado* criado por Ricardo em `historia.md@7625c89` (aldeia sob proteção condicional sem lado inocente + sistema de reputação + boss fight final contra o lado rejeitado), apresentando **3 alternativas estruturadas** com povos ativos (especialmente **Eterianos × Orcs**) para eliminar Vampiros e Lobisomens conforme `DEC-001`.
- **Status editorial:** `provisorio`.
- **Origem e evidência:** Diretriz v0.7 item 3 + `sources/rpg-historia-2026-12-14.md` + `DEC-001`.
- **Data:** `2026-12-14`.
- **Aprovação dos criadores:** **Proposta v0.7 para escolha de Ricardo e Paulo** (nenhuma reescrita unilateral feita em `historia.md`).
- **Documentos e jogos afetados:** `docs/plano-adaptacao-rpg.md`, `lore/geografia/loc-vale-disputado.md`, `games/rpg/mappings.json`, futuro PR em `ricsclf/rpg-cronicas-da-arena`.
- **Dependências e pendências:** Ricardo e Paulo escolherem entre as Alternativas A, B ou C (ou variante própria) em `docs/plano-adaptacao-rpg.md`.

---

### Bloco C — Hipóteses em Estudo (`status: hipotese`)

#### `DEC-018` — Grande Calamidade como crise ontológica
- **Decisão (hipótese):** Interpretar a energia ancestral como ponte dinâmica entre metafísica e matéria, e a Grande Calamidade como uma crise ontológica progressiva causada por interferência excessiva nas essências e propriedades estáveis da realidade.
- **Status editorial:** `hipotese`.
- **Origem e evidência:** Diretriz v0.6 item 4 e `lore/magia/mag-crise-ontologica.md` (`nature: hypothesis`).
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Em estudo** (proposta conceitual v0.6).
- **Documentos e jogos afetados:** `lore/magia/mag-crise-ontologica.md`, `docs/biblia-do-universo-v0.7.md`.
- **Dependências e pendências:** Avaliar se o conceito entra no cânone e garantir linguagem acessível aos jogadores nos dois jogos (`D13`).

#### `DEC-019` — Horizonte de expansão: Forjados, Abissais, Elementais e Dragões
- **Decisão (hipótese):** Manter **Forjados** (seres artificiais conscientes possivelmente dependentes de energia solar/celeste), **Abissais** (civilização aquática ligada às marés/lua), **Elementais** (entidades vinculadas aos próprios elementos naturais) e **dragões** (preferencialmente criaturas reais, não humanoides draconianos) + lobos gigantes/monstros ancestrais como horizonte futuro de expansão.
- **Status editorial:** `hipotese`.
- **Origem e evidência:** `sources/biblia-do-universo-v0.5.md` Seções 12–15 + diretriz v0.5 (`horizonte-expansao`).
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Interesse registrado (Paulo + Ricardo)**, sem aprovação de entrada ativa imediata nem origem fechada.
- **Documentos e jogos afetados:** `civ-forjados.md`, `civ-abissais.md`, `cre-elementais.md`, `docs/biblia-do-universo-v0.7.md`.
- **Dependências e pendências:** Origens, biologia, fontes energéticas e inserção nos jogos continuam abertas.

#### `DEC-020` — Hipóteses cosmológicas e biológicas complementares (origem élfica dos Orcs e múltiplas luas)
- **Decisão (hipótese):** Explorar (a) se os Orcs descendem de populações élficas transformadas pela energia ancestral e (b) se o planeta possui múltiplas luas que ampliam fenômenos de astrologia arcana e ciclos celestes.
- **Status editorial:** `hipotese`.
- **Origem e evidência:** `sources/biblia-do-universo-v0.5.md` Seções 2 e 11.
- **Data:** `2026-12-13`.
- **Aprovação dos criadores:** **Em estudo** (registradas na v0.5 como hipóteses abertas).
- **Documentos e jogos afetados:** `lore/civilizacoes/civ-orcs.md`, `lore/magia/mag-ressonancia-cosmica.md`, `docs/biblia-do-universo-v0.7.md`.
- **Dependências e pendências:** Decisão conjunta antes de virar fato canônico.

#### `DEC-021` — Ideias pontuais não confirmadas do RPG (`historia.md@7625c89`)
- **Decisão (hipótese):** Registrar explicitamente sem promover a decisão a lista de ideias pontuais levantadas no rodapé de `historia.md@7625c89`: pingente dos irmãos, escola da irmã para crianças resgatadas, estátua de Aldric na praça, companheiros específicos, finais sugeridos (redenção, tragédia ou agridoce), Aldric ordenar neutralidade no Vale, irmã preferir um dos lados, herói derrotado do Cap. 2 sobreviver/fugir e ganhar a classe da facção escolhida.
- **Status editorial:** `hipotese` (*"não tratar como decisão"* no texto original de Ricardo).
- **Origem e evidência:** `ricsclf/rpg-cronicas-da-arena/historia.md` (`commit 7625c89`), seção `"Propostas ainda não confirmadas (não tratar como decisão)"`.
- **Data:** `2026-12-14`.
- **Aprovação dos criadores:** **Propostas exploratórias registradas por Ricardo** (não confirmadas).
- **Documentos e jogos afetados:** `docs/plano-adaptacao-rpg.md`, `sources/rpg-historia-2026-12-14.md`.
- **Dependências e pendências:** Avaliação conjunta durante o detalhamento de cada capítulo do RPG (observando que itens do Cap. 2 acoplados a Vampiros/Lobisomens dependem de `DEC-017`).

---

### Bloco D — Questões Realmente Em Aberto (`status: em-aberto`)

#### `DEC-022` — Marca definitiva do universo × nomes operacionais (`Guerra das Cinco Coroas` × `Crônicas da Arena`)
- **Decisão pendente:** Definir o nome comercial definitivo da franquia/universo, já que *Guerra das Cinco Coroas* permanece como nome operacional do Card Game (apesar de apenas 3 grandes potências em `DEC-002`) enquanto o RPG e os repositórios originais usam *Crônicas da Arena*.
- **Status editorial:** `em-aberto` (consolida antigas `D1` e `D8`).
- **Origem e evidência:** `docs/auditoria-narrativa.md` (`D1`, `D8`) e diretriz v0.5 (*"Registre a identidade definitiva da marca como decisão pendente"*).
- **Data:** `2026-12-13` (reafirmado em `2026-12-14`).
- **Aprovação dos criadores:** **Pendente (Paulo + Ricardo)**.
- **Documentos e jogos afetados:** `CANON.md`, `README.md`, títulos de UI/lojas dos dois jogos e futura enciclopédia pública.
- **Dependências e pendências:** Escolha conjunta de branding.

#### `DEC-023` — Época exata do RPG e ponte temporal de Comandante Aldric
- **Decisão pendente:** Definir em que momento exato da linha do tempo ocorre o RPG (em relação ao Ano 137 do Card Game), quando exatamente Aldric descobre o segredo das barreiras ao se tornar comandante, e como a sobrevivência/desfecho de Aldric e da destruição do vilarejo no RPG se compatibiliza com sua atuação como herói jogável em `ricsclf/cronicas-da-arena`.
- **Status editorial:** `em-aberto` (consolida antiga `D2` com os dados novos de `7625c89`).
- **Origem e evidência:** `sources/rpg-historia-2026-12-14.md` (conecta explicitamente o mentor ao *Comandante Aldric, herói humano do jogo de cartas*) + `docs/auditoria-inconsistencias-narrativas.md`.
- **Data:** `2026-12-14`.
- **Aprovação dos criadores:** **Pendente (Paulo + Ricardo)**.
- **Documentos e jogos afetados:** `lore/personagens/char-aldric.md`, `evt-queda-da-coroa.md`, `evt-grande-calamidade.md`, `docs/plano-adaptacao-rpg.md`.
- **Dependências e pendências:** Evita contradição temporal grave entre a campanha do RPG e o elenco de heróis do Ano 137.

#### `DEC-024` — Heroína elfa do Capítulo I do RPG e sua motivação
- **Decisão pendente:** Definir qual heroína elfa do Card Game (`Regente Sylvaris` ou `Sentinela Kaelith`) fecha o Capítulo I do RPG como chefe final e qual conflito leva os irmãos e Aldric a enfrentá-la.
- **Status editorial:** `em-aberto`.
- **Origem e evidência:** `sources/rpg-historia-2026-12-14.md` (*"boss fight contra uma heroína elfa do jogo de cartas (qual heroína e por que lutam: em aberto)"*).
- **Data:** `2026-12-14`.
- **Aprovação dos criadores:** **Pendente (Paulo + Ricardo)**.
- **Documentos e jogos afetados:** `docs/plano-adaptacao-rpg.md`, `civ-verdemora-elfos.md`.
- **Dependências e pendências:** Dialoga com `DEC-023` (contemporaneidade do elenco do Card Game) e com o ritmo do Capítulo I.

#### `DEC-025` — Nomes definitivos do RPG e desambiguação de `Asterion`
- **Decisão pendente:** Confirmar os nomes definitivos do reino humano, do vilarejo inicial, da irmã/irmão mais velho e de NPCs do RPG (`Lyra, Valedouro, Asterion, Nina` estão listados por Ricardo como provisórios não confirmados), resolvendo a colisão do nome **Asterion** (candidato no RPG vs nome proposto para o antigo Império na v0.6).
- **Status editorial:** `em-aberto`.
- **Origem e evidência:** `sources/rpg-historia-2026-12-14.md` + `docs/guia-linguistico-e-onomastico.md`.
- **Data:** `2026-12-14`.
- **Aprovação dos criadores:** **Pendente (Paulo + Ricardo)**.
- **Documentos e jogos afetados:** `docs/auditoria-inconsistencias-narrativas.md`, `docs/guia-linguistico-e-onomastico.md`, `docs/plano-adaptacao-rpg.md`.
- **Dependências e pendências:** Ligada a `DEC-014` (*Asterion* / *Astérico*).

#### `DEC-026` — Pontos narrativos abertos de mundo, magia e organizações (`D3` / `D7` / v0.5)
- **Decisão pendente:** Resolver juntos: (a) vínculo entre *Os Esquecidos* (RPG) e a *Irmandade dos Sem-Coroa* (v0.1 Humano); (b) relação exata entre **Elixir** (Card Game), **MP** (RPG) e as 6 manifestações mágicas propostas; (c) se existe alternativa real ao sacrifício das crianças, se o reino sequestra crianças de outras espécies e se a irmã descobre os motivos do reino antes de morrer; (d) se todos os Eterianos apoiam disseminar a Calamidade ou há facções internas contrárias; (e) o que as autoridades de Asterion sabiam da Calamidade antes da Queda e quem matou o último soberano; (f) destino final do protagonista e de Aldric.
- **Status editorial:** `em-aberto`.
- **Origem e evidência:** `docs/auditoria-narrativa.md` (`D3`, `D7`), `sources/biblia-do-universo-v0.5.md`, `sources/rpg-historia-2026-12-14.md`.
- **Data:** `2026-12-13` (atualizado em `2026-12-14`).
- **Aprovação dos criadores:** **Pendente (Paulo + Ricardo)**.
- **Documentos e jogos afetados:** `org-os-esquecidos.md`, `civ-eterianos.md`, `mag-energia-ancestral-e-barreiras.md`, `mag-verdade-oculta-das-barreiras.md`, `evt-queda-da-coroa.md`.
- **Dependências e pendências:** Desdobra o núcleo dramático dos dois jogos.

#### `DEC-027` — Natureza pessoal/divina do Primeiro Princípio e privatização pré-lançamento do cofre de spoilers
- **Decisão pendente:** (a) Definir se o **Primeiro Princípio** proposto na v0.6 possui personalidade, vontade e natureza divina ou é fundamento metafísico impessoal; (b) Definir o marco em que `cinco-coroas-universe` (e `ricsclf/rpg-cronicas-da-arena`) deixarão de ser públicos no GitHub — ou passarão a separar os spoilers `visibility: private` num cofre estritamente privado — antes do anúncio público dos jogos.
- **Status editorial:** `em-aberto`.
- **Origem e evidência:** `docs/tratado-dos-primeiros-principios.md` + auditoria de visibilidade em `2026-12-14` (`hellopaulovitor-arch/cinco-coroas-universe` e `ricsclf/rpg-cronicas-da-arena` atualmente com `private: false`).
- **Data:** `2026-12-14`.
- **Aprovação dos criadores:** **Pendente (Paulo + Ricardo)**.
- **Documentos e jogos afetados:** `fil-primeiros-principios.md`, `CANON.md`, `AGENTS.md`, configurações de repositório no GitHub.
- **Dependências e pendências:** Crucial antes de abrir o universo à comunidade ou publicar a futura enciclopédia.
