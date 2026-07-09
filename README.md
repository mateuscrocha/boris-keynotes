# Bóris Slides

Projeto principal de apresentações do Bóris.

Ele reúne:

- o template oficial de decks
- apresentações comerciais já ativas
- a base para futuras apresentações no mesmo sistema

## O que já vem pronto

- catálogo principal na home `/`
- navegação por rota em `/$deck/slides/1`, `/$deck/slides/2` etc.
- atalho de teclado com setas, `space`, `home`, `end` e `f` para fullscreen
- canvas fixo em `1920x1080` com escala automática
- identidade visual pronta para decks de palestra, proposta, workshop ou aula
- renderer compartilhado para múltiplos decks

## Decks atuais

- `template`
  - deck-base oficial para abrir novas apresentações
- `comunidades`
  - deck comercial para comunidades pagas
- `operacoes`
  - deck comercial para grupos usados como operação

## Onde editar

- catálogo central dos decks: `src/content/decks.ts`
- deck-base oficial: `src/content/deck-template.ts`
- deck de comunidades: `src/content/deck.ts`
- deck de operações: `src/content/deck-operations.ts`
- vitrine completa de exemplos: `src/content/deck-showcase.ts`
- renderer dos layouts: `src/components/slides/SlideRenderer.tsx`
- tokens visuais e tipografia: `src/styles.css`
- guia de montagem por tipo de deck: `docs/kit-de-apresentacao.md`
- catálogo e regra de organização: `docs/catalogo-de-decks.md`

## Tipos de slide disponíveis

- `cover`
- `profile`
- `agenda`
- `statement`
- `columns`
- `cards`
- `metrics`
- `steps`
- `faq`
- `case-study`
- `timeline`
- `proof-strip`
- `big-number`
- `testimonial`
- `comparison-plus`
- `image-focus`
- `logo-wall`
- `team-grid`
- `pricing`
- `quote`
- `closing`

## Fluxo para criar uma nova apresentação

1. Comece por `src/content/deck-template.ts`.
2. Crie um novo arquivo de deck em `src/content/`.
3. Registre o novo deck em `src/content/decks.ts`.
4. Valide a rota `/$deck/slides/1`.
5. Se precisar de um layout novo, adicione o tipo no modelo de conteúdo e o case correspondente em `SlideRenderer.tsx`.

## Template e vitrine

- `src/content/deck-template.ts` é a versão base oficial para abrir novos decks.
- `src/content/deck-showcase.ts` guarda a vitrine completa com os exemplos de todos os templates.

## Para duplicar com rapidez

Quando for começar um deck novo, use o guia `docs/kit-de-apresentacao.md`. Ele traz:

- ordem-base recomendada
- combinações prontas por tipo de apresentação
- indicação de quando usar cada template
- regras simples para manter o deck claro

## Comandos

```bash
npm install
npm run dev
```

## Observação

O projeto já foi adaptado para funcionar como biblioteca de apresentações. A ideia agora não é mais duplicar o workspace a cada caso, e sim adicionar novos decks dentro desta mesma base quando fizer sentido.
