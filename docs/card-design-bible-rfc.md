# Card Design Bible — Documento Inicial de Discussão (RFC `provisorio`)

Este documento registra a abertura de uma nova frente editorial paralela à *World Bible*: a **Card Design Bible**, responsável por conectar a experiência tática do card game à coerência cosmológica, narrativa e visual do universo **Guerra das Cinco Coroas**.

> **Regra de fronteira:** nenhuma definição ou hipótese neste documento altera custos, ataque, vida, **DEF consumível**, efeitos ou balanceamento atuais implementados pelo Ricardo em `ricsclf/cronicas-da-arena`. Todas as questões abaixo estão em aberto para decisão conjunta entre **Paulo Vitor** e **Ricardo**.

---

## 1. Status Editorial

- **Status:** `provisorio` (proposta para revisão e debate em PR).
- **Pré-requisito de universo:** articulado com `docs/biblia-do-universo-v0.6.md`, `docs/tratado-dos-primeiros-principios.md`, `docs/relatorio-estrategico-card-game.md` (auditoria real das `135` cartas) e com o **Modelo C — Ressonância Cósmica** (`mag-ressonancia-cosmica`), que ainda aguardam ratificação conjunta.

---

## 2. Sete Questões Fundamentais em Aberto

### Q1 — O que as cartas representam dentro do universo?
- **Proposta destacada na v0.6 / Relatório Estratégico:** cartas como **possibilidades reais de intervenção no mundo** (*potência* pronta a virar *ato*, em diálogo direto com `docs/tratado-dos-primeiros-principios.md`).
- **Outras opções em estudo:**
  - *A) Unidades, forças e ritos em tempo real* mobilizados por uma potência em uma escaramuça ou fronteira (como o Vau da Lua);
  - *B) Registros históricos ou memórias de combate* catalogadas pelos cronistas/observadores do Ano 137;
  - *C) Fórmulas arcanas e invocações* canalizadas através da Ressonância Cósmica e de substâncias como o Elixir.
- **Em aberto:** a escolha define o tom de texto narrativo (*flavor text*), legendas de tipos e nomes de feitiços.

### Q2 — Quem o jogador representa?
- **Proposta articulada à disputa pelo tempo:** um estrategista, cosmognosta ou comandante capaz de mobilizar intervenções no campo e disputar o pulso do relógio compartilhado.
- **Outras opções em estudo:**
  - *A) O próprio herói escolhido em campo* (ex.: Aldric, Helena, Sylvaris, Kaelith, Maera, Thorgar, Brunhilda) comandando suas tropas diretamente;
  - *B) Um estrategista/comandante externo* ou observador arcano que coordena o herói e suas fileiras;
  - *C) Um estudioso/duelista em jogos de guerra rituais* realizados nas arenas pós-imperiais.

### Q3 — Qual é a natureza das batalhas na Arena?
- As batalhas do card game são **combates reais** nas ruínas/fronteiras, **duelos invocados**, **exercícios táticos simulados** pelas instituições de cada povo, ou **reconstruções de memórias ancestrais** ligadas ao passado imperial e ao Ano 137?
- Esta definição também resolve como um mesmo herói pode enfrentar versões espelhadas de si mesmo ou de facções distantes em partidas livres/PvP.

### Q4 — Como classificar as cartas com precisão taxonômica?
Proposta inicial de esquema conceitual (sem mexer nos campos de jogo existentes até aprovação conjunta):
- **Tipo funcional:** `Capanga`, `Feitiço`, `Estrutura`, `Herói` (espelhando categorias já existentes em jogo);
- **Espécie / Natureza:** ex.: `Humano`, `Elfo`, `Anão`, `Eteriano`, `Orc`, `Vampiro` (*em revisão*), `Lobisomem` (*em revisão*), `Forjado`/`Elemental` (*horizonte de expansão*);
- **Potência política / Facção jogável:** distinguindo explicitamente espécie biológica de vínculo político;
- **Instituição / Movimento:** ex.: `Legião da Coroa`, `Círculo Alquímico`, `Guilda das Nove Forjas`, `Sem-Coroa`;
- **Afinidade cósmica / energética:** ex.: solar/diurna, lunar/noturna, alquímica, rúnica, biológica;
- **Período histórico:** `Era Imperial`, `Ano 0 (Queda)`, `Ano 137 (Presente)` ou `Trans-era`.

### Q5 — Como integrar a Ressonância Cósmica ao relógio de 24h existente?
- O relógio compartilhado (`06h`, `12h`, `18h`, `21h`, `00h`, `03h`) já é peça central da identidade mecânica e visual do card game (`mag-ressonancia-cosmica`).
- Questões a alinhar sem mudar balanceamento atual:
  - Como representar visualmente na arena/cartas a explicação cósmica (luz solar, astros, múltiplas luas se aprovadas)?
  - Como nomear e contextualizar futuras variações celestes (eclipses, alinhamentos) como camada puramente editorial antes de qualquer teste mecânico futuro?

### Q6 — Como conectar cartas, personagens, acontecimentos e artefatos ao RPG e à enciclopédia?
- Cada carta notável, herói, estrutura ou evento poderá carregar um vínculo opcional `canon_id` via `games/card-game/mappings.json`, apontando para seu verbete oficial em `cinco-coroas-universe`.
- Textos de enciclopédia e descrições históricas no RPG poderão referenciar os mesmos personagens e acontecimentos (ex.: **Reino Humano**, **Verdemora**, **Ferrolume**, ruínas ancestrais), enquanto os números vivos de partida seguem sob controle exclusivo de cada jogo (**D6**).

### Q7 — Como preservar as mecânicas existentes durante eventual substituição de facções (v0.5 Seção 16)?
- Caso **Paulo Vitor** e **Ricardo** aprovem substituir **Vampiros → Eterianos** e/ou **Lobisomens → Orcs** no elenco principal do card game:
  - Como preservar intactas as mecânicas validadas pelo Ricardo (ex.: janela noturna `00h–05h59`, dano solar diurno, cura por custo de aliado morto, *DEF consumível*, habilidades de custo `2`/`3`/`9` elixir) apenas adaptando nomes, estética, silhuetas e textos narrativos?
  - Como tratar cartas, falas e o **Tutorial Fase 4 (Vau da Lua · Maera e Iven)** — migrando de tema ou preservando como capítulo histórico paralelo — sem quebrar a curva de aprendizado atual?

---

## 3. Próximos Passos desta Frente (Pós-PR)
1. Discutir e aprovar em conjunto as respostas de **Q1–Q3** após o fechamento de **D1–D9**.
2. Definir o dicionário de metadados narrativos por carta em `games/card-game/` sem tocar nas fórmulas de combate.
3. Somente após aprovação conjunta de ambos os criadores, planejar qualquer ajuste de texto ou identidade nas telas do card game.
