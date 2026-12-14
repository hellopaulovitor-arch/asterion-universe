# Auditoria Narrativa — Fontes Iniciais dos Dois Projetos (`2026-12-13` · Registro Histórico)

> **AVISO DE HIERARQUIA:** este arquivo registra a auditoria inicial das etapas `Fase 1`, `v0.5` e `v0.6` e é preservado por rastreabilidade histórica. Para a auditoria **vigente consolidada (v0.7)** — que inclui o snapshot atualizado `historia.md@7625c89` e o encerramento de `D4`/`D5`/`D9` via remoção canônica de Vampiros e Lobisomens (`DEC-001`) — consulte [`docs/auditoria-inconsistencias-narrativas.md`](./auditoria-inconsistencias-narrativas.md) e [`docs/registro-central-de-decisoes.md`](./registro-central-de-decisoes.md).

Este documento registra, de forma estritamente factual, as fontes auditadas do **Card Game** e do **RPG** na data inicial, consolidando as divergências daquele momento sem resolvê-las unilateralmente.

---

## 1. Inventário de Fontes Auditadas

### Projeto 1 — Card Game (`ricsclf/cronicas-da-arena`)
1. `sources/biblia-do-universo-v0.1.md` (cópia de `biblia-do-universo.md`, `v0.1` editorial):
   - Define o título de trabalho **Guerra das Cinco Coroas** (*"A coroa caiu. A guerra permaneceu."*).
   - Cronologia em três marcos: **Antes da Queda** (Coroa Primordial), **Ano 0 após a Queda** (morte do último soberano sem sucessão reconhecida) e **Ano 137** (presente proposto).
   - Tabela das **cinco potências/povos** (Humanos, Vampiros, Lobisomens, Elfos, Anões) com organização militar, instituição civil, movimento dissidente e família visual.
   - Piloto narrativo no **Vau da Lua** (*Confederação das Alcateias*, **Maera**, **Iven**, rito **Apressar a Lua**, travessia de elixir e comboio da meia-noite).
2. `previa/code/narrative-cinco-coroas.js` (`v0.2`, sincronizado anteriormente em `45d9a27c`):
   - Espelha 5 facções, 10 heróis (`aldric`, `helena`, `sylvaris`, `kaelith`, `noctis`, `dracula`, `fenris`, `luna`, `thorgar`, `brunhilda`), 4 fases de tutorial (fase 4 ambientada no Vau da Lua com Maera e Iven) e 5 períodos do relógio (`06h`, `12h`, `18h`, `21h`, `00h`).
3. `ricsclf/cronicas-da-arena` (`main` em `febf33d`, `index.html` e `README.md`):
   - Mantém `HERO_LIST` vivo com rebalanceamento de **DEF consumível (escudo)** feito pelo Ricardo:
     - `luna` (*Emboscada Lunar*): 2 de elixir, Investida e +3 ATK entre `00h` e `06h` (sem ignorar DEF).
     - `thorgar` (*Torre Rúnica*): 2 de dano a todos os capangas inimigos antes dos ataques (sem ignorar DEF).
     - `kaelith`: dano reduzido pela DEF de cada capanga.
   - Tutorial Fase 4 utiliza Maera como heroína em cena contra Comandante Aldric.

### Projeto 2 — RPG (`ricsclf/rpg-cronicas-da-arena`)
1. `sources/rpg-historia-2026-12-13.md` (cópia de `historia.md` na `main`):
   - Describe um RPG por turnos inspirado em *AdventureQuest* e *DragonFable*, "fantasia medieval".
   - Premissa histórica: uma **calamidade** ameaça o reino e é contida por uma **barreira mágica**. Anos atrás a barreira falhou e monstros invadiram; os pais do protagonista morreram protegendo a fuga dos dois filhos, salvos e treinados por um **mentor** (que depois se torna comandante da Guarda Real).
   - O irmão/irmã mais velho desaparece 3 anos antes do presente do RPG e revela-se líder d'**Os Esquecidos**, grupo rebelde caçado pelo reino.
   - **Segredo estrutural do RPG (spoiler):** a ordem de magos e a Coroa sustentam a barreira sacrificando em segredo crianças com afinidade mágica. A irmã morre em combate pelas mãos do mentor; o protagonista torna-se frio e destrói conscientemente o vilarejo inicial.
   - Seção explícita "Em aberto": nomes do reino/vilarejo/mentor/irmã, origem da calamidade/barreira e conexão com o jogo de cartas *Crônicas da Arena*.
2. `sources/rpg-atributos-e-classes-2026-12-13.md` (cópia de `atributos-e-classes.md` na `main`, espelhando a planilha *"rpg turnos"* em `2026-12-13`):
   - 7 atributos (`END`, `FOR`, `INT`, `DEX`, `WIS`, `CHA`, `LUK`), **MP máximo regido por WIS**, dano direto sem redução por armadura e **escudos absorvendo dano antes do HP**.
   - 4 classes jogáveis: **Guardião** (END/FOR, escudo ativo e reflexão passiva), **Ladino** (DEX/LUK), **Feiticeiro** (INT/WIS, converte dano em escudo) e **Druida** (CHA/WIS, cura e invocações).

---

## 2. Registro das 7 Divergências Identificadas (Não Resolvidas Unilateralmente)

| ID | Divergência observada | Fonte A | Fonte B | Encaminhamento na Fase 1 |
|---|---|---|---|---|
| **D1** | **Nome do universo** | `Guerra das Cinco Coroas` (`biblia-do-universo.md`, `index.html`, UI) | `Crônicas da Arena` (`ricsclf/cronicas-da-arena`, `rpg-cronicas-da-arena/historia.md`) | `Arquivo das Cinco Coroas` adotado provisoriamente como nome da enciclopédia/repositório; relação exata entre ambos os nomes marcada em `open_questions`. |
| **D2** | **Vigência da Coroa & linha do tempo do RPG** | Bíblia v0.1: Coroa Primordial caiu no Ano 0; presente é Ano 137 sem soberano único. | `rpg/historia.md`: cita "a Coroa", "a ordem de magos" e "a Guarda Real" em plena atividade mantendo a barreira contra monstros. | Registrada em `evt-grande-calamidade` e `evt-queda-da-coroa` como questão em aberto: o RPG se passa antes da Queda ou em um reino sucessor no Ano 137? |
| **D3** | **Movimentos rebeldes** | `rpg/historia.md`: **Os Esquecidos** (liderados pela irmã/irmão do protagonista contra o abuso da Coroa/magos). | Bíblia v0.1: **Irmandade dos Sem-Coroa** (Humanos), **Filhos do Crepúsculo**, **Lobos sem Lua**, **Ordem da Raiz Partida**, **Irmandade das Correntes Quebradas**. | Criado verbete `org-os-esquecidos` como `provisorio` preservando a dúvida sobre vínculo com a Irmandade dos Sem-Coroa. |
| **D4** | **Personagens em campo nos Lobisomens** | Bíblia v0.1 + Tutorial Fase 4: **Maera, Guardiã do Vau** (comanda a Vigília) e **Iven** (Lobos sem Lua). | `HERO_LIST` (`index.html`): **Fenris, o Alfa** e **Luna, a Vigia**. | Criados `char-maera` e `char-iven` como piloto; `games/card-game/mappings.json` mapeia `maera`, `fenris` e `luna`, deixando a hierarquia entre os três em aberto. |
| **D5** | **Nomenclatura externa ("Drácula")** | `HERO_LIST` (`index.html`): herói heroico dos Vampiros chama-se **Drácula** (`dracula`, Guarda Carmesim). | Restante do universo: nomes próprios originais (`Aldric`, `Helena`, `Sylvaris`, `Kaelith`, `Noctis`, `Maera`, `Thorgar`, `Brunhilda`). | Registrado em `open_questions` de `civ-casa-vespera-vampiros` para decisão de manter como título/alcunha ou renomear. |
| **D6** | **Texto narrativo antigo vs balanceamento vivo** | `narrative-cinco-coroas.js` (`45d9a27c`): menciona poderes antigos de Luna (`3 elx`, ignora DEF) e Thorgar (`1 dano`, ignora DEF). | `index.html` (`febf33d`, Ricardo): DEF consumível sem ignorar DEF; Luna custa `2 elx` (`+3 ATK`), Thorgar causa `2` de dano. | O repositório central **não replica stats numéricos nem regras de cartas**, preservando a fonte viva do Ricardo nos jogos. |
| **D7** | **Magia, recursos e direção estética** | Card game: **Elixir** (recurso refinado em Verdemora), rito local *Apressar a Lua*, ciclo solar/lunar de 24h; direção pós-imperial. | RPG: **MP**, afinidade mágica inata usada nas barreiras, classes mágicas (Feiticeiro/Druida), rascunho cita "fantasia medieval" (AdventureQuest/DragonFable). | A v0.5 propõe a **energia ancestral** e a **Ressonância Cósmica (Modelo C)** como raiz comum de magia e adota **fantasia pós-apocalíptica arcana** como estética unificada para os dois jogos; o detalhamento mecânico Elixir × MP segue em aberto. |

---

## 3. Consolidação Provisória v0.5 (`2026-12-13`) — Novas Tensões Registradas

A entrada de `sources/biblia-do-universo-v0.5.md` (resultante de duas reuniões entre Paulo Vitor e Ricardo mais discussões criativas posteriores, além da escolha de Paulo pelo **Modelo C — Ressonância Cósmica**) resolve ou encaminha parte de D2/D7, mas abre **três novas frentes de divergência e revisão conjunta (D8–D10)** que **não** foram resolvidas unilateralmente:

| ID | Tensão identificada na v0.5 | Elementos em conflito ou transição | Encaminhamento nesta branch (`lore/biblia-v0.5`) |
|---|---|---|---|
| **D8** | **Marca definitiva vs 3 grandes potências** | `v0.1` + título operacional do card game falam em **Guerra das Cinco Coroas** (5 povos/coroas); `v0.5` Seção 6 define **Humanos, Elfos e Anões** como as **3 principais potências civilizacionais** (sem forçar 5 potências políticas). | Mantido *Guerra das Cinco Coroas* apenas como **nome operacional do card game**, mantendo `civ-velaria-coroa-humana`, `civ-verdemora-elfos` e `civ-cidadelas-de-ferrolume` no núcleo ativo como as 3 potências e registrando a marca definitiva do universo como decisão pendente. |
| **D9** | **Revisão de Vampiros e Lobisomens (Seção 16) vs conteúdo vivo do card game** | `v0.5` introduz **Eterianos** e **Orcs** no núcleo ativo e avalia substituir **Vampiros** e **Lobisomens**, enquanto o card game vivo (`febf33d`) e a `v0.1` possuem artes, falas, cartas, heróis (`Noctis`, `Drácula`, `Fenris`, `Luna`) e o tutorial Fase 4 (`Maera`, `Iven`, `Vau da Lua`). | Criados `civ-eterianos` e `civ-orcs` (`nucleo-ativo`) e **preservados integralmente** todos os verbetes existentes de Vampiros, Lobisomens, `Maera`, `Iven` e `Vau da Lua` com `editorial_tier: em-revisao`, sem alterar nada nos jogos até aprovação conjunta. |
| **D10** | **Falta de base diegética do card game (Card Design Bible)** | Faltam definições compartilhadas sobre o que as cartas representam no universo, quem o jogador representa, natureza das batalhas e como taxonomia e relógio dialogam com a Ressonância Cósmica e uma eventual troca de facções sem tocar nas regras. | Aberta a frente `docs/card-design-bible-rfc.md` registrando as 7 questões em aberto (`Q1`–`Q7`) sem impor mudanças ao código ou balanceamento atual. |

---

## 4. Propostas Filosóficas, Linguísticas e Estratégicas v0.6 (`2026-12-13`) — Incompatibilidades a Arbitrar (D11–D15)

A **v0.6** (`docs/biblia-do-universo-v0.6.md`) aprofunda metafísica, epistemologia, onomástica e estratégia sobre as `135` cartas sem resolver unilateralmente as seguintes tensões:

| ID | Tema na v0.6 | Tensão / Incompatibilidade potencial registrada | Encaminhamento nesta branch (`lore/biblia-v0.6`) |
|---|---|---|---|
| **D11** | **Tratado dos Primeiros Princípios e natureza do Primeiro Princípio** | A v0.6 propõe Formas platônicas, Primeiro Motor, Potência/Ato, Causas Finais, Emanação do Uno e Logos como base ontológica; mas deixa **em aberto** se o Primeiro Princípio tem personalidade/vontade/divindade, além da tensão entre Formas fixas × surgimento de novas espécies (`Eterianos`/`Orcs`) e teleologia × livre-arbítrio (`Forjados`/RPG). | Registrado em `docs/tratado-dos-primeiros-principios.md` e `fil-primeiros-principios` com seção própria de incompatibilidades filosóficas. |
| **D12** | **Asterion × Coroa Primordial & idioma Astérico** | A `v0.1`/`v0.5` chamam o antigo império de *Coroa Primordial*; a `v0.6` propõe **Asterion** e o idioma **Astérico** (*"Astra te varen"*). Além disso, o catálogo atual traz nomes externos/góticos (*Drácula*, *Senhor das Múmias*, *Anjo da Guarda*, *Cavaleiro do Caos*). | Criados `docs/guia-linguistico-e-onomastico.md` e `evt-imperio-asterion` preservando os nomes existentes no jogo e deixando a harmonização para aprovação conjunta. |
| **D13** | **Calamidade como crise ontológica × acessibilidade narrativa** | Interpretar a Calamidade como *crise ontológica* das essências dá coesão a Forjados, Elementais, Eterianos e barreiras, mas exige cuidado para não tornar o texto dos jogos hermético ou excessivamente abstrato ao jogador comum. | Registrado como `nature: hypothesis` em `mag-crise-ontologica`. |
| **D14** | **Cosmognosia e pluralismo filosófico** | Conciliar razão metafísica + observação empírica (**Cosmognosia**) com cultos populares (**Culto Solar** / **Culto Lunar**) sem reduzir espécies inteiras a uma ideologia monolítica. | Formalizados `fil-cosmognosia` e `fil-escolas-de-finalidade` enfatizando dissidências internas por sociedade. |
| **D15** | **Disputa pelo tempo e nomenclatura das 135 cartas** | A auditoria real de `index.html` (`main@febf33d`) mostrou que só `19/135` (`14,1%`) cartas citam tempo/ciclo no texto (`17` Lobisomens, `2` Vampiros, `0` Humanos/Elfos/Anões) e apenas `3` (`e17`, `w12`, `ws4`) manipulam diretamente o relógio. | Registrado em `docs/relatorio-estrategico-card-game.md` mantendo intactos `100%` dos IDs e regras do Ricardo. |

