# CONTRIBUTING.md — Fluxo de Trabalho e Integração

Este repositório opera com governança explícita por Pull Requests e validação automatizada antes de qualquer integração na branch `main`.

---

## 1. Fluxo de Branches e Pull Requests

1. **Sincronize com `main`** antes de iniciar qualquer trabalho.
2. **Crie uma branch descritiva**, por exemplo:
   - `lore/<tema>` para novos verbetes ou revisões editoriais;
   - `games/<jogo>` para atualização de referências em `games/`;
   - `chore/<escopo>` para schemas, scripts ou CI.
3. **Nunca faça force push** e nunca envie alterações diretas para `main`.
4. **Revise o `git diff`** antes de abrir PR, conferindo especialmente se nenhuma informação marcada como `private` foi copiada para arquivos `public`.
5. **Abra um Pull Request** explicando:
   - O que mudou;
   - Quais fontes originais sustentam a mudança;
   - Se a alteração propõe material `provisorio` ou solicita promoção para `canonico`.

---

## 2. Regras para Verbetes em `lore/`

- Coloque o arquivo na subpasta correspondente ao campo `category` (`lore/<category>/<id>.md`).
- O nome do arquivo (sem `.md`) deve corresponder exatamente ao `id` no frontmatter.
- Todo verbete novo entra com `status: provisorio`, salvo aprovação explícita prévia de **Paulo Vitor** e **Ricardo** registrada no PR e no `CHANGELOG.md`.
- Se houver conflito entre fontes antigas (ex.: Bíblia v0.1 × RPG × Card Game), **não escolha um lado em silêncio**: documente em `open_questions` e cite em `docs/auditoria-narrativa.md`.

---

## 3. Proteção contra Vazamento de Conteúdo Privado

- Nunca adicione um `id` de verbete `visibility: private` em `related_ids` ou `perspectives[].source_id` de um verbete `visibility: public`.
- Para adicionar notas ou spoilers dos criadores dentro de um verbete público, envolva o trecho exatamente entre:

```markdown
<!-- PRIVATE:START -->
Conteúdo restrito a Paulo, Ricardo e agentes autorizados.
<!-- PRIVATE:END -->
```

- Nunca remova nem edite arquivos dentro de `sources/`: eles são registros históricos imutáveis.

---

## 4. Validação Obrigatória

Antes de publicar qualquer commit ou PR:

```bash
npm run check
```

O workflow `.github/workflows/canon-ci.yml` executará os mesmos testes em todo `push` e `pull_request`.
