# Alinhamento Editorial — Paulo Vitor & Ricardo (`v0.7`)

Documento de pauta objetiva para revisão conjunta do Pull Request consolidado `v0.7` entre **Paulo Vitor** e **Ricardo**. Separa com precisão **o que já está decidido**, **o que já foi encerrado por `DEC-001`** e **o que ainda depende de decisão conjunta (`DEC-011` a `DEC-027`)**.

---

## 1. Já Confirmado no Núcleo Canônico (`DEC-001` a `DEC-010`)

- **Remoção definitiva de Vampiros e Lobisomens (`DEC-001`):** tratados como `status: descontinuado` no universo ativo (memória preservada sem apagar o passado nem tocar em código nesta etapa).
- **Três grandes potências políticas (`DEC-002`):** Humanos, Elfos e Anões.
- **Núcleo ativo com Eterianos e Orcs (`DEC-003`)** + **separação sociológica e expansibilidade (`DEC-004`)**.
- **Cronologia estrutural (`DEC-005`):** Grande Calamidade contínua ≠ Queda (`Ano 0`), Regressão Tecnológica e `Ano 137` no Card Game.
- **Estrutura dramática do RPG (`DEC-006`):** campanha no Reino Humano fiel a `historia.md@7625c89` (Comandante Aldric como mentor, irmãos juntos, 3 capítulos, Os Esquecidos, extração vital e enfraquecimento real da barreira, conflito dos três e queda fria/lúcida do protagonista).
- **Preservação mecânica (`DEC-007`), Cultos Solar/Lunar e negação de bem×mal absoluto (`DEC-009`), estética pós-apocalíptica arcana (`DEC-010`)**.
- **Encerradas enquanto dúvida antiga (`D4`, `D5`, `D9`):** Maera, Drácula e a permanência de Vampiros/Lobisomens estão encerrados pela decisão canônica `DEC-001`.

---

## 2. Lista de Decisões Realmente Pendentes (Paulo + Ricardo)

Para facilitar a revisão no PR, as pendências reais dividem-se em **dois grupos**:

### 2.1 Pendências Imediatas / Críticas (Impactam a Execução nos Jogos)

| ID | Tema pendente | Opções ou proposta na mesa | Documentos de referência |
|---|---|---|---|
| **`DEC-017`** | **Adaptação do Capítulo II do RPG (*O Vale Disputado*) pós-`DEC-001`** | Escolher entre **Alternativa A** (*Eterianos × Orcs*, recomendada), **Alternativa B** (cisão eteriana × fronteira) ou **Alternativa C** (Elfos × Orcs), preservando 100% do dilema e do sistema de reputação de Ricardo. | [`docs/plano-adaptacao-rpg.md`](./plano-adaptacao-rpg.md), [`loc-vale-disputado.md`](../lore/geografia/loc-vale-disputado.md) |
| **`DEC-023`** | **Data exata do RPG e ponte temporal de Comandante Aldric** | Como posicionar a campanha do RPG em relação ao **Ano 137** do Card Game (já que Aldric é o mesmo personagem nos dois jogos)? Quando Aldric virou comandante e qual seu desfecho final? | [`char-aldric.md`](../lore/personagens/char-aldric.md), [`docs/auditoria-inconsistencias-narrativas.md`](./auditoria-inconsistencias-narrativas.md) |
| **`DEC-016`** | **Aprovação do Plano de Migração Narrativa do Card Game (`54` cartas, `4` heróis, Tutorial Fases 3–4)** | Ratificar a matriz `v1..vs9` → **Eterianos** e `w1..ws9` → **Orcs**, definir os novos nomes dos 4 heróis sucessores (`noctis`/`dracula`, `fenris`/`luna`) e o substituto de **Maera / Vau da Lua** na Fase 4 do tutorial antes de qualquer alteração no repo do Card Game. | [`docs/plano-migracao-narrativa-card-game.md`](./plano-migracao-narrativa-card-game.md) |
| **`DEC-011`** | **Ratificação conjunta do Modelo C — Ressonância Cósmica** | Paulo já escolheu o **Modelo C** (astrologia arcana + 5 leis da energia ancestral + justificativa do relógio 24h); falta concordância formal de **Ricardo**. | [`mag-ressonancia-cosmica.md`](../lore/magia/mag-ressonancia-cosmica.md) |
| **`DEC-024`** | **Heroína elfa que fecha o Capítulo I do RPG** | Escolher entre **Regente Sylvaris**, **Sentinela Kaelith** ou outra figura élfica e definir o motivo dramático do combate final do Cap. I. | [`docs/plano-adaptacao-rpg.md`](./plano-adaptacao-rpg.md) |
| **`DEC-025`** | **Nomes definitivos do RPG e colisão nominal `Asterion`** | Confirmar os nomes definitivos de reino, vilarejo e irmã (`Lyra, Valedouro, Asterion, Nina` ainda não estão fechados) e arbitrar se **Asterion** fica reservado ao antigo Império (`DEC-014`). | [`docs/auditoria-inconsistencias-narrativas.md`](./auditoria-inconsistencias-narrativas.md) |

### 2.2 Pendências Estruturais de Universo, Metafísica, Estratégia e Segurança

| ID | Tema pendente | Proposta / Questão para deliberar | Documentos de referência |
|---|---|---|---|
| **`DEC-022`** | **Identidade definitiva da marca (`D1` / `D8`)** | Como *Guerra das Cinco Coroas* (nome operacional do Card Game) e *Crônicas da Arena* evoluem para uma marca definitiva compatível com **3 grandes potências**. | [`docs/auditoria-inconsistencias-narrativas.md`](./auditoria-inconsistencias-narrativas.md) |
| **`DEC-012`** | **Fantasia metafísica pós-imperial + Tratado dos Primeiros Princípios** | Aprovar se Formas, Primeiro Motor, Potência/Ato, Causas Finais, Uno e Logos entram como arquitetura ontológica do universo (proposta v0.6). | [`docs/tratado-dos-primeiros-principios.md`](./tratado-dos-primeiros-principios.md) |
| **`DEC-013`** | **Cosmognosia como tradição intelectual unificada** | Aprovar o nome *Cosmognosia* e seu papel entre Anões, Elfos e Humanos. | [`fil-cosmognosia.md`](../lore/filosofias/fil-cosmognosia.md) |
| **`DEC-014`** | **Identidade linguística imperial (`Asterion` / `Astérico` / *"Astra te varen"*)** | Aprovar relação *Asterion* × *Coroa Primordial*, saudação e futuras diretrizes onomásticas. | [`docs/guia-linguistico-e-onomastico.md`](./guia-linguistico-e-onomastico.md) |
| **`DEC-015`** | **Estratégia do Card Game (`Disputa pelo Tempo`) & Card Design Bible (`Q1`–`Q7`)** | Definir o que cartas e jogador representam no mundo, taxonomia futura nas cartas e foco competitivo no relógio sem tocar nas regras atuais. | [`docs/relatorio-estrategico-card-game.md`](./docs/relatorio-estrategico-card-game.md), [`docs/card-design-bible-rfc.md`](./docs/card-design-bible-rfc.md) |
| **`DEC-018`** | **Grande Calamidade como Crise Ontológica** | Avaliar se entra como explicação profunda do cânone sem complicar o texto dos jogos (`D13`). | [`mag-crise-ontologica.md`](../lore/magia/mag-crise-ontologica.md) |
| **`DEC-019` / `DEC-020`** | **Horizonte de expansão e hipóteses abertas** | Prioridade e origens de **Forjados**, **Abissais**, **Elementais**, dragões; confirmar ou descartar origem élfica dos **Orcs** e número definitivo de **luas**. | [`civ-forjados.md`](../lore/civilizacoes/civ-forjados.md), [`civ-abissais.md`](../lore/civilizacoes/civ-abissais.md), [`cre-elementais.md`](../lore/criaturas/cre-elementais.md), [`civ-orcs.md`](../lore/civilizacoes/civ-orcs.md) |
| **`DEC-021`** | **Ideias pontuais não confirmadas do RPG** | Avaliar depois se entram ou não: pingente dos irmãos, escola da irmã, estátua de Aldric, companheiros, finais sugeridos, etc. | [`sources/rpg-historia-2026-12-14.md`](../sources/rpg-historia-2026-12-14.md) |
| **`DEC-026`** | **Lacunas abertas de mundo, magia e trama (`D3` / `D7` / v0.5)** | (a) *Os Esquecidos* × *Irmandade dos Sem-Coroa*; (b) relação *Elixir* × *MP*; (c) alternativa aos sacrifícios e sequestro de outras espécies; (d) se a irmã descobre o mal ancestral antes de morrer; (e) dissidências eterianas; (f) morte do último soberano e destino final de Aldric/protagonista. | [`org-os-esquecidos.md`](../lore/organizacoes/org-os-esquecidos.md), [`mag-energia-ancestral-e-barreiras.md`](../lore/magia/mag-energia-ancestral-e-barreiras.md), [`mag-verdade-oculta-das-barreiras.md`](../lore/magia/mag-verdade-oculta-das-barreiras.md) |
| **`DEC-027`** | **Primeiro Princípio (pessoal/divino?) & Privatização pré-lançamento do cofre de spoilers** | Arbitrar estatuto divino/pessoal do Primeiro Princípio e definir o momento em que `cinco-coroas-universe` (e `rpg-cronicas-da-arena`) serão privatizados ou separados antes de divulgação aberta ao público. | [`docs/registro-central-de-decisoes.md`](./registro-central-de-decisoes.md) |
