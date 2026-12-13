# Alinhamento Editorial — Paulo Vitor & Ricardo (`v0.5 · provisorio`)

Documento curto de trabalho para revisão conjunta da **Bíblia do Universo — v0.5** entre **Paulo Vitor** e **Ricardo** antes de qualquer promoção para `status: canonico` ou ajuste nos jogos.

---

## 1. Origem e Estatuto da Consolidação v0.5

A `sources/biblia-do-universo-v0.5.md` sintetiza **duas reuniões entre Paulo Vitor e Ricardo**, complementadas por discussões criativas posteriores e pela escolha mais recente de Paulo pelo **Modelo C — Ressonância Cósmica**. Por combinar decisões compartilhadas, escolhas individuais e hipóteses em desenvolvimento, **todo o material permanece como `status: provisorio`** até aprovação conjunta neste PR.

| Origem | Itens principais registrados como `provisorio` |
|---|---|
| **Base comum de reuniões e jogos** | Ano 137 pós-Queda; Grande Calamidade ligada à energia ancestral e barreiras de contenção; RPG situado no Reino Humano preservando os eventos centrais do Ricardo com ritmo mais gradual; Humanos, Elfos e Anões como 3 principais potências; acréscimo de Eterianos e Orcs; revisão aberta sobre Vampiros e Lobisomens; segredos do RPG restritos ao repositório privado. |
| **Escolha editorial recente (Paulo)** | **Modelo C — Ressonância Cósmica** (astrologia arcana, leis da energia ancestral e relação celeste com o relógio), mantendo **Guerra das Cinco Coroas** apenas como nome operacional atual do card game. |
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
