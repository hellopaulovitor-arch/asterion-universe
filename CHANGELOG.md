# CHANGELOG.md

Todas as mudanças narrativas, estruturais e de schema do **Arquivo das Cinco Coroas** são registradas aqui.

O formato segue o padrão cronológico de revisão editorial entre **Paulo Vitor** e **Ricardo**.

---

## [0.4.0] — 2026-12-14 (Auditoria Editorial Completa, Bíblia v0.7, DEC-001 e Sincronização RPG)

### Correção Canônica
- **`DEC-001` (Paulo + Ricardo):** remoção de **Vampiros** e **Lobisomens** formalizada como decisão canônica do universo ativo (encerrando `D4`, `D5` e `D9`). Os 6 verbetes afetados (`civ-casa-vespera-vampiros`, `civ-confederacao-das-alcateias`, `loc-vau-da-lua`, `org-vigilia-do-vau`, `char-maera`, `char-iven`) e suas referências em `games/card-game/mappings.json` foram preservados como histórico com `status: descontinuado` e `editorial_tier: descontinuado`, sem alterar código dos jogos.

### Adicionado
- **Documentação vigente consolidada (`docs/`):**
  - `docs/biblia-do-universo-v0.7.md`: consolidação vigente do universo integrando `v0.1`–`v0.6`, catálogo vivo do Card Game e história atualizada do RPG com selo explícito por estatuto (`Canônico`, `Proposta`, `Hipótese`, `Em aberto`, `Descontinuado`).
  - `docs/registro-central-de-decisoes.md`: hierarquia documental obrigatória para agentes + fichas completas `DEC-001` a `DEC-027`.
  - `docs/matriz-de-rastreabilidade.md`: rastreabilidade integral de todas as discussões anteriores até a `v0.7`.
  - `docs/auditoria-inconsistencias-narrativas.md`: inventário consolidado de `INC-01` a `INC-12` entre jogos e cânone.
  - `docs/plano-adaptacao-rpg.md`: sincronização integral com `ricsclf/rpg-cronicas-da-arena/historia.md@7625c89` (preservando autoria e estrutura de Ricardo) + 3 alternativas estruturadas para adaptar o Capítulo II (*O Vale Disputado*) pós-`DEC-001`.
  - `docs/plano-migracao-narrativa-card-game.md`: matriz completa das `54` cartas (`v1..vs9`, `w1..ws9`), `4` heróis (`noctis`, `dracula`, `fenris`, `luna`), `Maera`, ilustrações e Tutoriais Fases 3–4 para **Eterianos** e **Orcs**, preservando IDs e balanceamento.
- Snapshot imutável `sources/rpg-historia-2026-12-14.md` (`commit 7625c89`).
- Novos verbetes `lore/personagens/char-aldric.md` (`canonico`, unificando o Comandante Aldric entre Card Game e RPG) e `lore/geografia/loc-vale-disputado.md` (`provisorio`, em adaptação pós-`DEC-001`).

### Atualizado
- `schemas/entry.schema.ts` (adição de `editorial_tier: "descontinuado"`), `scripts/lib/canon.ts` e `.github/workflows/canon-ci.yml` (ampliação dos bloqueios anti-vazamento para os novos spoilers do RPG).
- `AGENTS.md`, `CANON.md`, `README.md`, `sources/README.md`, `docs/alinhamento-editorial-paulo-ricardo.md`, avisos de documento superado em `docs/biblia-do-universo-v0.6.md` e `docs/auditoria-narrativa.md`.
- Promoção para `canonico` exclusivamente dos itens confirmados em `DEC-001`–`DEC-010`, mantendo propostas, hipóteses e pendências claramente diferenciadas; política transparente de visibilidade pública atual documentada em `DEC-008` / `DEC-027`.

---

## [0.3.0-provisorio] — 2026-12-13 (Bíblia v0.6 · Metafísica, Cosmognosia, Astérico e Relatório das 135 Cartas)

### Adicionado
- Proposta editorial `docs/biblia-do-universo-v0.6.md` (`provisorio`) posicionando o universo como **fantasia metafísica pós-imperial** com estética pós-apocalíptica arcana.
- Documentos especializados em `docs/`:
  - `docs/tratado-dos-primeiros-principios.md` (Formas, Primeiro Motor Imóvel, Potência e Ato, Causas Finais, Emanação do Uno, Logos/Harmonia das Esferas, essência/matéria/alma/consciência, natureza do Primeiro Princípio em aberto e incompatibilidades filosóficas).
  - `docs/guia-linguistico-e-onomastico.md` (*Asterion*, idioma *Astérico*, raízes etimológicas, *"Que os astros te guiem"* / *"Astra te varen"* e variações culturais).
  - `docs/relatorio-estrategico-card-game.md` (auditoria determinística real das `135` cartas de `ricsclf/cronicas-da-arena`, estratégia da disputa pelo tempo, separação taxonômica, cartas como possibilidades de intervenção e preservação total de mecânicas/IDs existentes).
- Categoria `filosofias` (`fil-`) em `schemas/entry.schema.ts` e **5 novos verbetes piloto** (`provisorio`): `fil-cosmognosia`, `fil-primeiros-principios`, `fil-escolas-de-finalidade`, `evt-imperio-asterion` e `mag-crise-ontologica`.

### Atualizado
- Links cruzados em `lore/`, índice completo em `README.md`, constituição `CANON.md`, `docs/guia-editorial-e-visual.md`, `docs/card-design-bible-rfc.md`, `docs/auditoria-narrativa.md` (`D11`–`D15`) e `docs/alinhamento-editorial-paulo-ricardo.md` — mantendo intactas todas as versões preservadas em `sources/`, os spoilers protegidos em camada privada e todos os repositórios dos jogos.

---

## [0.2.0-provisorio] — 2026-12-13 (Consolidação Provisória Bíblia v0.5 & Card Design Bible RFC)

### Adicionado
- Snapshot integral `sources/biblia-do-universo-v0.5.md` preservado no repositório privado ao lado da `v0.1` intacta.
- Suporte de schema a `religioes/` (`rel-*`), `criaturas/` (`cre-*`) e ao campo `editorial_tier` (`nucleo-ativo`, `horizonte-expansao`, `em-revisao`).
- **9 novos verbetes piloto** (todos `status: provisorio`):
  - Núcleo ativo: `mag-ressonancia-cosmica` (Modelo C), `evt-regressao-tecnologica`, `rel-culto-solar`, `rel-culto-lunar`, `civ-eterianos`, `civ-orcs`.
  - Horizonte de expansão (`nature: hypothesis`): `civ-forjados`, `civ-abissais`, `cre-elementais`.
- Documento inicial de discussão da **Card Design Bible** em `docs/card-design-bible-rfc.md` (`Q1`–`Q7`).
- Bloqueio determinístico expandido em `assertNoPrivateLeak`, `test-canon.ts` e CI para impedir vazamento de spoilers do RPG nos artefatos públicos.

### Atualizado
- Constituição editorial (`CANON.md`), guia de direção artística (**fantasia pós-apocalíptica arcana**), auditoria (`D8`–`D10`), pauta Paulo + Ricardo, pontes `games/*/mappings.json` e metadados dos 14 verbetes existentes — preservando integralmente os IDs antigos, mecânicas dos jogos e conteúdos em revisão (`Vampiros`, `Lobisomens`, `Maera`, `Iven`, `Vau da Lua`).

---

## [0.1.0] — 2026-12-13 (Fundação Narrativa · Fase 1)

### Adicionado
- Estrutura inicial do repositório central `cinco-coroas-universe`.
- Governança e protocolo permanente para agentes de IA em `AGENTS.md`, `CANON.md` e `CONTRIBUTING.md`.
- Snapshots imutáveis das fontes originais em `sources/` (`biblia-do-universo-v0.1.md`, `rpg-historia-2026-12-13.md`, `rpg-atributos-e-classes-2026-12-13.md`).
- Auditoria narrativa formal em `docs/auditoria-narrativa.md`, preservando todas as fontes e registrando 7 divergências em aberto sem resolução unilateral.
- Documento curto de alinhamento para Paulo Vitor e Ricardo em `docs/alinhamento-editorial-paulo-ricardo.md`.
- Guia editorial e de direção artística mãe em `docs/guia-editorial-e-visual.md` consolidando a direção **fantasia épica pós-imperial** (LoL/LoR + Overwatch + Universo de LoL).
- Schemas Zod estritos em `schemas/` e pipeline determinístico em `scripts/` (`validate`, `export`, `test`), gerando separadamente `dist/public/` e `dist/private/` com bloqueio anti-vazamento.
- **14 verbetes piloto** em `lore/` (todos classificados como `provisorio` até aprovação conjunta):
  - `cronologia`: `evt-grande-calamidade`, `evt-queda-da-coroa`
  - `civilizacoes`: `civ-velaria-coroa-humana`, `civ-verdemora-elfos`, `civ-casa-vespera-vampiros`, `civ-confederacao-das-alcateias`, `civ-cidadelas-de-ferrolume`
  - `geografia`: `loc-vau-da-lua`
  - `organizacoes`: `org-vigilia-do-vau`, `org-os-esquecidos`
  - `personagens`: `char-maera`, `char-iven`
  - `magia`: `mag-energia-ancestral-e-barreiras`, `mag-verdade-oculta-das-barreiras` (`visibility: private`)
- Pontes de referência cruzada para o Card Game (`games/card-game/`) e para o RPG (`games/rpg/`).
- Workflow CI determinístico em `.github/workflows/canon-ci.yml`.
