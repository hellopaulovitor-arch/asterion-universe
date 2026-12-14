# Card Design Bible v1.0 — Iconografia Arcana Imperial

**Estatuto editorial:** Documento normativo oficial (`provisorio` para ratificação conjunta entre **Paulo Vitor** e **Ricardo**).  
**Direção artística mãe:** [Direção Artística Oficial — Renascimento Arcano Pós-Apocalíptico](./direcao-artistica.md), [Moodboard Oficial](./assets/moodboard-renascimento-arcano.jpg) e [Prancha Oficial do Template de Cartas](./assets/template-cartas-fall-of-asterian.jpg).  
**Fronteira técnica inviolável:** nenhuma definição desta Bíblia altera custos em Elixir, ataque, vida, **DEF consumível**, regras do relógio 24h, IDs internos (`h1..ds9`, `vampire`, `werewolf`), `src/engine/` ou balanceamento (`de1ece0`).

![Prancha Oficial — Template de Cartas e Regras de Composição](./assets/template-cartas-fall-of-asterian.jpg)

---

## 1. Estética Geral, Composição e Regras do Template

- **Estética do universo:** **Renascimento Arcano Pós-Apocalíptico** (*Post-Apocalyptic Arcane Renaissance*) — civilizações reconstruindo ordem, astronomia, alquimia e engenharia sobre os vestígios de uma modernidade arcana imperial (**Asterian**).
- **Linguagem visual das cartas:** **Iconografia Arcana Imperial**, inspirada em lâminas astronômicas e tarô clássico-imperial (arco orbital superior, filete metálico fino com estrelas de quatro pontas `✦`, pequenos círculos de custo e marcadores geométricos limpos, sem caixas pesadas).

### 1.1. Regra Dual de Composição de Personagens
Toda ilustração de capanga ou figura notável segue estritamente uma destas duas composições clássicas:
- **Frontal e simétrica:** figuras centralizadas, poses cerimoniais, halos, círculos e geometria astronômica.
- **Perfil absoluto:** inspirado em moedas antigas, retratos renascentistas e iconografia sacra, transmitindo solenidade.

### 1.2. Regras Normativas do Template
| Elemento | Diretriz obrigatória |
|---|---|
| **Ilustração** | Integral, ocupando aproximadamente **85%** da área da carta (emoldurada por arco orbital no topo). |
| **Moldura** | Filete metálico fino (`1px–1.4px`), sem relevo exagerado ou bordas pesadas. |
| **Custo** | Pequeno círculo centralizado no topo, apoiado sobre o ápice do filete. |
| **Nome** | Tipografia serifada clássica (`Cinzel`) em **versalete**, sem caixa opaca atrás das letras. |
| **Atributos** | **Três símbolos minimalistas** (espada `ATK`, escudo `DEF`, coração `VIDA`) com números limpos (ou selo arcano nos feitiços). |
| **Raridade** | Pequeno **marcador geométrico** discreto (estrela/losango colorido pela raridade), evitando etiquetas textuais pesadas na face da carta. |
| **Facção** | Identificada pela paleta e simbologia de cada povo (sem badges redundantes). |
| **Habilidades** | Área discreta e legível **somente quando necessárias** (capangas sem habilidade exibem apenas a ilustração, nome, origem e atributos). |

### Paleta e Tipografia Base
| Papel visual | Referência cromática | Tipografia |
|---|---|---|
| **Fundo editorial e lápis-lazúli** | `#0E1726` · `#132238` | — |
| **Ouro de astrolábio / filetes** | `#C6A361` · `#DFC082` | `Cinzel` (títulos em caixa alta com tracking arejado) |
| **Marfim imperial / cartela limpa** | `#EFE7D4` · `#E6DDC8` | `Alegreya` (textos narrativos e regras) / `Alegreya Sans` (telemetria e atributos) |
| **Solária (Humanos)** | `#C9A45C` (ouro solar e aço claro) | — |
| **Verdemora (Elfos)** | `#4FA36B` / `#3D7A6E` (esmeralda mineral) | — |
| **Ferrolume (Anões)** | `#C8874A` (bronze rúnico e basalto) | — |
| **Eterianos (`vampire`)** | `#9F84E8` / `#574B7A` (violeta astral e prata) | — |
| **Orcs (`werewolf`)** | `#C96A42` / `#D9A44E` (ocre de fronteira e brasa mineral) | — |

---

## 2. Arquitetura Escalável de Renderização em 5 Camadas

**Regra de produção:** **NUNCA** gerar ou exportar cartas completas com texto, números, custos ou molduras assadas dentro da imagem estática. Toda carta é renderizada em tempo real a partir de **5 camadas desacopladas** (`src/components/ArcaneCard.tsx`):

1. **Camada 1 — Ilustração Pura (`illustration`):** imagem limpa (proporção `2:3` ou `3:4`), pintada digitalmente ou em concept art do Renascimento Arcano, com halo/disco celeste opcional e vinheta atmosférica — **zero texto, zero ícone de interface, zero moldura**.
2. **Camada 2 — Moldura Imperial (`frame`):** filete vetorial SVG em dupla linha dourada chanfrada, estrelas cardinais (`✦`), sutil acento cromático do povo e variação ornamental discreta por raridade (`Comum`, `Rara`, `Épica`, `Lendária`).
3. **Camada 3 — Medalhão de Custo (`cost`):** medalhão circular dourado centralizado na borda superior exibindo o custo em Elixir, mantendo leitura imediata em miniatura e no modal.
4. **Camada 4 — Metadados & Cartela (`metadata`):** faixa inferior em gradiente marfim/lápis-lazúli translúcido com nome completo em `Cinzel` (sem truncamento), subtítulo taxonômico (instituição ou espécie/povo + tipo funcional) e selo de raridade.
5. **Camada 5 — Atributos & Efeitos (`attributes` / `effects`):** emblemas modulares de combate (`ATK`, `DEF`, `VIDA` para capangas; selo de afinidade/efeito imediato para feitiços) e bloco de regra/flavor expandido nos modos `inspect` e `showcase`.

---

## 3. Classificação Multidimensional das Cartas

Toda carta cadastrada no inventário (`docs/cards/inventory-135.json`) recebe 6 eixos taxonômicos que separam espécie biológica, filiação política, ofício institucional e vínculo cósmico:

| Eixo | Valores canônicos previstos | Observação |
|---|---|---|
| **Tipo funcional** | `Capanga`, `Feitiço`, `Estrutura` *(referência de herói)*, `Herói` | Espelha o motor atual sem alterá-lo |
| **Espécie / Origem** | `Humano`, `Elfo`, `Anão`, `Eteriano (origem humana)`, `Orc (origem élfica)`, `Construto / Mineral` | Distingue origem biológica de papel político |
| **Facção política** | `Reino de Solária`, `Domínios de Verdemora`, `Cidadelas de Ferrolume`, `Sociedade Eteriana`, `Clãs Livres Orcs` | O povo jogável ao qual a carta serve na mesa |
| **Instituição / Movimento** | Ex.: `Legião da Coroa`, `Conselho Solar`, `Círculo Alquímico`, `Sentinelas de Verdemora`, `Guilda das Nove Forjas`, `Culto Lunar`, `Culto Solar`, `Culto aos Astros`, `Clãs da Noite Profunda` | Situa a carta no cotidiano social do Ano 137 |
| **Afinidade cósmica** | `Solar / Diurna`, `Alquímica / Botânica`, `Rúnica / Geométrica`, `Etérica / Lunar`, `Noite Profunda / Territorial` | Liga a carta à Ressonância Cósmica e ao Relógio 24h |
| **Era histórica** | `Era Imperial (Asterian)`, `A Queda (Ano 0)`, `Pós-Queda (Ano 137)`, `Trans-era` | Situa vestígios antigos × prática contemporânea |

---

## 4. Nomenclatura, Tom Moral e Questões em Aberto

1. **Moralidade individual:** nenhuma espécie é intrinsecamente maligna ou virtuosa. Eterianos não se resumem à organização expansionista; Orcs possuem diversidade de clãs, valores e alianças; forças de Solária também carregam tensões cívicas (ex.: *Os Esquecidos*, *Sem-Coroa*).
2. **Coerência terminológica:** evitar anacronismos medievais ou estereótipos de outro gênero que colidam com o cânone (ex.: nomenclaturas puramente angelicais não-canônicas, ritos lunares atribuídos sem critério a uma facção diurna de Verdemora, traços vampíricos/góticos residuais). Tudo deve respeitar a matriz **Éter primordial / Elixir / Ressonância Cósmica / Runas / Culto aos Astros, Solar e Lunar**.
3. **Preservação de questões em aberto (regra rígida):** não inventar respostas definitivas em flavor texts ou direções de arte para os três temas ainda abertos no cânone:
   - Mecanismos exatos da **exploração do éter** em Asterian;
   - Como ocorre a **reprodução dos Eterianos**;
   - O funcionamento técnico-oculto completo das **barreiras de contenção** *(mantendo spoilers do RPG sob `visibility: private`)*.

---

## 5. Padrão de Geração de Ilustrações Puras (2:3 / 3:4)

Toda solicitação ou geração de arte individual de carta deve seguir este gabarito:

1. **Enquadramento com zonas seguras:** reservar os **14% superiores centrais** sem detalhes críticos do rosto (onde pousa o medalhão circular de custo) e os **24% inferiores** com base tonal calma (para a cartela de título e atributos).
2. **Ponto focal e luz:** sujeito único ou cena clara em **pintura digital do Renascimento Arcano**, fundo com arquitetura de Asterian reaproveitada, instrumentos astronômicos, recipientes de vidro soprado, runas gravadas em pedra/bronze ou vegetação etérica.
3. **Proibições explícitas no prompt:**
   - Sem texto, números, cartas, bordas, molduras ou símbolos de interface na imagem;
   - Sem estética de vampiro gótico (sangue gratuito, presas, castelo draculiano, morcegos);
   - Sem lobisomem feral nem orc vulcânico demonizado;
   - Sem chaminés industriais vitorianas ou neon cyberpunk;
   - Sem elementos angelicais teológicos alheios ao Culto aos Astros / Culto Solar (salvo releitura simbólica aprovada pelos criadores).
