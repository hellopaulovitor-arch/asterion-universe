# CHANGELOG.md

Todas as mudanças narrativas, estruturais e de schema do **Arquivo das Cinco Coroas** são registradas aqui.

O formato segue o padrão cronológico de revisão editorial entre **Paulo Vitor** e **Ricardo**.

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
