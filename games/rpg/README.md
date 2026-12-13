# Integração — RPG (`ricsclf/rpg-cronicas-da-arena`)

Esta pasta conecta o repositório central do universo ao repositório do **RPG por turnos** (`ricsclf/rpg-cronicas-da-arena`, fontes `historia.md` e `atributos-e-classes.md`).

## Fronteira de responsabilidade e sigilo
- **Regras e números do RPG (`atributos-e-classes.md`) permanecem sob domínio do projeto do jogo:** atributos `END`, `FOR`, `INT`, `DEX`, `WIS`, `CHA`, `LUK`, classes `Guardião`, `Ladino`, `Feiticeiro`, `Druida`, fórmulas de crítico/precisão e regra de escudo absorvendo antes do HP.
- **Segredos de história:** a revelação sobre a sustentação da barreira (`rpg:secret-barreira`) possui `visibility: private` em `mappings.json`, garantindo que **não** apareça em `dist/public/games-index.public.json`.
- **Pendências editoriais (D2, D3, D7):** confirmar época do RPG em relação ao Ano 0 / Ano 137, vínculo entre *Os Esquecidos* e *Irmandade dos Sem-Coroa* e adoção formal da direção pós-imperial.
