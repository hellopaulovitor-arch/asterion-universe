# CHANGELOG.md

Todas as mudanças narrativas, estruturais e de schema do **Arquivo das Cinco Coroas** são registradas aqui.

O formato segue o padrão cronológico de revisão editorial entre **Paulo Vitor** e **Ricardo**.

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

## [Em revisão] — 2026-12-14

- Propostas públicas provisórias: Império de Asterion, Éter primordial, Revolução Etérica e Transformações etéricas. Revisão conjunta pendente; nenhuma mecânica alterada.

- Expansão provisória da história institucional de Asterion e estudos de alternativas políticas e econômicas para revisão conjunta.


## 2026-12-15 — Noite Etérica
- Registrada aprovação criativa de Paulo para Véu Etérico, eterossíntese, fauna e flora ressonantes, Seda Lunar e Anima Nocturna em `docs/noite-eterica-e-anima-nocturna.md`. Status editorial provisório conforme governança vigente; sem spoilers.

- Amplia o documento da Noite Etérica com Paradoxo da Ressonância, Arquitetura Simbiótica, Flutuação Etérica e cinco correntes ideológicas; aprovação criativa de Paulo, status editorial provisório.

- Registra expansionismo estrutural de Mirélion, revisão das correntes pacifistas, fisiologia solar, proteção de fauna, Dermaturgia e paleta azul bioluminescente; aprovação criativa de Paulo, status editorial provisório.

- Refinamento da Anima Nocturna: anatomia distintiva, íris galácticas, filamentos naturais versus ornamentação cultural, vestuário biomórfico, luminosidade revisada e sequência de estudos conceituais; inclui rastreabilidade do Paradoxo da Coexistência. Status editorial provisório.
