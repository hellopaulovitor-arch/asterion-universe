# Plano de Migração Narrativa — Card Game (`ricsclf/cronicas-da-arena`)

> **Escopo estritamente documental (`DEC-001` + `DEC-007` + `DEC-016`):** este documento audita **100%** das cartas, heróis, artes, trilhas e textos de tutorial afetados pela remoção canônica de **Vampiros e Lobisomens (`DEC-001`)** em `ricsclf/cronicas-da-arena` (`main@febf33d`) e propõe a matriz de transição para **Eterianos** e **Orcs**.
>
> **Nenhuma alteração de código, IDs, custos, stats, DEF consumível ou balanceamento é executada neste repositório nem nos jogos nesta etapa.**

---

## 1. Estratégia de Reaproveitamento Técnico e Preservação de IDs

1. **Zero perda de balanceamento (`DEC-007`):** custos em Elixir, ATK, HP, DEF consumível, fórmulas de dano e gatilhos no motor (`sacrifice`, `draculaDrain`, `advanceMoon`, `lunaAmbush`, passivas diurnas/noturnas e de meia-noite) são integralmente preserváveis trocando apenas **nomes, rótulos de texto, ilustrações, áudio temático e referências narrativas**.
2. **Estabilidade de IDs (`v1..v18`, `vs1..vs9`, `w1..w18`, `ws1..ws9`):**
   - Recomendação técnica: na futura implementação em `ricsclf/cronicas-da-arena`, **manter os identificadores internos (`v1..ws9`, `noctis`, `dracula`, `fenris`, `luna`)** ou criar um dicionário de *alias* retrocompatível para não corromper decks salvos, progressão em `localStorage`/conta, desbloqueios de heróis ou testes automatizados existentes.
   - Da mesma forma, manter a compatibilidade de UI com os tokens `race: "vampire"` / `race: "werewolf"` internamente ou mapear via `RACE_ALIAS` no momento da migração.

---

## 2. Mapeamento das Duas Facções e dos Heróis Jogáveis

### 2.1 Vampiros → **Os Eterianos (`civ-eterianos`)**

| Elemento vivo (`febf33d`) | Mecânica viva (preservar) | Reenquadramento narrativo sugerido (Eterianos) |
|---|---|---|
| **Facção:** Vampiros (`Casa Véspera`, `Guarda Carmesim`, `Filhos do Crepúsculo`) | Identidade de auto-sacrifício de unidades, drenagem de vitalidade e sensibilidade solar. | **Eterianos** (`civ-eterianos` + `rel-culto-lunar`): humanos transformados pela energia ancestral que canalizam vitalidade residual e são desestabilizados pela exposição solar direta. |
| **Passiva racial** | Aliado morto cura o herói pelo custo dele; de dia (`06h–17h59`) o herói perde `5` de vida no início do turno; à noite o sol não queima. | **Ressonância Lunar / Instabilidade Solar:** a queda de aliados devolve energia ancestral condensada ao comandante eteriano; sob luz solar plena (`06h–17h59`), sua fisiologia lunar sofre desgaste de `5` de vida por turno. |
| **Herói base (`noctis`):** *Conde Noctis* | **Sacrifício Sanguinário (`0` elx):** sacrifica um aliado e causa o custo dele em dano direto ao herói inimigo. | Manter ID interno `noctis`; novo título sugerido (ex.: *Arconte Noctis* ou novo nome astérico para aprovação) com poder *Sacrifício Ancestral* / *Ruptura de Essência*. |
| **2º Herói (`dracula`):** *Drácula* | **Dominação (`6` elx):** elimina um capanga inimigo e recupera vida igual ao custo dele. | Resolve definitivamente `D5` substituindo o nome externo *Drácula* por uma liderança eteriana da organização pró-Calamidade (ex. provisório *Vesperion, Portador da Brecha*), mantendo `id: "dracula"` como chave legada se necessário. |

### 2.2 Lobisomens → **Os Orcs (`civ-orcs`)**

| Elemento vivo (`febf33d`) | Mecânica viva (preservar) | Reenquadramento narrativo sugerido (Orcs) |
|---|---|---|
| **Facção:** Lobisomens (`Confederação das Alcateias`, `Vigília do Vau`, `Lobos sem Lua`) | Identidade de sinergia coletiva, investida, manipulação do relógio e pico de poder à meia-noite (`00h–05h59`). | **Orcs** (`civ-orcs`): clãs e comunidades fronteiriças dotados de **vigor físico noturno** intensificado pela Ressonância Cósmica durante as horas profundas da noite (`v0.5` Seções 11 e 19). |
| **Passiva racial** | À meia-noite (`00h–05h59`), aliados em campo ganham `+3/+3/+3` temporário nas rodadas das `00h` e das `03h`, até `06h`. | **Vigor da Noite Profunda:** às `00h` e `03h`, os guerreiros orcs em campo despertam seu pico de ressonância noturna (`+3/+3/+3` temporário até a aurora das `06h`). |
| **Herói base (`fenris`):** *Fenris, o Alfa* | **Apressar a Lua (`1` elx):** avança o relógio em `+3h` imediatamente. | Líder de clã orc (ex. provisório *Korgath, Arauto da Noite* ou mantendo alcunha não-lupina), preservando `power: "advanceMoon"`. |
| **2º Herói (`luna`):** *Luna, a Vigia* | **Emboscada Lunar (`2` elx):** dá Investida a um aliado; às `00h`/`03h`, também dá `+3` ATK até `06h`. | Comandante batedora orc (ex. provisório *Zara, a Sentinela do Eclipse*), mantendo `power: "lunaAmbush"`. |
| **Heroína Tutorial Fase 4:** *Maera, Guardiã do Vau* (`Vau da Lua`) | Tutorial Fase 4 (`21h` → `00h`, passo a passo ensinando a meia-noite contra Comandante Aldric). | `Maera` e `Vau da Lua` estão **descontinuados (`DEC-001`)**. Opções de migração: (a) usar o novo herói base Orc na Fase 4; ou (b) criar uma comandante de fronteira Orc em um marco geográfico Orc/pós-imperial preservando exatamente o mesmo roteiro mecânico de 8 passos. |

---

## 3. Matriz Completa das 27 Cartas de Vampiros (`v1..v18`, `vs1..vs9`) → Eterianos

> **Observação de auditoria:** `27/27` cartas possuem apelo gótico/sanguíneo/necromântico forte e exigem nova camada nominal/visual eteriana; **todas** as `27` fórmulas de combate abaixo permanecem preserváveis sem tocar em balanceamento.

| ID (Preservar) | Nome Atual (`index.html@febf33d`) | Tipo · Custo (`ATK/HP/DEF`) | Mecânica Viva (Intocada) | Impacto Narrativo | Direção Temática Provisória (**Eterianos**) |
|---|---|---|---|---|---|
| `v1` | Servo da Cripta | Capanga · `1` (`3/1/0`) | Sem texto (*vanilla*) | Alto | *Neófito do Véu* / *Iniciado Eteriano* |
| `v2` | Necromante Menor | Capanga · `3` (`3/2/1`) | `summonUndead`: invoca `3/1/1` (`v1`) | Alto | *Tecelão de Ecos* (invoca um *Eco Astral* `3/1/1`) |
| `v3` | Arauto Carmesim | Capanga · `2` (`3/3/0`) | `healHero3`: cura herói em `3` | Médio | *Canalizador Lunar* (restaura estabilidade ancestral do comandante) |
| `v4` | Devorador de Almas | Capanga · `3` (`5/4/2`) | `inheritSacrifice`: sacrifica aliado mais fraco e reparte ATK/DEF | Alto | *Absorvedor de Essência* (recolhe energia residual do aliado caído) |
| `v5` | Confessor Carmesim | Capanga · `5` (`5/4/3`) | `confessorExecute`: elimina inimigo custo `<= 3` e cura pelo custo | Médio | *Juiz do Eclipse* / *Exutor do Culto Lunar* |
| `v6` | Assassino Carmesim | Capanga · `4` (`8/1/0`) | `hasteSelf`: Grito de Guerra: Investida | Médio | *Lâmina do Crepúsculo* / *Infiltrador da Brecha* |
| `v7` | Senhor das Múmias | Capanga · `5` (`6/4/3`) | `mummify`: sacrifica outros aliados e reanima com stats atuais | Alto (legado `1.3`) | *Moldador de Cinzas* / *Arquitecto da Transição* (reconfigura aliados como formas astrais) |
| `v8` | Patriarca da Noite | Capanga · `8` (`11/10/7`) | `eliminateCheap`: elimina capangas inimigos custo `<= 5` | Médio | *Hierarca do Vértice* / *Primaz Lunar* |
| `v9` | Dominadora da Noite | Capanga · `8` (`7/7/6`) | `charm`: converte capanga inimigo em aliado (ou mata + cura se cheio) | Médio | *Soberana da Ressonância* (induz conversão ideológica/energética) |
| `v10` | Cavaleiro da Cripta | Capanga · `5` (`10/9/6`) | Sem texto (*vanilla*) | Alto | *Guardião Eteriano* / *Paladino da Mutação* |
| `v11` | Glutão da Cripta | Capanga · `4` (`5/4/3`) | `devourAllAllies`: sacrifica outros aliados e herda soma de ATK e DEF | Alto | *Convergente da Fenda* (absorve carga energética dos aliados em campo) |
| `v12` | Senhor do Espelho | Capanga · `6` (`7/6/6`) | `painMirror`: dano ao herói próprio reflete direto no inimigo | Médio (alta sinergia) | *Portador do Vínculo Espelhado* / *Oráculo do Reflexo* |
| `v13` | Morcego Sangrento | Capanga · `2` (`3/1/2`) | `bloodBat`: `2` dano direto no herói inimigo + cura `2` no próprio | Alto | *Sonda da Fenda* / *Sifão Alado da Calamidade* |
| `v14` | Carniçal Faminto | Capanga · `4` (`5/8/4`) | `feedsOnDeath`: `+1 ATK` sempre que um aliado morre | Alto | *Mutante de Resíduo* / *Assimilador Eteriano* |
| `v15` | Ceifador da Noite | Capanga · `4` (`4/2/5`) | `nightReaper`: destrói inimigo ATK `<= 3`; de noite, compra `1` | Médio | *Segador do Ocaso* / *Silenciador Lunar* |
| `v16` | Barão da Peste | Capanga · `4` (`4/4/3`) | `plagueBaron`: Grito de Guerra: compra `2` cartas | Alto (legado `1.3`) | *Arauto da Propagação* (organização que dissemina a Calamidade) |
| `v17` | Vampira Anciã | Capanga · `5` (`6/5/4`) | `elderVampiress`: rouba vida do herói inimigo *(nota técnica: texto diz 5, detail/código aplicar conforme vivo)* | Alto | *Anciã da Transcendência* / *Drenadora Lunar* |
| `v18` | Cavaleiro do Caos | Capanga · `6` (`10/7/6`) | `deathSummon: v1`: ao morrer, invoca ficha `v1` | Alto (legado `1.3`) | *Templário da Brecha* (ao cair, deixa remanescente `v1` Eteriano) |
| `vs1` | Pacto Rápido | Feitiço · `0` | `swapGain`: `+1` elixir + compra `1` carta | Médio | *Pulso Ancestral* / *Súbito Alinhamento* |
| `vs2` | Nova de Sangue | Feitiço · `2` | `bloodNova`: `5` dano no próprio herói + `10` em todos inimigos | Alto | *Ruptura de Contenção* / *Onda da Calamidade* |
| `vs3` | Escudo Carmesim | Feitiço · `1` | `crimsonWard`: inimigos perdem `4` DEF-escudo | Médio | *Dissipação Astral* / *Corrosão Lunar* |
| `vs4` | Sacrifício Final | Feitiço · `5` | `finalSacrifice`: sacrifica todos aliados; custo total vira dano direto | Alto | *Oferenda da Convergência* |
| `vs5` | Sede de Guerra | Feitiço · `2` | `buffAllAtk1`: aliados ganham `+3 ATK` | Médio | *Fervor da Ascensão* / *Sobrecarga Eteriana* |
| `vs6` | Colheita de Sangue | Feitiço · `3` | `drainNova`: `8` dano em todos inimigos + cura herói pelo dano total | Alto | *Dreno de Ressonância* / *Sifão da Noite* |
| `vs7` | Mordida Vampírica | Feitiço · `2` | `vampBite`: `5` dano em capanga inimigo + cura herói em `4` | Alto | *Toque da Fissura* / *Transfusão Ancestral* |
| `vs8` | Pacto de Sangue | Feitiço · `2` | `bloodPact`: sacrifica 1 aliado; compra `5` cartas | Alto | *Tributo do Culto Lunar* |
| `vs9` | Eclipse Total | Feitiço · `2` | `totalEclipse`: próximo turno pula para `18h` (noite); compra `2` | **Mínimo (já temático!)** | *Eclipse Total* (pode manter o nome quase intacto!) |

---

## 4. Matriz Completa das 27 Cartas de Lobisomens (`w1..w18`, `ws1..ws9`) → Orcs

> **Observação de auditoria:** `w1..ws9` concentram `17` das `19` menções ao relógio de todo o jogo! Na migração para **Orcs (`civ-orcs`)**, toda a mecânica noturna da `00h–05h59` encaixa naturalmente no vigor noturno previsto na Bíblia `v0.5` e `v0.7`.

| ID (Preservar) | Nome Atual (`index.html@febf33d`) | Tipo · Custo (`ATK/HP/DEF`) | Mecânica Viva (Intocada) | Impacto Narrativo | Direção Temática Provisória (**Orcs**) |
|---|---|---|---|---|---|
| `w1` | Filhote da Alcateia | Capanga · `1` (`3/1/2`) | Sem texto (*vanilla*) | Alto | *Batedor Jovem do Clã* / *Recruta da Tropa* |
| `w2` | Vigia da Clareira | Capanga · `2` (`5/3/2`) | Sem texto (*vanilla*) | Médio | *Vigia da Estacada* / *Sentinela de Acampamento* |
| `w3` | Filhote da Meia-Noite | Capanga · `2` (`4/3/2`) | `midnightPlus`: Meia-Noite ganha bônus permanente | Alto | *Guerreiro da Meia-Noite* / *Aprendiz do Ocaso* |
| `w4` | Predador do Luar | Capanga · `3` (`7/5/3`) | `midnightHaste`: Meia-Noite ganha Investida | Baixo/Médio | *Assaltante do Luar* / *Caçador Orc do Luar* |
| `w5` | Guardião do Retorno | Capanga · `3` (`6/4/3`) | `guardianAlpha`: sacrifica outro aliado e herda ATK/DEF (dobra à 00h) | Médio | *Campeão do Rito* / *Portador do Totem* |
| `w6` | Bruto da Alcateia | Capanga · `5` (`7/6/3`) | `bruteRoar`: `4` dano em capangas inimigos (`6` à 00h) | Médio | *Bruto do Clã* / *Quebra-Escudos Orc* |
| `w7` | Matriarca do Uivo | Capanga · `5` (`8/9/6`) | `midnightDoubleAttack`: Meia-Noite dá Ataque Duplo | Alto | *Matriarca do Clã* / *Tamborilheira de Guerra* |
| `w8` | Alfa da Meia-Noite | Capanga · `6` (`10/9/7`) | `midnightDoubleStats`: Meia-Noite dobra ATK/DEF/Vida | Alto | *Chefe de Guerra da Meia-Noite* |
| `w9` | Lobo em Pele de Cordeiro | Capanga · `3` (`3/1/3`) | `infiltrate`: infiltra-se 2 turnos no lado inimigo e explode campo | Alto | *Sabotador Camuflado* / *Desertor Falso do Clã* |
| `w10` | Anciã do Luar | Capanga · `8` (`9/10/7`) | `elderEliminate`: elimina 1 capanga inimigo à escolha | **Mínimo (já compatível!)** | *Anciã do Luar* / *Xamã Anciã do Clã* |
| `w11` | Convocadora da Alcateia | Capanga · `6` (`7/7/7`) | `generator`: início do turno invoca `w2` (ou `w6` à 00h) | Alto | *Convocadora de Clã* / *Comandante de Tropa* |
| `w12` | Arauto do Luar | Capanga · `3` (`4/4/1`) | `advanceClock6`: avança o relógio em `+6h` | **Mínimo (já compatível!)** | *Arauto do Luar* (mantém conexão direta com astros!) |
| `w13` | Filhote Faminto | Capanga · `1` (`3/1/0`) | `hungryCub`: se outro aliado em campo, `+1 ATK / +1 HP` | Alto | *Escaramuçador Orc* / *Jovem Voraz* |
| `w14` | Rastreador da Alcateia | Capanga · `2` (`5/2/2`) | `packTracker`: remove `2 DEF` do inimigo com maior DEF | Médio | *Rastreador das Trilhas* |
| `w15` | Uivador da Caça | Capanga · `3` (`5/4/2`) | `huntHowler`: dá `+2 ATK` aos aliados no turno | Médio | *Berrante de Caçada* / *Chamador de Guerra* |
| `w16` | Caçadora da Lua Cheia | Capanga · `4` (`7/4/3`) | `fullMoonHuntress`: `5` dano em capanga (`7` à 00h) | **Mínimo (já compatível!)** | *Caçadora da Lua Cheia* / *Arqueira Orc da Lua* |
| `w17` | Lobo Alfa Jovem | Capanga · `5` (`8/8/7`) | `youngAlpha`: outros aliados ganham `+2 DEF` (`+4` à 00h) | Alto | *Jovem Chefe de Guerra* / *Protetor de Escudos Orc* |
| `w18` | Lobo Ancestral | Capanga · `7` (`10/7/5`) | `ancestralWolf`: compra `3` cartas (`4` à 00h) | Alto | *Veterano Ancestral* / *Patriarca das Terras Livres* |
| `ws1` | Instinto Selvagem | Feitiço · `0` | `swapGain`: `+1` elixir + compra `1` | Baixo/Médio | *Impulso do Clã* (ou manter *Instinto Selvagem*) |
| `ws2` | Fúria do Luar | Feitiço · `3` | `moonFury`: `7` dano em todos inimigos (`10` à 00h) | **Mínimo (já compatível!)** | *Fúria do Luar* |
| `ws3` | Uivo de Caçada | Feitiço · `3` | `moonDraw`: compra `4` cartas (`5` à 00h) | Médio | *Grito de Caçada* / *Sinal das Tambores* |
| `ws4` | Corrida da Lua | Feitiço · `1` | `advance6`: avança relógio em `+6h` | **Mínimo (já compatível!)** | *Corrida da Lua* / *Marcha Sob a Lua* |
| `ws5` | Uivo de Guerra | Feitiço · `1` | `buffAllAtk1`: aliados ganham `+2 ATK` | Médio | *Canto de Guerra Orc* |
| `ws6` | Escudo do Luar | Feitiço · `2` | `moonWard`: inimigos não atacam na rodada; compra `1` | **Mínimo (já compatível!)** | *Escudo do Luar* / *Névoa da Fronteira* |
| `ws7` | Faro de Sangue | Feitiço · `2` | `bloodScent`: compra `2` cartas (`3` à 00h) | Médio | *Rastro da Noite* / *Olhar da Emboscada* |
| `ws8` | Mordida Selvagem | Feitiço · `2` | `wildBite`: `8` dano em capanga (`10` à 00h) | Alto | *Golpe Brutal* / *Investida de Machado* |
| `ws9` | Lua de Sangue | Feitiço · `2` | `bloodMoon`: `8` dano em capanga (`11` à 00h) | Baixo/Médio | *Lua Rubra* / *Eclipse de Guerra* |

---

## 5. Demais Ativos do Card Game Impactados pela Descontinuação (`DEC-001`)

| Área no `index.html` / Assets | O que precisa ser migrado no futuro | Dependência para executar no Card Game |
|---|---|---|
| **Ilustrações (`ART` & `FIGURES`)** | `ART["hero-vampire"]`, `ART["hero-werewolf"]`, retratos de `noctis`, `dracula`, `fenris`, `luna`, retrato/ficha de `Maera` (Phase 4) e figuras `v1..v18` + `w1..w18`. | Produção de novas artes Eterianas e Orcs na estética pós-apocalíptica arcana (`DEC-010`). |
| **Áudio temático** | Comentário e tema *"VAMPIROS — Réquiem Carmesim"* (`Ré Menor Harmônica 3/4 gótico`) e cue dramático de Lobisomens/Vampiros. | Re-rotular ou compor/adaptar leitmotif sonoro Eteriano/Orc no momento da migração. |
| **Interface, Logs e Regras (`#rulesVampire`, `#rulesWerewolf`)** | Filtro de raças no modal de regras, rótulos *"Noite dos vampiros / Meia-noite dos lobisomens"*, pílula solar (`☀ Sol forte · Vampiro perde 5 de vida`), mensagens de `logMsg` e glossário (`Sacrifício`, `Meia-Noite`). | Troca sincronizada de strings + definição dos nomes definitivos das facções em UI. |
| **Tutorial — Fases 3 e 4** | **Fase 3** (atualmente ensina o **Relógio** usando Vampiros contra Comandante Aldric); **Fase 4** (atualmente ensina **Meia-Noite** com `Maera` no `Vau da Lua`, `corrida da lua` e `Filhote da Alcateia`). | Aprovar o substituto narrativo de **Maera** e **Vau da Lua** mantendo intacta a mecânica pedagógica dos `8` passos. |
| **Arquivos de tema e CSS paralelo (`patio-marco.css`)** | Seletores e referências visuais a `.maera` / Vau da Lua em eventuais branches de UI do Card Game. | Executar somente quando o time de UI/Card Game abrir ciclo próprio no repo do jogo. |
