# CANON.md — Constituição Editorial do Universo

Este documento define as regras estruturais do **Arquivo das Cinco Coroas**, seu modelo de verdade narrativa, sua cronologia base (atualmente em revisão conjunta) e os padrões de classificação.

---

## 1. Modelo dos Três Eixos de Classificação

Todo conteúdo narrativo neste repositório separa de forma independente **aprovação editorial**, **exposição ao público** e **estatuto epistemológico**.

| Eixo | Valores permitidos | O que determina |
|---|---|---|
| `status` | `canonico` · `provisorio` · `descontinuado` | Grau de aprovação pelos dois criadores. **Somente Paulo + Ricardo promovem algo para `canonico`.** |
| `visibility` | `public` · `private` | Se o conteúdo pode ser exportado para o público (`dist/public/`) ou se permanece restrito aos criadores/agentes autorizados (`dist/private/`). |
| `nature` | `fact` · `perspective` · `hypothesis` | Se o texto descreve um acontecimento/regra objetiva do mundo (`fact`), uma narrativa defendida por um povo/personagem (`perspective`) ou uma hipótese de bastidores em estudo (`hypothesis`). |

### Por que separar `status` de `nature`?
Permite que o universo tenha **narradores não confiáveis, propaganda de corte e disputas históricas intencionais** sem confusão editorial:
- Exemplo: é um fato editorial (`status: canonico` quando aprovado) que a corte humana ensina que a Queda decorreu apenas da ruptura imperial (`perspective` da `civ-velaria-coroa-humana`), mesmo quando os criadores sabem em `visibility: private` que a raiz envolve forças descritas em `mag-verdade-oculta-das-barreiras` (`hypothesis`).

---

## 2. Governança e Aprovação Conjunta

- **Aprovação bicameral:** nenhuma mudança estrutural de cronologia, sistema de magia, evento fundador, facção central ou regra do cânone passa para `status: canonico` sem concordância explícita de **Paulo Vitor** e **Ricardo**.
- **Autonomia respeitada em paralelo:**
  - Balanceamento numérico, cartas, atributos, classes e mecânicas dos jogos são responsabilidade direta de cada projeto de jogo (com o trabalho de Ricardo preservado nos repositórios originais).
  - Direção visual, experiência do jogador e identidade editorial respeitam o guia visual definido neste repositório.
- **Resolução de divergências:** conflitos descobertos durante a auditoria dos jogos não são resolvidos por decreto de uma IA. Permanecem como `provisorio` e listados em `open_questions` e `docs/alinhamento-editorial-paulo-ricardo.md`.

---

## 3. Premissa Histórica Base (Provisória para Aprovação Conjunta)

A proposta unificadora registrada nesta Fase 1 conecta as duas linhas narrativas originais sem apagar nenhuma delas:

1. **A Grande Calamidade (processo contínuo, trans-era):**
   - A exploração intensiva da **energia ancestral** desencadeou um processo progressivo de deterioração **ambiental, biológica e mágica**.
   - Para conter o avanço dessa deterioração, o antigo império tornou-se dependente de **estruturas de contenção e barreiras mágicas**.
   - A Calamidade **permanece ativa** no presente, e sua verdadeira natureza não é completamente compreendida pelas civilizações comuns.
2. **A Queda da Coroa (Ano 0 — marco político):**
   - A morte do último soberano sem sucessor reconhecido marcou o **Ano 0** e provocou o colapso político de uma estrutura imperial que **já vinha sendo corroída** pela dependência e desgaste da Calamidade.
   - Cinco grandes potências políticas passaram a disputar legitimidade, rotas, recursos e fronteiras: as **Cinco Coroas**.
3. **O Presente do Card Game (Ano 137 após a Queda):**
   - **Ano 137** é preservado como marco temporal atual de *Guerra das Cinco Coroas*. A guerra organiza a economia, o ensino, as alianças instáveis e a vida cívica das fronteiras.
4. **Posicionamento temporal do RPG:**
   - **Em aberto para aprovação conjunta** (ver divergência D2 em `docs/auditoria-narrativa.md`): definir se os eventos de `rpg-cronicas-da-arena` ocorrem antes do colapso completo do Ano 0, em um dos reinos/sucessores no Ano 137 que ainda reivindica a "Coroa" e mantém barreiras locais, ou em outro recorte temporal.

---

## 4. Princípio de Expansibilidade

- **Cinco Coroas ≠ cinco únicas espécies do mundo:** *Cinco Coroas* designa cinco grandes potências políticas/geopolíticas que protagonizam o conflito pós-Queda. O mundo pode abrigar outras espécies, povos neutros, ordens independentes e civilizações de outras fronteiras sem exigir reescrita da premissa central.
- **Taxonomia rigorosa:** todo verbete distingue explicitamente quando aplicável:
  - `species` (espécie/natureza biológica ou sobrenatural)
  - `polities` (potência política, reino, confederação ou cidade-estado)
  - `cultures` (costumes, idiomas, ritos locais)
  - `religions` (crenças, cultos e cosmologias)
  - `ideologies` (doutrinas cívicas, ordens dissidentes, posturas políticas)

---

## 5. Convenção de Identificadores Permanentes

Todo verbete usa um `id` imutável em `kebab-case` com prefixo vinculado à categoria:

| Categoria (`lore/<dir>`) | Prefixo obrigatório | Exemplo |
|---|---|---|
| `cronologia` | `evt-` | `evt-grande-calamidade` |
| `civilizacoes` | `civ-` | `civ-confederacao-das-alcateias` |
| `personagens` | `char-` | `char-maera` |
| `organizacoes` | `org-` | `org-os-esquecidos` |
| `geografia` | `loc-` | `loc-vau-da-lua` |
| `magia` | `mag-` | `mag-verdade-oculta-das-barreiras` |

Prefixos reservados para fases posteriores (criados conforme houver acervo real): `cre-` (criaturas), `art-` (artefatos), `rel-` (religiões), `con-` (conflitos), `fil-` (filosofias).

---

## 6. Barreira de Sigilo (`public` × `private`)

1. Verbetes `visibility: private` nunca podem ser referenciados por verbetes `visibility: public` (a validação automatizada falha se houver link de saída público para um ID privado).
2. Verbetes `public` podem conter blocos delimitados por `<!-- PRIVATE:START -->` e `<!-- PRIVATE:END -->` para notas exclusivas de equipe e IAs; o script de exportação remove esses blocos integralmente ao gerar `dist/public/canon.public.json`.
3. O campo `perspectives` aceita `visibility: private` por item; somente perspectivas `visibility: public` seguem para a exportação pública.
4. Na dúvida se um segredo ou spoiler do RPG pode vazar ao jogador, classifique como `visibility: private` até alinhamento formal entre Paulo e Ricardo.
