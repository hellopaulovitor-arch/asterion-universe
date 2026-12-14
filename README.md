# Codex de Asterian — Repositório Central do Universo (`cinco-coroas-universe`)

**Repositório central e fonte única de verdade narrativa e artística** para o universo compartilhado criado por **Paulo Vitor** e **Ricardo**, alimentando tanto humanos quanto agentes de IA no **Card Game** (*Crônicas da Arena*), no **RPG** (*Crônicas da Arena*) e no **Codex de Asterian** (enciclopédia pública).

> **Versão editorial vigente (`v0.7`):** **Humanos, Elfos e Anões** formam as três grandes potências políticas; **Eterianos e Orcs** integram o núcleo ativo; **Vampiros e Lobisomens foram canonicamente descontinuados (`DEC-001`)**, mantendo-se preservados apenas no histórico e nos planos de migração. Site público e banco complexo ficam fora desta etapa.

---

## Hierarquia obrigatória de leitura

1. [`AGENTS.md`](./AGENTS.md) e [`CANON.md`](./CANON.md) — regras permanentes e modelo de verdade.
2. [`docs/biblia-do-universo-v0.7.md`](./docs/biblia-do-universo-v0.7.md) — **Bíblia vigente consolidada** (com selos de estatuto por bloco).
3. [`docs/registro-central-de-decisoes.md`](./docs/registro-central-de-decisoes.md) — **Registro Central (`DEC-001` a `DEC-027`)** separando decisões canônicas, propostas, hipóteses, pendências e itens descontinuados.
4. `lore/**/*.md` ativos e `games/*/mappings.json`.
5. **Histórico superado (não usar como cânone atual):** [`sources/*`](./sources/README.md), `docs/biblia-do-universo-v0.6.md`, `docs/auditoria-narrativa.md` e os `6` verbetes marcados `status: descontinuado`.

---

## Estrutura do repositório

```text
cinco-coroas-universe/
├── AGENTS.md                   # Protocolo permanente + hierarquia documental para IAs
├── CANON.md                    # Constituição editorial, classificações e regras de verdade
├── CHANGELOG.md                # Histórico cronológico das alterações narrativas
├── CONTRIBUTING.md             # Fluxo de PRs, branches e resolução de divergências
├── README.md
├── package.json
├── tsconfig.json
├── docs/
│   ├── biblia-do-universo-v0.7.md               # VIGENTE: Bíblia consolidada v0.7
│   ├── registro-central-de-decisoes.md          # VIGENTE: Hierarquia + DEC-001..DEC-027
│   ├── matriz-de-rastreabilidade.md             # Rastreabilidade integral v0.1 -> v0.7
│   ├── auditoria-inconsistencias-narrativas.md  # Auditoria vigente cross-project (INC-01..12)
│   ├── plano-adaptacao-rpg.md                   # Sincronia RPG 7625c89 + opções Cap. II
│   ├── plano-migracao-narrativa-card-game.md    # Matriz 54 cartas + 4 heróis -> Eterianos/Orcs
│   ├── alinhamento-editorial-paulo-ricardo.md   # Pauta curta das pendências reais
│   ├── card-design-bible-rfc.md                 # Documento inicial de discussão (Q1–Q7)
│   ├── guia-editorial-e-visual.md               # Direção artística & apresentação editorial
│   ├── guia-linguistico-e-onomastico.md         # Asterion, Astérico ("Astra te varen") e raízes
│   ├── relatorio-estrategico-card-game.md       # Estratégia + auditoria real das 135 cartas
│   ├── tratado-dos-primeiros-principios.md      # Ontologia, Primeiros Princípios e tensões
│   ├── biblia-do-universo-v0.6.md               # [HISTÓRICO SUPERADO pela v0.7]
│   └── auditoria-narrativa.md                   # [HISTÓRICO Fase 1 / v0.6]
├── lore/                       # 30 verbetes (29 públicos + 1 privado; 6 descontinuados)
│   ├── cronologia/             # evt-*
│   ├── civilizacoes/           # civ-*
│   ├── personagens/            # char-* (inclui char-aldric ativo e char-maera/iven legados)
│   ├── organizacoes/           # org-*
│   ├── geografia/              # loc-* (inclui loc-vale-disputado e loc-vau-da-lua legado)
│   ├── magia/                  # mag-*
│   ├── religioes/              # rel-*
│   ├── criaturas/              # cre-*
│   └── filosofias/             # fil-*
├── games/
│   ├── card-game/              # Mapeamento não-invasivo -> ricsclf/cronicas-da-arena
│   └── rpg/                    # Mapeamento não-invasivo -> ricsclf/rpg-cronicas-da-arena
├── schemas/                    # Contratos Zod para frontmatter e mapeamentos de jogos
├── scripts/                    # Validador determinístico, exportador e testes automatizados
└── sources/                    # Snapshots históricos imutáveis (v0.1, v0.5, RPG 13/12 e 14/12)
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

## Política de privacidade e acesso (`DEC-008` / `DEC-027`)

Conteúdos marcados como `visibility: private` ou delimitados por blocos `<!-- PRIVATE:START -->` ... `<!-- PRIVATE:END -->` nunca devem ser copiados para artefatos públicos (`dist/public/*.json`), sites estáticos ou builds de jogadores.

**Nota transparente:** em `2026-12-14`, este repositório está configurado como **público** no GitHub para agilizar a colaboração entre Paulo e Ricardo. Nessa configuração, `visibility: private` garante o **filtro editorial nos arquivos exportados e validados pelo CI**, mas não impede acesso direto aos arquivos `.md` no GitHub até que os criadores tornem o repositório privado ou movam o cofre de spoilers antes da divulgação pública (`DEC-027`).
