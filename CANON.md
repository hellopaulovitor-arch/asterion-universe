# CANON.md — Constituição Editorial do Universo

Este documento define as regras estruturais do **Arquivo das Cinco Coroas**, seu modelo de verdade narrativa, sua cronologia base (atualmente em revisão conjunta) e os padrões de classificação.

---

## 1. Modelo dos Três Eixos de Classificação

Todo conteúdo narrativo neste repositório separa de forma independente **aprovação editorial**, **exposição ao público**, **camada de prioridade** e **estatuto epistemológico**.

| Eixo | Valores permitidos | O que determina |
|---|---|---|
| `status` | `canonico` · `provisorio` · `descontinuado` | Grau de aprovação pelos dois criadores. **Somente Paulo + Ricardo promovem algo para `canonico`.** |
| `visibility` | `public` · `private` | Se o conteúdo pode ser exportado para o público (`dist/public/`) ou se permanece restrito aos criadores/agentes autorizados (`dist/private/`). |
| `nature` | `fact` · `perspective` · `hypothesis` | Se o texto descreve um acontecimento/regra objetiva do mundo (`fact`), uma narrativa defendida por um povo/personagem (`perspective`) ou uma hipótese de bastidores em estudo (`hypothesis`). |
| `editorial_tier` | `nucleo-ativo` · `horizonte-expansao` · `em-revisao` | Prioridade editorial na consolidação v0.5: núcleo principal em desenvolvimento, expansões conceituais futuras ou elementos da v0.1 em revisão aberta. |

### Por que separar `status` de `nature`?
Permite que o universo tenha **narradores não confiáveis, propaganda de corte e disputas históricas intencionais** sem confusão editorial:
- Exemplo: é um fato editorial (`status: canonico` quando aprovado) que uma civilização ensine determinada interpretação da Calamidade (`perspective` no verbete de `civ-velaria-coroa-humana` ou `rel-culto-lunar`), mesmo quando não constitui verdade objetiva completa do universo.

---

## 2. Governança e Aprovação Conjunta

- **Aprovação bicameral:** nenhuma mudança estrutural de cronologia, cosmologia, sistema de magia, evento fundador, facção central ou regra do cânone passa para `status: canonico` sem concordância explícita de **Paulo Vitor** e **Ricardo**.
- **Registro da consolidação v0.5 / v0.6 (`provisorio`):** `sources/biblia-do-universo-v0.5.md` sintetiza duas reuniões entre Paulo e Ricardo + discussões posteriores + escolha de Paulo pelo **Modelo C — Ressonância Cósmica**; `docs/biblia-do-universo-v0.6.md` acrescenta as propostas metafísicas, ontológicas, linguísticas (*Asterion* / *Astérico*), filosóficas (**Cosmognosia**) e estratégicas (auditoria das 135 cartas) para deliberação conjunta. Todo o conjunto permanece como `provisorio` até aprovação formal em PR conjunto.
- **Autonomia respeitada em paralelo:**
  - Balanceamento numérico, cartas, atributos, classes e mecânicas dos jogos são responsabilidade direta de cada projeto de jogo (com o trabalho de Ricardo preservado nos repositórios originais).
  - Direção visual, experiência do jogador e identidade editorial respeitam o guia visual definido neste repositório.
- **Resolução de divergências:** conflitos entre versões (v0.1 × v0.5 × RPG × Card Game) não são apagados nem resolvidos unilateralmente; permanecem em `open_questions`, `docs/auditoria-narrativa.md` e `docs/alinhamento-editorial-paulo-ricardo.md`.

---

## 3. Identidade, Cosmologia e Premissa Histórica (`provisorio`)

- **Gênero oficial proposto (v0.6):** **fantasia metafísica pós-imperial**, preservando a estética **pós-apocalíptica arcana** — civilizações medievais erguidas sobre os vestígios materiais, rúnicos e intelectuais de um império antigo avançado (**Asterion**, nome provisório; em alinhamento com *Coroa Primordial*).
- **Tradição de conhecimento e idioma (v0.6 provisório):** **Cosmognosia** (reunindo filosofia, metafísica, lógica, empirismo, astrologia arcana, alquimia e engenharia arcana) e **Astérico** (*"Que os astros te guiem"* / *"Astra te varen"*).
- **Pluralidade filosófica:** nenhuma espécie inteira deve ser reduzida a uma única ideologia ou religião (`fil-escolas-de-finalidade`).
- **Nome operacional × marca definitiva:** mantém-se **Guerra das Cinco Coroas** como nome operacional do card game enquanto a identidade definitiva da marca do universo segue como decisão pendente (**D1/D8**), **sem forçar** a existência de cinco potências políticas apenas para justificar o nome atual.
- **Cosmologia proposta — Modelo C (Ressonância Cósmica):** a energia ancestral permeia o universo e tem intensidade e manifestação moduladas pela interação entre o planeta e os corpos celestes (múltiplas luas ainda em estudo). Leis fundamentais propostas: *Universalidade, Ressonância, Afinidade, Canalização* e *Desequilíbrio*.
- **Cronologia estrutural proposta:**
  1. **Era Imperial (Coroa Primordial provisória):** unificação anterior e avanços avançados em engenharia, alquimia e medicina baseados na energia ancestral.
  2. **A Grande Calamidade (processo trans-era ativo):** exploração excessiva da energia ancestral desencadeou deterioração ambiental, biológica e mágica; o império desenvolveu barreiras e estruturas de contenção e tornou-se dependente dessa energia. A Calamidade segue ativa no Ano 137 e sua natureza profunda ainda não é compreendida pelas civilizações.
  3. **A Queda do Império (Ano 0):** a morte do último soberano sem sucessor reconhecido fragmentou o império já pressionado pela Calamidade e desencadeou uma **regressão tecnológica** ampla (com preservação parcial de bibliotecas e oficinas pelos Anões).
  4. **Ano 137 (Presente do Card Game):** **Humanos**, **Elfos** e **Anões** constituem as **três principais potências civilizacionais** que reivindicam a herança imperial, coexistindo com outros povos, culturas e dissidências.

---

## 4. Priorização e Princípio de Expansibilidade

- **Potências políticas ≠ totalidade das espécies ou facções jogáveis:** a existência de três grandes potências civilizacionais (ou de múltiplas espécies) não engessa o número futuro de povos, facções jogáveis ou culturas do universo.
- **Núcleo ativo em desenvolvimento (`nucleo-ativo`):** `Humanos`, `Elfos`, `Anões`, `Eterianos` e `Orcs`.
- **Horizonte de expansão (`horizonte-expansao`):** `Forjados`, `Abissais`, `Elementais`, dragões (preferencialmente criaturas reais, não humanoides draconianos) e demais criaturas da Calamidade.
- **Elementos da v0.1 preservados em revisão (`em-revisao`):** `Vampiros`, `Lobisomens`, `Maera`, `Iven` e `Vau da Lua` permanecem integralmente preservados nos arquivos até decisão conjunta sobre coexistência ou substituição controlada com preservação mecânica.
- **Taxonomia rigorosa:** todo verbete distingue explicitamente quando aplicável `species`, `polities`, `cultures`, `religions` e `ideologies`.

---

## 5. Convenção de Identificadores Permanentes

Todo verbete usa um `id` imutável em `kebab-case` com prefixo vinculado à categoria:

| Categoria (`lore/<dir>`) | Prefixo obrigatório | Exemplo |
|---|---|---|
| `cronologia` | `evt-` | `evt-regressao-tecnologica` |
| `civilizacoes` | `civ-` | `civ-eterianos` |
| `personagens` | `char-` | `char-maera` |
| `organizacoes` | `org-` | `org-os-esquecidos` |
| `geografia` | `loc-` | `loc-vau-da-lua` |
| `magia` | `mag-` | `mag-ressonancia-cosmica` |
| `religioes` | `rel-` | `rel-culto-solar` |
| `criaturas` | `cre-` | `cre-elementais` |
| `filosofias` | `fil-` | `fil-cosmognosia` |

Prefixos reservados para etapas futuras: `art-` (artefatos), `con-` (conflitos). **IDs existentes nunca devem ser renomeados ou apagados sem processo formal de descontinuação.**

---

## 6. Barreira de Sigilo (`public` × `private`)

1. Verbetes `visibility: private` nunca podem ser referenciados por verbetes `visibility: public` (a validação automatizada falha se houver link de saída público para um ID privado).
2. Spoilers do RPG (como o mecanismo oculto das barreiras no Reino Humano e os desdobramentos familiares da campanha em `sources/biblia-do-universo-v0.5.md` Seções 7 e 20) permanecem restritos a `mag-verdade-oculta-das-barreiras` (`visibility: private`) ou blocos `<!-- PRIVATE:START -->` ... `<!-- PRIVATE:END -->`.
3. O exportador e a verificação em CI garantem que `dist/public/canon.public.json` e `dist/public/games-index.public.json` nunca incluam IDs privados, blocos `PRIVATE` nem frases confidenciais de enredo do RPG.
