# Relatório Estratégico — Card Game (`provisorio` · Auditoria das 135 Cartas)

Documento de planejamento estratégico do **Card Game** (*Guerra das Cinco Coroas* · `ricsclf/cronicas-da-arena`), preservando **integralmente** as mecânicas, custos, atributos, DEF consumível e identificadores atuais desenvolvidos pelo Ricardo. **Nenhuma mudança é implementada nos jogos nesta etapa.**

---

## 1. Auditoria Factual do Catálogo Vivo (`main@febf33d`)

Análise determinística direta de `CARTAS` (`HUMAN_CARDS`, `ELF_CARDS`, `VAMPIRE_CARDS`, `WEREWOLF_CARDS`, `DWARF_CARDS`) e `CARD_RARITY` em `ricsclf/cronicas-da-arena/index.html`:

### 1.1 Dimensão e estrutura
- **Total do catálogo atual:** **`135` cartas** (`5` raças × `27` cartas por raça).
- **Proporção por tipo:** **`90` capangas (`18` por raça)** e **`45` feitiços (`9` por raça)** — razão exata de `2:1`.
- **Faixa de identificadores permanentes existentes (preservar sem quebrar):**
  - Humanos: `h1..h18` (capangas), `hs1..hs9` (feitiços)
  - Elfos: `e1..e18` (capangas), `es1..es9` (feitiços)
  - Vampiros: `v1..v18` (capangas), `vs1..vs9` (feitiços)
  - Lobisomens: `w1..w18` (capangas), `ws1..ws9` (feitiços)
  - Anões: `d1..d18` (capangas), `ds1..ds9` (feitiços)
- **Distribuição de raridades (`CARD_RARITY`):** `40` comuns, `40` incomuns, `30` raras, `15` épicas e `10` lendárias.
- **Curva de custo de elixir:**
  - `0` (`4`), `1` (`18`), `2` (`31`), `3` (`24`), `4` (`20`), `5` (`17`), `6` (`8`), `7` (`7`), `8` (`5`), `10` (`1`).
  - Concentração principal entre custos **`2` e `4`**: **`75` cartas (`55,6%`)**.

### 1.2 Auditoria de mecânicas e relação com o Relógio (Tempo)
Contagem de ocorrências nos textos atuais das `135` cartas:
- **Grito de Guerra:** `62` cartas (principal gatilho de entrada do catálogo);
- **Estruturas / Forja / Torre / Durabilidade:** `21` cartas (concentradas na identidade dos Anões);
- **Compra de cartas:** `19` cartas;
- **Referências explícitas a Noite / Meia-Noite:** `17` cartas (`15` citam diretamente `meia-noite`);
- **DEF / Escudo:** `14` cartas (alinhadas ao modelo de DEF consumível do Ricardo);
- **Geração / interação explícita de Elixir:** `14` cartas;
- **Sem texto (vanilla):** `10` cartas;
- **Cura:** `7` cartas | **Sacrifício:** `5` cartas | **Investida:** `4` cartas.

**Achado estratégico central da auditoria:**
- Apesar de o **relógio compartilhado de 24 horas** ser a mecânica de identidade mais original do jogo, apenas **`19` das `135` cartas (`14,1%`)** citam diretamente ciclo ou horário no texto — sendo **`17` em Lobisomens**, **`2` em Vampiros** e **`0` em Humanos, Elfos e Anões** (essas três potências hoje dependem exclusivamente das passivas dos seus heróis para interagir com dia/noite).
- Apenas **`3` cartas em todo o acervo (`2,2%`)** manipulam diretamente o relógio:
  1. `e17` — *Ancião da Nascente* (Elfos)
  2. `w12` — *Arauto do Luar* (Lobisomens)
  3. `ws4` — *Corrida da Lua* (Lobisomens)

### 1.3 Achados nominais e de coesão temática (ponto de atenção)
- A maior parte do acervo humano, élfico, anão e dos lobisomens dialoga bem com fronteira, vigília e forja, mas há termos legados/genéricos ou góticos externos que precisam de revisão conjunta no futuro (sem pressa):
  - Exemplos nos textos de cartas: *Anjo da Guarda* (`h18`), *Senhor das Múmias* (`v7`), *Morcego Sangrento* (`v13`), *Carniçal Faminto* (`v14`), *Barão da Peste* (`v16`), *Cavaleiro do Caos* (`v18`), além de *Drácula* no catálogo de heróis (`D5`).

---

## 2. Propostas Estratégicas para Deliberação (Card Game + Universo)

1. **A Disputa pelo Tempo como Diferencial Competitivo:**
   - Em vez de competir apenas como clone de combate de mana + vida, a **disputa pelo relógio** (avançar, segurar, antecipar a meia-noite ou prolongar a janela solar) é o maior ativo estratégico do jogo.
   - Hoje subaproveitada fora dos Lobisomens (`19/135` cartas), essa camada pode sustentar futuras coleções sem destruir os arquétipos existentes — conectada diretamente à **Ressonância Cósmica (`mag-ressonancia-cosmica`)**.

2. **Separação Taxonômica nas Cartas (Alinhada ao `CANON.md`):**
   - Passar a classificar futuramente cada carta em eixos independentes:
     - **Espécie** (`Humano`, `Elfo`, `Anão`, `Eteriano`, `Orc`, etc.);
     - **Facção / Potência política** (ou baralho jogável);
     - **Organização / Instituição** (`Legião da Coroa`, `Círculo Alquímico`, `Guilda das Nove Forjas`, `Vigília`, `Sem-Coroa`);
     - **Afinidade cósmica / energética** (Solar, Lunar, Alquímica, Rúnica, Biológica).

3. **Cartas como Possibilidades de Intervenção no Mundo (*Potência e Ato*):**
   - Ligação conceitual com `docs/tratado-dos-primeiros-principios.md`: cada carta na mão representa uma **potência** (tropas de fronteira mobilizáveis, ritos, ordens, estruturas portáteis ou manipulações da ressonância) que o jogador transforma em **ato** no campo de batalha — reforçando o peso tático de cada jogada sem precisar criar uma narrativa artificial de "cartinhas colecionáveis mágicas" dentro do mundo.

4. **Preservação Inicial das Mecânicas e dos Identificadores Existentes:**
   - **Regra inegociável da Fase 1/v0.6:** os IDs atuais (`h1..ds9`, heróis existentes) e todas as mecânicas balanceadas pelo Ricardo (incluindo **DEF consumível**, torres rúnicas no fim de turno e custos vigentes) permanecem **100% intactos**.
   - Caso Paulo e Ricardo aprovem futuramente substituir **Vampiros → Eterianos** e/ou **Lobisomens → Orcs** (**D9**), a transição deve preservar o mapa de IDs e os números de combate por meio de tabela de equivalência em `games/card-game/mappings.json`, mantendo compatibilidade com progresso de contas e decks salvos.

5. **Integração Narrativa entre Card Game, RPG e Enciclopédia:**
   - Cada carta principal, herói, estrutura e local de batalha terá um `canon_id` apontando para um verbete do **Arquivo das Cinco Coroas** (`cinco-coroas-universe`), permitindo no futuro:
     - Consistência automática de nomes, brasões, frases narrativas (*flavor text*) e origens geográficas;
     - Reconhecimento de personagens, ruínas, cultos e artefatos entre o Card Game e o RPG;
     - Exposição pública filtrada **sem** vazar spoilers da campanha do RPG.
