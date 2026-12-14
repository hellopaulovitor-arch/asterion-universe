# Alinhamento Editorial — Paulo Vitor & Ricardo (`v0.6 · provisorio`)

Documento curto de trabalho para revisão conjunta da **Bíblia do Universo (v0.5 → v0.6)** entre **Paulo Vitor** e **Ricardo** antes de qualquer promoção para `status: canonico` ou ajuste nos jogos.

---

## 1. Origem e Estatuto das Propostas (v0.5 + v0.6)

A `sources/biblia-do-universo-v0.5.md` sintetiza **duas reuniões entre Paulo Vitor e Ricardo**, complementadas por discussões criativas posteriores e pela escolha mais recente de Paulo pelo **Modelo C — Ressonância Cósmica**. Já a `docs/biblia-do-universo-v0.6.md` e seus documentos derivados estruturam as propostas filosóficas, linguísticas e estratégicas para deliberação conjunta. **Todo o material permanece como `status: provisorio`** até aprovação conjunta em PR.

| Origem | Itens principais registrados como `provisorio` |
|---|---|
| **Base comum de reuniões e jogos** | Ano 137 pós-Queda; Grande Calamidade ligada à energia ancestral e barreiras de contenção; RPG situado no Reino Humano preservando os eventos centrais do Ricardo com ritmo mais gradual; Humanos, Elfos e Anões como 3 principais potências; acréscimo de Eterianos e Orcs; revisão aberta sobre Vampiros e Lobisomens; segredos do RPG restritos ao repositório privado. |
| **Escolha editorial (Paulo)** | **Modelo C — Ressonância Cósmica** (astrologia arcana, leis da energia ancestral e relação celeste com o relógio), mantendo **Guerra das Cinco Coroas** apenas como nome operacional atual do card game. |
| **Propostas novas da v0.6 para deliberação** | **Fantasia metafísica pós-imperial** (mantendo estética pós-apocalíptica arcana); **Tratado dos Primeiros Princípios**; **Cosmognosia**; **Grande Calamidade como crise ontológica**; **Asterion / Astérico** (*"Astra te varen"*); escolas de finalidade sem monolitismo; relatório estratégico + auditoria real das `135` cartas. |
| **Hipóteses futuras (`horizonte-expansao`)** | Múltiplas luas; **Forjados**, **Abissais**, **Elementais**, dragões como criaturas reais; detalhes finais da origem dos Orcs e dissidências internas eterianas. |

---

## 2. Fronteira Permanente de Trabalho

| Frente | Responsabilidade e autonomia | O que `cinco-coroas-universe` faz |
|---|---|---|
| **Cânone, cosmologia e decisões D1–D10** | **Aprovação conjunta (Paulo + Ricardo)** | Só promove para `canonico` com concordância dos dois no PR. |
| **Mecânicas, atributos, balanceamento e sistemas** | **Preservados nos jogos (trabalho do Ricardo)** | Apenas referencia `canon_id` em `games/*/mappings.json`; **nenhum número nem regra de jogo é alterado pela Bíblia**. |
| **Direção artística e UI/UX** | **Liderada pelo Paulo sobre guia compartilhado** | Consolida **fantasia pós-apocalíptica arcana** (*LoL/LoR* + *Overwatch* + *Universo de LoL*). |
| **Segredos e spoilers de campanha (RPG)** | **Camada `visibility: private`** | Isolados em `mag-verdade-oculta-das-barreiras`, blocos `PRIVATE` e `sources/` fora dos artefatos públicos. |

---

## 3. Backlog de Decisões Pendentes (`D1`–`D10` + `Card Design Bible`)

| # | Tema em aberto | Como a v0.5 encaminhou | O que ainda depende de decisão conjunta Paulo + Ricardo |
|---|---|---|---|
| **D1 / D8** | **Marca definitiva vs nome operacional e 3 potências** | `v0.5` fixa **3 grandes potências** (Humanos, Elfos, Anões) sem forçar cinco coroas para justificar o nome; mantém **Guerra das Cinco Coroas** como nome operacional do card game. | Definir a identidade definitiva da marca do universo (e como *Crônicas da Arena* × *Guerra das Cinco Coroas* convivem comercialmente nos dois jogos). |
| **D2** | **Época exata do RPG** | `v0.5` Seção 20 confirma que o RPG se passa no **Reino Humano**, preservando os fatos centrais do Ricardo com ritmo mais gradual e missão inicial em ruínas ancestrais. | Fixar a data exata do RPG (em que ponto dos 137 anos pós-Queda ou antes ocorre) e o desfecho definitivo do mentor e do protagonista após o vilarejo inicial. |
| **D3** | **Grupos rebeldes (`Os Esquecidos` × `Sem-Coroa`)** | `org-os-esquecidos` e `civ-velaria-coroa-humana` convivem provisoriamente no Reino Humano sem apagamento. | Decidir se *Os Esquecidos* e a *Irmandade dos Sem-Coroa* são o mesmo grupo em momentos distintos, facções aliadas ou movimentos independentes. |
| **D4** | **Heróis Lobisomens (`Maera` × `Fenris` / `Luna`)** | Todos os verbetes (`Maera`, `Iven`, `Vau da Lua`, `Confederação`) estão preservados com `editorial_tier: em-revisao`. | Caso os Lobisomens permaneçam ou sejam reposicionados, definir hierarquia entre Maera, Fenris e Luna (ou destino narrativo do tutorial Fase 4). |
| **D5** | **Nomenclatura externa ("Drácula")** | Registrado em `civ-casa-vespera-vampiros` como pendente de alinhamento. | Se Vampiros permanecerem no jogo, manter *Drácula* ou renomear; se forem substituídos pelos Eterianos (**D9**), o impasse deixa de existir no elenco principal. |
| **D6** | **Separação cânone × balanceamento vivo** | Reforçada na v0.5 (Seção 19) e em `games/*/mappings.json`. | Ratificar que textos públicos leem estatísticas vivas direto dos jogos sem duplicar/congelar balanceamento neste repositório. |
| **D7** | **Sistema de magia e estética unificada** | **Energia ancestral + Modelo C (Ressonância Cósmica)** unifica a base mágica; estética mãe definida como **fantasia pós-apocalíptica arcana**. | Aprovar juntos o **Modelo C**, a relação exata entre **Elixir**, **MP** e as 6 manifestações da v0.5, e confirmar a estética pós-apocalíptica arcana também para o RPG. |
| **D9** | **Destino de Vampiros e Lobisomens (v0.5 Seção 16)** | **Eterianos** e **Orcs** entraram no núcleo ativo; Vampiros e Lobisomens foram preservados sem remoção. | Decidir juntos: (a) Eterianos substituem Vampiros? (b) Orcs substituem Lobisomens? (c) Preservar mecânicas existentes trocando tema, ou mantê-los como povos/criaturas secundários? |
| **D10** | **Card Design Bible (`docs/card-design-bible-rfc.md`)** | Levantadas as 7 questões fundadoras (`Q1`–`Q7`) sem tocar nas regras atuais do card game. | Definir o que as cartas e o jogador representam no universo, natureza das batalhas, taxonomia das cartas, relação com o relógio cósmico e conexão com RPG/enciclopédia. |
| **D11** | **Tratado dos Primeiros Princípios (`docs/tratado-dos-primeiros-principios.md`)** | Propõe Primeiro Princípio, Formas, Primeiro Motor, Potência/Ato, Causas Finais, Uno e Logos como alicerce da fantasia metafísica pós-imperial. | Aprovar se estes princípios são verdades objetivas do universo, arbitrar se o Primeiro Princípio é pessoal/divino ou impessoal e resolver tensões com mutação Eteriana e livre-arbítrio dos Forjados. |
| **D12** | **Identidade linguística (`Asterion` / `Astérico`)** | Propõe *Asterion* (império), *Astérico* (idioma), raízes e *"Que os astros te guiem"* (`"Astra te varen"`). | Definir relação entre *Asterion* e *Coroa Primordial*, validar variações culturais de saudação e marcar futura revisão de termos góticos/externos nas cartas. |
| **D13** | **Calamidade como Crise Ontológica (`mag-crise-ontologica`)** | Hipótese liga energia ancestral entre metafísica e matéria, explicando Elementais, Forjados, Eterianos e barreiras. | Avaliar se o conceito entra como fundamento canônico mantendo clareza prática para jogadores sem excesso de jargão filosófico nos jogos. |
| **D14** | **Cosmognosia & Pluralismo Filosófico** | Unifica filosofia, lógica, observação empírica, astrologia, alquimia e engenharia; propõe 4 tendências sem reduzir espécie a uma só ideologia. | Aprovar o nome *Cosmognosia* e detalhar correntes dissidentes internas por sociedade. |
| **D15** | **Estratégia do Card Game (`docs/relatorio-estrategico-card-game.md`)** | Auditoria real das `135` cartas mostra só `19/135` citando tempo/ciclo (`17` Lobisomens, `2` Vampiros, `0` em Humanos/Elfos/Anões) e só `3` manipulando o relógio. | Aprovar a **disputa pelo tempo** como eixo competitivo futuro mantendo 100% intactos os IDs (`h1..ds9`), cartas e DEF consumível do Ricardo nesta etapa. |
