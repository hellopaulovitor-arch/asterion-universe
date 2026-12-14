# CANON.md — Constituição Editorial do Universo (`v0.7`)

Este documento define a hierarquia documental vigente, o modelo de verdade narrativa, a estrutura histórica consolidada e as regras de classificação do **Arquivo das Cinco Coroas**.

---

## 1. Hierarquia Documental Vigente (`DEC-008`)

Para evitar que agentes de IA utilizem versões superadas como fonte atual:
1. **Vigentes (Canônico + Propostas auditadas):** [`docs/biblia-do-universo-v0.7.md`](./docs/biblia-do-universo-v0.7.md), [`docs/registro-central-de-decisoes.md`](./docs/registro-central-de-decisoes.md), `CANON.md`, [`AGENTS.md`](./AGENTS.md) e verbetes `lore/**/*.md` com `status != descontinuado`.
2. **Planos e Auditorias Ativas:** `docs/auditoria-inconsistencias-narrativas.md`, `docs/matriz-de-rastreabilidade.md`, `docs/plano-adaptacao-rpg.md`, `docs/plano-migracao-narrativa-card-game.md`, `docs/alinhamento-editorial-paulo-ricardo.md`.
3. **Históricos / Superados (NÃO usar como cânone atual):** `sources/*`, `docs/biblia-do-universo-v0.6.md`, `docs/auditoria-narrativa.md` e verbetes marcados `status: descontinuado` (Vampiros, Lobisomens, Maera, Iven, Vau da Lua).

---

## 2. Modelo de Classificação em Três Eixos + Estatutos Editoriais

Todo verbete separa de forma independente **aprovação editorial (`status`)**, **exposição ao público (`visibility`)**, **estatuto epistemológico (`nature`)** e **camada de prioridade (`editorial_tier`)**:

| Eixo | Valores no Schema | O que determina |
|---|---|---|
| `status` | `canonico` · `provisorio` · `descontinuado` | Grau de aprovação pelos dois criadores (**Paulo + Ricardo**). **Somente decisão conjunta promove a `canonico` ou `descontinuado`.** Propostas e hipóteses permanecem em `provisorio` no frontmatter e são diferenciadas no Registro Central (`DEC-xxx`) e por `nature`. |
| `visibility` | `public` · `private` | Define se o registro integra `dist/public/*.json` ou fica restrito a `dist/private/*.json`. |
| `nature` | `fact` · `perspective` · `hypothesis` | Diferencia fato do mundo (`fact`), narrativa parcial/propaganda (`perspective`) e conceito exploratório (`hypothesis`). |
| `editorial_tier` | `nucleo-ativo` · `horizonte-expansao` · `em-revisao` · `descontinuado` | Prioridade editorial (`nucleo-ativo`, `horizonte-expansao`, itens em revisão ou registros históricos removidos por `DEC-001`). |

---

## 3. O que já é Canônico (`DEC-001` a `DEC-010`) vs O que está em Proposta/Aberto

- **Canônico (`Paulo + Ricardo`):**
  - **Remoção de Vampiros e Lobisomens (`DEC-001`):** oficialmente descontinuados do universo ativo (registros preservados com `status: descontinuado` para histórico e migração nos jogos).
  - **Três grandes potências políticas (`DEC-002`) + Núcleo ativo expandido (`DEC-003`):** **Humanos**, **Elfos** e **Anões** são as três grandes potências; **Eterianos** (humanos transformados com sociedade organizada, Culto Lunar e organização que busca disseminar a Calamidade) e **Orcs** (comunidades/clãs com afinidade noturna, sem malignidade inerente) integram o núcleo ativo.
  - **Separação sociológica rigorosa (`DEC-004`):** espécie ≠ facção jogável ≠ potência política ≠ organização ≠ cultura ≠ religião ≠ afinidade.
  - **Cronologia estrutural (`DEC-005`):** **Grande Calamidade** contínua e ativa ≠ **Queda do Império (`Ano 0`)** + **Regressão Tecnológica** + **Ano 137** como presente do Card Game.
  - **RPG no Reino Humano (`DEC-006`):** autoria e arco dramático de Ricardo (`historia.md@7625c89`) preservados integralmente (Aldric mentor, irmãos juntos, 3 capítulos, Os Esquecidos, extração vital/enfraquecimento real da barreira, conflito dos três e queda fria/lúcida do protagonista), com o Capítulo 2 em adaptação de povos (`DEC-017`).
  - **Autonomia mecânica (`DEC-007`):** nenhuma regra numérica, atributo ou balanceamento dos jogos é alterado por este repositório.
  - **Religiões e estética (`DEC-009` / `DEC-010`):** ausência de dualismo bem×mal absoluto, **Culto Solar** humano, **Culto Lunar** eteriano e estética compartilhada **pós-apocalíptica arcana**.
- **Propostas e Hipóteses aguardando aprovação conjunta (`provisorio` / `hipotese`):**
  - **Modelo C — Ressonância Cósmica (`DEC-011`)** *(escolha de Paulo, aguarda Ricardo)*;
  - **Fantasia metafísica pós-imperial + Tratado dos Primeiros Princípios (`DEC-012`)**; **Cosmognosia (`DEC-013`)**; **Asterion / Astérico (`DEC-014`)**; **Estratégia da disputa pelo tempo no Card Game (`DEC-015`)**; **Planos de migração (`DEC-016`, `DEC-017`)**; **Crise ontológica (`DEC-018`)**; **Forjados / Abissais / Elementais / Dragões (`DEC-019`)**; **Origem élfica dos Orcs e múltiplas luas (`DEC-020`)**; e **ideias pontuais não confirmadas do RPG (`DEC-021`)**.
- **Realmente em aberto (`DEC-022` a `DEC-027`):** marca definitiva × *Cinco Coroas / Crônicas da Arena*, data exata do RPG e arco cronológico de Aldric, heroína elfa do Cap. 1, nomes definitivos e desambiguação de `Asterion`, ligação *Os Esquecidos* × *Sem-Coroa*, relação *Elixir* × *MP*, natureza pessoal do Primeiro Princípio e privatização pré-lançamento do cofre de spoilers.

---

## 4. Convenção de Identificadores Permanentes

Todo verbete usa um `id` imutável em `kebab-case` com prefixo vinculado à categoria:

| Categoria (`lore/<dir>`) | Prefixo obrigatório | Exemplo |
|---|---|---|
| `cronologia` | `evt-` | `evt-regressao-tecnologica` |
| `civilizacoes` | `civ-` | `civ-eterianos` |
| `personagens` | `char-` | `char-aldric` |
| `organizacoes` | `org-` | `org-os-esquecidos` |
| `geografia` | `loc-` | `loc-vale-disputado` |
| `magia` | `mag-` | `mag-ressonancia-cosmica` |
| `religioes` | `rel-` | `rel-culto-solar` |
| `criaturas` | `cre-` | `cre-elementais` |
| `filosofias` | `fil-` | `fil-cosmognosia` |

**IDs existentes nunca devem ser apagados:** itens removidos do cânone recebem `status: descontinuado`.

---

## 5. Barreira de Exportação (`public` × `private`) e Aviso de Visibilidade no GitHub

1. Verbetes `visibility: private` nunca podem ser referenciados por verbetes `visibility: public` (o validador e o CI falham imediatamente).
2. Spoilers do RPG permanecem em `mag-verdade-oculta-das-barreiras` (`visibility: private`) ou em blocos `<!-- PRIVATE:START -->` ... `<!-- PRIVATE:END -->` (em `evt-grande-calamidade`, `civ-velaria-coroa-humana`, `rel-culto-solar`, `org-os-esquecidos` e `char-aldric`), ficando 100% fora de `dist/public/*.json`.
3. **Aviso transparente (`DEC-008` / `DEC-027`):** em `2026-12-14`, tanto `hellopaulovitor-arch/cinco-coroas-universe` quanto `ricsclf/rpg-cronicas-da-arena` estão configurados como repositórios **públicos** no GitHub para facilitar a colaboração entre os criadores. Por isso, a marcação `visibility: private` garante isolamento nos **exports e sites públicos (`dist/public/`)**, **mas não oculta os arquivos `.md` de visitantes no GitHub** até que os criadores privatizem o repositório ou separem o cofre antes da divulgação pública (`DEC-027`).
