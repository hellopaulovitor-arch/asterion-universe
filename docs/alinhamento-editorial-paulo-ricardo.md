# Alinhamento Editorial — Paulo Vitor & Ricardo

Documento curto de trabalho para alinhar a governança do universo compartilhado entre **Paulo Vitor** e **Ricardo** antes de qualquer promoção do conteúdo atual de `provisorio` para `canonico`.

---

## 1. Objetivo deste acordo

Com os dois jogos evoluindo em paralelo (`cronicas-da-arena` e `rpg-cronicas-da-arena`) e mais de uma IA escrevendo texto, código e interface, precisamos de **uma fonte central do universo** (`cinco-coroas-universe`) para evitar que nomes, datas, facções ou regras do mundo entrem em contradição acidental.

---

## 2. Como propomos dividir e proteger o trabalho

| Frente | Responsabilidade e autonomia | O que este repositório faz |
|---|---|---|
| **Cânone e regras estruturais do mundo** | **Aprovação conjunta (Paulo + Ricardo)** | Só promove a `canonico` com concordância dos dois. |
| **Mecânicas, atributos, balanceamento e sistemas** | **Preservado nos jogos (trabalho do Ricardo)** | Apenas referencia IDs e aponta discrepâncias em texto, sem alterar números nem regras de jogo. |
| **Direção artística, UI/UX e identidade editorial** | **Guia visual unificado (liderado pelo Paulo)** | Define direção pós-imperial (*LoL/LoR* + *Overwatch* + *Universo de LoL*) como referência para ambos os jogos e futura enciclopédia. |
| **Segredos e spoilers de campanha (RPG)** | **Camada `visibility: private`** | Ficam fora dos artefatos públicos e sites para não vazar surpresas aos jogadores. |

---

## 3. Premissa histórica proposta para aprovação conjunta

- **Grande Calamidade** (processo contínuo, ainda ativo): a exploração da energia ancestral causou deterioração ambiental, biológica e mágica; para contê-la, o antigo império passou a depender de estruturas de contenção e barreiras mágicas. A natureza real da Calamidade segue desconhecida pela população.
- **Queda da Coroa (Ano 0):** a morte do último soberano sem sucessor reconhecido desencadeou o colapso político desse império já fragilizado, abrindo a disputa entre cinco grandes potências (**Cinco Coroas**).
- **Presente do Card Game:** **Ano 137 após a Queda**.
- **Expansibilidade:** as Cinco Coroas são **cinco grandes potências políticas**, não a totalidade das espécies, povos ou culturas do mundo.

---

## 4. Sete pontos que dependem de decisão conjunta (Paulo + Ricardo)

Todos os verbetes piloto foram registrados como **`status: provisorio`**. Para transformá-los no primeiro bloco canônico, precisamos decidir juntos estes 7 pontos levantados na auditoria:

| # | Tema em aberto | Posição nos arquivos atuais | Pergunta para decidirmos juntos |
|---|---|---|---|
| **D1** | **Nome oficial do universo** | UI/Bíblia usam *Guerra das Cinco Coroas*; repositórios e `historia.md` usam *Crônicas da Arena*. | *Guerra das Cinco Coroas* é o nome oficial do universo e *Crônicas da Arena* o subtítulo/marca legada de código, ou são títulos separados por jogo? |
| **D2** | **Época do RPG** | Bíblia coloca a Queda da Coroa no Ano 0 (presente no Ano 137); `rpg/historia.md` fala de "a Coroa" e "Guarda Real" ativas mantendo uma barreira. | O RPG se passa antes da Queda (fim da Era Imperial), ou em um reino específico do Ano 137 (ex.: Velária/Legião) que ainda usa o título "Coroa"? |
| **D3** | **Grupos rebeldes** | RPG cita **Os Esquecidos**; Bíblia cita **Irmandade dos Sem-Coroa**, **Filhos do Crepúsculo**, **Lobos sem Lua**, etc. | *Os Esquecidos* são uma célula anterior, uma alcunha popular ou uma organização distinta dos movimentos do Ano 137? |
| **D4** | **Heróis Lobisomens** | Bíblia + Fase 4 do tutorial destacam **Maera, Guardiã do Vau** e **Iven**; `HERO_LIST` tem **Fenris, o Alfa** e **Luna, a Vigia**. | Como os três personagens da Vigília do Vau (*Fenris*, *Luna*, *Maera*) se situam na hierarquia e linha do tempo? |
| **D5** | **Nome "Drácula"** | `HERO_LIST` traz **Drácula** como herói heroico dos Vampiros, enquanto os demais nomes são originais do cenário. | Mantemos *Drácula* como título/lenda canônica da Casa Véspera ou adotamos um nome próprio original no universo? |
| **D6** | **Sincronia entre lore e mecânica** | `narrative-cinco-coroas.js` (45d9a27c) descreve efeitos antigos de Luna/Thorgar que Ricardo já rebalanceou em `main` (`febf33d`: DEF consumível). | Acordamos que os textos públicos do universo **não duplicam números de balanceamento** (lendo os dados vivos dos jogos quando aplicável)? |
| **D7** | **Sistema de magia e estética do RPG** | Card game usa **Elixir** + ciclo solar/lunar 24h; RPG usa **MP** + 4 classes e cita "fantasia medieval" estilo DragonFable. | Como conectamos Elixir (recurso refinado de Verdemora) à afinidade mágica/MP do RPG, e confirmamos **fantasia épica pós-imperial** também para o visual do RPG? |
