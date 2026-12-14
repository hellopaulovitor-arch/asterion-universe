# Arquivo das Cinco Coroas (`cinco-coroas-universe`)

**Repositório central e fonte única de verdade narrativa** para o universo compartilhado criado por **Paulo Vitor** e **Ricardo**, alimentando tanto humanos quanto agentes de IA nos projetos **Guerra das Cinco Coroas** (card game) e **RPG Crônicas da Arena**.

> **Escopo atual — Fase 1 (Fundação do Cânone):** este repositório contém governança, schemas, validação determinística, exportação segregada (pública/privada), pontes para os dois jogos e os 14 verbetes piloto. Site público, banco de dados complexo e auditoria narrativa por IA ficam deliberadamente fora desta etapa.

---

## Estrutura do repositório

```text
cinco-coroas-universe/
├── AGENTS.md                   # Protocolo permanente para IAs e agentes de código
├── CANON.md                    # Constituição editorial, classificações e regras de verdade
├── CHANGELOG.md                # Histórico cronológico das alterações narrativas
├── CONTRIBUTING.md             # Fluxo de PRs, branches e resolução de divergências
├── README.md
├── package.json
├── tsconfig.json
├── docs/
│   ├── alinhamento-editorial-paulo-ricardo.md  # Pauta objetiva de aprovação conjunta (D1–D15)
│   ├── auditoria-narrativa.md                  # Auditoria dos 2 projetos + tensões v0.5/v0.6
│   ├── biblia-do-universo-v0.6.md              # Proposta consolidada v0.6 (para deliberação)
│   ├── card-design-bible-rfc.md                # Documento inicial de discussão (Q1–Q7)
│   ├── guia-editorial-e-visual.md              # Fantasia metafísica pós-imperial & referências
│   ├── guia-linguistico-e-onomastico.md        # Asterion, Astérico ("Astra te varen") e raízes
│   ├── relatorio-estrategico-card-game.md      # Estratégia + auditoria real das 135 cartas
│   └── tratado-dos-primeiros-principios.md     # Ontologia, Primeiros Princípios e incompatibilidades
├── lore/
│   ├── cronologia/             # Eventos e marcos temporais (evt-*)
│   ├── civilizacoes/           # Potências, povos e hipóteses (civ-*)
│   ├── personagens/            # Figuras nomeadas (char-*)
│   ├── organizacoes/           # Forças militares, conselhos e dissidências (org-*)
│   ├── geografia/              # Locais, travessias e territórios (loc-*)
│   ├── magia/                  # Cosmologia (Modelo C), crise ontológica e barreiras (mag-*)
│   ├── religioes/              # Tradições religiosas e filosóficas (rel-*)
│   ├── criaturas/              # Elementais, dragões e fauna em estudo (cre-*)
│   └── filosofias/             # Cosmognosia, Primeiros Princípios e escolas de finalidade (fil-*)
├── games/
│   ├── card-game/              # Mapeamento não-invasivo -> ricsclf/cronicas-da-arena
│   └── rpg/                    # Mapeamento não-invasivo -> ricsclf/rpg-cronicas-da-arena
├── schemas/                    # Contratos Zod para frontmatter e mapeamentos de jogos
├── scripts/                    # Validador determinístico, exportador e testes automatizados
└── sources/                    # Snapshots imutáveis das fontes originais auditadas
```

---

## Como validar e exportar dados estruturados

Requisitos: Node.js 22+ e npm.

```bash
npm install
npm run check
```

O comando `npm run check` executa em sequência:
1. `npm run typecheck` (`tsc --noEmit`) — checagem estrita TypeScript.
2. `npm run validate` — valida os schemas Zod, unicidade de IDs/títulos, prefixos por categoria, balanceamento de tags privadas, links cruzados e bloqueio anti-vazamento.
3. `npm run export` — gera saídas **estritamente separadas** em `dist/`:
   - `dist/public/canon.public.json` e `dist/public/games-index.public.json`: contêm **somente** registros `visibility: public`, sem perspectivas privadas e sem blocos `<!-- PRIVATE:START -->...<!-- PRIVATE:END -->`.
   - `dist/private/canon.private.json` e `dist/private/games-index.private.json`: acervo completo dos criadores (`public` + `private`).
4. `npm test` — suíte automatizada (`node:test`) incluindo cenários negativos de vazamento e contradição estrutural.

---

## Política de privacidade e acesso

Este repositório deve ser hospedado como **repositório privado central**. Conteúdos marcados como `visibility: private` ou delimitados por blocos `<!-- PRIVATE:START -->` ... `<!-- PRIVATE:END -->` existem para dar coerência aos criadores e às ferramentas autorizadas de desenvolvimento, mas **nunca** devem ser copiados para artefatos públicos, sites estáticos, índices de busca pública ou builds de jogadores.
