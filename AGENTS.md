# AGENTS.md — Protocolo Permanente de Integridade Narrativa

Você está trabalhando em um projeto pertencente ao **universo compartilhado de Guerra das Cinco Coroas** (compartilhado entre o **Card Game**, o **RPG** e o **Arquivo das Cinco Coroas**).

Antes de criar, editar ou propor qualquer conteúdo narrativo (cartas, heróis, descrições, diálogos, missões, eventos, locais, UI com lore ou arte), consulte este repositório oficial obedecendo rigorosamente à **Hierarquia Documental** abaixo e siga **todas** as regras seguintes.

---

## Hierarquia Documental Obrigatória (para Agentes e IAs)

1. **Regras e Constituição:** `AGENTS.md` e `CANON.md`.
2. **Fonte Vigente do Universo:** `docs/biblia-do-universo-v0.7.md` e `docs/registro-central-de-decisoes.md` (sempre checar o `DEC-xxx` para distinguir `canonico`, `provisorio`, `hipotese`, `em-aberto` e `descontinuado`).
3. **Verbetes Ativos:** `lore/**/*.md` cujo `status` seja `canonico` ou `provisorio`, mais `games/*/mappings.json`.
4. **Planos e Auditorias de Apoio:** `docs/auditoria-inconsistencias-narrativas.md`, `docs/matriz-de-rastreabilidade.md`, `docs/plano-adaptacao-rpg.md`, `docs/plano-migracao-narrativa-card-game.md`.
5. **Acervo Histórico Proibido como Cânone Atual:** **NUNCA** utilize `sources/*`, `docs/biblia-do-universo-v0.6.md`, `docs/auditoria-narrativa.md` ou verbetes com `status: descontinuado` (`Vampiros`, `Lobisomens`, `Maera`, `Iven`, `Vau da Lua`) como cânone vigente do universo ativo.

---

## Regras Obrigatórias para Agentes e IAs

1. **Fonte primária do cânone**
   - Este repositório é a referência oficial para nomes, cronologia, organizações, magia e coerência do mundo.
   - Nunca invente ou altere um fato consolidado baseado apenas em memória de sessão ou suposição.

2. **Governança conjunta obrigatória**
   - Somente os dois criadores (**Paulo Vitor** e **Ricardo**) podem aprovar mudanças estruturais ou promover um item para `status: canonico`.
   - Toda proposta nova criada por um agente ou por apenas um dos criadores deve nascer com `status: provisorio` e justificativa clara no Pull Request.
   - **Nunca** altere conteúdo já marcado como `status: canonico` sem instrução explícita após aprovação conjunta.

3. **Classificação em três eixos**
   Todo verbete e entrada de perspectiva deve declarar separadamente:
   - `status`: `canonico` | `provisorio` | `descontinuado`
   - `visibility`: `public` | `private`
   - `nature`: `fact` | `perspective` | `hypothesis`

4. **Diferencie verdade objetiva de versão histórica**
   - Fatos objetivos do mundo ficam como `nature: fact`.
   - Crenças de povos, propaganda de cortes, relatos parciais e interpretações históricas devem ser registradas em `perspectives` (ou `nature: perspective`), com identificação do portador (`holder`).
   - Uma perspectiva pode ser `status: canonico` sem ser verdadeira (é canônico *que aquela facção conta aquela versão*).

5. **Não confunda categorias sociológicas e respeite a estrutura política ativa**
   - Separe explicitamente **espécie/raça**, **facção jogável**, **potência política/nacionalidade**, **organização**, **cultura**, **religião** e **afinidade energética** (`taxonomy`).
   - **Estrutura ativa (`DEC-001`–`DEC-004`):** **Humanos**, **Elfos** e **Anões** são as três grandes potências políticas; **Eterianos** e **Orcs** integram o núcleo ativo; **Vampiros e Lobisomens estão oficialmente descontinuados do universo ativo (`DEC-001`)**. O universo permanece aberto para expansão futura sem invalidar a premissa central.

6. **Preservação mecânica e autonomia entre times**
   - As mecânicas numéricas, custos, atributos e regras de balanceamento desenvolvidas pelo Ricardo (como DEF consumível no card game e atributos/classes no RPG) vivem nos repositórios dos jogos e **não devem ser alteradas nem substituídas por este repositório**.
   - As pontes em `games/*/mappings.json` apenas referenciam IDs dos jogos; qualquer divergência entre texto de UI e mecânica viva deve ser sinalizada antes de ser editada.

7. **Não resolva divergências unilateralmente**
   - Ao encontrar contradições entre documentos originais (ex.: *Calamidade* vs *Queda*, *Os Esquecidos* vs *Sem-Coroa*, época do RPG, heróis divergentes), registre a dúvida em `open_questions` e em `docs/auditoria-narrativa.md` até decisão conjunta.

8. **Barreira de visibilidade (`public` × `private`) e ciência sobre acesso no GitHub**
   - Artigos `visibility: public` e mapeamentos públicos em `games/*/mappings.json` **nunca** podem depender de nem vazar informações de verbetes `visibility: private`.
   - Spoilers, verdades ocultas dos criadores e conteúdo restrito do RPG ficam em verbetes `visibility: private` ou dentro de `<!-- PRIVATE:START -->` ... `<!-- PRIVATE:END -->`, impedidos pela validação/CI de entrar em `dist/public/*.json`.
   - **Atenção operacional (`DEC-008` / `DEC-027`):** enquanto este repositório estiver configurado como **público** no GitHub para colaboração entre os criadores, `visibility: private` funciona apenas como **filtro editorial de exportação**, não como controle de acesso no GitHub. Nunca publique em builds de jogadores ou enciclopédias públicas conteúdo marcado como `private`, e privatize/separe o cofre antes do lançamento público.

9. **Identificadores permanentes**
   - Use IDs estáveis (`evt-*`, `civ-*`, `char-*`, `org-*`, `loc-*`, `mag-*`). Se um verbete mudar de título no futuro, mantenha o `id` original.

10. **Identidade visual**
    - Respeite a direção artística mãe aprovada: **fantasia épica pós-imperial** (ver `docs/guia-editorial-e-visual.md`).
    - Referências: pintura digital e construção de mundo inspiradas em *League of Legends* e *Legends of Runeterra*; hierarquia e clareza tática de interface inspiradas em *Overwatch*; apresentação editorial inspirada no *Universo de League of Legends*.

11. **Rastreabilidade e validação antes de propor PR**
    - Registre alterações narrativas relevantes em `CHANGELOG.md`.
    - Execute `npm run check` e garanta zero erros de schema, links, cronologia e vazamento privado antes de abrir Pull Request.
    - Nunca faça force push; todas as integrações ocorrem por Pull Request revisado.
