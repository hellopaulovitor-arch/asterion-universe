# Guia Editorial e de Identidade Visual (`provisorio`)

Este guia consolida a direção artística aprovada para o universo **Guerra das Cinco Coroas**, unificando estética de mundo, apresentação editorial da futura enciclopédia e critérios de interface para os dois jogos.

---

## 1. Direção Artística Central: Fantasia Épica Pós-Imperial

A estética oficial do mundo não é fantasia medieval genérica nem ficção científica asséptica — é **fantasia épica pós-imperial**: um mundo monumental onde vestígios arquitetônicos e rúnicos de uma antiga era unificada convivem com crises ecológicas, políticas e arcanas ainda em curso.

### Referências complementares (e o papel exato de cada uma)

| Referência | O que adotamos dela | O que **não** copiar literalmente |
|---|---|---|
| **League of Legends / Legends of Runeterra** | Pintura digital expressiva, silhuetas marcantes, construção visual coerente por região/povo e peso atmosférico (luz, ruína, vestimenta, brasão). | Não imitar estética cartunesca exagerada fora do tom sombrio-luminoso das Cinco Coroas. |
| **Overwatch** | Hierarquia visual cirúrgica de UI, minimalismo funcional, alto contraste de telemetria (vida, recursos, cooldowns, fases), formas limpas sem excesso de filigrana ou "template web". | Não transformar as ilustrações do mundo nem o cenário em sci-fi espacial. |
| **Universo de League of Legends** | Organização editorial de artigos por civilização, história, mapas interativos, galerias de arte e distinção clara entre relato e mito. | Não adotar texto promocional vazio: cada artigo liga entidades concretas. |

---

## 2. Identidade das Cinco Potências (Famílias Visuais Provisórias)

Base migrada de `sources/biblia-do-universo-v0.1.md`, preservando o contraste simbólico de cada povo:

1. **Velária · Humanos (`Legião da Coroa` / `Conselho Solar`):** aço uniforme, bronze escovado, estandartes imperiais restaurados. *Contradição visual:* armaduras impecáveis de parada em fronteiras que nunca conheceram paz.
2. **Casa Véspera · Vampiros (`Guarda Carmesim` / `Casa Véspera`):** prata fria envelhecida, tecidos carmesins pesados, arquitetura noturna protegida do sol. *Contradição:* luxo funerário preservado pelas mesmas linhagens que disputam a sucessão.
3. **Confederação das Alcateias · Lobisomens (`Vigília do Vau` / `Conselho das Alcateias`):** couro oleado de travessia, lã escura de vigília, bronze discreto e fivelas de meia-lua. *Contradição:* defesa de fronteiras comunitárias sob regras rígidas de sino e salvo-conduto.
4. **Verdemora · Elfos (`Sentinelas de Verdemora` / `Círculo Alquímico`):** vidro soprado, fibras vegetais tratadas, lacres botânicos, âmbar/esmeralda translúcido do elixir. *Contradição:* tutela sagrada das florestas operando rotas de monopólio alquímico.
5. **Ferrolume · Anões (`Guarda de Ferrolume` / `Guilda das Nove Forjas`):** bronze maciço, pedra talhada, estruturas rúnicas moduláveis. *Contradição:* oficinas que financiam a reconstrução civil a partir da indústria contínua de cerco.
6. **Movimentos Dissidentes (`Sem-Coroa`, `Lobos sem Lua`, `Os Esquecidos`, etc.):** equipamento reaproveitado, selos raspados, marcas de passagem clandestina.

---

## 3. Regras de Tom Editorial e Público × Privado

- **Clareza acima de adjetivo:** prefira fatos observáveis, interesses concretos e conflitos de poder em vez de adjetivos genéricos ("misterioso", "lendário", "épico").
- **Separar fato, perspectiva e hipótese:** ao registrar lendas ou propaganda de uma corte, atribua o relato ao grupo correspondente no campo `perspectives`.
- **Respeito estrito à barreira `visibility: private`:**
  - Nenhum artigo público (`visibility: public`) pode mencionar segredos de campanha reservados ao RPG (`mag-verdade-oculta-das-barreiras`), spoilers de família ou bastidores marcados entre `<!-- PRIVATE:START -->` e `<!-- PRIVATE:END -->`.
  - O arquivo público deve sempre fazer sentido por si só: se um fato privado explica o "porquê oculto", o texto público descreve apenas o **fenômeno visível** e as **interpretações correntes** dos habitantes.
