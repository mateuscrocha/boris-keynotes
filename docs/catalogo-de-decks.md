# Catálogo de decks

Este projeto funciona como a casa principal das apresentações do Bóris.

## Estrutura atual

- `template`
  - deck-base oficial para abrir novas apresentações
- `comunidades`
  - apresentação comercial para ICP de comunidades pagas
- `operacoes`
  - apresentação comercial para ICP de grupos usados como operação

## Regra de organização

- cada apresentação nova entra como um deck próprio
- cada deck deve ter:
  - metadados próprios
  - narrativa própria
  - rota própria
- os layouts continuam compartilhados no renderer central

## Onde criar um novo deck

1. Criar um novo arquivo em `src/content/` com o conteúdo do deck.
2. Registrar o deck em `src/content/decks.ts`.
3. Garantir que o deck apareça corretamente na home `/`.
4. Validar a navegação em `/$deck/slides/1`.

## Lógica do projeto

- `src/routes/index.tsx`
  - catálogo principal dos decks
- `src/content/decks.ts`
  - registry central
- `src/content/deck-template.ts`
  - deck-base oficial
- `src/content/deck.ts`
  - deck comercial de comunidades
- `src/content/deck-operations.ts`
  - deck comercial de operações

## Critério para novos decks

Um novo deck deve entrar quando houver pelo menos uma destas condições:

- novo ICP
- novo contexto comercial
- nova tese principal
- nova apresentação institucional ou educacional

Se a mudança for pequena, prefira derivar o deck existente antes de abrir outro.
